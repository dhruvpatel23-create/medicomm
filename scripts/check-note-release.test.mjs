import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const checker = fileURLToPath(new URL('./check-note-release.mjs', import.meta.url));

test('release checks use committed notes, reject missing answers, media and routes', t => {
  const cwd = mkdtempSync(join(tmpdir(), 'medulla-note-check-'));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  const git = (...args) => execFileSync('git', args, { cwd, encoding: 'utf8' }).trim();
  function write(name, data) {
    mkdirSync(dirname(join(cwd, name)), { recursive: true });
    writeFileSync(join(cwd, name), data);
  }
  function check(base, tip) {
    return spawnSync(process.execPath, [checker, base, tip], { cwd, encoding: 'utf8' });
  }
  git('init', '-q');
  git('config', 'user.name', 'Medulla fixture');
  git('config', 'user.email', 'fixture@example.invalid');
  git('config', 'commit.gpgsign', 'false');
  const answer = { pdf: '/theory-answers/a.pdf', pages: ['/theory-answers/a.webp'] };
  const catalog = doc => JSON.stringify({ subjects: [{ topics: [{ questions: [{ id: 'a', answerDocument: doc }] }] }] });
  write('public/short-notes.json', catalog(answer));
  write('public/theory-answers/a.pdf', 'pdf');
  write('public/theory-answers/a.webp', 'page');
  write('src/data/theoryNotes/index.js', 'export const notesBySubject = {};');
  write('src/data/theoryNotesTopics.json', JSON.stringify({ anatomy: [{ title: 'Arm' }] }));
  write('src/App.jsx', '<TheoryNotes />');
  write('server.mjs', '"/api/theory-notes"; "/api/mobile/v1/home";');
  write('server/theoryNotes.mjs', 'export {};');
  git('add', '.');
  git('commit', '-qm', 'Published');
  const base = git('rev-parse', 'HEAD');
  assert.equal(check(base, base).status, 0);
  write('public/short-notes.json', catalog({ ...answer, pdf: '/theory-answers/new.pdf' }));
  write('public/theory-answers/new.pdf', 'new');
  git('add', 'public/short-notes.json');
  git('commit', '-qm', 'Forgot media');
  assert.match(check(base, 'HEAD').stderr, /Untracked answer media/);
  git('add', 'public/theory-answers/new.pdf');
  git('commit', '-qm', 'Include media');
  assert.equal(check(base, 'HEAD').status, 0);
  write('public/short-notes.json', catalog(null));
  write('src/data/theoryNotesTopics.json', '{"anatomy":[]}');
  write('server.mjs', '');
  git('rm', '-q', 'public/theory-answers/a.webp');
  git('commit', '-qam', 'Simulate regression');
  const failure = check(base, 'HEAD');
  assert.equal(failure.status, 1);
  for (const expected of ['Removed published file', 'Removed answer', 'Removed theory topic', '/api/theory-notes', '/api/mobile/v1/']) {
    assert.ok(failure.stderr.includes(expected), failure.stderr);
  }
});
