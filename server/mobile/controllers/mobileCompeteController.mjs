import { HttpError } from "../../security.mjs";
import { extractBearerToken } from "../middleware/bearerAuth.mjs";
import { validateCreateRoom, validateMatchmaking, validatePracticeDuelSubmit } from "../validators/competeValidator.mjs";

/**
 * Mobile App API: Compete, Analytics & Leaderboard HTTP controller.
 */
export function createMobileCompeteController({ competeService, parseRequestBody, sendJson }) {
  return {
    stats(request, response) {
      return sendJson(response, 200, competeService.getCompeteStats({ token: extractBearerToken(request) }));
    },
    async matchmaking(request, response) {
      const payload = await parseRequestBody(request);
      const err = validateMatchmaking(payload);
      if (err) throw new HttpError(400, err);
      return sendJson(response, 200, await competeService.startMatchmaking({
        token: extractBearerToken(request),
        payload,
      }));
    },
    async createRoom(request, response) {
      const payload = await parseRequestBody(request);
      const err = validateCreateRoom(payload);
      if (err) throw new HttpError(400, err);
      return sendJson(response, 201, await competeService.createRoom({
        token: extractBearerToken(request),
        payload,
      }));
    },
    async cancelRoom(request, response, roomId) {
      return sendJson(response, 200, await competeService.cancelRoom({
        token: extractBearerToken(request),
        roomId,
      }));
    },
    practiceDuelQuestions(request, response, url) {
      return sendJson(response, 200, competeService.getPracticeDuelQuestions({
        token: extractBearerToken(request),
        count: url.searchParams.get("count") ?? "5",
      }));
    },
    async submitPracticeDuel(request, response) {
      const payload = await parseRequestBody(request);
      const err = validatePracticeDuelSubmit(payload);
      if (err) throw new HttpError(400, err);
      return sendJson(response, 200, await competeService.submitPracticeDuel({
        token: extractBearerToken(request),
        payload,
      }));
    },
    analyticsOverview(request, response, url) {
      return sendJson(response, 200, competeService.getAnalyticsOverview({
        token: extractBearerToken(request),
        period: url.searchParams.get("period") ?? "30d",
      }));
    },
    leaderboard(request, response, url) {
      return sendJson(response, 200, competeService.getLeaderboard({
        token: extractBearerToken(request),
        scope: url.searchParams.get("scope") ?? "national",
        state: url.searchParams.get("state") ?? "",
        college: url.searchParams.get("college") ?? "",
        search: url.searchParams.get("search") ?? "",
        limit: url.searchParams.get("limit") ?? "20",
        offset: url.searchParams.get("offset") ?? "0",
      }));
    },
    leaderboardFilters(request, response) {
      return sendJson(response, 200, competeService.getLeaderboardFilters({ token: extractBearerToken(request) }));
    },
    matchmakingStatus(request, response, matchId) {
      return sendJson(response, 200, competeService.getMatchmakingStatus({ token: extractBearerToken(request), matchId }));
    },
    async joinRoom(request, response, roomId) {
      return sendJson(response, 200, await competeService.joinRoom({ token: extractBearerToken(request), roomId }));
    },
    roomStatus(request, response, roomId) {
      return sendJson(response, 200, competeService.getRoomStatus({ token: extractBearerToken(request), roomId }));
    },
    duelState(request, response, duelId) {
      return sendJson(response, 200, competeService.getDuelState({ token: extractBearerToken(request), duelId }));
    },
    async submitDuelAnswer(request, response, duelId) {
      const payload = await parseRequestBody(request);
      return sendJson(response, 200, await competeService.submitDuelAnswer({
        token: extractBearerToken(request),
        duelId,
        payload,
      }));
    },
    async forfeitDuel(request, response, duelId) {
      return sendJson(response, 200, await competeService.forfeitDuel({ token: extractBearerToken(request), duelId }));
    },
  };
}
