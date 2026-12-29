import { HttpError } from "../../security.mjs";

export const PRACTICE_MODES = new Set(["pyq", "ai", "fmge", "usmle"]);

/**
 * Mobile App API: Validate and normalize practice mode query/body parameter.
 */
export function normalizePracticeMode(value, defaultMode = "pyq") {
  const mode = String(value ?? defaultMode).trim().toLowerCase();
  if (!PRACTICE_MODES.has(mode)) {
    throw new HttpError(400, "Invalid practice mode. Expected pyq, ai, fmge, or usmle.");
  }
  return mode;
}

/**
 * Mobile App API: Validate practice attempt submission payload.
 */
export function validatePracticeAttempt(payload) {
  if (!payload || typeof payload !== "object") {
    return "Request body must be a JSON object.";
  }
  const mode = String(payload.mode ?? "").trim().toLowerCase();
  if (!PRACTICE_MODES.has(mode)) {
    return "Invalid practice mode. Expected pyq, ai, fmge, or usmle.";
  }
  if (typeof payload.subjectId !== "string" || !payload.subjectId.trim()) {
    return "subjectId is required.";
  }
  if (typeof payload.questionId !== "string" || !payload.questionId.trim()) {
    return "questionId is required.";
  }
  const hasIndex = Number.isInteger(payload.selectedIndex) && payload.selectedIndex >= 0;
  const hasAnswer = typeof payload.selectedAnswer === "string" && payload.selectedAnswer.trim().length > 0;
  if (!hasIndex && !hasAnswer) {
    return "selectedIndex or selectedAnswer is required.";
  }
  if (payload.id !== undefined && (typeof payload.id !== "string" || !/^[a-zA-Z0-9_-]{10,100}$/.test(payload.id))) {
    return "Invalid attempt id format.";
  }
  return null;
}

/**
 * Mobile App API: Validate practice bookmark toggle payload.
 */
export function validatePracticeBookmark(payload) {
  if (!payload || typeof payload !== "object") {
    return "Request body must be a JSON object.";
  }
  const mode = String(payload.mode ?? "").trim().toLowerCase();
  if (!PRACTICE_MODES.has(mode)) {
    return "Invalid practice mode. Expected pyq, ai, fmge, or usmle.";
  }
  if (typeof payload.subjectId !== "string" || !payload.subjectId.trim()) {
    return "subjectId is required.";
  }
  if (typeof payload.questionId !== "string" || !payload.questionId.trim()) {
    return "questionId is required.";
  }
  if (typeof payload.saved !== "boolean") {
    return "saved must be a boolean.";
  }
  return null;
}
