import { createHash, randomInt, randomUUID } from 'node:crypto';
import { existsSync, linkSync, mkdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { cleanQuestionPrompt } from '../src/lib/questionText.js';
import { NEETPG_FORMAT, testQuestionCount } from '../src/data/testFormats.js';
import { HttpError } from './security.mjs';

const blueprint = new Map(Object.entries({
  anatomy: [8, 4], physiology: [8, 1], biochemistry: [8, 1], pathology: [13, 3], microbiology: [10, 2],
  pharmacology: [12, 1], 'community-medicine': [16, 2], 'forensic-medicine': [7, 1], ent: [7, 2],
  ophthalmology: [8, 2], 'general-medicine': [20, 3], 'general-surgery': [16, 3], obgyn: [17, 2],
  pediatrics: [8, 1], orthopedics: [6, 2], psychiatry: [4, 0], dermatology: [4, 2], anesthesia: [4, 1], radiology: [4, 3],
}));
const normalize = value => String(value ?? '').normalize('NFKC').replace(/\s+/g, ' ').trim();
const badText = /[■�]|\b(?:answer key|question no\.\s*correct|explanation not available)\b/i;
const needsVisual = /\b(?:image|figure|photograph|diagram|x[- ]?ray|radiograph|ct scan|mri)\s+(?:below|shown|depicted|attached|provided|given|presented)|\b(?:given|following|shown|provided|presented)\s+(?:image|figure|diagram|photograph|radiograph)\b|\b(?:structure|area|region|nerve|organ|site) marked\b/i;
const visualPath = /^\/uploads\/medicomm-(?:atlas|img1)-[a-z0-9_-]+\.(?:png|jpe?g|webp)$/i;
const bankFile = new URL('../data/practice-question-bank.json', import.meta.url);
const installedFile = new URL('../data/neetpg-grand-test.json', import.meta.url);

function buildPaper(source) {
  const selected = [], distribution = [], seen = new Set(), ids = new Set();
  for (const [subjectId, [count, targetImages]] of blueprint) {
    const subject = source.subjects.find(item => item.id === subjectId);
    const candidates = (subject?.questions ?? []).flatMap(question => {
      if (question.source !== 'official' || !/^neet-pg-20\d\d$/.test(question.examId ?? '') || question.year < 2020) return [];
      if (!Array.isArray(question.options) || !Number.isInteger(question.answerIndex)) return [];
      const options = question.options.map(normalize);
      const prompt = cleanQuestionPrompt(question.prompt || '').trim();
      const explanation = String(question.explanation ?? '').trim();
      const imageUrls = [...new Set(question.imageUrls?.length ? question.imageUrls : question.imageUrl ? [question.imageUrl] : [])];
      if (!question.id || prompt.length < 20 || explanation.length < 35 || options.length !== 4 || !options[question.answerIndex] ||
          options.some(option => !option || option.length > 450) || new Set(options.map(option => option.toLowerCase())).size !== 4 ||
          badText.test([prompt, ...options, explanation].join('\n')) ||
          (question.answer && normalize(question.answer).toLowerCase() !== options[question.answerIndex].toLowerCase())) return [];
      if (!imageUrls.length && (needsVisual.test(prompt) || options.every(option => /^(?:[ivx]+|[a-z]|\d+)$/i.test(option)))) return [];
      if (imageUrls.some(url => !visualPath.test(url) || !existsSync(new URL(`../public${url}`, import.meta.url)))) return [];
      const clinical = /\b(?:patient|presents?|presented|complains|admitted|year[- ]old|clinical examination)\b/i.test(prompt);
      return [{ priority: (question.year >= 2022 ? 2 : 0) + Number(clinical), order: randomInt(2 ** 31), item: {
        id: question.id, subjectId, subjectTitle: subject.title, prompt, options, answerIndex: question.answerIndex,
        explanation, imageUrls, sourceExam: `NEET PG ${question.year}`, sourceBank: 'neet-pg-pyq',
      } }];
    }).sort((a, b) => b.priority - a.priority || a.order - b.order);
    function take(limit, predicate) {
      let taken = 0;
      for (const { item } of candidates) {
        if (taken === limit) break;
        const key = normalize(item.prompt).toLowerCase().replace(/[^\p{L}\p{N} ]/gu, '');
        if (!predicate(item) || seen.has(key) || ids.has(item.id)) continue;
        seen.add(key); ids.add(item.id); selected.push(item); taken++;
      }
      return taken;
    }
    const visuals = take(targetImages, item => item.imageUrls.length > 0);
    const text = take(count - visuals, item => !item.imageUrls.length);
    if (visuals + text + take(count - visuals - text, item => item.imageUrls.length > 0) !== count) {
      throw new HttpError(503, `Not enough valid NEET-PG questions for ${subjectId}.`);
    }
    distribution.push({ id: subjectId, title: subject.title, count });
  }

  const sections = Array.from({ length: NEETPG_FORMAT.parts }, () => ({ questions: [], images: 0, subjects: new Map() }));
  const shuffled = selected.map(question => ({ question, order: randomInt(2 ** 31) }));
  shuffled.sort((a, b) => Number(Boolean(b.question.imageUrls.length)) - Number(Boolean(a.question.imageUrls.length)) || a.order - b.order);
  for (const entry of shuffled) {
    const { question } = entry;
    const section = sections.filter(candidate => candidate.questions.length < NEETPG_FORMAT.questionsPerPart).sort((a, b) =>
      (question.imageUrls.length ? a.images - b.images : 0) ||
      (a.subjects.get(question.subjectId) ?? 0) - (b.subjects.get(question.subjectId) ?? 0) || a.questions.length - b.questions.length)[0];
    section.questions.push(entry);
    section.images += Number(Boolean(question.imageUrls.length));
    section.subjects.set(question.subjectId, (section.subjects.get(question.subjectId) ?? 0) + 1);
  }
  const questions = sections.flatMap(section => section.questions.sort((a, b) => a.order - b.order).map(entry => entry.question));
  const fingerprint = createHash('sha256').update(JSON.stringify(questions.map(question => question.id))).digest('hex').slice(0, 16);
  return { version: `neetpg-${fingerprint}`, blueprint: distribution, questions };
}

function readOptionalPaper(file) {
  try { return JSON.parse(readFileSync(file, 'utf8').replace(/^\uFEFF/, '')); }
  catch (error) { if (error.code === 'ENOENT') return null; throw error; }
}

function validatePaper(paper) {
  const questions = paper?.questions;
  if (typeof paper?.version !== 'string' || !paper.version || !Array.isArray(paper.blueprint) ||
      !Array.isArray(questions) || questions.length !== testQuestionCount(NEETPG_FORMAT) ||
      questions.some(question => !question?.id || !question.prompt || !Array.isArray(question.options) || question.options.length !== 4 ||
        !Number.isInteger(question.answerIndex) || !question.options[question.answerIndex]) ||
      new Set(questions.map(question => question.id)).size !== questions.length) {
    throw new HttpError(503, 'The NEET-PG question paper is invalid.');
  }
  return paper;
}

export function readNeetPgPaper({ directory, eventId, paperFile = installedFile, sourceFile = bankFile }) {
  if (!directory) {
    const installed = readOptionalPaper(paperFile);
    if (!installed) throw new HttpError(503, 'The NEET-PG paper has not been installed on this server.');
    return validatePaper(installed);
  }
  const event = createHash('sha256').update(eventId).digest('hex');
  const target = path.join(directory, `neetpg-paper-${event}.json`);
  const existing = readOptionalPaper(target);
  if (existing) return validatePaper(existing);

  let paper;
  try {
    const installed = readOptionalPaper(paperFile);
    if (installed) paper = validatePaper(installed);
  } catch (error) {
    if (!(error instanceof SyntaxError) && !(error instanceof HttpError)) throw error;
    console.warn(JSON.stringify({ event: 'neetpg_installed_paper_invalid', eventId }));
  }
  paper ??= validatePaper(buildPaper(JSON.parse(readFileSync(sourceFile, 'utf8').replace(/^\uFEFF/, ''))));
  mkdirSync(directory, { recursive: true });
  const temporary = `${target}.${randomUUID()}.tmp`;
  writeFileSync(temporary, JSON.stringify(paper), { mode: 0o600, flag: 'wx' });
  try {
    // Publish the complete file once. A concurrent process must reuse the winner.
    linkSync(temporary, target);
  } catch (error) {
    if (error.code !== 'EEXIST') throw error;
    paper = validatePaper(readOptionalPaper(target));
  }
  unlinkSync(temporary);
  return paper;
}
