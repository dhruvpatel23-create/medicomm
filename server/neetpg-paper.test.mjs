import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { readNeetPgPaper } from './neetPgPaper.mjs';

test('a missing upload generates one private 180-question paper and reuses it', async t => {
  const directory = await mkdtemp(path.join(tmpdir(), 'medulla-paper-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const paperFile = path.join(directory, 'missing.json');
  const sourceFile = process.env.NEETPG_TEST_BANK_FILE || undefined;
  const eventId = 'test-event';
  const paper = readNeetPgPaper({ directory, eventId, paperFile, sourceFile });
  assert.equal(paper.questions.length, 180);
  assert.equal(new Set(paper.questions.map(question => question.id)).size, 180);
  assert.equal(new Set(paper.questions.map(question => question.subjectId)).size, 19);
  assert.ok(paper.questions.every(question => question.sourceBank === 'neet-pg-pyq' && question.options.length === 4));
  assert.match(paper.version, /^neetpg-[a-f0-9]{16}$/);
  assert.equal((await readdir(directory)).length, 1);
  await writeFile(paperFile, JSON.stringify({ ...paper, version: 'later-upload' }));
  assert.deepEqual(readNeetPgPaper({ directory, eventId, paperFile, sourceFile: paperFile }), paper);
  assert.equal(readNeetPgPaper({ directory: undefined, eventId, paperFile }).version, 'later-upload');
});
