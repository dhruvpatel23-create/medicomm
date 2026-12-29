import { randomBytes } from "node:crypto";
import { HttpError, issueSession, sessionHash } from "../../security.mjs";
import {
  DEFAULT_ATTEMPTED_QUESTIONS,
  DEFAULT_CORRECT_ANSWERS,
  DEFAULT_USER_RATING,
  DEFAULT_USER_STREAK,
  LEGACY_PASSWORD_HASH_ITERATIONS,
  PASSWORD_HASH_ITERATIONS,
} from "../../enums/constants.mjs";
import { hashPassword, verifyPassword } from "../../services/userService.mjs";
import { cleanUsername, requireAvailableUsername } from "../../usernames.mjs";

const SESSION_LIFETIME_MS = 7 * 24 * 60 * 60 * 1000;

/**
 * Mobile App API: Build a safe mobile user DTO without extra database clones (no N+1).
 */
export function toMobileUserDto(user, database, { subscriptionDetails, tokenStatus }) {
  const membership = subscriptionDetails(database, user.id);
  const practiceAccess = membership.hasPracticeAccess;
  return {
    id: user.id,
    name: user.name,
    username: user.username ?? user.name,
    email: user.email,
    emailVerified: Boolean(user.emailVerifiedAt),
    medicalCollege: user.medicalCollege ?? "",
    mbbsBatch: user.mbbsBatch ?? null,
    medicalState: user.medicalState ?? "",
    medicalCountry: user.medicalCountry ?? "",
    contactNumber: user.contactNumber ?? "",
    rating: Number.isFinite(user.rating) ? user.rating : DEFAULT_USER_RATING,
    streak: Number.isFinite(user.streak) ? user.streak : DEFAULT_USER_STREAK,
    correctAnswers: Number.isFinite(user.correctAnswers) ? user.correctAnswers : DEFAULT_CORRECT_ANSWERS,
    attemptedQuestions: Number.isFinite(user.attemptedQuestions) ? user.attemptedQuestions : DEFAULT_ATTEMPTED_QUESTIONS,
    profileImageUrl: user.profileImagePath ? `/uploads/${user.profileImagePath}` : null,
    hasPracticeAccess: practiceAccess,
    plan: membership.plan || null,
    subscriptionPurchasedAt: membership.subscriptionPurchasedAt ?? null,
    subscriptionExpiresAt: membership.subscriptionExpiresAt ?? null,
    tokens: tokenStatus(database, user.id),
    createdAt: user.createdAt,
  };
}

/**
 * Mobile App API: Auth service handling login, signup, session, logout, and account deletion.
 */
