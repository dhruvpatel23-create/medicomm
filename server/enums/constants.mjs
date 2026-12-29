/**
 * Application-wide domain constants and enums (Laravel-style config/enums).
 */
export const DEFAULT_USER_RATING = 1480;
export const DEFAULT_USER_STREAK = 1;
export const DEFAULT_CORRECT_ANSWERS = 0;
const DEFAULT_ATTEMPTED_QUESTIONS = 0;
export { DEFAULT_ATTEMPTED_QUESTIONS };

export const PASSWORD_HASH_ITERATIONS = 220000;
export const LEGACY_PASSWORD_HASH_ITERATIONS = 120000;

export const DUEL_DURATION_SECONDS = 180;
export const DUEL_QUESTION_COUNT = 5;
export const DUEL_ELO_K_FACTOR = 32;

export const COMMUNITY_THREAD_WORD_LIMIT = 300;
export const COMMUNITY_THREAD_IMAGE_LIMIT_BYTES = 5 * 1024 * 1024;

export const VIVA_QUESTION_COUNT = 5;
export const VIVA_MAX_CHAPTERS = 30;
export const VIVA_GENERATION_LIMIT_PER_HOUR = 6;
export const VIVA_ANSWER_IMAGE_LIMIT_BYTES = 5 * 1024 * 1024;
export const VIVA_RECENT_PROMPT_LIMIT = 60;
export const VIVA_VARIETY_ATTEMPTS = 1;

export const CLINICAL_CASE_COUNT = 3;
export const CLINICAL_CASE_MAX_CHAPTERS = 30;
export const CLINICAL_CASE_GENERATION_LIMIT_PER_HOUR = 6;
export const CLINICAL_CASE_RECENT_STEM_LIMIT = 30;
export const CLINICAL_CASE_GENERATION_STALE_MS = 5 * 60 * 1000;

export const RETIRED_GEMINI_MODELS = new Map([
  ["gemini-2.5-flash-lite", "gemini-3.5-flash-lite"],
]);

export const DUEL_FALLBACK_QUESTIONS = [
  {
    prompt: "Which cranial nerve is primarily responsible for lateral eye movement?",
    options: ["Oculomotor", "Trochlear", "Abducens", "Optic"],
    answer: "Abducens",
  },
  {
    prompt: "A patient with diabetic ketoacidosis is expected to have which acid-base disturbance?",
    options: ["Metabolic acidosis", "Metabolic alkalosis", "Respiratory acidosis", "Respiratory alkalosis"],
    answer: "Metabolic acidosis",
  },
  {
    prompt: "Which valve is most commonly affected in infective endocarditis among IV drug users?",
    options: ["Mitral", "Aortic", "Pulmonic", "Tricuspid"],
    answer: "Tricuspid",
  },
  {
    prompt: "The antidote for acetaminophen overdose is:",
    options: ["Naloxone", "Atropine", "N-acetylcysteine", "Flumazenil"],
    answer: "N-acetylcysteine",
  },
  {
    prompt: "Which nephron segment is primarily responsible for fine sodium regulation under aldosterone?",
    options: ["Proximal tubule", "Loop of Henle", "Distal convoluted tubule", "Collecting duct"],
    answer: "Collecting duct",
  },
];

export function resolveGeminiModel(configuredModel, fallbackModel) {
  const model = String(configuredModel ?? fallbackModel).trim().replace(/^models\//, "");
  return RETIRED_GEMINI_MODELS.get(model) ?? model;
}

export function getFastGeminiThinkingConfig(model) {
  if (model.startsWith("gemini-3")) return { thinkingConfig: { thinkingLevel: "minimal" } };
  if (model.startsWith("gemini-2.5-flash")) return { thinkingConfig: { thinkingBudget: 0 } };
  return {};
}
