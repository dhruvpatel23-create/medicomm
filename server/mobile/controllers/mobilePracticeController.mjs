import { HttpError } from "../../security.mjs";
import { extractBearerToken } from "../middleware/bearerAuth.mjs";
import { validatePracticeAttempt, validatePracticeBookmark } from "../validators/practiceValidator.mjs";

/**
 * Mobile App API: Practice HTTP controller (/api/mobile/v1/practice/*).
 */
export function createMobilePracticeController({ practiceService, parseRequestBody, sendJson }) {
  function overview(request, response) {
    const token = extractBearerToken(request);
    const result = practiceService.getOverview({ token });
    return sendJson(response, 200, result);
  }

  function subjects(request, response, url) {
    const token = extractBearerToken(request);
    const mode = url?.searchParams?.get("mode") ?? "pyq";
    const search = url?.searchParams?.get("search") ?? "";
    const limit = url?.searchParams?.get("limit") ?? "20";
    const offset = url?.searchParams?.get("offset") ?? "0";
    const result = practiceService.getSubjects({ token, mode, search, limit, offset });
    return sendJson(response, 200, result);
  }

  function questions(request, response, url) {
    const token = extractBearerToken(request);
    const mode = url?.searchParams?.get("mode") ?? "pyq";
    const subjectId = url?.searchParams?.get("subjectId") ?? "";
    const year = url?.searchParams?.get("year") ?? "";
    const topic = url?.searchParams?.get("topic") ?? "";
    const search = url?.searchParams?.get("search") ?? "";
    const limit = url?.searchParams?.get("limit") ?? "20";
    const offset = url?.searchParams?.get("offset") ?? "0";
    const result = practiceService.getQuestions({ token, mode, subjectId, year, topic, search, limit, offset });
    return sendJson(response, 200, result);
  }

  async function submitAttempt(request, response) {
    const token = extractBearerToken(request);
    const payload = await parseRequestBody(request);
    const validationError = validatePracticeAttempt(payload);
    if (validationError) {
      throw new HttpError(400, validationError);
    }
    const result = await practiceService.submitAttempt({ token, payload });
    return sendJson(response, 200, result);
  }

  function bookmarks(request, response, url) {
    const token = extractBearerToken(request);
    const mode = url?.searchParams?.get("mode") ?? "";
    const limit = url?.searchParams?.get("limit") ?? "20";
    const offset = url?.searchParams?.get("offset") ?? "0";
    const result = practiceService.getBookmarks({ token, mode, limit, offset });
    return sendJson(response, 200, result);
  }

  async function updateBookmark(request, response) {
    const token = extractBearerToken(request);
    const payload = await parseRequestBody(request);
    const validationError = validatePracticeBookmark(payload);
    if (validationError) {
      throw new HttpError(400, validationError);
    }
    const result = await practiceService.setBookmark({ token, payload });
    return sendJson(response, 200, result);
  }

  return {
    overview,
    subjects,
    questions,
    submitAttempt,
    bookmarks,
    updateBookmark,
  };
}
