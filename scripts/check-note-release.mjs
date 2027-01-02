#!/usr/bin/env node
// Read Git objects, never dist/ or uncommitted media on the build machine.
import { execFileSync } from 'node:child_process';

function git(...args) {
  return execFileSync('git', args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
}

function revision(ref) {
  return git('rev-parse', '--verify', '--end-of-options', ref + '^{commit}').trim();
}

const [baseRef, candidateRef = 'HEAD'] = process.argv.slice(2);
if (!baseRef) throw Error('Usage: node scripts/check-note-release.mjs <published-commit> [candidate]');
const base = revision(baseRef);
const candidate = revision(candidateRef);
const catalog = 'public/short-notes.json';
const topics = 'src/data/theoryNotesTopics.json';
const paths = [
  catalog, topics, 'src/data/theoryNotes', 'public/theory-notes', 'public/theory-answers',
  'src/components/TheoryNotes.jsx', 'src/components/TheoryNoteReader.jsx',
  'src/components/ShortNotes.jsx', 'server/theoryNotes.mjs', 'server/mobile',
];
const errors = [];
const read = (rev, file) => git('show', rev + ':' + file).replace(/^\uFEFF/, '');

function files(rev) {
  const result = new Set();
  for (const record of git('ls-tree', '-rz', rev, '--', ...paths).split('\0')) {
    if (record.startsWith('100')) result.add(record.split('\t')[1]);
  }
  return result;
}

function answers(rev) {
  const result = new Map();
  for (const subject of JSON.parse(read(rev, catalog)).subjects) {
    for (const topic of subject.topics) {
      for (const question of topic.questions) {
        if (!question.id || result.has(question.id)) throw Error('Missing or duplicate question ID: ' + question.id);
        result.set(question.id, question.answerDocument);
      }
    }
  }
  return result;
}

const published = files(base);
const proposed = files(candidate);
for (const file of published) {
  if (!proposed.has(file)) errors.push('Removed published file: ' + file);
}
for (const file of [catalog, topics, 'src/data/theoryNotes/index.js', 'server/theoryNotes.mjs']) {
  if (!proposed.has(file)) throw Error('Required release file missing: ' + file);
}

const before = answers(base);
const after = answers(candidate);
for (const [id, old] of before) {
  const next = after.get(id);
  if (!after.has(id)) errors.push('Removed question: ' + id);
  else if (old && !next) errors.push('Removed answer: ' + id);
  else if (old && next) {
    for (const key of ['onepageNote', 'managementPdf']) {
      if (old[key] && !next[key]) errors.push('Removed ' + key + ' for ' + id);
    }
    if (!old.afterReviewOnly && next.afterReviewOnly) errors.push('Answer hidden until review: ' + id);
  }
}

const media = new Set();
for (const [id, answer] of after) {
  if (!answer) continue;
  if (!answer.pdf || !Array.isArray(answer.pages) || !answer.pages.length) {
    errors.push('Incomplete answer: ' + id);
    continue;
  }
  for (const file of [answer.pdf, ...answer.pages, answer.onepageNote, answer.managementPdf].filter(Boolean)) {
    if (typeof file !== 'string' || !file.startsWith('/theory-answers/')) {
      errors.push('Invalid media path for ' + id);
      continue;
    }
    const path = 'public' + decodeURIComponent(file);
    if (!proposed.has(path)) errors.push('Untracked answer media: ' + path);
    media.add(path);
  }
}

const oldTopics = JSON.parse(read(base, topics));
const newTopics = JSON.parse(read(candidate, topics));
for (const [subject, rows] of Object.entries(oldTopics)) {
  const titles = new Set(newTopics[subject]?.map(row => row.title));
  for (const { title } of rows) {
    if (!titles.has(title)) errors.push('Removed theory topic: ' + subject + ' / ' + title);
  }
}

const server = read(candidate, 'server.mjs');
if (!read(candidate, 'src/App.jsx').includes('<TheoryNotes')) errors.push('Theory Notes screen missing');
for (const route of ['/api/theory-notes', '/api/mobile/v1/']) {
  if (!server.includes(route)) errors.push('Missing route: ' + route);
}

if (errors.length) {
  console.error('Release blocked: ' + errors.length + ' regression(s).\n' + errors.slice(0, 10).join('\n'));
  process.exitCode = 1;
} else {
  console.log('Release verified:', candidate, after.size, 'questions,', media.size, 'answer assets.');
}
