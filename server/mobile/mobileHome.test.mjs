import test from "node:test";
import assert from "node:assert/strict";
import { createStateStore } from "../stateStore.mjs";
import { subscriptionDetails } from "../subscriptions.mjs";
import { tokenStatus } from "../tokens.mjs";
import { HOME_PROMOTION } from "../promotions.mjs";
import { createMobileAuthService } from "./services/mobileAuthService.mjs";
import { createMobileAuthController } from "./controllers/mobileAuthController.mjs";
import { createMobileHomeService } from "./services/mobileHomeService.mjs";
import { createMobileHomeController } from "./controllers/mobileHomeController.mjs";
import { createMobileRouter } from "./routes/mobileRouter.mjs";

const sampleShortNoteBank = {
  subjects: [
    {
      id: "anatomy",
      topics: [
        {
          questions: [{ id: "anat-q1" }, { id: "anat-q2" }],
        },
      ],
    },
    {
      id: "physiology",
      topics: [
        {
          questions: [{ id: "phys-q1" }],
        },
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
      communities: [{ id: "c1" }, { id: "c2" }],
      notifications: [
        { id: "n1", userId: "pending", read: false },
      ],
      shortNoteReviews: [],
      promotionRegistrations: [],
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
  const activePromotion = {
    ...HOME_PROMOTION,
    enabled: true,
    latestStartAt: "2099-01-01T00:00:00.000Z",
  };
  const homeService = createMobileHomeService({
    readDatabase: () => store.read(),
    writeDatabase,
    tokenStatus,
    getPracticeQuestionCount: () => 420,
    shortNoteBank: sampleShortNoteBank,
    promotion: activePromotion,
    now: () => Date.parse("2026-01-01T00:00:00.000Z"),
  });
  const homeController = createMobileHomeController({
    homeService,
    sendJson: (_res, status, body) => ({ status, body }),
  });
  const router = createMobileRouter({
    authController,
    homeController,
    sendJson: (_res, status, body) => ({ status, body }),
  });
  return { store, router };
}

const validSignup = {
  username: "DrHomeTest",
  email: "hometest@example.test",
  medicalCollege: "AIIMS New Delhi, Delhi",
  mbbsBatch: 2024,
  medicalState: "Delhi",
  contactNumber: "9876543299",
  password: "Password@123",
};

test("mobile home endpoints return minimal keys, subject stats, grand test registration, and docs", async () => {
  const { store, router } = makeFixture();

  // Unauthenticated GET /home -> 401
  await assert.rejects(
    router({ method: "GET", headers: {} }, {}, new URL("http://localhost/api/mobile/v1/home")),
    (err) => err.status === 401,
  );

  // Unauthenticated POST /home/grand-test/register -> 401
  await assert.rejects(
    router({ method: "POST", headers: {} }, {}, new URL("http://localhost/api/mobile/v1/home/grand-test/register")),
    (err) => err.status === 401,
  );

  // Signup to obtain Bearer token
  const signedUp = await router(
    { method: "POST", headers: {}, body: validSignup },
    {},
    new URL("http://localhost/api/mobile/v1/auth/signup"),
  );
  const token = signedUp.body.token;
  const userId = signedUp.body.userId;

  // Seed one unread notification and one reviewed short-note question for this user
  await store.transact((db) => {
    db.notifications.push({ id: "n2", userId, read: false });
    db.notifications.push({ id: "n3", userId, read: true });
    db.shortNoteReviews.push({ id: "r1", userId, questionId: "anat-q1" });
  });

  // GET /home
  const home = await router(
    { method: "GET", headers: { authorization: `Bearer ${token}` } },
    {},
    new URL("http://localhost/api/mobile/v1/home"),
  );
  assert.equal(home.status, 200);
  assert.equal(home.body.userId, userId);
  assert.equal(home.body.user, undefined);
  assert.equal(home.body.unreadNotificationsCount, 1);
  assert.deepEqual(home.body.stats, { mcqCount: 420, communitiesCount: 2 });
  assert.ok(home.body.tokens && typeof home.body.tokens.remaining === "number" && typeof home.body.tokens.allowance === "number");
  assert.equal(home.body.grandTest.id, HOME_PROMOTION.id);
  assert.equal(home.body.grandTest.registered, false);

  // GET /home/university-subjects returns exact 4 fields per subject in UI order
  const allSubjects = await router(
    { method: "GET", headers: { authorization: `Bearer ${token}`, host: "medullaprep.com" } },
    {},
    new URL("http://localhost/api/mobile/v1/home/university-subjects"),
  );
  assert.equal(allSubjects.status, 200);
  assert.equal(allSubjects.body.status, true);
  assert.equal(allSubjects.body.message, "University subjects fetched successfully");
  assert.equal(allSubjects.body.data.length, 19);
  assert.deepEqual(Object.keys(allSubjects.body.data[0]), ["id", "name", "image", "bg_color"]);
  assert.equal(allSubjects.body.data[0].id, 1);
  assert.equal(allSubjects.body.data[0].name, "Anatomy");
  assert.equal(allSubjects.body.data[0].image, "https://medullaprep.com/icons/subjects/anatomy.svg");

  const anatSearch = await router(
    { method: "GET", headers: { authorization: `Bearer ${token}`, host: "medullaprep.com" } },
    {},
    new URL("http://localhost/api/mobile/v1/home/university-subjects?search=anat"),
  );
  assert.equal(anatSearch.status, 200);
  assert.deepEqual(anatSearch.body.data, [
    {
      id: 1,
      name: "Anatomy",
      image: "https://medullaprep.com/icons/subjects/anatomy.svg",
      bg_color: "#E7F2FF",
    },
  ]);

  // POST /home/grand-test/register (idempotent)
  const reg1 = await router(
    { method: "POST", headers: { authorization: `Bearer ${token}` } },
    {},
    new URL("http://localhost/api/mobile/v1/home/grand-test/register"),
  );
  assert.equal(reg1.status, 200);
  assert.equal(reg1.body.registered, true);
  assert.equal(reg1.body.promotionId, HOME_PROMOTION.id);

  const reg2 = await router(
    { method: "POST", headers: { authorization: `Bearer ${token}` } },
    {},
    new URL("http://localhost/api/mobile/v1/home/grand-test/register"),
  );
  assert.equal(reg2.status, 200);
  assert.equal(reg2.body.registeredAt, reg1.body.registeredAt);

  // GET /home now reflects registered: true
  const homeAfter = await router(
    { method: "GET", headers: { authorization: `Bearer ${token}` } },
    {},
    new URL("http://localhost/api/mobile/v1/home"),
  );
  assert.equal(homeAfter.body.grandTest.registered, true);

  // GET /openapi.json
  const specRes = await router(
    { method: "GET", headers: {} },
    {},
    new URL("http://localhost/api/mobile/v1/openapi.json"),
  );
  assert.equal(specRes.status, 200);
  assert.equal(specRes.body.openapi, "3.0.3");
  assert.ok(specRes.body.paths["/api/mobile/v1/home"]);
  assert.ok(specRes.body.paths["/api/mobile/v1/home/university-subjects"]);
  assert.ok(specRes.body.paths["/api/mobile/v1/home/grand-test/register"]);
  assert.ok(specRes.body.paths["/api/mobile/v1/auth/login"]);

  // GET /docs
  const docsRes = await router(
    { method: "GET", headers: {} },
    {},
    new URL("http://localhost/api/mobile/v1/docs"),
  );
  assert.equal(docsRes.status, 200);
  assert.match(docsRes.html, /SwaggerUIBundle/);
  assert.match(docsRes.html, /\/api\/mobile\/v1\/openapi\.json/);
});
