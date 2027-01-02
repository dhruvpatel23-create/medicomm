import test from "node:test";
import assert from "node:assert/strict";
import { createStateStore } from "../stateStore.mjs";
import { subscriptionDetails } from "../subscriptions.mjs";
import { tokenStatus } from "../tokens.mjs";
import { analyticsEventsData, practiceProgressData, recordPracticeAttempt } from "../dashboard.mjs";
import { createMobileAuthService } from "./services/mobileAuthService.mjs";
import { createMobileAuthController } from "./controllers/mobileAuthController.mjs";
import { createMobileLearningService } from "./services/mobileLearningService.mjs";
import { createMobileLearningController } from "./controllers/mobileLearningController.mjs";
import { createMobileCompeteService } from "./services/mobileCompeteService.mjs";
import { createMobileCompeteController } from "./controllers/mobileCompeteController.mjs";
import { createMobileSocialAccountService } from "./services/mobileSocialAccountService.mjs";
import { createMobileSocialAccountController } from "./controllers/mobileSocialAccountController.mjs";
import { createMobileReferenceService } from "./services/mobileReferenceService.mjs";
import { createMobileReferenceController } from "./controllers/mobileReferenceController.mjs";
import { createMobilePracticeService } from "./services/mobilePracticeService.mjs";
import { createMobilePracticeController } from "./controllers/mobilePracticeController.mjs";
import { encodeWsTextFrame, decodeWsFrames } from "./services/mobileRealtimeService.mjs";
import { createMobileRouter } from "./routes/mobileRouter.mjs";

const sampleBank = {
  years: [{ id: "first-year", subjectIds: ["anatomy"] }],
  subjects: [
    {
      id: "anatomy",
      title: "Anatomy",
      yearId: "first-year",
      questions: [
        {
          id: "tw-1",
          year: 2020,
          examId: "neet-pg-2020",
          source: "official",
          isNeetPg: true,
          chapterTitle: "Upper Limb",
          topicTitle: "Brachial Plexus",
          prompt: "Erb's point involves?",
          options: ["C5-C6", "C8-T1", "C7", "T1-T2"],
          answer: "C5-C6",
          answerIndex: 0,
          explanation: "C5 and C6 roots.",
        },
      ],
    },
  ],
};

const sampleShortNoteBank = {
  subjects: [
    {
      id: "anatomy",
      topics: [
        { id: "upper-limb", title: "Upper Limb", questions: [{ id: "sn-1", title: "Brachial plexus", type: "shortNote" }] },
      ],
    },
  ],
};

const sampleFmgeTests = {
  blueprint: { Anatomy: 17, Physiology: 17 },
  tests: [
    {
      id: "fmge-1",
      title: "FMGE Mock 1",
      category: "practice",
      access: "free",
      questions: [
        { id: "fq1", question: "Q1?", options: ["A", "B"], answerIndex: 0 },
        { id: "fq2", question: "Q2?", options: ["A", "B"], answerIndex: 1 },
      ],
    },
  ],
};

function makeFixture() {
  const store = createStateStore({
    initial: {
      users: [],
      sessions: {},
      paymentOrders: [],
      questions: [],
      practiceResults: [],
      communities: [],
      notifications: [],
      friendRequests: [],
      directMessages: [],
      shortNoteReviews: [],
    },
    revision: 0,
    persist: async () => {},
  });
  const writeDatabase = Object.assign((db) => store.write(db), {
    transact: (fn) => store.transact(fn),
  });
  const parseRequestBody = async (req) => req.body;
  const sendJson = (_res, status, body) => ({ status, body });

  const authService = createMobileAuthService({
    readDatabase: () => store.read(),
    writeDatabase,
    subscriptionDetails,
    tokenStatus,
    normalizeContactNumber: (v) => String(v ?? "").replace(/\D/g, ""),
  });
  const learningService = createMobileLearningService({
    readDatabase: () => store.read(),
    writeDatabase,
    readPracticeQuestionBank: () => sampleBank,
    buildPracticeLibrary: (raw) => raw,
    subscriptionDetails,
    tokenStatus,
    practiceProgressData,
    recordPracticeAttempt,
    shortNoteBank: sampleShortNoteBank,
    readFmgeTests: () => sampleFmgeTests,
    readNeetPgTests: () => ({ blueprint: {}, tests: [] }),
    runtimeDataDir: "",
  });
  const competeService = createMobileCompeteService({
    readDatabase: () => store.read(),
    writeDatabase,
    tokenStatus,
    getDuelQuestionPool: () => sampleBank.subjects[0].questions,
    pickDuelQuestions: (pool, count) => pool.slice(0, count),
    analyticsEventsData,
  });
  const socialAccountService = createMobileSocialAccountService({
    readDatabase: () => store.read(),
    writeDatabase,
    subscriptionDetails,
    tokenStatus,
  });
  const practiceService = createMobilePracticeService({
    readDatabase: () => store.read(),
    writeDatabase,
    readPracticeQuestionBank: () => sampleBank,
    buildPracticeLibrary: (raw) => raw,
    subscriptionDetails,
    tokenStatus,
    practiceProgressData,
    recordPracticeAttempt,
  });

  const router = createMobileRouter({
    authController: createMobileAuthController({ authService, parseRequestBody, sendJson }),
    practiceController: createMobilePracticeController({ practiceService, parseRequestBody, sendJson }),
    learningController: createMobileLearningController({ learningService, parseRequestBody, sendJson }),
    competeController: createMobileCompeteController({ competeService, parseRequestBody, sendJson }),
    socialAccountController: createMobileSocialAccountController({ socialAccountService, parseRequestBody, sendJson }),
    referenceController: createMobileReferenceController({
      referenceService: createMobileReferenceService({ readDatabase: () => store.read(), writeDatabase }),
      parseRequestBody,
      sendJson,
    }),
    sendJson,
  });

  return { store, router };
}

