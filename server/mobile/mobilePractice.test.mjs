import test from "node:test";
import assert from "node:assert/strict";
import { createStateStore } from "../stateStore.mjs";
import { subscriptionDetails } from "../subscriptions.mjs";
import { tokenStatus } from "../tokens.mjs";
import { practiceProgressData, recordPracticeAttempt } from "../dashboard.mjs";
import { createMobileAuthService } from "./services/mobileAuthService.mjs";
import { createMobileAuthController } from "./controllers/mobileAuthController.mjs";
import { createMobilePracticeService } from "./services/mobilePracticeService.mjs";
import { createMobilePracticeController } from "./controllers/mobilePracticeController.mjs";
import { createMobileRouter } from "./routes/mobileRouter.mjs";

const rawPracticeBank = {
  subjects: [
    {
      id: "anatomy",
      title: "Anatomy",
      yearId: "first-year",
      questions: [
        {
          id: "anat-1",
          year: 2020,
          examId: "neet-pg-2020",
          source: "official",
          topic: "Upper Limb",
          prompt: "Which nerve is injured in wrist drop?",
          options: ["Median", "Radial", "Ulnar", "Axillary"],
          answer: "Radial",
          answerIndex: 1,
          explanation: "Radial nerve supplies wrist extensors.",
        },
        {
          id: "anat-2",
          year: 2023,
          topic: "Thorax",
          prompt: "Second anatomy question",
          options: ["A", "B", "C", "D"],
          answer: "A",
          answerIndex: 0,
          explanation: "Anatomy explanation",
        },
      ],
    },
    {
      id: "pathology",
      title: "Pathology",
      questions: [
        {
          id: "path-1",
          year: 2024,
          topic: "Inflammation",
          prompt: "Locked premium question stem",
          options: ["A", "B", "C", "D"],
          answer: "A",
          answerIndex: 0,
          explanation: "Secret explanation",
        },
      ],
    },
  ],
  aiSubjects: [],
  fmgeSessions: [],
  usmleSubjects: [],
  usmleModules: [],
};

function makeFixture() {
  const store = createStateStore({
    initial: {
      users: [],
      sessions: {},
      paymentOrders: [],
      questions: [],
      practiceResults: [],
    },
    revision: 0,
    persist: async () => {},
  });
  const writeDatabase = Object.assign((db) => store.write(db), {
    transact: (fn) => store.transact(fn),
  });
  const authService = createMobileAuthService({
    readDatabase: () => store.read(),
    writeDatabase,
    subscriptionDetails,
    tokenStatus,
    normalizeContactNumber: (value) => String(value ?? "").replace(/\D/g, ""),
  });
  const authController = createMobileAuthController({
    authService,
    parseRequestBody: async (req) => req.body,
    sendJson: (_res, status, body) => ({ status, body }),
  });
  const practiceService = createMobilePracticeService({
    readDatabase: () => store.read(),
    writeDatabase,
    readPracticeQuestionBank: () => rawPracticeBank,
    buildPracticeLibrary: (raw) => raw,
    subscriptionDetails,
    tokenStatus,
    practiceProgressData,
    recordPracticeAttempt,
  });
  const practiceController = createMobilePracticeController({
    practiceService,
    parseRequestBody: async (req) => req.body,
    sendJson: (_res, status, body) => ({ status, body }),
  });
  const router = createMobileRouter({
    authController,
    practiceController,
    sendJson: (_res, status, body) => ({ status, body }),
  });
  return { store, router };
}

const validSignup = {
  username: "DrPractice",
  email: "practice@example.test",
  medicalCollege: "AIIMS New Delhi, Delhi",
  mbbsBatch: 2024,
  medicalState: "Delhi",
  contactNumber: "9876543288",
  password: "Password@123",
};

