/**
 * Mobile App API: Validators for Topic-Wise, Custom Modules, Theory, and Mock Tests.
 */
export function validateTopicWiseAttempts(payload) {
  if (!payload || typeof payload !== "object") return "Request body must be a JSON object.";
  if (typeof payload.subjectId !== "string" || !payload.subjectId.trim()) return "subjectId is required.";
  if (!Array.isArray(payload.answers) || payload.answers.length === 0 || payload.answers.length > 200) {
    return "answers must be a non-empty array (max 200).";
  }
  for (const ans of payload.answers) {
    if (!ans || typeof ans.questionId !== "string" || !ans.questionId.trim()) {
      return "Each answer must include questionId.";
    }
    if (!Number.isInteger(ans.selectedIndex) || ans.selectedIndex < 0) {
      return "Each answer must include a valid selectedIndex.";
    }
  }
  return null;
}

export function validateCustomModuleCreate(payload) {
  if (!payload || typeof payload !== "object") return "Request body must be a JSON object.";
  const count = Number(payload.questionCount);
  if (!Number.isInteger(count) || count < 1 || count > 100) {
    return "questionCount must be an integer between 1 and 100.";
  }
  if (!Array.isArray(payload.chapterIds) && !Array.isArray(payload.subjectIds)) {
    return "chapterIds or subjectIds array is required.";
  }
  return null;
}

export function validateCustomModuleSubmit(payload) {
  if (!payload || typeof payload !== "object") return "Request body must be a JSON object.";
  if (!Array.isArray(payload.answers)) return "answers array is required.";
  return null;
}

export function validateClinicalCasesGenerate(payload) {
  if (!payload || typeof payload !== "object") return "Request body must be a JSON object.";
  if (typeof payload.subjectId !== "string" || !payload.subjectId.trim()) return "subjectId is required.";
  if (payload.privacyAccepted !== true) return "privacyAccepted must be true.";
  return null;
}

export function validateCreateShortNote(payload) {
  if (!payload || typeof payload !== "object") return "Request body must be a JSON object.";
  if (typeof payload.subjectId !== "string" || !payload.subjectId.trim()) return "subjectId is required.";
  if (typeof payload.questionText !== "string" || payload.questionText.trim().length < 3) {
    return "questionText must be at least 3 characters.";
  }
  const format = String(payload.format ?? "SAQ").toUpperCase();
  if (!["SAQ", "LAQ"].includes(format)) return "format must be SAQ or LAQ.";
  return null;
}

export function validateShortNoteSubmit(payload) {
  if (!payload || typeof payload !== "object") return "Request body must be a JSON object.";
  if (payload.consentAccepted !== true) return "consentAccepted must be true.";
  const hasText = typeof payload.answerText === "string" && payload.answerText.trim().length > 0;
  const hasFile = typeof payload.imageBase64 === "string" && payload.imageBase64.trim().length > 0;
  if (!hasText && !hasFile) return "answerText or imageBase64 is required.";
  return null;
}

export function validateNotepadSave(payload) {
  if (!payload || typeof payload !== "object") return "Request body must be a JSON object.";
  if (typeof payload.promptId !== "string" || !payload.promptId.trim()) return "promptId is required.";
  if (!Array.isArray(payload.strokes)) return "strokes array is required.";
  return null;
}

export function validateTestSaveExit(payload) {
  if (!payload || typeof payload !== "object") return "Request body must be a JSON object.";
  const part = Number(payload.currentPart);
  if (![1, 2].includes(part)) return "currentPart must be 1 or 2.";
  if (!Array.isArray(payload.selectedAnswers)) return "selectedAnswers array is required.";
  return null;
}

export function validateTestSubmitPart(payload) {
  if (!payload || typeof payload !== "object") return "Request body must be a JSON object.";
  const part = Number(payload.part);
  if (![1, 2].includes(part)) return "part must be 1 or 2.";
  if (!Array.isArray(payload.selectedAnswers)) return "selectedAnswers array is required.";
  return null;
}
