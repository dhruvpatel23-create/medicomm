import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtemp, mkdir, writeFile, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { once } from 'node:events';
import { createServer } from 'node:http';
import { issueSession } from './security.mjs';

test('real HTTP: auth, persistence, origins, limits, uploads and logout', { timeout: 60000 }, async t => {
  const directory = await mkdtemp(path.join(tmpdir(), 'medicomm-test-'));
  const seed = { users: [{ id: 'paid-fixture', name: 'Paid Learner', email: 'paid@example.test', medicalCollege: 'Test College' }], sessions: {}, paymentOrders: [{ orderId: 'order_fixture', planId: 'premium', userId: 'paid-fixture', status: 'paid', paymentId: 'pay_fixture', verifiedAt: new Date().toISOString() }] };
  const paidToken = issueSession(seed, 'paid-fixture');
  const savedPage = 'user-theory-private.png';
  const savedPng = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aWQAAAABJRU5ErkJggg==', 'base64');
  seed.shortNoteReviews = [{ userId: 'paid-fixture', questionId: 'fixture', answer: 'Private answer', answerPages: [{ imagePath: savedPage }] }];
  await mkdir(path.join(directory, 'uploads'));
  await writeFile(path.join(directory, 'uploads', savedPage), savedPng);
  await writeFile(path.join(directory, 'users.json'), JSON.stringify(seed));
  const child = spawn(process.execPath, ['server.mjs'], {
    cwd: new URL('..', import.meta.url),
    env: { ...process.env, NODE_ENV: 'test', LOAD_ENV_FILES: 'false', RUNTIME_DATA_DIR: directory, PORT: '0', HOST: '127.0.0.1', SUPABASE_URL: '', SUPABASE_SECRET_KEY: '', SUPABASE_SERVICE_ROLE_KEY: '', SUPABASE_SERVICE_KEY: '', SUPABASE_UPLOAD_BUCKET: '', APP_ORIGINS: 'http://localhost:5173', TRUST_PROXY: 'false' },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  t.after(async () => { if (child.exitCode === null) { child.kill(); await once(child, 'exit'); } await rm(directory, { recursive: true, force: true }); });
  let output = '';
  const address = await new Promise((resolve, reject) => {
    child.on('error', reject);
    child.once('exit', code => reject(new Error(`Server exited: ${code}: ${output}`)));
    child.stderr.on('data', chunk => { output += chunk; });
    child.stdout.on('data', chunk => { output += chunk; const match = output.match(/listening on http:\/\/127.0.0.1:(\d+)/); if (match) resolve(`http://127.0.0.1:${match[1]}`); });
  });
  let cookie = '';
  const call = (route, method = 'GET', payload, extra = {}) => fetch(address + route, { method, headers: { 'Content-Type': 'application/json', Origin: 'http://localhost:5173', ...(cookie ? { Cookie: cookie } : {}), ...extra }, body: payload === undefined ? undefined : JSON.stringify(payload) });
  assert.equal((await call('/health/ready')).status, 200);
  assert.equal((await call('/api/auth/session')).status, 401);
  const guestResponse = await call('/api/practice');
  assert.equal(guestResponse.status, 200);
  const guestLibrary = await guestResponse.json();
  for (const groups of [guestLibrary.subjects, guestLibrary.aiSubjects]) {
    const questions = groups.flatMap(group => group.questions);
    assert.ok(questions.some(question => !question.locked && question.prompt));
    const locked = questions.filter(question => question.locked);
    assert.ok(locked.length > 0);
    assert.ok(locked.every(question => !('prompt' in question) && !('answer' in question) && !('options' in question)));
  }
  assert.equal((await call('/api/practice/attempts', 'POST', {})).status, 401);
  assert.equal((await call('/practice-question-bank.json')).status, 401);
  assert.equal((await call(`/uploads/${savedPage}`)).status, 401);
  const ownPage = await call(`/uploads/${savedPage}`, 'GET', undefined, { Cookie: 'medicomm_session=' + paidToken });
  assert.equal(ownPage.status, 200);
  assert.equal(ownPage.headers.get('cache-control'), 'private, no-store');
  assert.deepEqual(Buffer.from(await ownPage.arrayBuffer()), savedPng);
  assert.equal((await call('/api/dashboard')).status, 401);
  assert.equal((await call('/api/auth/login', 'POST', {}, { Origin: 'https://evil.example' })).status, 403);
  assert.equal((await call('/api/auth/login', 'POST', null)).status, 400);
  assert.equal((await call('/api/auth/login', 'POST', { password: 'x'.repeat(300000) })).status, 413);
  const payload = { name: 'Test Learner', email: 'test@example.test', medicalCollege: 'Test College', mbbsBatch: 2023, contactNumber: '9000000001', password: 'study1!a' };
  for (const [password, message] of [
    ['short1!', /8 to 128 characters/],
    ['password!', /at least one number/],
    ['password1', /at least one special character/],
    ['study12 ', /at least one special character/],
    ['study12é', /at least one special character/],
    ['a'.repeat(127) + '1!', /Password/],
  ]) {
    const rejected = await call('/api/auth/signup', 'POST', { ...payload, password });
    assert.equal(rejected.status, 400, `Should reject invalid password: ${password}`);
    assert.match((await rejected.json()).message, message);
    assert.equal(rejected.headers.get('set-cookie'), null);
  }
  for (const mbbsBatch of [undefined, 2018, 2027, 'invalid']) {
    assert.equal((await call('/api/auth/signup', 'POST', { ...payload, mbbsBatch })).status, 400);
  }
  const signup = await call('/api/auth/signup', 'POST', payload);
  assert.equal(signup.status, 201);
  const result = await signup.json();
  assert.equal(result.user.mbbsBatch, 2023);
  assert.equal(result.token, undefined);
  assert.equal(result.user.passwordHash, undefined);
  assert.equal(result.user.username, payload.name);
  const duplicate = await call('/api/auth/signup', 'POST', { ...payload, username: ' test  LEARNER ', email: 'other@example.test', contactNumber: '9000000002' });
  assert.equal(duplicate.status, 409);
  assert.match((await duplicate.json()).message, /username is already taken/);
  cookie = signup.headers.get('set-cookie').split(';')[0];
  assert.match(signup.headers.get('set-cookie'), /HttpOnly/);
  assert.equal((await call('/api/auth/session')).status, 200);
  const publicProfile = await (await call('/api/users/' + result.user.id)).json();
  assert.equal(publicProfile.user.mbbsBatch, 2023);
  const paidProfile = await (await call('/api/users/paid-fixture')).json();
  assert.equal(paidProfile.user.hasPracticeAccess, true);
  for (const field of ['medicalCollege', 'contactNumber', 'mbbsBatch']) {
    assert.equal((await call('/api/profile', 'PATCH', { [field]: 'changed' })).status, 403);
  }
  const image = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII=';
  const duplicateProfile = await call('/api/profile', 'PATCH', { ...payload, name: 'paid learner' });
  assert.equal(duplicateProfile.status, 403);
  assert.match((await duplicateProfile.json()).message, /cannot be changed after signup/);
  const profile = await call('/api/profile', 'PATCH', { profileImageDataUrl: image });
  assert.equal(profile.status, 200);
  const imageUrl = (await profile.json()).user.profileImageUrl;
  assert.equal((await call(imageUrl)).status, 200);
  assert.equal((await fetch(address + imageUrl)).status, 401);
  t.diagnostic('Batch persistence, subscriber status, locked details and photo upload checks passed.');
  const emptyDashboard = await (await call('/api/dashboard')).json();
  assert.equal(emptyDashboard.stats.attempted, 0);
  assert.equal(emptyDashboard.stats.streak, 0);
  assert.equal(result.user.hasPracticeAccess, false);
  assert.equal((await call('/api/practice')).status, 200, 'Trial members can load the filtered catalog');
  const fmgeCatalogResponse = await call('/api/practice/fmge-tests');
  assert.equal(fmgeCatalogResponse.status, 200, 'Free members can enter FMGE Tests');
  const fmgeCatalog = await fmgeCatalogResponse.json();
  const freeGrand = fmgeCatalog.tests.find(test => test.id === 'fmge-grand-test-1');
  assert.equal(freeGrand.access, 'free');
  assert.equal(freeGrand.locked, false);
  assert.ok(fmgeCatalog.tests.filter(test => test.category === 'practice').every(test => test.locked));
  assert.equal((await call('/api/practice/fmge-tests/fmge-practice-1/start', 'POST', { startKey: 'free-http-start-123' })).status, 403);
  const freeRanks = await call('/api/practice/fmge-tests/fmge-grand-test-1/leaderboard');
  assert.equal(freeRanks.status, 200, 'Free leaderboard access reaches the scheduled rank gate');
  const waitingResponse = await call('/api/practice/fmge-tests/fmge-grand-test-1/waiting-room');
  assert.equal(waitingResponse.status, fmgeCatalog.serverNow < Date.parse(freeGrand.waitingRoomOpensAt) ? 403 : 200);
  assert.equal((await fetch(address + '/api/practice/fmge-tests')).status, 401, 'Sign-in is still required');
  for (const route of ['/short-notes.json', '/practice-question-bank.json', '/%73hort-notes.json']) assert.equal((await call(route)).status, 403);
  assert.equal((await call('/api/practice/attempts', 'POST', {})).status, 400, 'Trial attempts still require a valid question');
  assert.equal((await call('/api/viva/sessions', 'POST', {})).status, 403);
  const unpaidCookie = cookie; cookie = 'medicomm_session=' + paidToken;
  assert.equal((await call(`/uploads/${savedPage}`, 'GET', undefined, { Cookie: unpaidCookie })).status, 404);
  assert.equal((await (await call('/api/auth/session')).json()).user.hasPracticeAccess, true);
  assert.equal((await call('/short-notes.json')).headers.get('cache-control'), 'private, no-store');
  assert.equal((await call('/api/dashboard/goal', 'PATCH', { exam: 'Test exam', date: '2027-03-01', weeklyTarget: 150 })).status, 200);
  assert.equal((await call('/api/dashboard/goal', 'PATCH', { exam: 'Test exam', date: '2027-02-30', weeklyTarget: 150 })).status, 400);
  const bank = await (await call('/api/practice')).json();
  const subject = bank.subjects.find(subject => subject.questions.length);
  const question = subject.questions[0];
  const attempt = { id: 'http-attempt-001', subjectId: subject.id, questionId: question.id, mode: 'pyq', selectedAnswer: question.answer, durationSeconds: 90 };
  assert.equal((await call('/api/practice/attempts', 'POST', attempt)).status, 200);
  assert.equal((await call('/api/practice/attempts', 'POST', attempt)).status, 200);
  const dashboard = await (await call('/api/dashboard')).json();
  assert.equal(dashboard.stats.attempted, 1); assert.equal(dashboard.stats.correct, 1);
  assert.equal(dashboard.today.seconds, 90); assert.equal(dashboard.goal.exam, 'Test exam');
  assert.equal(dashboard.recent[0].questionId, question.id);
  const saved = JSON.parse(await readFile(path.join(directory, 'users.json'), 'utf8'));
  assert.equal(saved.users.length, 2);
  assert.equal(saved.users.find(item => item.email === payload.email).passwordIterations, 220000);
  cookie = unpaidCookie;
  assert.equal(JSON.stringify(saved).includes(cookie.split('=')[1]), false);
  assert.deepEqual(await (await call('/api/storage/status')).json(), { status: 'ready' });
  assert.equal((await call('/api/auth/logout', 'POST', {})).status, 200);
  assert.equal((await call('/api/auth/session')).status, 401);
  assert.equal((await call('/api/auth/login', 'POST', { email: payload.email, password: payload.password })).status, 200);
  // Malformed requests still consume the broad IP allowance, while account
  // protection is enforced separately before expensive password verification.
  const limited = { email: 'limited@example.test' };
  for (let i = 0; i < 30; i++) assert.equal((await call('/api/auth/login', 'POST', limited)).status, 400);
  const blocked = await call('/api/auth/login', 'POST', limited);
  assert.equal(blocked.status, 429);
  assert.ok(Number(blocked.headers.get('retry-after')) > 0);
  assert.equal((await call('/api/auth/login', 'POST', { email: 'other@example.test' })).status, 400);
});

test('production refuses startup without required configuration', { timeout: 30000 }, async t => {
  const child = spawn(process.execPath, ['server.mjs'], { cwd: new URL('..', import.meta.url), env: { ...process.env, NODE_ENV: 'production', SUPABASE_URL: '', APP_ORIGINS: '', SUPABASE_UPLOAD_BUCKET: '' }, stdio: 'ignore' });
  t.after(async () => { if (child.exitCode === null) { child.kill(); await once(child, 'exit'); } });
  const [code] = await once(child, 'exit');
  assert.notEqual(code, 0);
});

test('remote storage outages fail readiness and never acknowledge failed writes', { timeout: 60000 }, async t => {
  let outage = false;
  const remote = createServer((req, res) => {
    res.setHeader('Content-Type', 'application/json');
    if (outage) { res.writeHead(503); res.end('{}'); return; }
    if (req.url.startsWith('/storage/')) { res.end('{"public":false}'); return; }
    res.end(JSON.stringify([{ data: { users: [], sessions: {} }, revision: 0 }]));
  });
  remote.listen(0, '127.0.0.1'); await once(remote, 'listening');
  const directory = await mkdtemp(path.join(tmpdir(), 'medicomm-outage-'));
  const local = JSON.stringify({ users: [], sessions: {} });
  await writeFile(path.join(directory, 'users.json'), local);
  const child = spawn(process.execPath, ['server.mjs'], {
    cwd: new URL('..', import.meta.url),
    env: { ...process.env, NODE_ENV: 'production', RUNTIME_DATA_DIR: directory, PORT: '0', HOST: '127.0.0.1', SUPABASE_URL: `http://127.0.0.1:${remote.address().port}`, SUPABASE_SECRET_KEY: 'fake-test-key', SUPABASE_SERVICE_ROLE_KEY: '', SUPABASE_SERVICE_KEY: '', SUPABASE_UPLOAD_BUCKET: '', APP_ORIGINS: '', RENDER_EXTERNAL_URL: 'https://app.example' },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  t.after(async () => {
    if (child.exitCode === null) { child.kill(); await once(child, 'exit'); }
    remote.closeAllConnections(); await new Promise(resolve => remote.close(resolve));
    await rm(directory, { recursive: true, force: true });
  });
  const address = await new Promise((resolve, reject) => {
    let output = '';
    child.once('error', reject);
    child.once('exit', code => reject(new Error(`Server exited ${code}: ${output}`)));
    child.stderr.on('data', chunk => { output += chunk; });
    child.stdout.on('data', chunk => { output += chunk; const match = output.match(/listening on http:\/\/127.0.0.1:(\d+)/); if (match) resolve(`http://127.0.0.1:${match[1]}`); });
  });
  assert.equal((await fetch(address + '/health/ready')).status, 200);
  // Module scripts send Origin even on the same site. Public custom domains
  // must load the HTML's actual script, not receive a JSON origin rejection.
  const html = await (await fetch(address + '/')).text();
  const script = html.match(/<script[^>]+src="([^"]+)"/);
  assert.ok(script, 'built HTML includes a module script');
  for (const origin of ['https://medullaprep.com', 'https://www.medullaprep.com']) {
    const asset = await fetch(address + script[1], { headers: { Origin: origin } });
    assert.equal(asset.status, 200);
    assert.match(asset.headers.get('content-type'), /javascript/);
    assert.equal((await fetch(address + '/api/auth/session', { headers: { Origin: origin } })).status, 401);
  }
  assert.equal((await fetch(address + script[1], { headers: { Origin: 'https://untrusted.example' } })).status, 403);
  outage = true;
  assert.equal((await fetch(address + '/health/live')).status, 200);
  assert.equal((await fetch(address + '/health/ready')).status, 503);
  const signup = await fetch(address + '/api/auth/signup', { method: 'POST', headers: { 'Content-Type': 'application/json', Origin: 'https://app.example' }, body: JSON.stringify({ name: 'Test', email: 'test@example.test', password: 'long-test-password1!', medicalCollege: 'College', mbbsBatch: 2023, contactNumber: '9000000001' }) });
  assert.equal(signup.status, 503);
  assert.equal(signup.headers.get('set-cookie'), null);
  assert.equal(await readFile(path.join(directory, 'users.json'), 'utf8'), local);
});
