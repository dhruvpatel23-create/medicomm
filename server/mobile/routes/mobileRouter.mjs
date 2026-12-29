import { HttpError } from "../../security.mjs";
import { buildMobileOpenApiSpec, renderMobileSwaggerHtml } from "../docs/openApiSpec.mjs";

/**
 * Mobile App API: Isolated /api/mobile/v1/* router.
 */
export function createMobileRouter({ authController, homeController, practiceController, sendJson, sendHtml }) {
  const sendDocsHtml = sendHtml ?? ((response, html) => {
    if (typeof response?.writeHead === "function" && typeof response?.end === "function") {
      response.writeHead(200, {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store",
      });
      response.end(html);
      return;
    }
    return { status: 200, html };
  });

  return async function handleMobileRequest(request, response, url) {
    const path = url.pathname;
    const method = request.method;

    if (method === "GET" && path === "/api/mobile/v1/health") {
      return sendJson(response, 200, { status: "ok", apiVersion: "v1" });
    }
    if (method === "GET" && path === "/api/mobile/v1/openapi.json") {
      return sendJson(response, 200, buildMobileOpenApiSpec());
    }
    if (method === "GET" && path === "/api/mobile/v1/docs") {
      return sendDocsHtml(response, renderMobileSwaggerHtml());
    }
    if (method === "POST" && path === "/api/mobile/v1/auth/login") {
      return await authController.login(request, response);
    }
    if (method === "POST" && path === "/api/mobile/v1/auth/signup") {
      return await authController.signup(request, response);
    }
    if (method === "GET" && path === "/api/mobile/v1/auth/session") {
      return authController.session(request, response);
    }
    if (method === "POST" && path === "/api/mobile/v1/auth/logout") {
      return await authController.logout(request, response);
    }
    if (method === "DELETE" && path === "/api/mobile/v1/auth/account") {
      return await authController.deleteAccount(request, response);
    }

    if (homeController) {
      if (method === "GET" && path === "/api/mobile/v1/home") {
        return homeController.home(request, response);
      }
      if (method === "GET" && path === "/api/mobile/v1/home/university-subjects") {
        return homeController.universitySubjects(request, response, url);
      }
      if (method === "POST" && path === "/api/mobile/v1/home/grand-test/register") {
        return await homeController.registerGrandTest(request, response);
      }
    }

    if (practiceController) {
      if (method === "GET" && path === "/api/mobile/v1/practice/overview") {
        return practiceController.overview(request, response);
      }
      if (method === "GET" && path === "/api/mobile/v1/practice/subjects") {
        return practiceController.subjects(request, response, url);
      }
      if (method === "GET" && path === "/api/mobile/v1/practice/questions") {
        return practiceController.questions(request, response, url);
      }
      if (method === "POST" && path === "/api/mobile/v1/practice/attempt") {
        return await practiceController.submitAttempt(request, response);
      }
      if (method === "GET" && path === "/api/mobile/v1/practice/bookmarks") {
        return practiceController.bookmarks(request, response, url);
      }
      if (method === "POST" && path === "/api/mobile/v1/practice/bookmarks") {
        return await practiceController.updateBookmark(request, response);
      }
    }

    throw new HttpError(404, "Mobile API route not found.");
  };
}
