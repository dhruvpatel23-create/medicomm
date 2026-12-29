/**
 * Mobile App API: Validators for Compete, Analytics, and Leaderboard.
 */
export function validateMatchmaking(payload) {
  if (!payload || typeof payload !== "object") return "Request body must be a JSON object.";
  if (typeof payload.mode !== "string" || !payload.mode.trim()) return "mode is required.";
  return null;
}

export function validateCreateRoom(payload) {
  if (!payload || typeof payload !== "object") return "Request body must be a JSON object.";
  const count = Number(payload.questionCount ?? 5);
  if (![5, 10, 15].includes(count)) return "questionCount must be 5, 10, or 15.";
  if (payload.subjects !== undefined && !Array.isArray(payload.subjects)) return "subjects must be an array.";
  return null;
}

export function validatePracticeDuelSubmit(payload) {
  if (!payload || typeof payload !== "object") return "Request body must be a JSON object.";
  if (!Array.isArray(payload.answers)) return "answers array is required.";
  return null;
}
