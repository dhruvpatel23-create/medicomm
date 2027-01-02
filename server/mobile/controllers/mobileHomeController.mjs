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
    const host = String(request.headers?.["x-forwarded-host"] ?? request.headers?.host ?? "medullaprep.com").split(",")[0].trim();
    const proto = String(request.headers?.["x-forwarded-proto"] ?? (host.includes("127.0.0.1") || host.includes("localhost") ? "http" : "https")).split(",")[0].trim();
    const baseUrl = `${proto}://${host}`;
    const result = homeService.getUniversitySubjects({ token, search, baseUrl });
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
