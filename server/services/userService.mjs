import { randomBytes, pbkdf2, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { resolveCollegeState } from "../../collegeStateLookup.mjs";
import {
  DEFAULT_ATTEMPTED_QUESTIONS,
  DEFAULT_CORRECT_ANSWERS,
  DEFAULT_USER_RATING,
  DEFAULT_USER_STREAK,
  LEGACY_PASSWORD_HASH_ITERATIONS,
  PASSWORD_HASH_ITERATIONS,
} from "../enums/constants.mjs";

const derivePassword = promisify(pbkdf2);

export async function hashPassword(password, salt = randomBytes(16).toString("hex")) {
  const hash = (await derivePassword(password, salt, PASSWORD_HASH_ITERATIONS, 64, "sha512")).toString("hex");
  return { salt, hash, iterations: PASSWORD_HASH_ITERATIONS };
}

export async function verifyPassword(password, salt, expectedHash, iterations = LEGACY_PASSWORD_HASH_ITERATIONS) {
  const attempt = await derivePassword(password, salt, iterations, 64, "sha512");
  const stored = Buffer.from(expectedHash, "hex");
  return stored.length === attempt.length && timingSafeEqual(attempt, stored);
}

export function getLeaderboardRegion(medicalCollege) {
  const mappedState = resolveCollegeState(medicalCollege);
  if (mappedState) return mappedState;

  const normalized = String(medicalCollege ?? "").trim();
  if (!normalized) return "Registered users";

  const segments = normalized
    .split(",")
    .map((segment) => segment.trim())
    .filter(Boolean);

  if (segments.length < 2) return "Registered users";
  return segments.at(-1) ?? "Registered users";
}

export function createUserSerializers({ getStateStore, readDatabase, subscriptionDetails, tokenStatus }) {
  function sanitizeUser(user) {
    const database = getStateStore().accountSnapshot(user.id);
    const membership = subscriptionDetails(database, user.id);
    const practiceAccess = membership.hasPracticeAccess;
    return {
      ...membership,
      tokens: tokenStatus(database, user.id),
      hasPracticeAccess: practiceAccess,
      isSubscribed: practiceAccess,
      plan: membership.plan || null,
      subscription: membership.plan || null,
      id: user.id,
      name: user.name,
      username: user.username ?? user.name,
      email: user.email,
      emailVerified: Boolean(user.emailVerifiedAt),
      emailVerifiedAt: user.emailVerifiedAt || null,
      medicalCollege: user.medicalCollege,
      mbbsBatch: user.mbbsBatch ?? null,
      medicalState: user.medicalState ?? "",
      medicalCountry: user.medicalCountry ?? "",
      contactNumber: user.contactNumber,
      rating: Number.isFinite(user.rating) ? user.rating : DEFAULT_USER_RATING,
      streak: Number.isFinite(user.streak) ? user.streak : DEFAULT_USER_STREAK,
      correctAnswers: Number.isFinite(user.correctAnswers) ? user.correctAnswers : DEFAULT_CORRECT_ANSWERS,
      attemptedQuestions: Number.isFinite(user.attemptedQuestions) ? user.attemptedQuestions : DEFAULT_ATTEMPTED_QUESTIONS,
      questionBookmarks: Array.isArray(user.questionBookmarks) ? user.questionBookmarks.slice(0, 500) : [],
      profileImageUrl: user.profileImagePath ? `/uploads/${user.profileImagePath}` : null,
      createdAt: user.createdAt,
    };
  }

  function sanitizePublicUserProfile(user, currentUserId = null, database = readDatabase()) {
    return {
      hasPracticeAccess: subscriptionDetails(database, user.id).hasPracticeAccess,
      id: user.id,
      name: user.name,
      medicalCollege: user.medicalCollege,
      mbbsBatch: user.mbbsBatch ?? null,
      rating: Number.isFinite(user.rating) ? user.rating : DEFAULT_USER_RATING,
      streak: Number.isFinite(user.streak) ? user.streak : DEFAULT_USER_STREAK,
      correctAnswers: Number.isFinite(user.correctAnswers) ? user.correctAnswers : DEFAULT_CORRECT_ANSWERS,
      attemptedQuestions: Number.isFinite(user.attemptedQuestions) ? user.attemptedQuestions : DEFAULT_ATTEMPTED_QUESTIONS,
      profileImageUrl: user.profileImagePath ? `/uploads/${user.profileImagePath}` : null,
      state: getLeaderboardRegion(user.medicalCollege),
      createdAt: user.createdAt,
      isCurrentUser: currentUserId ? user.id === currentUserId : false,
    };
  }

  function sanitizeLeaderboardUser(user, currentUserId = null) {
    return {
      id: user.id,
      name: user.name,
      state: getLeaderboardRegion(user.medicalCollege),
      college: user.medicalCollege || "Medical college",
      score: Number.isFinite(user.rating) ? user.rating : DEFAULT_USER_RATING,
      streak: Number.isFinite(user.streak) ? user.streak : DEFAULT_USER_STREAK,
      isCurrentUser: currentUserId ? user.id === currentUserId : false,
    };
  }

  function sanitizeSearchableUser(user, currentUserId = null, database = readDatabase()) {
    return {
      hasPracticeAccess: subscriptionDetails(database, user.id).hasPracticeAccess,
      id: user.id,
      name: user.name,
      medicalCollege: user.medicalCollege,
      mbbsBatch: user.mbbsBatch ?? null,
      profileImageUrl: user.profileImagePath ? `/uploads/${user.profileImagePath}` : null,
      state: getLeaderboardRegion(user.medicalCollege),
      rating: Number.isFinite(user.rating) ? user.rating : DEFAULT_USER_RATING,
      streak: Number.isFinite(user.streak) ? user.streak : DEFAULT_USER_STREAK,
      isCurrentUser: currentUserId ? user.id === currentUserId : false,
    };
  }

  function sanitizeDuelOpponent(user, currentUserId = null) {
    return {
      id: user.id,
      name: user.name,
      medicalCollege: user.medicalCollege,
      mbbsBatch: user.mbbsBatch ?? null,
      rating: Number.isFinite(user.rating) ? user.rating : DEFAULT_USER_RATING,
      specialty: getLeaderboardRegion(user.medicalCollege),
      profileImageUrl: user.profileImagePath ? `/uploads/${user.profileImagePath}` : null,
      isCurrentUser: currentUserId ? user.id === currentUserId : false,
    };
  }

  return {
    sanitizeUser,
    sanitizePublicUserProfile,
    sanitizeLeaderboardUser,
    sanitizeSearchableUser,
    sanitizeDuelOpponent,
  };
}
