import { HttpError } from "../../security.mjs";
import { extractBearerToken } from "../middleware/bearerAuth.mjs";
import {
  validateClinicalCasesGenerate,
  validateCreateShortNote,
  validateCustomModuleCreate,
  validateCustomModuleSubmit,
  validateNotepadSave,
  validateShortNoteSubmit,
  validateTestSaveExit,
  validateTestSubmitPart,
  validateTopicWiseAttempts,
} from "../validators/learningValidator.mjs";

/**
 * Mobile App API: Learning & Tests HTTP controller (/api/mobile/v1/topic-wise/*, /custom-modules/*, /theory/*, /tests/*).
 */
export function createMobileLearningController({ learningService, parseRequestBody, sendJson }) {
  return {
    topicWiseYearsSubjects(request, response) {
      return sendJson(response, 200, learningService.getTopicWiseYearsSubjects({ token: extractBearerToken(request) }));
    },
    topicWiseChapters(request, response, url) {
      return sendJson(response, 200, learningService.getTopicWiseChapters({
        token: extractBearerToken(request),
        subjectId: url.searchParams.get("subjectId") ?? "",
      }));
    },
    topicWiseQuestions(request, response, url) {
      return sendJson(response, 200, learningService.getTopicWiseQuestions({
        token: extractBearerToken(request),
        subjectId: url.searchParams.get("subjectId") ?? "",
        chapterId: url.searchParams.get("chapterId") ?? "",
        topicId: url.searchParams.get("topicId") ?? "",
        mode: url.searchParams.get("mode") ?? "topic",
        limit: url.searchParams.get("limit") ?? "20",
        offset: url.searchParams.get("offset") ?? "0",
      }));
    },
    async topicWiseAttempts(request, response) {
      const payload = await parseRequestBody(request);
      const err = validateTopicWiseAttempts(payload);
      if (err) throw new HttpError(400, err);
      return sendJson(response, 200, await learningService.submitTopicWiseAttempts({
        token: extractBearerToken(request),
        payload,
      }));
    },
    async topicWiseToggle(request, response, questionId, kind) {
      const payload = await parseRequestBody(request).catch(() => ({}));
      return sendJson(response, 200, await learningService.toggleTopicWiseQuestionState({
        token: extractBearerToken(request),
        questionId,
        kind,
        active: payload?.active,
      }));
    },
    customSyllabus(request, response, url) {
      return sendJson(response, 200, learningService.getCustomSyllabus({
        token: extractBearerToken(request),
        q: url.searchParams.get("q") ?? "",
      }));
    },
    async customCreateTest(request, response) {
      const payload = await parseRequestBody(request);
      const err = validateCustomModuleCreate(payload);
      if (err) throw new HttpError(400, err);
      return sendJson(response, 201, await learningService.createCustomTest({
        token: extractBearerToken(request),
        payload,
      }));
    },
    async customSubmitTest(request, response, testId) {
      const payload = await parseRequestBody(request);
      const err = validateCustomModuleSubmit(payload);
      if (err) throw new HttpError(400, err);
      return sendJson(response, 200, await learningService.submitCustomTest({
        token: extractBearerToken(request),
        testId,
        payload,
      }));
    },
    theorySubjects(request, response) {
      return sendJson(response, 200, learningService.getTheorySubjects({ token: extractBearerToken(request) }));
    },
    clinicalCaseChapters(request, response, url) {
      return sendJson(response, 200, learningService.getClinicalCaseChapters({
        token: extractBearerToken(request),
        subjectId: url.searchParams.get("subjectId") ?? "",
      }));
    },
    async generateClinicalCases(request, response) {
      const payload = await parseRequestBody(request);
      const err = validateClinicalCasesGenerate(payload);
      if (err) throw new HttpError(400, err);
      return sendJson(response, 200, await learningService.generateClinicalCases({
        token: extractBearerToken(request),
        payload,
      }));
    },
    async submitClinicalCase(request, response, caseId) {
      const payload = await parseRequestBody(request);
      return sendJson(response, 200, await learningService.submitClinicalCase({
        token: extractBearerToken(request),
        caseId,
        payload,
      }));
    },
    shortNoteTopics(request, response, url) {
      return sendJson(response, 200, learningService.getShortNoteTopics({
        token: extractBearerToken(request),
        subjectId: url.searchParams.get("subjectId") ?? "",
      }));
    },
    async generateShortNotePrompt(request, response) {
      const payload = await parseRequestBody(request);
      return sendJson(response, 200, learningService.generateShortNotePrompt({
        token: extractBearerToken(request),
        payload,
      }));
    },
    async createShortNote(request, response) {
      const payload = await parseRequestBody(request);
      const err = validateCreateShortNote(payload);
      if (err) throw new HttpError(400, err);
      return sendJson(response, 201, await learningService.createCustomShortNote({
        token: extractBearerToken(request),
        payload,
      }));
    },
    shortNoteQuestions(request, response, url) {
      return sendJson(response, 200, learningService.getShortNoteQuestions({
        token: extractBearerToken(request),
        subjectId: url.searchParams.get("subjectId") ?? "",
        topicId: url.searchParams.get("topicId") ?? "",
        q: url.searchParams.get("q") ?? "",
        starredOnly: url.searchParams.get("starredOnly") ?? "false",
        filter: url.searchParams.get("filter") ?? "0",
        limit: url.searchParams.get("limit") ?? "20",
        offset: url.searchParams.get("offset") ?? "0",
      }));
    },
    async submitShortNoteAnswer(request, response, questionId) {
      const payload = await parseRequestBody(request);
      const err = validateShortNoteSubmit(payload);
      if (err) throw new HttpError(400, err);
      return sendJson(response, 200, await learningService.submitShortNoteAnswer({
        token: extractBearerToken(request),
        questionId,
        payload,
      }));
    },
    async saveNotepad(request, response) {
      const payload = await parseRequestBody(request);
      const err = validateNotepadSave(payload);
      if (err) throw new HttpError(400, err);
      return sendJson(response, 200, await learningService.saveNotepad({
        token: extractBearerToken(request),
        payload,
      }));
    },
    listTests(request, response, url) {
      return sendJson(response, 200, learningService.listTests({
        token: extractBearerToken(request),
        exam: url.searchParams.get("exam") ?? "fmge",
        type: url.searchParams.get("type") ?? "practice",
      }));
    },
    testBlueprint(request, response, url) {
      return sendJson(response, 200, learningService.getTestBlueprint({
        token: extractBearerToken(request),
        exam: url.searchParams.get("exam") ?? "fmge",
      }));
    },
    testAttempts(request, response, url) {
      return sendJson(response, 200, learningService.getTestAttempts({
        token: extractBearerToken(request),
        exam: url.searchParams.get("exam") ?? "fmge",
        limit: url.searchParams.get("limit") ?? "20",
        offset: url.searchParams.get("offset") ?? "0",
      }));
    },
    async startTest(request, response, testId, url) {
      const payload = await parseRequestBody(request).catch(() => ({}));
      const exam = payload?.exam ?? url.searchParams.get("exam") ?? "fmge";
      return sendJson(response, 200, await learningService.startTest({
        token: extractBearerToken(request),
        testId,
        exam,
      }));
    },
    async saveExitTest(request, response, testId) {
      const payload = await parseRequestBody(request);
      const err = validateTestSaveExit(payload);
      if (err) throw new HttpError(400, err);
      return sendJson(response, 200, await learningService.saveExitTest({
        token: extractBearerToken(request),
        testId,
        payload,
      }));
    },
    async submitTestPart(request, response, testId) {
      const payload = await parseRequestBody(request);
      const err = validateTestSubmitPart(payload);
      if (err) throw new HttpError(400, err);
      return sendJson(response, 200, await learningService.submitTestPart({
        token: extractBearerToken(request),
        testId,
        payload,
      }));
    },
    testResult(request, response, testId, url) {
      return sendJson(response, 200, learningService.getTestResult({
        token: extractBearerToken(request),
        testId,
        exam: url.searchParams.get("exam") ?? "fmge",
      }));
    },
    listCustomShortNotes(request, response, url) {
      return sendJson(response, 200, learningService.listCustomShortNotes({
        token: extractBearerToken(request),
        subjectId: url.searchParams.get("subjectId") ?? "",
      }));
    },
    async toggleShortNoteStar(request, response, questionId) {
      const payload = await parseRequestBody(request).catch(() => ({}));
      return sendJson(response, 200, await learningService.toggleShortNoteStar({
        token: extractBearerToken(request),
        questionId,
        active: payload?.active,
      }));
    },
    shortNoteDetail(request, response, questionId) {
      return sendJson(response, 200, learningService.getShortNoteQuestionDetail({
        token: extractBearerToken(request),
        questionId,
      }));
    },
    shortNotePdf(request, response, questionId) {
      return sendJson(response, 200, learningService.getShortNotePdf({
        token: extractBearerToken(request),
        questionId,
      }));
    },
    testLeaderboard(request, response, testId, url) {
      return sendJson(response, 200, learningService.getTestLeaderboard({
        token: extractBearerToken(request),
        testId,
        limit: url.searchParams.get("limit") ?? "20",
        offset: url.searchParams.get("offset") ?? "0",
      }));
    },
  };
}
