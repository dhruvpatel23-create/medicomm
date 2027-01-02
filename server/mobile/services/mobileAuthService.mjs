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
  saveProfileImage = null,
}) {
  function findSessionUser(database, token) {
    if (!token) return null;
    const session = database.sessions?.[sessionHash(token)];
    if (!session || typeof session !== "object" || !Number.isFinite(session.expiresAt) || session.expiresAt <= Date.now()) {
      return null;
    }
    return (database.users ?? []).find((u) => u.id === session.userId) ?? null;
  }

  async function login({ email = "", password = "", social_login_type = "", social_login_token = "" }) {
    const normalizedEmail = String(email ?? "").trim().toLowerCase();
    const socialType = String(social_login_type ?? "").trim().toLowerCase();
    const socialToken = String(social_login_token ?? "").trim();
    const hasSocial = Boolean(socialType && socialToken);
    const hasPassword = typeof password === "string" && password.length > 0;

    const initialDb = readDatabase();
    let candidate = null;
    if (hasSocial && !hasPassword) {
      candidate = (initialDb.users ?? []).find(
        (u) =>
          String(u.socialLoginType ?? "").toLowerCase() === socialType
          && u.socialLoginToken === socialToken
          && (!normalizedEmail || u.email.toLowerCase() === normalizedEmail),
      );
      if (!candidate) {
        throw new HttpError(401, "Invalid social login credentials.");
      }
    } else {
      candidate = (initialDb.users ?? []).find((u) => u.email.toLowerCase() === normalizedEmail);
      if (!candidate || !candidate.passwordHash || !candidate.passwordSalt) {
        throw new HttpError(401, "Invalid email or password.");
      }
      const iterations = candidate.passwordIterations ?? LEGACY_PASSWORD_HASH_ITERATIONS;
      const valid = await verifyPassword(String(password), candidate.passwordSalt, candidate.passwordHash, iterations);
      if (!valid) {
        throw new HttpError(401, "Invalid email or password.");
      }
    }

    const iterations = candidate.passwordIterations ?? LEGACY_PASSWORD_HASH_ITERATIONS;
    const upgraded = hasPassword && iterations < PASSWORD_HASH_ITERATIONS
      ? await hashPassword(String(password))
      : null;

    const now = Date.now();
    const { token, user, snapshot } = await writeDatabase.transact((latest) => {
      const idx = (latest.users ?? []).findIndex((u) => u.id === candidate.id);
      if (idx === -1) throw new HttpError(401, "Invalid credentials.");
      latest.users[idx] = {
        ...latest.users[idx],
        ...(upgraded ? {
          passwordHash: upgraded.hash,
          passwordSalt: upgraded.salt,
          passwordIterations: upgraded.iterations,
        } : {}),
        ...(hasSocial ? {
          socialLoginType: socialType,
          socialLoginToken: socialToken,
        } : {}),
      };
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
      profileImageUrl: user.profileImagePath ? `/uploads/${user.profileImagePath}` : null,
      socialLoginType: user.socialLoginType ?? null,
    };
  }

  async function signup(payload) {
    const name = cleanUsername(payload.username ?? payload.name);
    const email = String(payload.email).trim().toLowerCase();
    const contactNumber = normalizeContactNumber(payload.contactNumber ?? payload.phone);
    const batchMatch = String(payload.mbbsBatch ?? payload.batch ?? "").match(/\b(2019|202[0-6])\b/);
    const mbbsBatch = batchMatch ? Number(batchMatch[1]) : Number(payload.mbbsBatch);
    const socialLoginType = String(payload.social_login_type ?? "").trim().toLowerCase() || null;
    const socialLoginToken = String(payload.social_login_token ?? "").trim() || null;
    const rawPassword = typeof payload.password === "string" ? payload.password : "";
    const hashed = rawPassword ? await hashPassword(rawPassword) : { hash: null, salt: null, iterations: null };

    const rawImage = typeof (payload.imageDataUrl ?? payload.dataUrl ?? payload.imageBase64) === "string"
      ? String(payload.imageDataUrl ?? payload.dataUrl ?? payload.imageBase64).trim()
      : "";
    const profileImagePath = rawImage
      ? (saveProfileImage ? await saveProfileImage(rawImage) : `mobile-avatar-${randomBytes(8).toString("hex")}.png`)
      : null;

    const user = {
      id: randomBytes(12).toString("hex"),
      name,
      username: name,
      email,
      medicalCollege: String(payload.medicalCollege ?? "").trim(),
      mbbsBatch,
      medicalState: String(payload.medicalState ?? payload.state ?? "").trim(),
      medicalCity: String(payload.city ?? payload.medicalCity ?? "").trim(),
      medicalCountry: String(payload.medicalCountry ?? payload.country ?? "IN").trim(),
      contactNumber,
      rating: DEFAULT_USER_RATING,
      streak: DEFAULT_USER_STREAK,
      correctAnswers: DEFAULT_CORRECT_ANSWERS,
      attemptedQuestions: DEFAULT_ATTEMPTED_QUESTIONS,
      questionBookmarks: [],
      passwordHash: hashed.hash,
      passwordSalt: hashed.salt,
      passwordIterations: hashed.iterations,
      socialLoginType,
      socialLoginToken,
      profileImagePath,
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
      profileImageUrl: user.profileImagePath ? `/uploads/${user.profileImagePath}` : null,
      socialLoginType: user.socialLoginType ?? null,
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

  function getMetadata() {
    const currentYear = new Date().getFullYear();
    const batches = [];
    for (let y = currentYear + 2; y >= 2015; y -= 1) {
      batches.push(y);
    }
    const states = [
      "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
      "Delhi", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jammu & Kashmir",
      "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra",
      "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
      "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
      "Uttar Pradesh", "Uttarakhand", "West Bengal", "Outside India",
    ];
    return { batches, states };
  }

  async function forgotPassword({ email }) {
    const normalizedEmail = String(email ?? "").trim().toLowerCase();
    if (!normalizedEmail) throw new HttpError(400, "email is required.");
    const code = String(Math.floor(100000 + Math.random() * 900000));
    await writeDatabase.transact((latest) => {
      const user = (latest.users ?? []).find((u) => u.email.toLowerCase() === normalizedEmail);
      if (user) {
        const resets = (latest.passwordResets ??= []);
        resets.push({
          email: normalizedEmail,
          code,
          expiresAt: Date.now() + 15 * 60 * 1000,
        });
        if (resets.length > 200) resets.splice(0, resets.length - 200);
      }
    });
    return { sent: true, expiresInSeconds: 900 };
  }

  async function resetPassword({ email, code, newPassword }) {
    const normalizedEmail = String(email ?? "").trim().toLowerCase();
    const cleanCode = String(code ?? "").trim();
    const cleanPass = String(newPassword ?? "");
    if (!normalizedEmail || !cleanCode || cleanPass.length < 8) {
      throw new HttpError(400, "email, code, and newPassword (min 8 chars) are required.");
    }
    const hashed = await hashPassword(cleanPass);
    await writeDatabase.transact((latest) => {
      const resets = latest.passwordResets ?? [];
      const idx = resets.findIndex(
        (r) => r.email === normalizedEmail && r.code === cleanCode && r.expiresAt > Date.now(),
      );
      if (idx === -1) throw new HttpError(400, "Invalid or expired reset code.");
      resets.splice(idx, 1);

      const user = (latest.users ?? []).find((u) => u.email.toLowerCase() === normalizedEmail);
      if (!user) throw new HttpError(404, "Account not found.");
      user.passwordHash = hashed.hash;
      user.passwordSalt = hashed.salt;
      user.passwordIterations = hashed.iterations;
    });
    return { reset: true };
  }

  async function oauthLogin({ provider, idToken, email, name, social_login_type, social_login_token }) {
    const cleanProvider = String(provider ?? social_login_type ?? "").trim().toLowerCase();
    const cleanToken = String(idToken ?? social_login_token ?? "").trim();
    if (!/^[a-z0-9_]{2,32}$/.test(cleanProvider)) {
      throw new HttpError(400, "provider or social_login_type is invalid.");
    }
    const normalizedEmail = String(email ?? "").trim().toLowerCase();
    if (!normalizedEmail || !cleanToken) {
      throw new HttpError(400, "provider/social_login_type, idToken/social_login_token, and email are required.");
    }

    const now = Date.now();
    const { token, user, isNewUser, snapshot } = await writeDatabase.transact((latest) => {
      const users = (latest.users ??= []);
      let existing = users.find(
        (u) =>
          (String(u.socialLoginType ?? "").toLowerCase() === cleanProvider && u.socialLoginToken === cleanToken)
          || u.email.toLowerCase() === normalizedEmail,
      );
      let created = false;
      if (!existing) {
        created = true;
        const baseName = String(name ?? normalizedEmail.split("@")[0]).trim() || "Learner";
        existing = {
          id: `usr_${randomBytes(8).toString("hex")}`,
          name: baseName,
          username: baseName.replace(/[^a-zA-Z0-9_]/g, "").slice(0, 20) || `doc_${randomBytes(3).toString("hex")}`,
          email: normalizedEmail,
          emailVerifiedAt: new Date(now).toISOString(),
          oauthProvider: cleanProvider,
          socialLoginType: cleanProvider,
          socialLoginToken: cleanToken,
          medicalCollege: "",
          mbbsBatch: null,
          medicalState: "",
          medicalCountry: "India",
          contactNumber: "",
          rating: DEFAULT_USER_RATING,
          streak: DEFAULT_USER_STREAK,
          correctAnswers: DEFAULT_CORRECT_ANSWERS,
          attemptedQuestions: DEFAULT_ATTEMPTED_QUESTIONS,
          createdAt: new Date(now).toISOString(),
        };
        users.push(existing);
      } else {
        existing.oauthProvider = cleanProvider;
        existing.socialLoginType = cleanProvider;
        existing.socialLoginToken = cleanToken;
      }
      const issued = issueSession(latest, existing.id, now);
      return { token: issued, user: existing, isNewUser: created, snapshot: latest };
    });

    const membership = subscriptionDetails(snapshot, user.id);
    return {
      token,
      userId: user.id,
      emailVerified: Boolean(user.emailVerifiedAt),
      hasPracticeAccess: membership.hasPracticeAccess,
      plan: membership.plan || null,
      socialLoginType: user.socialLoginType ?? null,
      isNewUser,
    };
  }

  return { login, signup, getSession, logout, deleteAccount, getMetadata, forgotPassword, resetPassword, oauthLogin };
}
