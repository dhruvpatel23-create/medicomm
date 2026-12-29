import { extractBearerToken } from "../middleware/bearerAuth.mjs";

/**
 * Mobile App API: Home screen HTTP controller (/api/mobile/v1/home*).
 */
export function createMobileHomeController({ homeService, sendJson }) {
  function home(request, response) {
    const token = extractBearerToken(request);
    const result = homeService.getHome({ token });
    return sendJson(response, 200, result);
  }

  function universitySubjects(request, response, url) {
    const token = extractBearerToken(request);
    const search = url?.searchParams?.get("search") ?? "";
    const limit = url?.searchParams?.get("limit") ?? "20";
    const offset = url?.searchParams?.get("offset") ?? "0";
    const result = homeService.getUniversitySubjects({ token, search, limit, offset });
    return sendJson(response, 200, result);
  }

  async function registerGrandTest(request, response) {
    const token = extractBearerToken(request);
    const result = await homeService.registerGrandTest({ token });
    return sendJson(response, 200, result);
  }

  return {
    home,
    universitySubjects,
    registerGrandTest,
  };
}
