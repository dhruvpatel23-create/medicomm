import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { createFmgeTestsHandler, readNeetPgTests } from './fmgeTests.mjs';
import { createMassTestStore } from './massTestStore.mjs';
import { HOME_PROMOTION } from './promotions.mjs';

function fixtureDefinitions() {
  const { id: eventId, testId: id, title, startsAt, waitingRoomOpensAt, latestStartAt, rankReleaseAt } = HOME_PROMOTION;
  const questions = Array.from({ length: 180 }, (_, index) => ({
    id: `fixture-${index}`, subjectId: `fixture-subject-${index % 19}`, subjectTitle: `Fixture subject ${index % 19 + 1}`,
    prompt: `Fixture question ${index + 1}`, options: ['A', 'B', 'C', 'D'], answerIndex: index % 4,
    explanation: 'Synthetic answer explanation.', sourceBank: 'fixture',
  }));
  return { version: 'fixture', blueprint: [], tests: [{ id, eventId, title, startsAt, waitingRoomOpensAt, latestStartAt, rankReleaseAt, access: 'free', questions }] };
}

test('scheduled NEET-PG event locks five sections and saves one scored attempt', async t => {
  const directory = await mkdtemp(path.join(tmpdir(), 'medulla-neetpg-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const store = createMassTestStore({ directory });
  const privatePaperInstalled = existsSync(new URL('../data/neetpg-grand-test.json', import.meta.url));
  const getDefinitions = privatePaperInstalled ? readNeetPgTests : fixtureDefinitions;
  const [paper] = getDefinitions().tests;
  assert.equal(paper.eventId, HOME_PROMOTION.id);
  assert.equal(paper.startsAt, HOME_PROMOTION.startsAt);
  assert.equal(paper.questions.length, 180);
  assert.equal(new Set(paper.questions.map(q => q.id)).size, 180);
  assert.equal(new Set(paper.questions.map(q => q.subjectId)).size, 19);
  assert.ok(paper.questions.every(q => q.sourceBank === (privatePaperInstalled ? 'neet-pg-pyq' : 'fixture') && new Set(q.options).size === 4 && q.options[q.answerIndex] && q.explanation));

  const starts = Date.parse(paper.startsAt);
  const sectionMs = 42 * 60 * 1000;
  let clock = Date.parse(paper.waitingRoomOpensAt) - 1;
  const backend = createFmgeTestsHandler({ exam: 'neetpg', massStore: store, now: () => clock, getDefinitions,
    readDatabase: () => ({ users: [], paymentOrders: [] }), getSessionUser: request => request.user,
    parseRequestBody: request => request.body, sendJson: (_response, _status, payload) => payload });
  const call = (method, route, body, user = { id: 'test-learner' }) => backend({ method, user, body }, null,
    new URL(`/api/practice/neetpg-tests${route}`, 'http://localhost'));
  const start = `/${paper.id}/start`;
  const waiting = `/${paper.id}/waiting-room`;
  const ranks = `/${paper.id}/leaderboard`;
  const key = { startKey: 'fixture-start-1' };
  const unavailable = error => error.status === 403;

  await assert.rejects(call('GET', '', null, null), error => error.status === 401);
  await assert.rejects(call('POST', waiting, {}), unavailable);
  clock++;
  const room = await call('POST', waiting, {});
  assert.equal(room.waitingRoom.stage, 'waiting');
  assert.ok(room.waitingRoom.joinedAt);
  await assert.rejects(call('POST', start, key), unavailable);
  assert.equal((await call('GET', ranks)).leaderboard.released, false);

  clock = starts;
  let { attempt } = await call('POST', start, key);
  const route = `/attempts/${attempt.id}`;
  assert.equal(attempt.questions.length, 36);
  assert.equal(attempt.deadline, starts + sectionMs);
  assert.ok(attempt.questions.every(q => !('answerIndex' in q) && !('explanation' in q)));
  assert.equal((await call('POST', start, { startKey: 'another-start-key' })).attempt.id, attempt.id);
  await assert.rejects(call('POST', `${route}/finish-part`, { part: 1 }), error => error.status === 409);
  await assert.rejects(call('PATCH', route, { revision: 0, questionId: paper.questions[36].id, optionIndex: 0 }), error => error.status === 400);
  const [correct, incorrect] = paper.questions;
  ({ attempt } = await call('PATCH', route, { revision: 0, changes: [
    { questionId: correct.id, optionIndex: correct.answerIndex, marked: true },
    { questionId: incorrect.id, optionIndex: (incorrect.answerIndex + 1) % 4 },
  ] }));

  clock = starts + sectionMs;
  ({ attempt } = await call('PATCH', route, { revision: attempt.revision, questionId: correct.id, optionIndex: null }));
  assert.equal(attempt.part, 2);
  assert.equal(attempt.questions[0].number, 37);
  assert.equal(attempt.answers[correct.id], correct.answerIndex);
  await assert.rejects(call('PATCH', route, { revision: attempt.revision, questionId: correct.id, optionIndex: null }), error => error.status === 400);
  await assert.rejects(call('POST', start, key, { id: 'late-learner' }), unavailable);

  clock = starts + 4 * sectionMs + 10;
  ({ attempt } = await call('GET', route));
  assert.equal(attempt.part, 5);
  assert.equal(attempt.deadline, starts + 5 * sectionMs);
  clock = starts + 5 * sectionMs;
  ({ attempt } = await call('GET', route));
  assert.equal(attempt.status, 'completed');
  assert.deepEqual([attempt.result.score, attempt.result.total, attempt.result.correct, attempt.result.incorrect, attempt.result.unanswered], [3, 720, 1, 1, 178]);
  assert.equal(attempt.questions.length, 0);
  assert.equal((await call('GET', ranks)).leaderboard.released, false);
  clock = Date.parse(paper.rankReleaseAt);
  ({ attempt } = await call('GET', route));
  assert.equal(attempt.questions.length, 180);
  assert.equal(attempt.questions[0].answerIndex, correct.answerIndex);
  const board = (await call('GET', ranks)).leaderboard;
  assert.deepEqual([board.yourRank.rank, board.yourRank.score, board.yourRank.total], [1, 3, 720]);
});
