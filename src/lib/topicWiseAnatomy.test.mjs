import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { normalizeAnatomyTopicQuestion, isNeetPgTopicQuestion } from './topicWiseAnatomy.js';
import { filterLibraryByPlan } from '../data/planAccess.js';

test('older Anatomy names join their canonical chapter and keep question IDs', () => {
  const question = { id: 'anatomy-example', chapterTitle: ' Head & Neck ', topic: 'Clinical cases', section: 'neet-pg' };
  const normalized = normalizeAnatomyTopicQuestion(question);
  assert.equal(normalized.id, question.id);
  assert.equal(normalized.chapterTitle, 'Head and Neck');
  assert.equal(normalized.topic, 'For NEET-PG');
  assert.equal(normalized.topicTitle, 'For NEET-PG');
  assert.equal(normalizeAnatomyTopicQuestion({ chapterTitle: 'Abdomen & Pelvis', topic: 'Peritoneum' }).topic, 'Peritoneum');
  assert.equal(normalizeAnatomyTopicQuestion({ chapterTitle: 'Abdomen & Pelvis' }).chapterTitle, 'Abdomen');
});

test('unclassified and misfiled records cannot create Anatomy chapters', () => {
  assert.equal(normalizeAnatomyTopicQuestion({ id: 'missing-chapter' }), null);
  assert.equal(normalizeAnatomyTopicQuestion({ chapterTitle: ' General Pathology ', chapterOrder: 1 }), null);
  const recovered = normalizeAnatomyTopicQuestion({ id: 'identified', chapterTitle: ' ', chapterOrder: 7 });
  assert.equal(recovered.chapterTitle, 'Brain');
  assert.equal(recovered.id, 'identified');
});

test('locked Anatomy sets keep the NEET-PG category and redact question content', () => {
  const library = { aiSubjects: [{ id: 'anatomy', questions: [
    { id: 'preview', chapterTitle: 'General Anatomy', chapterOrder: 1 },
    { id: 'locked-set', chapterTitle: 'Brain', chapterOrder: 7, topic: 'Clinical cases', section: 'neet-pg',
      prompt: 'private prompt', options: ['answer'], answer: 'answer' },
  ] }] };
  const question = filterLibraryByPlan(library, { plan: 'free' }).aiSubjects[0].questions[1];
  assert.equal(question.locked, true);
  assert.equal(question.prompt, undefined);
  assert.equal(question.options, undefined);
  assert.equal(question.answer, undefined);
  assert.ok(isNeetPgTopicQuestion(question));
});

test('published Anatomy catalog has one For NEET-PG set in each of seven chapters', () => {
  const bank = JSON.parse(readFileSync(new URL('../../data/practice-question-bank.json', import.meta.url), 'utf8'));
  const anatomy = bank.subjects.find(subject => subject.id === 'anatomy');
  const chapters = new Map();
  for (const question of anatomy.questions.filter(question => question.source === 'ai')) {
    const q = normalizeAnatomyTopicQuestion(question);
    chapters.set(q.chapterTitle, (chapters.get(q.chapterTitle) ?? 0) + Number(isNeetPgTopicQuestion(q)));
  }
  assert.deepEqual(Object.fromEntries(chapters), {
    'General Anatomy': 30, 'Upper Limb': 32, 'Lower Limb': 32, Thorax: 32,
    Abdomen: 30, 'Head and Neck': 30, Brain: 30,
  });
});
