/**
 * Mobile App API: OpenAPI 3.0.3 specification & Swagger UI HTML renderer.
 */
export function buildMobileOpenApiSpec({ serverUrl = "" } = {}) {
  return {
    openapi: "3.0.3",
    info: {
      title: "Medulla Prep Mobile API",
      version: "1.0.0",
      description:
        "Isolated Mobile App API (/api/mobile/v1) for the Flutter client. All authenticated routes use Bearer tokens and return minimal key-only payloads.",
    },
    servers: serverUrl ? [{ url: serverUrl }] : [{ url: "/" }],
    components: {
      securitySchemes: {
        BearerAuth: {
          type: "http",
          scheme: "bearer",
          description: "Session token returned by /api/mobile/v1/auth/login or /signup",
        },
      },
      schemas: {
        ErrorResponse: {
          type: "object",
          properties: {
            error: { type: "string" },
          },
        },
        TokenStatus: {
          type: "object",
          properties: {
            allowance: { type: "integer" },
            remaining: { type: "integer" },
            resetsAt: { type: ["string", "null"], format: "date-time" },
          },
        },
        AuthTokenResponse: {
          type: "object",
          properties: {
            token: { type: "string" },
            userId: { type: "string" },
            hasPracticeAccess: { type: "boolean" },
            plan: { type: ["string", "null"] },
            subscriptionExpiresAt: { type: ["string", "null"] },
            tokens: { $ref: "#/components/schemas/TokenStatus" },
          },
        },
        HomeResponse: {
          type: "object",
          properties: {
            userId: { type: "string" },
            name: { type: "string" },
            profileImageUrl: { type: ["string", "null"] },
            tokens: { $ref: "#/components/schemas/TokenStatus" },
            unreadNotificationsCount: { type: "integer" },
            stats: {
              type: "object",
              properties: {
                mcqCount: { type: "integer" },
                communitiesCount: { type: "integer" },
              },
            },
            grandTest: {
              type: ["object", "null"],
              properties: {
                id: { type: "string" },
                testId: { type: "string" },
                startsAt: { type: "string", format: "date-time" },
                waitingRoomOpensAt: { type: "string", format: "date-time" },
                latestStartAt: { type: "string", format: "date-time" },
                timeZone: { type: "string" },
                registered: { type: "boolean" },
                registrationOpen: { type: "boolean" },
              },
            },
          },
        },
        UniversitySubjectsResponse: {
          type: "object",
          properties: {
            total: { type: "integer" },
            limit: { type: "integer" },
            offset: { type: "integer" },
            items: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  id: { type: "string" },
                  questionCount: { type: "integer" },
                  reviewedCount: { type: "integer" },
                },
              },
            },
          },
        },
        GrandTestRegisterResponse: {
          type: "object",
          properties: {
            registered: { type: "boolean" },
            promotionId: { type: "string" },
            testId: { type: "string" },
            registeredAt: { type: "string", format: "date-time" },
          },
        },
      },
    },
    paths: {
      "/api/mobile/v1/health": {
        get: {
          tags: ["System"],
          summary: "Health check",
          responses: {
            200: {
              description: "API is healthy",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      status: { type: "string", example: "ok" },
                      apiVersion: { type: "string", example: "v1" },
                    },
                  },
                },
              },
            },
          },
        },
      },
      "/api/mobile/v1/auth/login": {
        post: {
          tags: ["Auth"],
          summary: "Sign in with email & password",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["email", "password"],
                  properties: {
                    email: { type: "string", format: "email" },
                    password: { type: "string" },
                  },
                },
              },
            },
          },
          responses: {
            200: {
              description: "Authenticated",
              content: { "application/json": { schema: { $ref: "#/components/schemas/AuthTokenResponse" } } },
            },
            401: { description: "Invalid credentials", content: { "application/json": { schema: { $ref: "#/components/schemas/ErrorResponse" } } } },
          },
        },
      },
      "/api/mobile/v1/auth/signup": {
        post: {
          tags: ["Auth"],
          summary: "Register a new student account",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["username", "email", "medicalCollege", "mbbsBatch", "medicalState", "contactNumber", "password"],
                  properties: {
                    username: { type: "string" },
                    email: { type: "string", format: "email" },
                    medicalCollege: { type: "string" },
                    mbbsBatch: { type: "integer" },
                    medicalState: { type: "string" },
                    medicalCountry: { type: "string" },
                    contactNumber: { type: "string" },
                    password: { type: "string" },
                  },
                },
              },
            },
          },
          responses: {
            201: {
              description: "Account created",
              content: { "application/json": { schema: { $ref: "#/components/schemas/AuthTokenResponse" } } },
            },
            409: { description: "Duplicate account", content: { "application/json": { schema: { $ref: "#/components/schemas/ErrorResponse" } } } },
          },
        },
      },
      "/api/mobile/v1/auth/session": {
        get: {
          tags: ["Auth"],
          summary: "Check current Bearer session",
          security: [{ BearerAuth: [] }],
          responses: {
            200: {
              description: "Session state",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      authenticated: { type: "boolean" },
                      userId: { type: ["string", "null"] },
                      hasPracticeAccess: { type: "boolean" },
                      plan: { type: ["string", "null"] },
                      subscriptionExpiresAt: { type: ["string", "null"] },
                      tokens: { oneOf: [{ $ref: "#/components/schemas/TokenStatus" }, { type: "null" }] },
                    },
                  },
                },
              },
            },
          },
        },
      },
      "/api/mobile/v1/auth/logout": {
        post: {
          tags: ["Auth"],
          summary: "Revoke current Bearer session",
          security: [{ BearerAuth: [] }],
          responses: {
            200: { description: "Logged out" },
          },
        },
      },
      "/api/mobile/v1/auth/account": {
        delete: {
          tags: ["Auth"],
          summary: "Delete authenticated user account",
          security: [{ BearerAuth: [] }],
          responses: {
            200: { description: "Account deleted" },
            401: { description: "Authentication required" },
          },
        },
      },
      "/api/mobile/v1/home": {
        get: {
          tags: ["Home"],
          summary: "Get home screen summary keys, stats, tokens, and grand test status",
          security: [{ BearerAuth: [] }],
          responses: {
            200: {
              description: "Home summary",
              content: { "application/json": { schema: { $ref: "#/components/schemas/HomeResponse" } } },
            },
            401: { description: "Authentication required", content: { "application/json": { schema: { $ref: "#/components/schemas/ErrorResponse" } } } },
          },
        },
      },
      "/api/mobile/v1/home/university-subjects": {
        get: {
          tags: ["Home"],
          summary: "List university prep subjects with question and reviewed counts",
          security: [{ BearerAuth: [] }],
          parameters: [
            { name: "search", in: "query", schema: { type: "string" }, description: "Filter by subject ID" },
            { name: "limit", in: "query", schema: { type: "integer", default: 20, minimum: 1, maximum: 100 } },
            { name: "offset", in: "query", schema: { type: "integer", default: 0, minimum: 0 } },
          ],
          responses: {
            200: {
              description: "Paginated subjects",
              content: { "application/json": { schema: { $ref: "#/components/schemas/UniversitySubjectsResponse" } } },
            },
            401: { description: "Authentication required", content: { "application/json": { schema: { $ref: "#/components/schemas/ErrorResponse" } } } },
          },
        },
      },
      "/api/mobile/v1/home/grand-test/register": {
        post: {
          tags: ["Home"],
          summary: "Register authenticated user for the active Grand Test",
          security: [{ BearerAuth: [] }],
          responses: {
            200: {
              description: "Registration confirmed",
              content: { "application/json": { schema: { $ref: "#/components/schemas/GrandTestRegisterResponse" } } },
            },
            401: { description: "Authentication required", content: { "application/json": { schema: { $ref: "#/components/schemas/ErrorResponse" } } } },
          },
        },
      },
      "/api/mobile/v1/practice/overview": {
        get: {
          tags: ["Practice"],
          summary: "Get practice overview stats, continueSubject, and mode counts",
          security: [{ BearerAuth: [] }],
          responses: {
            200: { description: "Practice overview" },
            401: { description: "Authentication required" },
          },
        },
      },
      "/api/mobile/v1/practice/subjects": {
        get: {
          tags: ["Practice"],
          summary: "List subjects/sessions for a practice mode (pyq, ai, fmge, usmle)",
          security: [{ BearerAuth: [] }],
          parameters: [
            { name: "mode", in: "query", schema: { type: "string", enum: ["pyq", "ai", "fmge", "usmle"], default: "pyq" } },
            { name: "search", in: "query", schema: { type: "string" } },
            { name: "limit", in: "query", schema: { type: "integer", default: 20, minimum: 1, maximum: 100 } },
            { name: "offset", in: "query", schema: { type: "integer", default: 0, minimum: 0 } },
          ],
          responses: {
            200: { description: "Paginated subjects" },
            400: { description: "Invalid mode" },
            401: { description: "Authentication required" },
          },
        },
      },
      "/api/mobile/v1/practice/questions": {
        get: {
          tags: ["Practice"],
          summary: "List paginated questions for a subject with plan gating and bookmark/attempt flags",
          security: [{ BearerAuth: [] }],
          parameters: [
            { name: "mode", in: "query", schema: { type: "string", enum: ["pyq", "ai", "fmge", "usmle"], default: "pyq" } },
            { name: "subjectId", in: "query", required: true, schema: { type: "string" } },
            { name: "year", in: "query", schema: { type: "integer" } },
            { name: "topic", in: "query", schema: { type: "string" } },
            { name: "search", in: "query", schema: { type: "string" } },
            { name: "limit", in: "query", schema: { type: "integer", default: 20, minimum: 1, maximum: 100 } },
            { name: "offset", in: "query", schema: { type: "integer", default: 0, minimum: 0 } },
          ],
          responses: {
            200: { description: "Paginated questions" },
            400: { description: "Invalid parameters" },
            401: { description: "Authentication required" },
            404: { description: "Subject not found" },
          },
        },
      },
      "/api/mobile/v1/practice/attempt": {
        post: {
          tags: ["Practice"],
          summary: "Submit an MCQ answer attempt",
          security: [{ BearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["mode", "subjectId", "questionId"],
                  properties: {
                    id: { type: "string" },
                    mode: { type: "string", enum: ["pyq", "ai", "fmge", "usmle"] },
                    subjectId: { type: "string" },
                    questionId: { type: "string" },
                    selectedIndex: { type: "integer", minimum: 0 },
                    selectedAnswer: { type: "string" },
                    durationSeconds: { type: "integer", minimum: 0, maximum: 1800 },
                  },
                },
              },
            },
          },
          responses: {
            200: { description: "Attempt recorded" },
            400: { description: "Invalid attempt payload" },
            401: { description: "Authentication required" },
            404: { description: "Question not available" },
          },
        },
      },
      "/api/mobile/v1/practice/bookmarks": {
        get: {
          tags: ["Practice"],
          summary: "List saved question bookmarks",
          security: [{ BearerAuth: [] }],
          parameters: [
            { name: "mode", in: "query", schema: { type: "string", enum: ["pyq", "ai", "fmge", "usmle"] } },
            { name: "limit", in: "query", schema: { type: "integer", default: 20, minimum: 1, maximum: 100 } },
            { name: "offset", in: "query", schema: { type: "integer", default: 0, minimum: 0 } },
          ],
          responses: {
            200: { description: "Paginated bookmarks" },
            401: { description: "Authentication required" },
          },
        },
        post: {
          tags: ["Practice"],
          summary: "Save or remove a question bookmark",
          security: [{ BearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["mode", "subjectId", "questionId", "saved"],
                  properties: {
                    mode: { type: "string", enum: ["pyq", "ai", "fmge", "usmle"] },
                    subjectId: { type: "string" },
                    questionId: { type: "string" },
                    saved: { type: "boolean" },
                  },
                },
              },
            },
          },
          responses: {
            200: { description: "Bookmark updated" },
            400: { description: "Invalid payload" },
            401: { description: "Authentication required" },
            404: { description: "Question not available" },
          },
        },
      },
    },
  };
}

/**
 * Mobile App API: Render standalone Swagger UI HTML pointing to /api/mobile/v1/openapi.json.
 */
export function renderMobileSwaggerHtml() {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Medulla Prep Mobile API Docs</title>
  <link rel="stylesheet" href="https://unpkg.com/swagger-ui-dist@5/swagger-ui.css" />
</head>
<body>
  <div id="swagger-ui"></div>
  <script src="https://unpkg.com/swagger-ui-dist@5/swagger-ui-bundle.js"></script>
  <script>
    window.ui = SwaggerUIBundle({
      url: "/api/mobile/v1/openapi.json",
      dom_id: "#swagger-ui",
      persistAuthorization: true,
    });
  </script>
</body>
</html>`;
}
