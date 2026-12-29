import { HttpError } from "../../security.mjs";
import { buildMobileOpenApiSpec, renderMobileSwaggerHtml } from "../docs/openApiSpec.mjs";

function matchPath(path, regex) {
  const m = regex.exec(path);
  return m ? m.slice(1).map(decodeURIComponent) : null;
}

/**
 * Mobile App API: Isolated /api/mobile/v1/* router.
 */
export function createMobileRouter({
  authController,
  homeController,
  practiceController,
  learningController,
  competeController,
  socialAccountController,
  sendJson,
  sendHtml,
}) {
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

    // System & Docs
    if (method === "GET" && path === "/api/mobile/v1/health") {
      return sendJson(response, 200, { status: "ok", apiVersion: "v1" });
    }
    if (method === "GET" && path === "/api/mobile/v1/openapi.json") {
      return sendJson(response, 200, buildMobileOpenApiSpec());
    }
    if (method === "GET" && path === "/api/mobile/v1/docs") {
      return sendDocsHtml(response, renderMobileSwaggerHtml());
    }

    // Auth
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

    // Home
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

    // Practice MCQs & Bookmarks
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

    // Topic-Wise, Custom Modules, Theory & Mock Tests
    if (learningController) {
      if (method === "GET" && path === "/api/mobile/v1/topic-wise/years-subjects") {
        return learningController.topicWiseYearsSubjects(request, response);
      }
      if (method === "GET" && path === "/api/mobile/v1/topic-wise/chapters") {
        return learningController.topicWiseChapters(request, response, url);
      }
      if (method === "GET" && path === "/api/mobile/v1/topic-wise/questions") {
        return learningController.topicWiseQuestions(request, response, url);
      }
      if (method === "POST" && path === "/api/mobile/v1/topic-wise/attempts") {
        return await learningController.topicWiseAttempts(request, response);
      }
      let m = method === "POST" && matchPath(path, /^\/api\/mobile\/v1\/topic-wise\/questions\/([^/]+)\/(bookmark|flag)$/);
      if (m) return await learningController.topicWiseToggle(request, response, m[0], m[1]);

      if (method === "GET" && path === "/api/mobile/v1/custom-modules/syllabus") {
        return learningController.customSyllabus(request, response, url);
      }
      if (method === "POST" && path === "/api/mobile/v1/custom-modules/tests") {
        return await learningController.customCreateTest(request, response);
      }
      m = method === "POST" && matchPath(path, /^\/api\/mobile\/v1\/custom-modules\/tests\/([^/]+)\/submit$/);
      if (m) return await learningController.customSubmitTest(request, response, m[0]);

      if (method === "GET" && path === "/api/mobile/v1/theory/subjects") {
        return learningController.theorySubjects(request, response);
      }
      if (method === "GET" && path === "/api/mobile/v1/theory/clinical-cases/chapters") {
        return learningController.clinicalCaseChapters(request, response, url);
      }
      if (method === "POST" && path === "/api/mobile/v1/theory/clinical-cases/generate") {
        return await learningController.generateClinicalCases(request, response);
      }
      m = method === "POST" && matchPath(path, /^\/api\/mobile\/v1\/theory\/clinical-cases\/([^/]+)\/submit$/);
      if (m) return await learningController.submitClinicalCase(request, response, m[0]);

      if (method === "GET" && path === "/api/mobile/v1/theory/short-notes/topics") {
        return learningController.shortNoteTopics(request, response, url);
      }
      if (method === "POST" && path === "/api/mobile/v1/theory/short-notes/generate-prompt") {
        return await learningController.generateShortNotePrompt(request, response);
      }
      if (method === "POST" && path === "/api/mobile/v1/theory/short-notes") {
        return await learningController.createShortNote(request, response);
      }
      if (method === "GET" && path === "/api/mobile/v1/theory/short-notes/questions") {
        return learningController.shortNoteQuestions(request, response, url);
      }
      m = method === "POST" && matchPath(path, /^\/api\/mobile\/v1\/theory\/short-notes\/questions\/([^/]+)\/submit$/);
      if (m) return await learningController.submitShortNoteAnswer(request, response, m[0]);
      if (method === "POST" && path === "/api/mobile/v1/theory/notepad/save") {
        return await learningController.saveNotepad(request, response);
      }

      if (method === "GET" && path === "/api/mobile/v1/tests") {
        return learningController.listTests(request, response, url);
      }
      if (method === "GET" && path === "/api/mobile/v1/tests/blueprint") {
        return learningController.testBlueprint(request, response, url);
      }
      if (method === "GET" && path === "/api/mobile/v1/tests/attempts") {
        return learningController.testAttempts(request, response, url);
      }
      m = method === "POST" && matchPath(path, /^\/api\/mobile\/v1\/tests\/([^/]+)\/start$/);
      if (m) return await learningController.startTest(request, response, m[0], url);
      m = method === "PUT" && matchPath(path, /^\/api\/mobile\/v1\/tests\/([^/]+)\/save-exit$/);
      if (m) return await learningController.saveExitTest(request, response, m[0]);
      m = method === "POST" && matchPath(path, /^\/api\/mobile\/v1\/tests\/([^/]+)\/submit-part$/);
      if (m) return await learningController.submitTestPart(request, response, m[0]);
      m = method === "GET" && matchPath(path, /^\/api\/mobile\/v1\/tests\/([^/]+)\/result$/);
      if (m) return learningController.testResult(request, response, m[0], url);
    }

    // Compete, Analytics & Leaderboard
    if (competeController) {
      if (method === "GET" && path === "/api/mobile/v1/compete/stats") {
        return competeController.stats(request, response);
      }
      if (method === "POST" && path === "/api/mobile/v1/compete/matchmaking") {
        return await competeController.matchmaking(request, response);
      }
      if (method === "POST" && path === "/api/mobile/v1/compete/rooms") {
        return await competeController.createRoom(request, response);
      }
      const roomMatch = method === "DELETE" && matchPath(path, /^\/api\/mobile\/v1\/compete\/rooms\/([^/]+)$/);
      if (roomMatch) return await competeController.cancelRoom(request, response, roomMatch[0]);
      if (method === "GET" && path === "/api/mobile/v1/compete/practice-duel/questions") {
        return competeController.practiceDuelQuestions(request, response, url);
      }
      if (method === "POST" && path === "/api/mobile/v1/compete/practice-duel/submit") {
        return await competeController.submitPracticeDuel(request, response);
      }
      if (method === "GET" && path === "/api/mobile/v1/analytics/overview") {
        return competeController.analyticsOverview(request, response, url);
      }
      if (method === "GET" && path === "/api/mobile/v1/leaderboard") {
        return competeController.leaderboard(request, response, url);
      }
      if (method === "GET" && path === "/api/mobile/v1/leaderboard/filters") {
        return competeController.leaderboardFilters(request, response);
      }
    }

    // Community, Friends, Chats, Profile, Notifications & Subscriptions
    if (socialAccountController) {
      if (method === "GET" && path === "/api/mobile/v1/communities") {
        return socialAccountController.communities(request, response, url);
      }
      if (method === "POST" && path === "/api/mobile/v1/communities") {
        return await socialAccountController.createCommunity(request, response);
      }
      let m = method === "POST" && matchPath(path, /^\/api\/mobile\/v1\/communities\/([^/]+)\/join$/);
      if (m) return await socialAccountController.joinCommunity(request, response, m[0]);

      if (method === "GET" && path === "/api/mobile/v1/friends") {
        return socialAccountController.friends(request, response, url);
      }
      if (method === "GET" && path === "/api/mobile/v1/friends/requests") {
        return socialAccountController.friendRequests(request, response);
      }
      m = method === "POST" && matchPath(path, /^\/api\/mobile\/v1\/friends\/requests\/([^/]+)\/(accept|decline)$/);
      if (m) return await socialAccountController.respondFriendRequest(request, response, m[0], m[1] === "accept");
      if (method === "GET" && path === "/api/mobile/v1/users/search") {
        return socialAccountController.searchUsers(request, response, url);
      }
      if (method === "POST" && path === "/api/mobile/v1/friends/add") {
        return await socialAccountController.addFriend(request, response);
      }

      m = method === "GET" && matchPath(path, /^\/api\/mobile\/v1\/chats\/friends\/([^/]+)\/messages$/);
      if (m) return socialAccountController.friendMessages(request, response, m[0], url);
      m = method === "POST" && matchPath(path, /^\/api\/mobile\/v1\/chats\/friends\/([^/]+)\/messages$/);
      if (m) return await socialAccountController.sendFriendMessage(request, response, m[0]);
      m = method === "DELETE" && matchPath(path, /^\/api\/mobile\/v1\/chats\/friends\/([^/]+)\/messages\/([^/]+)$/);
      if (m) return await socialAccountController.deleteFriendMessage(request, response, m[0], m[1]);

      m = method === "GET" && matchPath(path, /^\/api\/mobile\/v1\/chats\/communities\/([^/]+)\/messages$/);
      if (m) return socialAccountController.communityMessages(request, response, m[0], url);
      m = method === "POST" && matchPath(path, /^\/api\/mobile\/v1\/chats\/communities\/([^/]+)\/messages$/);
      if (m) return await socialAccountController.sendCommunityMessage(request, response, m[0]);
      m = method === "DELETE" && matchPath(path, /^\/api\/mobile\/v1\/chats\/communities\/([^/]+)\/messages\/([^/]+)$/);
      if (m) return await socialAccountController.deleteCommunityMessage(request, response, m[0], m[1]);

      if (method === "GET" && path === "/api/mobile/v1/user/profile") {
        return socialAccountController.profile(request, response);
      }
      if (method === "PUT" && path === "/api/mobile/v1/user/profile") {
        return await socialAccountController.updateProfile(request, response);
      }
      if (method === "POST" && path === "/api/mobile/v1/user/profile/photo") {
        return await socialAccountController.updateProfilePhoto(request, response);
      }
      if (method === "GET" && path === "/api/mobile/v1/user/summary") {
        return socialAccountController.userSummary(request, response);
      }
      if (method === "GET" && path === "/api/mobile/v1/notifications") {
        return socialAccountController.notifications(request, response, url);
      }
      m = method === "PUT" && matchPath(path, /^\/api\/mobile\/v1\/notifications\/([^/]+)\/read$/);
      if (m) return await socialAccountController.markNotificationRead(request, response, m[0]);

      if (method === "GET" && path === "/api/mobile/v1/subscriptions/plans") {
        return socialAccountController.subscriptionPlans(request, response);
      }
      if (method === "POST" && path === "/api/mobile/v1/subscriptions/checkout") {
        return await socialAccountController.checkoutSubscription(request, response);
      }
    }

    throw new HttpError(404, "Mobile API route not found.");
  };
}