test("remaining mobile APIs: learning, tests, compete, analytics, leaderboard, social, account, and openapi", async () => {
  const { store, router } = makeFixture();
  const call = (method, path, body, token) =>
    router(
      { method, headers: token ? { authorization: `Bearer ${token}` } : {}, body },
      {},
      new URL(`http://localhost${path}`),
    );

  // Signup two users
  const u1 = await call("POST", "/api/mobile/v1/auth/signup", {
    username: "DocAlpha",
    email: "alpha@example.test",
    medicalCollege: "AIIMS Delhi",
    mbbsBatch: 2024,
    medicalState: "Delhi",
    contactNumber: "9876543211",
    password: "Password@123",
  });
  const u2 = await call("POST", "/api/mobile/v1/auth/signup", {
    username: "DocBeta",
    email: "beta@example.test",
    medicalCollege: "KEM Mumbai",
    mbbsBatch: 2024,
    medicalState: "Maharashtra",
    contactNumber: "9876543212",
    password: "Password@123",
  });
  const t1 = u1.body.token;
  const t2 = u2.body.token;

  // Topic-wise
  const ys = await call("GET", "/api/mobile/v1/topic-wise/years-subjects", null, t1);
  assert.equal(ys.body.years[0].subjects[0].questionCount, 1);
  const chs = await call("GET", "/api/mobile/v1/topic-wise/chapters?subjectId=anatomy", null, t1);
  assert.equal(chs.body.chapters.length, 1);
  const twQs = await call("GET", "/api/mobile/v1/topic-wise/questions?subjectId=anatomy", null, t1);
  assert.equal(twQs.body.items[0].correctIndex, 0);
  const twAtt = await call("POST", "/api/mobile/v1/topic-wise/attempts", {
    subjectId: "anatomy",
    answers: [{ questionId: "tw-1", selectedIndex: 0 }],
  }, t1);
  assert.equal(twAtt.body.score, 1);
  const twFlag = await call("POST", "/api/mobile/v1/topic-wise/questions/tw-1/flag", {}, t1);
  assert.equal(twFlag.body.flagged, true);

  // Custom modules
  const syl = await call("GET", "/api/mobile/v1/custom-modules/syllabus", null, t1);
  assert.equal(syl.body.subjects[0].totalQuestions, 1);
  const cmTest = await call("POST", "/api/mobile/v1/custom-modules/tests", { subjectIds: ["anatomy"], questionCount: 1 }, t1);
  assert.equal(cmTest.status, 201);
  const cmSub = await call("POST", `/api/mobile/v1/custom-modules/tests/${cmTest.body.testId}/submit`, {
    answers: [{ questionId: "tw-1", selectedIndex: 0 }],
    elapsedSeconds: 45,
  }, t1);
  assert.equal(cmSub.body.correctCount, 1);

  // Theory
  const thSubj = await call("GET", "/api/mobile/v1/theory/subjects", null, t1);
  assert.ok(thSubj.body.years.length >= 1);
  const ccCh = await call("GET", "/api/mobile/v1/theory/clinical-cases/chapters?subjectId=anatomy", null, t1);
  assert.equal(ccCh.body.chapters[0].questionCount, 1);
  const ccGen = await call("POST", "/api/mobile/v1/theory/clinical-cases/generate", { subjectId: "anatomy", privacyAccepted: true }, t1);
  assert.equal(ccGen.body.cases.length, 1);
  const snTopics = await call("GET", "/api/mobile/v1/theory/short-notes/topics?subjectId=anatomy", null, t1);
  assert.equal(snTopics.body.totalQuestions, 1);
  const snCreate = await call("POST", "/api/mobile/v1/theory/short-notes", { subjectId: "anatomy", questionText: "Describe axillary nerve", format: "SAQ" }, t1);
  assert.equal(snCreate.status, 201);
  const snSub = await call("POST", "/api/mobile/v1/theory/short-notes/questions/sn-1/submit", { answerText: "My answer", consentAccepted: true }, t1);
  assert.equal(snSub.body.isReviewed, true);
  const np = await call("POST", "/api/mobile/v1/theory/notepad/save", { promptId: "sn-1", strokes: [{ points: [] }] }, t1);
  assert.equal(np.body.strokeCount, 1);

  // Tests (FMGE)
  const tests = await call("GET", "/api/mobile/v1/tests?exam=fmge&type=practice", null, t1);
  assert.equal(tests.body.items.length, 1);
  const bp = await call("GET", "/api/mobile/v1/tests/blueprint?exam=fmge", null, t1);
  assert.equal(bp.body.subjects.length, 2);
  const started = await call("POST", "/api/mobile/v1/tests/fmge-1/start?exam=fmge", {}, t1);
  assert.equal(started.body.questions.length, 2);
  await call("PUT", "/api/mobile/v1/tests/fmge-1/save-exit", { currentPart: 1, remainingSeconds: 8000, selectedAnswers: [0] }, t1);
  await call("POST", "/api/mobile/v1/tests/fmge-1/submit-part", { part: 1, selectedAnswers: [0] }, t1);
  const p2 = await call("POST", "/api/mobile/v1/tests/fmge-1/submit-part", { part: 2, selectedAnswers: [1] }, t1);
  assert.equal(p2.body.totalScore, 2);
  assert.equal(p2.body.isPassed, true);
  const res = await call("GET", "/api/mobile/v1/tests/fmge-1/result?exam=fmge", null, t1);
  assert.equal(res.body.totalScore, 2);

  // Compete, Analytics, Leaderboard
  const cStats = await call("GET", "/api/mobile/v1/compete/stats", null, t1);
  assert.equal(cStats.body.globalRank, 1);
  const room = await call("POST", "/api/mobile/v1/compete/rooms", { subjects: ["anatomy"], questionCount: 5 }, t1);
  assert.equal(room.status, 201);
  const delRoom = await call("DELETE", `/api/mobile/v1/compete/rooms/${room.body.roomId}`, null, t1);
  assert.equal(delRoom.body.cancelled, true);
  const duelQs = await call("GET", "/api/mobile/v1/compete/practice-duel/questions?count=5", null, t1);
  assert.equal(duelQs.body.items.length, 1);
  const duelSub = await call("POST", "/api/mobile/v1/compete/practice-duel/submit", { answers: [], userScore: 4, botScore: 2 }, t1);
  assert.equal(duelSub.body.won, true);

  const analytics = await call("GET", "/api/mobile/v1/analytics/overview?period=30d", null, t1);
  assert.equal(analytics.body.questionsSolved, 1);
  const lb = await call("GET", "/api/mobile/v1/leaderboard?scope=national", null, t1);
  assert.equal(lb.body.totalLearners, 2);
  const lbFilters = await call("GET", "/api/mobile/v1/leaderboard/filters", null, t1);
  assert.ok(lbFilters.body.stateList.includes("Delhi"));

  // Community, Friends, Chat
  const comm = await call("POST", "/api/mobile/v1/communities", { title: "Anatomy Club", topic: "Anatomy" }, t1);
  assert.equal(comm.status, 201);
  const joined = await call("POST", `/api/mobile/v1/communities/${comm.body.id}/join`, {}, t2);
  assert.equal(joined.body.joined, true);
  const cMsg = await call("POST", `/api/mobile/v1/chats/communities/${comm.body.id}/messages`, { type: "text", text: "Hello!" }, t1);
  assert.equal(cMsg.status, 201);

  const search = await call("GET", "/api/mobile/v1/users/search?q=Beta", null, t1);
  assert.equal(search.body.items.length, 1);
  await call("POST", "/api/mobile/v1/friends/add", { userId: u2.body.userId }, t1);
  const reqs = await call("GET", "/api/mobile/v1/friends/requests", null, t2);
  assert.equal(reqs.body.count, 1);
  await call("POST", `/api/mobile/v1/friends/requests/${u1.body.userId}/accept`, {}, t2);
  const dm = await call("POST", `/api/mobile/v1/chats/friends/${u2.body.userId}/messages`, { type: "text", text: "Hi Beta" }, t1);
  assert.equal(dm.status, 201);
  const dmList = await call("GET", `/api/mobile/v1/chats/friends/${u1.body.userId}/messages`, null, t2);
  assert.equal(dmList.body.items.length, 1);

  // Profile, More Summary, Notifications, Subscriptions
  await store.transact((db) => {
    db.notifications.push({ id: "notif-1", userId: u1.body.userId, title: "Welcome", type: "updates" });
  });
  const prof = await call("GET", "/api/mobile/v1/user/profile", null, t1);
  assert.equal(prof.body.userId, u1.body.userId);
  const profUpd = await call("PUT", "/api/mobile/v1/user/profile", { name: "Dr Alpha Updated" }, t1);
  assert.equal(profUpd.body.name, "Dr Alpha Updated");
  const summary = await call("GET", "/api/mobile/v1/user/summary", null, t1);
  assert.equal(summary.body.nationalRank, 1);
  const notifs = await call("GET", "/api/mobile/v1/notifications?type=all", null, t1);
  assert.equal(notifs.body.unreadCount, 1);
  const readN = await call("PUT", "/api/mobile/v1/notifications/notif-1/read", null, t1);
  assert.equal(readN.body.isUnread, false);

  const plans = await call("GET", "/api/mobile/v1/subscriptions/plans", null, t1);
  assert.equal(plans.body.plans.length, 3);
  const coupon = await call("POST", "/api/mobile/v1/subscriptions/validate-coupon", { code: "MEDULLA20", planId: "ultra" }, t1);
  assert.equal(coupon.body.valid, true);
  assert.equal(coupon.body.discountPercent, 20);
  const checkout = await call("POST", "/api/mobile/v1/subscriptions/checkout", { planId: "ultra" }, t1);
  assert.equal(checkout.body.planId, "ultra");
  assert.equal(checkout.body.status, "created");
  const verified = await call("POST", "/api/mobile/v1/subscriptions/verify", { orderId: checkout.body.orderId, paymentId: "pay_123" }, t1);
  assert.equal(verified.body.verified, true);
  assert.equal(verified.body.hasPracticeAccess, true);
  const topup = await call("POST", "/api/mobile/v1/tokens/topup", { packId: "pack_50" }, t1);
  assert.equal(topup.body.added, 50);

  // Auth metadata, OAuth, Push device token
  const meta = await call("GET", "/api/mobile/v1/auth/metadata", null, null);
  assert.ok(meta.body.batches.length > 0 && meta.body.states.includes("Delhi"));
  const oauthRes = await call("POST", "/api/mobile/v1/auth/oauth", { provider: "google", idToken: "tok_abc", email: "oauth@example.test", name: "OAuth Doc" }, null);
  assert.ok(oauthRes.body.token && oauthRes.body.isNewUser);
  const devTok = await call("POST", "/api/mobile/v1/notifications/device-token", { fcmToken: "fcm_xyz", platform: "android" }, t1);
  assert.equal(devTok.body.registered, true);

  // Practice gap endpoints (subject years, question detail, flag)
  const subjYears = await call("GET", "/api/mobile/v1/practice/subjects/anatomy/years?mode=pyq", null, t1);
  assert.equal(subjYears.body.years[0].year, 2020);
  const qDetail = await call("GET", "/api/mobile/v1/practice/questions/tw-1?mode=pyq&subjectId=anatomy", null, t1);
  assert.equal(qDetail.body.answerIndex, 0);
  const qFlag = await call("POST", "/api/mobile/v1/practice/questions/tw-1/flag", { active: true }, t1);
  assert.equal(qFlag.body.flagged, true);

  // Theory & Test gaps (list custom short notes, star, detail, pdf, test leaderboard)
  const customNotes = await call("GET", "/api/mobile/v1/theory/short-notes?subjectId=anatomy", null, t1);
  assert.equal(customNotes.body.total, 1);
  const snStar = await call("POST", "/api/mobile/v1/theory/short-notes/questions/sn-1/star", {}, t1);
  assert.equal(snStar.body.isStarred, true);
  const snDet = await call("GET", "/api/mobile/v1/theory/short-notes/questions/sn-1", null, t1);
  assert.equal(snDet.body.id, "sn-1");
  const snPdf = await call("GET", "/api/mobile/v1/theory/short-notes/questions/sn-1/pdf", null, t1);
  assert.equal(snPdf.body.questionId, "sn-1");
  const testLb = await call("GET", "/api/mobile/v1/tests/fmge-1/leaderboard", null, t1);
  assert.equal(testLb.body.items[0].rank, 1);

  // Live Duel Room Join + Answer + Leave Community + Clear Chat
  const liveRoom = await call("POST", "/api/mobile/v1/compete/rooms", { subjects: ["anatomy"], questionCount: 5 }, t1);
  const joinedRoom = await call("POST", `/api/mobile/v1/compete/rooms/${liveRoom.body.roomId}/join`, {}, t2);
  assert.ok(joinedRoom.body.duelId);
  const duelState = await call("GET", `/api/mobile/v1/compete/duels/${joinedRoom.body.duelId}`, null, t1);
  assert.equal(duelState.body.status, "active");
  const duelAns = await call("POST", `/api/mobile/v1/compete/duels/${joinedRoom.body.duelId}/answer`, { questionId: "tw-1", selectedIndex: 0 }, t1);
  assert.equal(duelAns.body.correct, true);
  const leaveComm = await call("POST", `/api/mobile/v1/communities/${comm.body.id}/leave`, {}, t2);
  assert.equal(leaveComm.body.joined, false);
  const clearedDm = await call("DELETE", `/api/mobile/v1/chats/friends/${u2.body.userId}/messages`, null, t1);
  assert.equal(clearedDm.body.cleared, true);

  // Reference APIs (countries, states, cities, batches) + Flutter register alias
  const refCountries = await call("GET", "/api/mobile/v1/reference/countries?search=India", null, null);
  assert.ok(refCountries.body.items.some((c) => c.code === "IN"));
  const refStates = await call("GET", "/api/mobile/v1/reference/states?country=IN&search=Guj", null, null);
  assert.equal(refStates.body.items[0].name, "Gujarat");
  const refCities = await call("GET", "/api/mobile/v1/reference/cities?state=Gujarat&search=Ahmed", null, null);
  assert.equal(refCities.body.items[0].name, "Ahmedabad");
  const refBatches = await call("GET", "/api/mobile/v1/reference/batches", null, null);
  assert.ok(refBatches.body.items.some((b) => b.year === 2022 && b.label === "2022 Batch"));

  // Add custom country, state, and city into DB and verify retrieval
  const addedCountry = await call("POST", "/api/mobile/v1/reference/countries", { code: "ZZ", name: "Zedland" }, null);
  assert.equal(addedCountry.status, 201);
  assert.equal(addedCountry.body.created, true);
  const addedState = await call("POST", "/api/mobile/v1/reference/states", { countryCode: "ZZ", name: "North Zed" }, null);
  assert.equal(addedState.status, 201);
  const addedCity = await call("POST", "/api/mobile/v1/reference/cities", { countryCode: "ZZ", state: "North Zed", name: "Zed City" }, null);
  assert.equal(addedCity.status, 201);
  const fetchCustomCity = await call("GET", "/api/mobile/v1/reference/cities?country=ZZ&state=North+Zed", null, null);
  assert.equal(fetchCustomCity.body.items[0].name, "Zed City");

  const regAlias = await call("POST", "/api/mobile/v1/auth/register", {
    username: "FlutterDoc",
    email: "flutterdoc@example.test",
    batch: "2022 Batch",
    phone: "9876543255",
    state: "Gujarat",
    city: "Ahmedabad",
    country: "IN",
    password: "Password@123",
  });
  assert.equal(regAlias.status, 201);
  assert.ok(regAlias.body.token && regAlias.body.userId);

  // WebSocket frame codec round-trip
  const frame = encodeWsTextFrame(JSON.stringify({ event: "ping" }));
  const decoded = decodeWsFrames(frame);
  assert.equal(decoded[0].opcode, 0x01);
  assert.equal(JSON.parse(decoded[0].text).event, "ping");

  // OpenAPI spec verifies full response schemas exist for all routes
  const spec = await call("GET", "/api/mobile/v1/openapi.json", null, null);
  assert.equal(spec.status, 200);
  const paths = Object.keys(spec.body.paths);
  assert.ok(paths.length >= 60, `Expected >=60 documented paths, got ${paths.length}`);
  for (const p of paths) {
    for (const [method, op] of Object.entries(spec.body.paths[p])) {
      const okResp = op.responses["200"] || op.responses["201"];
      assert.ok(okResp?.content?.["application/json"]?.schema, `Missing response schema on ${method.toUpperCase()} ${p}`);
    }
  }
});
