import test from "node:test";
import assert from "node:assert/strict";
import { Readable } from "node:stream";
import { createStateStore } from "../stateStore.mjs";
import { parseMultipartFormData, bufferToImageDataUrl } from "./middleware/multipartParser.mjs";
import { subscriptionDetails } from "../subscriptions.mjs";
import { tokenStatus } from "../tokens.mjs";
import { createMobileAuthService } from "./services/mobileAuthService.mjs";
import { createMobileAuthController } from "./controllers/mobileAuthController.mjs";
import { createMobileRouter } from "./routes/mobileRouter.mjs";

function makeFixture() {
  const store = createStateStore({
    initial: { users: [], sessions: {}, paymentOrders: [] },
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
  const router = createMobileRouter({
    authController,
    sendJson: (_res, status, body) => ({ status, body }),
  });
  return { store, router };
}

const validSignup = {
  username: "DrSudhir",
  email: "sudhir@example.test",
  medicalCollege: "AIIMS New Delhi, Delhi",
  mbbsBatch: 2024,
  medicalState: "Delhi",
  contactNumber: "9876543210",
  password: "Password@123",
};

test("mobile auth signup, session, login, logout, and deleteAccount lifecycle", async () => {
  const { router } = makeFixture();

  // Signup
  const signedUp = await router(
    { method: "POST", headers: {}, body: validSignup },
    {},
    new URL("http://localhost/api/mobile/v1/auth/signup"),
  );
  assert.equal(signedUp.status, 201);
  assert.match(signedUp.body.token, /^[a-f0-9]{64}$/);
  assert.ok(signedUp.body.userId);
  assert.equal(signedUp.body.user, undefined);
  assert.equal(signedUp.body.hasPracticeAccess, false);

  // Duplicate email rejected with 409
  await assert.rejects(
    router(
      { method: "POST", headers: {}, body: { ...validSignup, username: "OtherDoc", contactNumber: "9876543211" } },
      {},
      new URL("http://localhost/api/mobile/v1/auth/signup"),
    ),
    (err) => err.status === 409,
  );

  // Session via Bearer token (minimal keys only)
  const session = await router(
    { method: "GET", headers: { authorization: `Bearer ${signedUp.body.token}` } },
    {},
    new URL("http://localhost/api/mobile/v1/auth/session"),
  );
  assert.equal(session.status, 200);
  assert.equal(session.body.authenticated, true);
  assert.equal(session.body.userId, signedUp.body.userId);
  assert.equal(session.body.user, undefined);

  // Login issues a fresh Bearer token
  const loggedIn = await router(
    { method: "POST", headers: {}, body: { email: "SUDHIR@example.test", password: "Password@123" } },
    {},
    new URL("http://localhost/api/mobile/v1/auth/login"),
  );
  assert.equal(loggedIn.status, 200);
  assert.match(loggedIn.body.token, /^[a-f0-9]{64}$/);
  assert.equal(loggedIn.body.userId, signedUp.body.userId);
  assert.equal(loggedIn.body.user, undefined);

  // Wrong password fails with 401
  await assert.rejects(
    router(
      { method: "POST", headers: {}, body: { email: "sudhir@example.test", password: "Wrong@123" } },
      {},
      new URL("http://localhost/api/mobile/v1/auth/login"),
    ),
    (err) => err.status === 401,
  );

  // Logout revokes only that token
  const loggedOut = await router(
    { method: "POST", headers: { authorization: `Bearer ${loggedIn.body.token}` } },
    {},
    new URL("http://localhost/api/mobile/v1/auth/logout"),
  );
  assert.equal(loggedOut.status, 200);
  await assert.rejects(
    router(
      { method: "GET", headers: { authorization: `Bearer ${loggedIn.body.token}` } },
      {},
      new URL("http://localhost/api/mobile/v1/auth/session"),
    ),
    (err) => err.status === 401,
  );

  // Delete account removes user and revokes remaining tokens
  const deleted = await router(
    { method: "DELETE", headers: { authorization: `Bearer ${signedUp.body.token}` } },
    {},
    new URL("http://localhost/api/mobile/v1/auth/account"),
  );
  assert.equal(deleted.status, 200);
  await assert.rejects(
    router(
      { method: "GET", headers: { authorization: `Bearer ${signedUp.body.token}` } },
      {},
      new URL("http://localhost/api/mobile/v1/auth/session"),
    ),
    (err) => err.status === 401,
  );
});

test("mobile auth rejects invalid payloads with 400", async () => {
  const { router } = makeFixture();
  await assert.rejects(
    router(
      { method: "POST", headers: {}, body: { email: "bad-email", password: "" } },
      {},
      new URL("http://localhost/api/mobile/v1/auth/login"),
    ),
    (err) => err.status === 400,
  );
  await assert.rejects(
    router(
      { method: "POST", headers: {}, body: { ...validSignup, password: "weak" } },
      {},
      new URL("http://localhost/api/mobile/v1/auth/signup"),
    ),
    (err) => err.status === 400,
  );
});

test("mobile auth signup parses multipart/form-data with PNG image", async () => {
  const { router } = makeFixture();
  const boundary = "----MedullaTestBoundary123";
  const pngBytes = Buffer.from(
    "89504e470d0a1a0a0000000d49484452000000010000000108060000001f15c4890000000a49444154789c63000100000500010d0a2db40000000049454e44ae426082",
    "hex",
  );
  const fields = [
    ["username", "DrMultipart"],
    ["email", "multipart@example.test"],
    ["batch", "2022 Batch"],
    ["phone", "9876543266"],
    ["state", "Gujarat"],
    ["city", "Ahmedabad"],
    ["country", "IN"],
    ["password", "Password@123"],
  ];
  const parts = fields.map(([k, v]) => Buffer.from(
    `--${boundary}\r\nContent-Disposition: form-data; name="${k}"\r\n\r\n${v}\r\n`,
  ));
  parts.push(
    Buffer.from(`--${boundary}\r\nContent-Disposition: form-data; name="image"; filename="avatar.png"\r\nContent-Type: image/png\r\n\r\n`),
    pngBytes,
    Buffer.from(`\r\n--${boundary}--\r\n`),
  );
  const rawBody = Buffer.concat(parts);
  const req = Readable.from([rawBody]);
  req.headers = { "content-type": `multipart/form-data; boundary=${boundary}` };

  const parsed = await parseMultipartFormData(req);
  assert.equal(parsed.files.length, 1);
  const imageDataUrl = bufferToImageDataUrl(parsed.files[0].buffer);
  assert.match(imageDataUrl, /^data:image\/png;base64,/);

  const res = await router(
    { method: "POST", headers: {}, body: { ...parsed.fields, imageDataUrl } },
    {},
    new URL("http://localhost/api/mobile/v1/auth/register"),
  );
  assert.equal(res.status, 201);
  assert.match(res.body.profileImageUrl, /^\/uploads\//);
});

test("mobile auth handles optional social_login_type and social_login_token on register and login", async () => {
  const { store, router } = makeFixture();
  const reg = await router(
    {
      method: "POST",
      headers: {},
      body: {
        username: "SocialDoc",
        email: "social@example.test",
        batch: "2023 Batch",
        phone: "9876543277",
        state: "Delhi",
        social_login_type: "google",
        social_login_token: "gtok_123456",
      },
    },
    {},
    new URL("http://localhost/api/mobile/v1/auth/register"),
  );
  assert.equal(reg.status, 201);
  assert.equal(reg.body.socialLoginType, "google");

  const savedUser = store.read().users.find((u) => u.id === reg.body.userId);
  assert.equal(savedUser.socialLoginType, "google");
  assert.equal(savedUser.socialLoginToken, "gtok_123456");

  // Login using social_login_type + social_login_token
  const loggedIn = await router(
    {
      method: "POST",
      headers: {},
      body: { social_login_type: "google", social_login_token: "gtok_123456" },
    },
    {},
    new URL("http://localhost/api/mobile/v1/auth/login"),
  );
  assert.equal(loggedIn.status, 200);
  assert.equal(loggedIn.body.userId, reg.body.userId);

  // Wrong social token -> 401
  await assert.rejects(
    router(
      {
        method: "POST",
        headers: {},
        body: { social_login_type: "google", social_login_token: "wrong_tok" },
      },
      {},
      new URL("http://localhost/api/mobile/v1/auth/login"),
    ),
    (err) => err.status === 401,
  );
});