export function createMobileAuthService({
  readDatabase,
  writeDatabase,
  subscriptionDetails,
  tokenStatus,
  normalizeContactNumber,
}) {
  function findSessionUser(database, token) {
    if (!token) return null;
    const session = database.sessions?.[sessionHash(token)];
    if (!session || typeof session !== "object" || !Number.isFinite(session.expiresAt) || session.expiresAt <= Date.now()) {
      return null;
    }
    return (database.users ?? []).find((u) => u.id === session.userId) ?? null;
  }

  async function login({ email, password }) {
    const normalizedEmail = String(email).trim().toLowerCase();
    const initialDb = readDatabase();
    const candidate = (initialDb.users ?? []).find((u) => u.email.toLowerCase() === normalizedEmail);
    if (!candidate || !candidate.passwordHash || !candidate.passwordSalt) {
      throw new HttpError(401, "Invalid email or password.");
    }

    const iterations = candidate.passwordIterations ?? LEGACY_PASSWORD_HASH_ITERATIONS;
    const valid = await verifyPassword(String(password), candidate.passwordSalt, candidate.passwordHash, iterations);
    if (!valid) {
      throw new HttpError(401, "Invalid email or password.");
    }

    const upgraded = iterations < PASSWORD_HASH_ITERATIONS
      ? await hashPassword(String(password))
      : null;

    const now = Date.now();
    const { token, user, snapshot } = await writeDatabase.transact((latest) => {
      const idx = (latest.users ?? []).findIndex((u) => u.id === candidate.id);
      if (idx === -1) throw new HttpError(401, "Invalid email or password.");
      if (upgraded) {
        latest.users[idx] = {
          ...latest.users[idx],
          passwordHash: upgraded.hash,
          passwordSalt: upgraded.salt,
          passwordIterations: upgraded.iterations,
        };
      }
      const issued = issueSession(latest, latest.users[idx].id, now);
      return { token: issued, user: latest.users[idx], snapshot: latest };
    });

    const membership = subscriptionDetails(snapshot, user.id);
    return {
      token,
      expiresAt: new Date(now + SESSION_LIFETIME_MS).toISOString(),
      userId: user.id,
      emailVerified: Boolean(user.emailVerifiedAt),
      hasPracticeAccess: membership.hasPracticeAccess,
      plan: membership.plan || null,
    };
  }

  async function signup(payload) {
    const name = cleanUsername(payload.username ?? payload.name);
    const email = String(payload.email).trim().toLowerCase();
    const contactNumber = normalizeContactNumber(payload.contactNumber);
    const { hash, salt, iterations } = await hashPassword(String(payload.password));

    const user = {
      id: randomBytes(12).toString("hex"),
      name,
      username: name,
      email,
      medicalCollege: String(payload.medicalCollege).trim(),
      mbbsBatch: Number(payload.mbbsBatch),
      medicalState: String(payload.medicalState ?? "").trim(),
      medicalCountry: String(payload.medicalCountry ?? "").trim(),
      contactNumber,
      rating: DEFAULT_USER_RATING,
      streak: DEFAULT_USER_STREAK,
      correctAnswers: DEFAULT_CORRECT_ANSWERS,
      attemptedQuestions: DEFAULT_ATTEMPTED_QUESTIONS,
      questionBookmarks: [],
      passwordHash: hash,
      passwordSalt: salt,
      passwordIterations: iterations,
      profileImagePath: null,
      createdAt: new Date().toISOString(),
    };

    const now = Date.now();
    const { token, snapshot } = await writeDatabase.transact((latest) => {
      requireAvailableUsername(latest.users ?? [], user.username);
      if ((latest.users ?? []).some((u) => u.email.toLowerCase() === email)) {
        throw new HttpError(409, "An account with this email already exists.");
      }
      if ((latest.users ?? []).some((u) => normalizeContactNumber(u.contactNumber) === contactNumber)) {
        throw new HttpError(409, "An account with this mobile number already exists.");
      }
      latest.users ??= [];
      latest.users.push(user);
      const issued = issueSession(latest, user.id, now);
      return { token: issued, snapshot: latest };
    });

    const membership = subscriptionDetails(snapshot, user.id);
    return {
      token,
      expiresAt: new Date(now + SESSION_LIFETIME_MS).toISOString(),
      userId: user.id,
      emailVerified: Boolean(user.emailVerifiedAt),
      hasPracticeAccess: membership.hasPracticeAccess,
      plan: membership.plan || null,
    };
  }

  function getSession(token) {
    const database = readDatabase();
    const user = findSessionUser(database, token);
    if (!user) {
      throw new HttpError(401, "Session expired or invalid. Please sign in again.");
    }
    const membership = subscriptionDetails(database, user.id);
    return {
      authenticated: true,
      userId: user.id,
      emailVerified: Boolean(user.emailVerifiedAt),
      hasPracticeAccess: membership.hasPracticeAccess,
      plan: membership.plan || null,
      tokens: tokenStatus(database, user.id)?.remaining ?? 0,
    };
  }

  async function logout(token) {
    if (!token) return { success: true };
    const hash = sessionHash(token);
    await writeDatabase.transact((latest) => {
      if (latest.sessions && Object.hasOwn(latest.sessions, hash)) {
        delete latest.sessions[hash];
      }
    });
    return { success: true };
  }

  async function deleteAccount(token) {
    const initialDb = readDatabase();
    const user = findSessionUser(initialDb, token);
    if (!user) {
      throw new HttpError(401, "Please sign in to delete your account.");
    }
    await writeDatabase.transact((latest) => {
      const target = (latest.users ?? []).find((u) => u.id === user.id);
      if (!target) throw new HttpError(404, "Account not found.");
      latest.users = (latest.users ?? []).filter((u) => u.id !== user.id);
      if (latest.sessions) {
        for (const [key, sess] of Object.entries(latest.sessions)) {
          if (sess?.userId === user.id) delete latest.sessions[key];
        }
      }
    });
    return { success: true };
  }

  return { login, signup, getSession, logout, deleteAccount };
}