test("mobile practice endpoints: overview, subjects, questions, attempts, bookmarks, and openapi", async () => {
  const { router } = makeFixture();

  // Unauthenticated -> 401
  await assert.rejects(
    router({ method: "GET", headers: {} }, {}, new URL("http://localhost/api/mobile/v1/practice/overview")),
    (err) => err.status === 401,
  );

  // Signup
  const signedUp = await router(
    { method: "POST", headers: {}, body: validSignup },
    {},
    new URL("http://localhost/api/mobile/v1/auth/signup"),
  );
  const token = signedUp.body.token;
  const authHeaders = { authorization: `Bearer ${token}` };

  // Invalid mode -> 400
  await assert.rejects(
    router({ method: "GET", headers: authHeaders }, {}, new URL("http://localhost/api/mobile/v1/practice/subjects?mode=invalid")),
    (err) => err.status === 400,
  );

  // Subjects pagination & search
  const subjects = await router(
    { method: "GET", headers: authHeaders },
    {},
    new URL("http://localhost/api/mobile/v1/practice/subjects?mode=pyq&search=anat&limit=10&offset=0"),
  );
  assert.equal(subjects.status, 200);
  assert.equal(subjects.body.total, 1);
  assert.equal(subjects.body.items[0].id, "anatomy");
  assert.equal(subjects.body.items[0].questionCount, 2);

  // Questions list: respects locked redaction
  const qs = await router(
    { method: "GET", headers: authHeaders },
    {},
    new URL("http://localhost/api/mobile/v1/practice/questions?mode=pyq&subjectId=anatomy"),
  );
  assert.equal(qs.status, 200);
  const unlocked = qs.body.items.find((q) => q.id === "anat-1");
  assert.equal(unlocked.locked, false);
  assert.equal(unlocked.answerIndex, 1);

  const lockedQs = await router(
    { method: "GET", headers: authHeaders },
    {},
    new URL("http://localhost/api/mobile/v1/practice/questions?mode=pyq&subjectId=pathology"),
  );
  assert.equal(lockedQs.status, 200);
  const locked = lockedQs.body.items.find((q) => q.id === "path-1");
  assert.equal(locked.locked, true);
  assert.equal(locked.options, undefined);
  assert.equal(locked.explanation, undefined);

  // Submit attempt (minimal keys, no full user object)
  const attemptRes = await router(
    {
      method: "POST",
      headers: authHeaders,
      body: { mode: "pyq", subjectId: "anatomy", questionId: "anat-1", selectedIndex: 1 },
    },
    {},
    new URL("http://localhost/api/mobile/v1/practice/attempt"),
  );
  assert.equal(attemptRes.status, 200);
  assert.equal(attemptRes.body.user, undefined);
  assert.equal(attemptRes.body.attempt.correct, true);
  assert.equal(attemptRes.body.attempt.questionId, "anat-1");

  // Overview reflects attempt & continueSubject
  const overview = await router(
    { method: "GET", headers: authHeaders },
    {},
    new URL("http://localhost/api/mobile/v1/practice/overview"),
  );
  assert.equal(overview.status, 200);
  assert.equal(overview.body.stats.attemptedCount, 1);
  assert.equal(overview.body.stats.correctCount, 1);
  assert.equal(overview.body.continueSubject.subjectId, "anatomy");

  // Bookmark save & list & remove
  const saveBm = await router(
    {
      method: "POST",
      headers: authHeaders,
      body: { mode: "pyq", subjectId: "anatomy", questionId: "anat-1", saved: true },
    },
    {},
    new URL("http://localhost/api/mobile/v1/practice/bookmarks"),
  );
  assert.equal(saveBm.status, 200);
  assert.equal(saveBm.body.saved, true);
  assert.equal(saveBm.body.totalBookmarks, 1);

  const listBm = await router(
    { method: "GET", headers: authHeaders },
    {},
    new URL("http://localhost/api/mobile/v1/practice/bookmarks?mode=pyq"),
  );
  assert.equal(listBm.status, 200);
  assert.equal(listBm.body.total, 1);
  assert.equal(listBm.body.items[0].questionId, "anat-1");

  const removeBm = await router(
    {
      method: "POST",
      headers: authHeaders,
      body: { mode: "pyq", subjectId: "anatomy", questionId: "anat-1", saved: false },
    },
    {},
    new URL("http://localhost/api/mobile/v1/practice/bookmarks"),
  );
  assert.equal(removeBm.status, 200);
  assert.equal(removeBm.body.saved, false);
  assert.equal(removeBm.body.totalBookmarks, 0);

  // OpenAPI spec contains practice paths
  const specRes = await router(
    { method: "GET", headers: {} },
    {},
    new URL("http://localhost/api/mobile/v1/openapi.json"),
  );
  assert.ok(specRes.body.paths["/api/mobile/v1/practice/overview"]);
  assert.ok(specRes.body.paths["/api/mobile/v1/practice/subjects"]);
  assert.ok(specRes.body.paths["/api/mobile/v1/practice/questions"]);
  assert.ok(specRes.body.paths["/api/mobile/v1/practice/attempt"]);
  assert.ok(specRes.body.paths["/api/mobile/v1/practice/bookmarks"]);
});
