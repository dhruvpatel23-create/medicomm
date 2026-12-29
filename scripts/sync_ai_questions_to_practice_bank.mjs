import { readFileSync, writeFileSync } from "node:fs";
import { reviseTopicWiseOptions } from "../server/topicWiseOptionRevisions.mjs";

const SOURCE_DATA = "data/users.json";
const FIRST_YEAR_MCQ1_DATA = "data/first-year-neet-pg-mcq1.json";
const ANATOMY_NEET_PG_DATA = "data/anatomy-neet-pg.json";
const DATA_BANK = "data/practice-question-bank.json";
const PUBLIC_BANK = "public/practice-question-bank.json";

function readJson(path) {
  return JSON.parse(readFileSync(path, "utf8").replace(/^\uFEFF/, ""));
}

function normalizeAiQuestion(question) {
  question = reviseTopicWiseOptions(question);
  return {
    ...question,
    subject: question.subjectTitle ?? question.subject ?? "",
    yearId: question.yearId ?? "third-year",
    examId: question.examId ?? "ai-generated",
    examTitle: question.examTitle ?? "AI Topic-wise Questions",
    year: Number.isFinite(question.year) ? question.year : null,
    questionNumber: Number.isFinite(question.questionNumber) ? question.questionNumber : null,
    source: "ai",
  };
}

const data = readJson(SOURCE_DATA);
const published = readJson(FIRST_YEAR_MCQ1_DATA).questions;
const anatomy = readJson(ANATOMY_NEET_PG_DATA).questions;
const aiQuestionsById = new Map();
for (const question of [...(data.questions ?? []), ...published, ...anatomy]) {
  if (question.source === "ai") aiQuestionsById.set(question.id, normalizeAiQuestion(question));
}
const aiQuestions = [...aiQuestionsById.values()];

function syncBank(path) {
  const currentRaw = readFileSync(path, "utf8");
  const bank = JSON.parse(currentRaw.replace(/^\uFEFF/, ""));
  const aiIds = new Set(aiQuestions.map((question) => question.id));
  const questionsBySubject = new Map();

  for (const question of aiQuestions) {
    const subjectId = question.subjectId;
    if (!subjectId) continue;
    const bucket = questionsBySubject.get(subjectId) ?? [];
    bucket.push(question);
    questionsBySubject.set(subjectId, bucket);
  }

  const yearSubjectIds = new Set((bank.years ?? []).flatMap((year) => year.subjectIds ?? []));
  bank.subjects = (bank.subjects ?? []).map((subject) => {
    const subjectAiQuestions = questionsBySubject.get(subject.id) ?? [];
    const officialQuestions = (subject.questions ?? []).filter((question) => !aiIds.has(question.id) && question.source !== "ai");
    const questions = [...officialQuestions, ...subjectAiQuestions];
    return {
      ...subject,
      questionCount: questions.length,
      questions,
    };
  }).filter((subject) => (subject.questions?.length ?? 0) > 0 || yearSubjectIds.has(subject.id));

  for (const [subjectId, subjectQuestions] of questionsBySubject.entries()) {
    if ((bank.subjects ?? []).some((subject) => subject.id === subjectId)) continue;
    const title = subjectQuestions[0]?.subjectTitle ?? subjectQuestions[0]?.subject ?? subjectId;
    bank.subjects.push({
      id: subjectId,
      title,
      yearId: subjectQuestions[0]?.yearId ?? "third-year",
      questionCount: subjectQuestions.length,
      questions: subjectQuestions,
    });
  }

  bank.exam = {
    ...(bank.exam ?? {}),
    questionCount: (bank.subjects ?? []).reduce((total, subject) => total + (subject.questions?.length ?? 0), 0),
  };

  const nextRaw = `${JSON.stringify(bank, null, 2)}\n`;
  if (nextRaw === currentRaw) return false;
  writeFileSync(path, nextRaw, "utf8");
  return true;
}

const dataUpdated = syncBank(DATA_BANK);
const publicUpdated = syncBank(PUBLIC_BANK);

console.log(`Checked ${aiQuestions.length} AI questions (updated: data=${dataUpdated}, public=${publicUpdated}).`);
