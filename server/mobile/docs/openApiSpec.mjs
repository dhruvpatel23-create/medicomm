/**
 * Mobile App API: OpenAPI 3.0.3 specification & Swagger UI HTML renderer.
 * Every 200/201 response schema matches the exact JSON keys returned by the mobile controllers/services.
 */
const okJson = (schema) => ({
  "application/json": { schema },
});

const errResponses = {
  400: { description: "Validation error", content: okJson({ $ref: "#/components/schemas/ErrorResponse" }) },
  401: { description: "Authentication required", content: okJson({ $ref: "#/components/schemas/ErrorResponse" }) },
  404: { description: "Resource not found", content: okJson({ $ref: "#/components/schemas/ErrorResponse" }) },
};

const paginationProps = {
  total: { type: "integer" },
  limit: { type: "integer" },
  offset: { type: "integer" },
};

const paginationParams = [
  { name: "limit", in: "query", schema: { type: "integer", default: 20, minimum: 1, maximum: 100 } },
  { name: "offset", in: "query", schema: { type: "integer", default: 0, minimum: 0 } },
];

export function buildMobileOpenApiSpec({ serverUrl = "" } = {}) {
  return {
    openapi: "3.0.3",
    info: {
      title: "Medulla Prep Mobile API",
      version: "1.0.0",
      description:
        "Isolated Mobile App API (/api/mobile/v1) for the Flutter client. All authenticated routes use Bearer tokens and return minimal key-only payloads aligned with the Flutter models.",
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
          properties: { message: { type: "string" }, error: { type: "string" } },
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
            profileImageUrl: { type: ["string", "null"] },
            tokens: { $ref: "#/components/schemas/TokenStatus" },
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
              content: okJson({
                type: "object",
                properties: { status: { type: "string", example: "ok" }, apiVersion: { type: "string", example: "v1" } },
              }),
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
            content: okJson({
              type: "object",
              required: ["email", "password"],
              properties: { email: { type: "string", format: "email" }, password: { type: "string" } },
            }),
          },
          responses: {
            200: { description: "Authenticated", content: okJson({ $ref: "#/components/schemas/AuthTokenResponse" }) },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/auth/signup": {
        post: {
          tags: ["Auth"],
          summary: "Register a new student account (supports application/json or multipart/form-data with optional profile image)",
          requestBody: {
            required: true,
            content: {
              "multipart/form-data": {
                schema: {
                  type: "object",
                  required: ["username", "email", "password"],
                  properties: {
                    username: { type: "string" },
                    email: { type: "string", format: "email" },
                    batch: { type: "string", example: "2022 Batch" },
                    mbbsBatch: { type: "integer" },
                    phone: { type: "string" },
                    contactNumber: { type: "string" },
                    state: { type: "string" },
                    medicalState: { type: "string" },
                    city: { type: "string" },
                    country: { type: "string" },
                    medicalCountry: { type: "string" },
                    medicalCollege: { type: "string" },
                    password: { type: "string" },
                    image: { type: "string", format: "binary", description: "Optional profile photo (PNG, JPEG, WebP, or GIF up to 5 MB)" },
                  },
                },
              },
              "application/json": {
                schema: {
                  type: "object",
                  required: ["username", "email", "password"],
                  properties: {
                    username: { type: "string" },
                    email: { type: "string", format: "email" },
                    medicalCollege: { type: "string" },
                    mbbsBatch: { type: "integer" },
                    batch: { type: "string" },
                    medicalState: { type: "string" },
                    state: { type: "string" },
                    city: { type: "string" },
                    medicalCountry: { type: "string" },
                    country: { type: "string" },
                    contactNumber: { type: "string" },
                    phone: { type: "string" },
                    password: { type: "string" },
                  },
                },
              },
            },
          },
          responses: {
            201: { description: "Account created", content: okJson({ $ref: "#/components/schemas/AuthTokenResponse" }) },
            400: errResponses[400],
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
              content: okJson({
                type: "object",
                properties: {
                  authenticated: { type: "boolean" },
                  userId: { type: ["string", "null"] },
                  hasPracticeAccess: { type: "boolean" },
                  plan: { type: ["string", "null"] },
                  subscriptionExpiresAt: { type: ["string", "null"] },
                  tokens: { oneOf: [{ $ref: "#/components/schemas/TokenStatus" }, { type: "null" }] },
                },
              }),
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
            200: { description: "Logged out", content: okJson({ type: "object", properties: { loggedOut: { type: "boolean" } } }) },
          },
        },
      },
      "/api/mobile/v1/auth/account": {
        delete: {
          tags: ["Auth"],
          summary: "Delete authenticated user account",
          security: [{ BearerAuth: [] }],
          responses: {
            200: { description: "Account deleted", content: okJson({ type: "object", properties: { deleted: { type: "boolean" } } }) },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/home": {
        get: {
          tags: ["Home"],
          summary: "Get home summary keys, stats, tokens, and grand test status",
          security: [{ BearerAuth: [] }],
          responses: {
            200: {
              description: "Home summary",
              content: okJson({
                type: "object",
                properties: {
                  userId: { type: "string" },
                  name: { type: "string" },
                  profileImageUrl: { type: ["string", "null"] },
                  tokens: { $ref: "#/components/schemas/TokenStatus" },
                  unreadNotificationsCount: { type: "integer" },
                  stats: { type: "object", properties: { mcqCount: { type: "integer" }, communitiesCount: { type: "integer" } } },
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
              }),
            },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/home/university-subjects": {
        get: {
          tags: ["Home"],
          summary: "List university prep subjects in UI order",
          security: [{ BearerAuth: [] }],
          parameters: [{ name: "search", in: "query", schema: { type: "string" } }],
          responses: {
            200: {
              description: "University subjects fetched successfully",
              content: okJson({
                type: "object",
                properties: {
                  status: { type: "boolean", example: true },
                  message: { type: "string", example: "University subjects fetched successfully" },
                  data: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        id: { type: "integer", example: 1 },
                        name: { type: "string", example: "Anatomy" },
                        image: { type: "string", example: "https://medullaprep.com/icons/subjects/anatomy.svg" },
                        bg_color: { type: "string", example: "#E7F2FF" },
                      },
                    },
                  },
                },
              }),
            },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/home/grand-test/register": {
        post: {
          tags: ["Home"],
          summary: "Register for the active Grand Test",
          security: [{ BearerAuth: [] }],
          responses: {
            200: {
              description: "Registered",
              content: okJson({
                type: "object",
                properties: {
                  registered: { type: "boolean" },
                  promotionId: { type: "string" },
                  testId: { type: "string" },
                  registeredAt: { type: "string", format: "date-time" },
                },
              }),
            },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/practice/overview": {
        get: {
          tags: ["Practice"],
          summary: "Get practice overview stats and continueSubject",
          security: [{ BearerAuth: [] }],
          responses: {
            200: {
              description: "Practice overview",
              content: okJson({
                type: "object",
                properties: {
                  hasPracticeAccess: { type: "boolean" },
                  plan: { type: ["string", "null"] },
                  tokens: { $ref: "#/components/schemas/TokenStatus" },
                  stats: {
                    type: "object",
                    properties: {
                      attemptedCount: { type: "integer" },
                      correctCount: { type: "integer" },
                      streak: { type: "integer" },
                      rating: { type: "integer" },
                    },
                  },
                  continueSubject: {
                    type: ["object", "null"],
                    properties: {
                      mode: { type: "string" },
                      subjectId: { type: "string" },
                      answeredCount: { type: "integer" },
                      questionCount: { type: "integer" },
                    },
                  },
                  counts: {
                    type: "object",
                    properties: {
                      pyqSubjects: { type: "integer" },
                      aiSubjects: { type: "integer" },
                      fmgeSessions: { type: "integer" },
                      usmleSubjects: { type: "integer" },
                      usmleModules: { type: "integer" },
                      bookmarks: { type: "integer" },
                    },
                  },
                },
              }),
            },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/practice/subjects": {
        get: {
          tags: ["Practice"],
          summary: "List subjects/sessions for a practice mode",
          security: [{ BearerAuth: [] }],
          parameters: [
            { name: "mode", in: "query", schema: { type: "string", enum: ["pyq", "ai", "fmge", "usmle"], default: "pyq" } },
            { name: "search", in: "query", schema: { type: "string" } },
            ...paginationParams,
          ],
          responses: {
            200: {
              description: "Subjects",
              content: okJson({
                type: "object",
                properties: {
                  mode: { type: "string" },
                  ...paginationProps,
                  items: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        id: { type: "string" },
                        questionCount: { type: "integer" },
                        unlockedCount: { type: "integer" },
                        answeredCount: { type: "integer" },
                        years: { type: "array", items: { type: "integer" } },
                      },
                    },
                  },
                },
              }),
            },
            400: errResponses[400],
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/practice/questions": {
        get: {
          tags: ["Practice"],
          summary: "List paginated questions for a subject",
          security: [{ BearerAuth: [] }],
          parameters: [
            { name: "mode", in: "query", schema: { type: "string", enum: ["pyq", "ai", "fmge", "usmle"], default: "pyq" } },
            { name: "subjectId", in: "query", required: true, schema: { type: "string" } },
            { name: "year", in: "query", schema: { type: "integer" } },
            { name: "topic", in: "query", schema: { type: "string" } },
            { name: "search", in: "query", schema: { type: "string" } },
            ...paginationParams,
          ],
          responses: {
            200: {
              description: "Questions",
              content: okJson({
                type: "object",
                properties: {
                  mode: { type: "string" },
                  subjectId: { type: "string" },
                  ...paginationProps,
                  items: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        id: { type: "string" },
                        locked: { type: "boolean" },
                        year: { type: ["integer", "null"] },
                        topic: { type: ["string", "null"] },
                        prompt: { type: "string" },
                        leadIn: { type: "string" },
                        options: { type: "array", items: { type: "string" } },
                        answerIndex: { type: "integer" },
                        explanation: { type: "string" },
                        imageUrls: { type: "array", items: { type: "string" } },
                        bookmarked: { type: "boolean" },
                        attempt: { type: ["object", "null"] },
                      },
                    },
                  },
                },
              }),
            },
            401: errResponses[401],
            404: errResponses[404],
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
            content: okJson({
              type: "object",
              required: ["mode", "subjectId", "questionId"],
              properties: {
                id: { type: "string" },
                mode: { type: "string", enum: ["pyq", "ai", "fmge", "usmle"] },
                subjectId: { type: "string" },
                questionId: { type: "string" },
                selectedIndex: { type: "integer" },
                selectedAnswer: { type: "string" },
                durationSeconds: { type: "integer" },
              },
            }),
          },
          responses: {
            200: {
              description: "Attempt recorded",
              content: okJson({
                type: "object",
                properties: {
                  attempt: {
                    type: "object",
                    properties: {
                      id: { type: "string" },
                      questionId: { type: "string" },
                      subjectId: { type: "string" },
                      mode: { type: "string" },
                      correct: { type: "boolean" },
                      firstAttemptCorrect: { type: "boolean" },
                      answeredAt: { type: "string", format: "date-time" },
                    },
                  },
                  progress: { type: "object" },
                  rating: { type: "integer" },
                  streak: { type: "integer" },
                },
              }),
            },
            400: errResponses[400],
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/practice/bookmarks": {
        get: {
          tags: ["Practice"],
          summary: "List saved bookmarks",
          security: [{ BearerAuth: [] }],
          parameters: [{ name: "mode", in: "query", schema: { type: "string" } }, ...paginationParams],
          responses: {
            200: {
              description: "Bookmarks",
              content: okJson({
                type: "object",
                properties: {
                  ...paginationProps,
                  items: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        questionId: { type: "string" },
                        subjectId: { type: "string" },
                        mode: { type: "string" },
                        topic: { type: ["string", "null"] },
                        year: { type: ["integer", "null"] },
                        preview: { type: "string" },
                        savedAt: { type: ["string", "null"] },
                      },
                    },
                  },
                },
              }),
            },
            401: errResponses[401],
          },
        },
        post: {
          tags: ["Practice"],
          summary: "Save or remove a question bookmark",
          security: [{ BearerAuth: [] }],
          requestBody: {
            required: true,
            content: okJson({
              type: "object",
              required: ["mode", "subjectId", "questionId", "saved"],
              properties: { mode: { type: "string" }, subjectId: { type: "string" }, questionId: { type: "string" }, saved: { type: "boolean" } },
            }),
          },
          responses: {
            200: {
              description: "Bookmark updated",
              content: okJson({
                type: "object",
                properties: {
                  questionId: { type: "string" },
                  subjectId: { type: "string" },
                  mode: { type: "string" },
                  saved: { type: "boolean" },
                  totalBookmarks: { type: "integer" },
                },
              }),
            },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/topic-wise/years-subjects": {
        get: {
          tags: ["Topic-Wise"],
          summary: "List MBBS years and subjects with question counts",
          security: [{ BearerAuth: [] }],
          responses: {
            200: {
              description: "Years and subjects",
              content: okJson({
                type: "object",
                properties: {
                  years: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        id: { type: "string" },
                        subjects: {
                          type: "array",
                          items: { type: "object", properties: { id: { type: "string" }, questionCount: { type: "integer" } } },
                        },
                      },
                    },
                  },
                },
              }),
            },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/topic-wise/chapters": {
        get: {
          tags: ["Topic-Wise"],
          summary: "List chapters and nested topics for a subject",
          security: [{ BearerAuth: [] }],
          parameters: [{ name: "subjectId", in: "query", required: true, schema: { type: "string" } }],
          responses: {
            200: {
              description: "Chapters",
              content: okJson({
                type: "object",
                properties: {
                  subjectId: { type: "string" },
                  chapters: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        id: { type: "string" },
                        number: { type: "integer" },
                        title: { type: "string" },
                        topicCount: { type: "integer" },
                        questionCount: { type: "integer" },
                        answeredCount: { type: "integer" },
                        neetPgQuestionCount: { type: "integer" },
                        neetPgAnsweredCount: { type: "integer" },
                        topics: {
                          type: "array",
                          items: {
                            type: "object",
                            properties: {
                              id: { type: "string" },
                              number: { type: "integer" },
                              title: { type: "string" },
                              questionCount: { type: "integer" },
                              answeredCount: { type: "integer" },
                            },
                          },
                        },
                      },
                    },
                  },
                },
              }),
            },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/topic-wise/questions": {
        get: {
          tags: ["Topic-Wise"],
          summary: "List topic-wise MCQs",
          security: [{ BearerAuth: [] }],
          parameters: [
            { name: "subjectId", in: "query", required: true, schema: { type: "string" } },
            { name: "chapterId", in: "query", schema: { type: "string" } },
            { name: "topicId", in: "query", schema: { type: "string" } },
            { name: "mode", in: "query", schema: { type: "string", enum: ["topic", "neet_pg"], default: "topic" } },
            ...paginationParams,
          ],
          responses: {
            200: {
              description: "Topic-wise questions",
              content: okJson({
                type: "object",
                properties: {
                  subjectId: { type: "string" },
                  chapterId: { type: ["string", "null"] },
                  topicId: { type: ["string", "null"] },
                  mode: { type: "string" },
                  ...paginationProps,
                  items: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        id: { type: "string" },
                        locked: { type: "boolean" },
                        question: { type: "string" },
                        options: { type: "array", items: { type: "string" } },
                        correctIndex: { type: "integer" },
                        explanation: { type: "string" },
                        saved: { type: "boolean" },
                        flagged: { type: "boolean" },
                        attempt: { type: ["object", "null"] },
                      },
                    },
                  },
                },
              }),
            },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/topic-wise/attempts": {
        post: {
          tags: ["Topic-Wise"],
          summary: "Submit topic-wise batch attempts",
          security: [{ BearerAuth: [] }],
          requestBody: {
            required: true,
            content: okJson({
              type: "object",
              required: ["subjectId", "answers"],
              properties: {
                subjectId: { type: "string" },
                answers: {
                  type: "array",
                  items: {
                    type: "object",
                    required: ["questionId", "selectedIndex"],
                    properties: { questionId: { type: "string" }, selectedIndex: { type: "integer" } },
                  },
                },
              },
            }),
          },
          responses: {
            200: {
              description: "Batch saved",
              content: okJson({
                type: "object",
                properties: {
                  subjectId: { type: "string" },
                  savedCount: { type: "integer" },
                  score: { type: "integer" },
                  total: { type: "integer" },
                  rating: { type: "integer" },
                  streak: { type: "integer" },
                },
              }),
            },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/topic-wise/questions/{questionId}/bookmark": {
        post: {
          tags: ["Topic-Wise"],
          summary: "Toggle bookmark on a topic-wise question",
          security: [{ BearerAuth: [] }],
          parameters: [{ name: "questionId", in: "path", required: true, schema: { type: "string" } }],
          responses: {
            200: { description: "Updated", content: okJson({ type: "object", properties: { questionId: { type: "string" }, saved: { type: "boolean" } } }) },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/topic-wise/questions/{questionId}/flag": {
        post: {
          tags: ["Topic-Wise"],
          summary: "Toggle flag on a topic-wise question",
          security: [{ BearerAuth: [] }],
          parameters: [{ name: "questionId", in: "path", required: true, schema: { type: "string" } }],
          responses: {
            200: { description: "Updated", content: okJson({ type: "object", properties: { questionId: { type: "string" }, flagged: { type: "boolean" } } }) },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/custom-modules/syllabus": {
        get: {
          tags: ["Custom Modules"],
          summary: "Get syllabus subjects and chapters with unlocked question counts",
          security: [{ BearerAuth: [] }],
          parameters: [{ name: "q", in: "query", schema: { type: "string" } }],
          responses: {
            200: {
              description: "Syllabus",
              content: okJson({
                type: "object",
                properties: {
                  subjects: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        id: { type: "string" },
                        title: { type: "string" },
                        totalQuestions: { type: "integer" },
                        chapters: {
                          type: "array",
                          items: { type: "object", properties: { id: { type: "string" }, title: { type: "string" }, questionCount: { type: "integer" } } },
                        },
                      },
                    },
                  },
                },
              }),
            },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/custom-modules/tests": {
        post: {
          tags: ["Custom Modules"],
          summary: "Generate a custom module test",
          security: [{ BearerAuth: [] }],
          requestBody: {
            required: true,
            content: okJson({
              type: "object",
              required: ["questionCount"],
              properties: {
                chapterIds: { type: "array", items: { type: "string" } },
                subjectIds: { type: "array", items: { type: "string" } },
                questionCount: { type: "integer" },
              },
            }),
          },
          responses: {
            201: {
              description: "Test created",
              content: okJson({
                type: "object",
                properties: {
                  testId: { type: "string" },
                  totalQuestions: { type: "integer" },
                  questions: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        id: { type: "string" },
                        subject: { type: "string" },
                        question: { type: "string" },
                        options: { type: "array", items: { type: "string" } },
                        correctIndex: { type: "integer" },
                        explanation: { type: "string" },
                      },
                    },
                  },
                },
              }),
            },
            400: errResponses[400],
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/custom-modules/tests/{testId}/submit": {
        post: {
          tags: ["Custom Modules"],
          summary: "Submit a custom module test",
          security: [{ BearerAuth: [] }],
          parameters: [{ name: "testId", in: "path", required: true, schema: { type: "string" } }],
          requestBody: {
            required: true,
            content: okJson({
              type: "object",
              required: ["answers"],
              properties: {
                answers: { type: "array", items: { type: "object", properties: { questionId: { type: "string" }, selectedIndex: { type: "integer" } } } },
                elapsedSeconds: { type: "integer" },
              },
            }),
          },
          responses: {
            200: {
              description: "Test scored",
              content: okJson({
                type: "object",
                properties: {
                  testId: { type: "string" },
                  correctCount: { type: "integer" },
                  totalQuestions: { type: "integer" },
                  elapsedSeconds: { type: "integer" },
                  submittedAt: { type: "string", format: "date-time" },
                },
              }),
            },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/theory/subjects": {
        get: {
          tags: ["Theory"],
          summary: "List theory years and subjects",
          security: [{ BearerAuth: [] }],
          responses: {
            200: {
              description: "Theory subjects",
              content: okJson({
                type: "object",
                properties: {
                  tokens: { $ref: "#/components/schemas/TokenStatus" },
                  years: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        id: { type: "string" },
                        subjects: { type: "array", items: { type: "object", properties: { id: { type: "string" }, isHighlighted: { type: "boolean" } } } },
                      },
                    },
                  },
                },
              }),
            },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/theory/clinical-cases/chapters": {
        get: {
          tags: ["Theory"],
          summary: "List clinical case chapters for a subject",
          security: [{ BearerAuth: [] }],
          parameters: [{ name: "subjectId", in: "query", required: true, schema: { type: "string" } }],
          responses: {
            200: {
              description: "Chapters",
              content: okJson({
                type: "object",
                properties: {
                  tokens: { $ref: "#/components/schemas/TokenStatus" },
                  subjectId: { type: "string" },
                  chapters: {
                    type: "array",
                    items: { type: "object", properties: { id: { type: "string" }, numberLabel: { type: "string" }, title: { type: "string" }, questionCount: { type: "integer" } } },
                  },
                },
              }),
            },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/theory/clinical-cases/generate": {
        post: {
          tags: ["Theory"],
          summary: "Generate clinical cases",
          security: [{ BearerAuth: [] }],
          requestBody: {
            required: true,
            content: okJson({
              type: "object",
              required: ["subjectId", "privacyAccepted"],
              properties: { subjectId: { type: "string" }, chapterIds: { type: "array", items: { type: "string" } }, privacyAccepted: { type: "boolean" } },
            }),
          },
          responses: {
            200: {
              description: "Cases generated",
              content: okJson({
                type: "object",
                properties: {
                  tokens: { $ref: "#/components/schemas/TokenStatus" },
                  cases: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        id: { type: "string" },
                        chapterName: { type: "string" },
                        difficulty: { type: "string" },
                        stem: { type: "string" },
                        questions: { type: "array", items: { type: "object", properties: { label: { type: "string" }, question: { type: "string" }, marks: { type: "integer" } } } },
                      },
                    },
                  },
                },
              }),
            },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/theory/clinical-cases/{caseId}/submit": {
        post: {
          tags: ["Theory"],
          summary: "Submit clinical case response",
          security: [{ BearerAuth: [] }],
          parameters: [{ name: "caseId", in: "path", required: true, schema: { type: "string" } }],
          requestBody: { required: true, content: okJson({ type: "object", properties: { responseText: { type: "string" } } }) },
          responses: {
            200: {
              description: "Submitted",
              content: okJson({
                type: "object",
                properties: { caseId: { type: "string" }, tokens: { $ref: "#/components/schemas/TokenStatus" }, aiScore: { type: "integer" }, submittedAt: { type: "string", format: "date-time" } },
              }),
            },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/theory/short-notes/topics": {
        get: {
          tags: ["Theory"],
          summary: "List short-note topics for a subject",
          security: [{ BearerAuth: [] }],
          parameters: [{ name: "subjectId", in: "query", required: true, schema: { type: "string" } }],
          responses: {
            200: {
              description: "Topics",
              content: okJson({
                type: "object",
                properties: {
                  subjectId: { type: "string" },
                  reviewedQuestions: { type: "integer" },
                  totalQuestions: { type: "integer" },
                  customNotesCount: { type: "integer" },
                  topics: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        id: { type: "string" },
                        numberLabel: { type: "string" },
                        title: { type: "string" },
                        questionCount: { type: "integer" },
                        longAnswerCount: { type: "integer" },
                        reviewedCount: { type: "integer" },
                        isCustomNotes: { type: "boolean" },
                      },
                    },
                  },
                },
              }),
            },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/theory/short-notes/generate-prompt": {
        post: {
          tags: ["Theory"],
          summary: "Generate a short-note question prompt",
          security: [{ BearerAuth: [] }],
          requestBody: { required: true, content: okJson({ type: "object", required: ["subjectId", "promptTopic"], properties: { subjectId: { type: "string" }, promptTopic: { type: "string" } } }) },
          responses: {
            200: { description: "Generated prompt", content: okJson({ type: "object", properties: { subjectId: { type: "string" }, promptTopic: { type: "string" }, questionText: { type: "string" } } }) },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/theory/short-notes": {
        get: {
          tags: ["Theory"],
          summary: "List user's custom short notes",
          security: [{ BearerAuth: [] }],
          parameters: [{ name: "subjectId", in: "query", schema: { type: "string" } }],
          responses: {
            200: { description: "Custom short notes", content: okJson({ type: "object", properties: { total: { type: "integer" }, items: { type: "array", items: { type: "object", properties: { id: { type: "string" }, subjectId: { type: "string" }, questionText: { type: "string" }, format: { type: "string" }, createdAt: { type: "string" } } } } } }) },
            401: errResponses[401],
          },
        },
        post: {
          tags: ["Theory"],
          summary: "Create a custom short note",
          security: [{ BearerAuth: [] }],
          requestBody: { required: true, content: okJson({ type: "object", required: ["subjectId", "questionText"], properties: { subjectId: { type: "string" }, questionText: { type: "string" }, format: { type: "string", enum: ["SAQ", "LAQ"] } } }) },
          responses: {
            201: { description: "Created", content: okJson({ type: "object", properties: { id: { type: "string" }, userId: { type: "string" }, subjectId: { type: "string" }, questionText: { type: "string" }, format: { type: "string" }, createdAt: { type: "string", format: "date-time" } } }) },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/theory/short-notes/questions": {
        get: {
          tags: ["Theory"],
          summary: "List short-note questions",
          security: [{ BearerAuth: [] }],
          parameters: [
            { name: "subjectId", in: "query", required: true, schema: { type: "string" } },
            { name: "topicId", in: "query", schema: { type: "string" } },
            { name: "q", in: "query", schema: { type: "string" } },
            { name: "starredOnly", in: "query", schema: { type: "boolean" } },
            { name: "filter", in: "query", schema: { type: "string" } },
            ...paginationParams,
          ],
          responses: {
            200: {
              description: "Questions",
              content: okJson({
                type: "object",
                properties: {
                  ...paginationProps,
                  items: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        id: { type: "string" },
                        number: { type: "integer" },
                        title: { type: "string" },
                        type: { type: "string" },
                        isStarred: { type: "boolean" },
                        starCount: { type: "integer" },
                        isReviewed: { type: "boolean" },
                        aiScore: { type: ["integer", "null"] },
                        pageCount: { type: "integer" },
                      },
                    },
                  },
                },
              }),
            },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/theory/short-notes/questions/{questionId}/submit": {
        post: {
          tags: ["Theory"],
          summary: "Submit short-note answer for AI evaluation",
          security: [{ BearerAuth: [] }],
          parameters: [{ name: "questionId", in: "path", required: true, schema: { type: "string" } }],
          requestBody: { required: true, content: okJson({ type: "object", required: ["consentAccepted"], properties: { answerText: { type: "string" }, imageBase64: { type: "string" }, consentAccepted: { type: "boolean" } } }) },
          responses: {
            200: { description: "Reviewed", content: okJson({ type: "object", properties: { questionId: { type: "string" }, isReviewed: { type: "boolean" }, aiScore: { type: "integer" }, tokens: { $ref: "#/components/schemas/TokenStatus" } } }) },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/theory/notepad/save": {
        post: {
          tags: ["Theory"],
          summary: "Save handwritten notepad strokes",
          security: [{ BearerAuth: [] }],
          requestBody: { required: true, content: okJson({ type: "object", required: ["promptId", "strokes"], properties: { promptId: { type: "string" }, strokes: { type: "array", items: { type: "object" } } } }) },
          responses: {
            200: { description: "Saved", content: okJson({ type: "object", properties: { promptId: { type: "string" }, savedAt: { type: "string", format: "date-time" }, strokeCount: { type: "integer" } } }) },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/tests": {
        get: {
          tags: ["Tests"],
          summary: "List FMGE or NEET-PG practice/grand tests",
          security: [{ BearerAuth: [] }],
          parameters: [
            { name: "exam", in: "query", schema: { type: "string", enum: ["fmge", "neetpg"], default: "fmge" } },
            { name: "type", in: "query", schema: { type: "string", enum: ["practice", "grand"], default: "practice" } },
          ],
          responses: {
            200: {
              description: "Tests",
              content: okJson({
                type: "object",
                properties: {
                  exam: { type: "string" },
                  type: { type: "string" },
                  items: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: { id: { type: "string" }, numberLabel: { type: "string" }, title: { type: "string" }, category: { type: "string" }, access: { type: "string" }, isResumable: { type: "boolean" } },
                    },
                  },
                },
              }),
            },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/tests/blueprint": {
        get: {
          tags: ["Tests"],
          summary: "Get subject-wise blueprint counts",
          security: [{ BearerAuth: [] }],
          parameters: [{ name: "exam", in: "query", schema: { type: "string", enum: ["fmge", "neetpg"], default: "fmge" } }],
          responses: {
            200: {
              description: "Blueprint",
              content: okJson({
                type: "object",
                properties: { exam: { type: "string" }, subjects: { type: "array", items: { type: "object", properties: { name: { type: "string" }, count: { type: "integer" } } } } },
              }),
            },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/tests/attempts": {
        get: {
          tags: ["Tests"],
          summary: "List completed test attempts",
          security: [{ BearerAuth: [] }],
          parameters: [{ name: "exam", in: "query", schema: { type: "string", enum: ["fmge", "neetpg"], default: "fmge" } }, ...paginationParams],
          responses: {
            200: {
              description: "Attempts",
              content: okJson({
                type: "object",
                properties: {
                  exam: { type: "string" },
                  ...paginationProps,
                  items: {
                    type: "array",
                    items: { type: "object", properties: { testId: { type: "string" }, title: { type: "string" }, scoreLabel: { type: "string" }, dateLabel: { type: "string" }, isPassed: { type: "boolean" } } },
                  },
                },
              }),
            },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/tests/{testId}/start": {
        post: {
          tags: ["Tests"],
          summary: "Start or resume a test session",
          security: [{ BearerAuth: [] }],
          parameters: [{ name: "testId", in: "path", required: true, schema: { type: "string" } }, { name: "exam", in: "query", schema: { type: "string", enum: ["fmge", "neetpg"] } }],
          responses: {
            200: {
              description: "Test session",
              content: okJson({
                type: "object",
                properties: {
                  testId: { type: "string" },
                  exam: { type: "string" },
                  part: { type: "integer" },
                  remainingSeconds: { type: "integer" },
                  part1Score: { type: "integer" },
                  savedAnswers: { type: "array", items: { type: ["integer", "null"] } },
                  markedForReview: { type: "array", items: { type: "integer" } },
                  questions: { type: "array", items: { type: "object", properties: { id: { type: "string" }, question: { type: "string" }, options: { type: "array", items: { type: "string" } }, correctIndex: { type: "integer" } } } },
                },
              }),
            },
            401: errResponses[401],
            404: errResponses[404],
          },
        },
      },
      "/api/mobile/v1/tests/{testId}/save-exit": {
        put: {
          tags: ["Tests"],
          summary: "Save mid-part progress and exit",
          security: [{ BearerAuth: [] }],
          parameters: [{ name: "testId", in: "path", required: true, schema: { type: "string" } }],
          requestBody: { required: true, content: okJson({ type: "object", required: ["currentPart", "selectedAnswers"], properties: { currentPart: { type: "integer" }, remainingSeconds: { type: "integer" }, selectedAnswers: { type: "array", items: { type: ["integer", "null"] } }, markedForReview: { type: "array", items: { type: "integer" } } } }) },
          responses: {
            200: { description: "Saved", content: okJson({ type: "object", properties: { testId: { type: "string" }, saved: { type: "boolean" }, currentPart: { type: "integer" }, remainingSeconds: { type: "integer" } } }) },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/tests/{testId}/submit-part": {
        post: {
          tags: ["Tests"],
          summary: "Submit part 1 or part 2 of a test",
          security: [{ BearerAuth: [] }],
          parameters: [{ name: "testId", in: "path", required: true, schema: { type: "string" } }],
          requestBody: { required: true, content: okJson({ type: "object", required: ["part", "selectedAnswers"], properties: { part: { type: "integer" }, selectedAnswers: { type: "array", items: { type: ["integer", "null"] } } } }) },
          responses: {
            200: { description: "Part scored", content: okJson({ type: "object", properties: { testId: { type: "string" }, part: { type: "integer" }, partScore: { type: "integer" }, totalScore: { type: "integer" }, maxScore: { type: "integer" }, isPassed: { type: "boolean" } } }) },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/tests/{testId}/result": {
        get: {
          tags: ["Tests"],
          summary: "Get completed test result",
          security: [{ BearerAuth: [] }],
          parameters: [{ name: "testId", in: "path", required: true, schema: { type: "string" } }, { name: "exam", in: "query", schema: { type: "string", enum: ["fmge", "neetpg"] } }],
          responses: {
            200: { description: "Result", content: okJson({ type: "object", properties: { testId: { type: "string" }, exam: { type: "string" }, totalScore: { type: "integer" }, maxScore: { type: "integer" }, isPassed: { type: "boolean" }, completedAt: { type: "string", format: "date-time" } } }) },
            401: errResponses[401],
            404: errResponses[404],
          },
        },
      },
      "/api/mobile/v1/compete/stats": {
        get: {
          tags: ["Compete"],
          summary: "Get compete stats (tokens, rating, globalRank, winRate)",
          security: [{ BearerAuth: [] }],
          responses: {
            200: { description: "Stats", content: okJson({ type: "object", properties: { tokens: { $ref: "#/components/schemas/TokenStatus" }, rating: { type: "integer" }, globalRank: { type: "integer" }, winRate: { type: "integer" } } }) },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/compete/matchmaking": {
        post: {
          tags: ["Compete"],
          summary: "Enter duel matchmaking queue",
          security: [{ BearerAuth: [] }],
          requestBody: { required: true, content: okJson({ type: "object", required: ["mode"], properties: { mode: { type: "string" }, tokenCost: { type: "integer" } } }) },
          responses: {
            200: { description: "Queued", content: okJson({ type: "object", properties: { matchId: { type: "string" }, status: { type: "string" }, tokens: { $ref: "#/components/schemas/TokenStatus" } } }) },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/compete/rooms": {
        post: {
          tags: ["Compete"],
          summary: "Create a challenge room link",
          security: [{ BearerAuth: [] }],
          requestBody: { required: true, content: okJson({ type: "object", properties: { subjects: { type: "array", items: { type: "string" } }, questionCount: { type: "integer", enum: [5, 10, 15] } } }) },
          responses: {
            201: { description: "Room created", content: okJson({ type: "object", properties: { roomId: { type: "string" }, roomUrl: { type: "string" }, questionCount: { type: "integer" } } }) },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/compete/rooms/{roomId}": {
        delete: {
          tags: ["Compete"],
          summary: "Cancel a challenge room",
          security: [{ BearerAuth: [] }],
          parameters: [{ name: "roomId", in: "path", required: true, schema: { type: "string" } }],
          responses: {
            200: { description: "Cancelled", content: okJson({ type: "object", properties: { roomId: { type: "string" }, cancelled: { type: "boolean" } } }) },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/compete/practice-duel/questions": {
        get: {
          tags: ["Compete"],
          summary: "Get practice duel MCQs",
          security: [{ BearerAuth: [] }],
          parameters: [{ name: "count", in: "query", schema: { type: "integer", default: 5 } }],
          responses: {
            200: {
              description: "Duel questions",
              content: okJson({
                type: "object",
                properties: {
                  total: { type: "integer" },
                  items: { type: "array", items: { type: "object", properties: { id: { type: "string" }, question: { type: "string" }, options: { type: "array", items: { type: "string" } }, correctIndex: { type: "integer" } } } },
                },
              }),
            },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/compete/practice-duel/submit": {
        post: {
          tags: ["Compete"],
          summary: "Submit practice duel result",
          security: [{ BearerAuth: [] }],
          requestBody: { required: true, content: okJson({ type: "object", required: ["answers"], properties: { answers: { type: "array", items: { type: "object" } }, durationSeconds: { type: "integer" }, userScore: { type: "integer" }, botScore: { type: "integer" } } }) },
          responses: {
            200: { description: "Submitted", content: okJson({ type: "object", properties: { duelId: { type: "string" }, userScore: { type: "integer" }, botScore: { type: "integer" }, won: { type: "boolean" }, rating: { type: "integer" } } }) },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/analytics/overview": {
        get: {
          tags: ["Analytics"],
          summary: "Get analytics KPIs, trend, subject mastery, activity times, and weak topics",
          security: [{ BearerAuth: [] }],
          parameters: [{ name: "period", in: "query", schema: { type: "string", enum: ["7d", "30d", "90d"], default: "30d" } }],
          responses: {
            200: {
              description: "Analytics overview",
              content: okJson({
                type: "object",
                properties: {
                  period: { type: "string" },
                  accuracyPercent: { type: "integer" },
                  correctCount: { type: "integer" },
                  questionsSolved: { type: "integer" },
                  averagePaceSeconds: { type: "integer" },
                  studyTimeMinutes: { type: "integer" },
                  practiceTestsCount: { type: "integer" },
                  accuracyTrend: { type: "array", items: { type: "object", properties: { dateLabel: { type: "string" }, percent: { type: "integer" } } } },
                  subjectMasteryList: { type: "array", items: { type: "object", properties: { subject: { type: "string" }, accuracyPercent: { type: "integer" }, attempts: { type: "integer" } } } },
                  activityTimes: { type: "array", items: { type: "object", properties: { activity: { type: "string" }, percent: { type: "integer" } } } },
                  weakTopics: { type: "array", items: { type: "object", properties: { title: { type: "string" }, accuracyPercent: { type: "integer" }, questionCount: { type: "integer" } } } },
                },
              }),
            },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/leaderboard": {
        get: {
          tags: ["Leaderboard"],
          summary: "Get national or state/college leaderboard",
          security: [{ BearerAuth: [] }],
          parameters: [
            { name: "scope", in: "query", schema: { type: "string", enum: ["national", "state"], default: "national" } },
            { name: "state", in: "query", schema: { type: "string" } },
            { name: "college", in: "query", schema: { type: "string" } },
            { name: "search", in: "query", schema: { type: "string" } },
            ...paginationParams,
          ],
          responses: {
            200: {
              description: "Leaderboard",
              content: okJson({
                type: "object",
                properties: {
                  scope: { type: "string" },
                  myNationalRank: { type: "integer" },
                  myStateRank: { type: "integer" },
                  myRating: { type: "integer" },
                  pointsDelta: { type: "integer" },
                  totalLearners: { type: "integer" },
                  top3: { type: "array", items: { type: "object" } },
                  ...paginationProps,
                  entries: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        rank: { type: "integer" },
                        initials: { type: "string" },
                        name: { type: "string" },
                        location: { type: "string" },
                        rating: { type: "integer" },
                        streakDays: { type: "integer" },
                        stateName: { type: "string" },
                        collegeName: { type: "string" },
                      },
                    },
                  },
                },
              }),
            },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/leaderboard/filters": {
        get: {
          tags: ["Leaderboard"],
          summary: "Get available states and colleges map",
          security: [{ BearerAuth: [] }],
          responses: {
            200: { description: "Filters", content: okJson({ type: "object", properties: { stateList: { type: "array", items: { type: "string" } }, stateCollegesMap: { type: "object" } } }) },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/communities": {
        get: {
          tags: ["Community"],
          summary: "List explore or joined communities",
          security: [{ BearerAuth: [] }],
          parameters: [{ name: "tab", in: "query", schema: { type: "string", enum: ["explore", "joined"], default: "explore" } }, { name: "search", in: "query", schema: { type: "string" } }, ...paginationParams],
          responses: {
            200: {
              description: "Communities",
              content: okJson({
                type: "object",
                properties: {
                  joinedCommunityIds: { type: "array", items: { type: "string" } },
                  ...paginationProps,
                  items: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        id: { type: "string" },
                        title: { type: "string" },
                        description: { type: "string" },
                        topic: { type: "string" },
                        membersCount: { type: "string" },
                        postsCount: { type: "string" },
                        recentJoinedCount: { type: "string" },
                        isVerified: { type: "boolean" },
                        isJoined: { type: "boolean" },
                      },
                    },
                  },
                },
              }),
            },
            401: errResponses[401],
          },
        },
        post: {
          tags: ["Community"],
          summary: "Create a new study room / community",
          security: [{ BearerAuth: [] }],
          requestBody: { required: true, content: okJson({ type: "object", required: ["title"], properties: { title: { type: "string" }, topic: { type: "string" }, description: { type: "string" } } }) },
          responses: {
            201: { description: "Created", content: okJson({ type: "object", properties: { id: { type: "string" }, title: { type: "string" }, description: { type: "string" }, topic: { type: "string" }, membersCount: { type: "string" }, postsCount: { type: "string" }, isVerified: { type: "boolean" }, isJoined: { type: "boolean" } } }) },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/communities/{communityId}/join": {
        post: {
          tags: ["Community"],
          summary: "Join a community",
          security: [{ BearerAuth: [] }],
          parameters: [{ name: "communityId", in: "path", required: true, schema: { type: "string" } }],
          responses: {
            200: { description: "Joined", content: okJson({ type: "object", properties: { communityId: { type: "string" }, joined: { type: "boolean" }, membersCount: { type: "string" } } }) },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/friends": {
        get: {
          tags: ["Community"],
          summary: "List accepted friends",
          security: [{ BearerAuth: [] }],
          parameters: [{ name: "search", in: "query", schema: { type: "string" } }, ...paginationParams],
          responses: {
            200: {
              description: "Friends",
              content: okJson({
                type: "object",
                properties: {
                  ...paginationProps,
                  items: { type: "array", items: { type: "object", properties: { id: { type: "string" }, name: { type: "string" }, initials: { type: "string" }, college: { type: "string" }, lastMessage: { type: "string" }, lastSeen: { type: "string" }, isOnline: { type: "boolean" } } } },
                },
              }),
            },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/friends/requests": {
        get: {
          tags: ["Community"],
          summary: "List pending incoming friend requests",
          security: [{ BearerAuth: [] }],
          responses: {
            200: {
              description: "Requests",
              content: okJson({
                type: "object",
                properties: { count: { type: "integer" }, items: { type: "array", items: { type: "object", properties: { id: { type: "string" }, name: { type: "string" }, initials: { type: "string" }, college: { type: "string" }, requestedAt: { type: ["string", "null"] } } } } },
              }),
            },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/friends/requests/{userId}/accept": {
        post: {
          tags: ["Community"],
          summary: "Accept a friend request",
          security: [{ BearerAuth: [] }],
          parameters: [{ name: "userId", in: "path", required: true, schema: { type: "string" } }],
          responses: {
            200: { description: "Accepted", content: okJson({ type: "object", properties: { userId: { type: "string" }, status: { type: "string" } } }) },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/friends/requests/{userId}/decline": {
        post: {
          tags: ["Community"],
          summary: "Decline a friend request",
          security: [{ BearerAuth: [] }],
          parameters: [{ name: "userId", in: "path", required: true, schema: { type: "string" } }],
          responses: {
            200: { description: "Declined", content: okJson({ type: "object", properties: { userId: { type: "string" }, status: { type: "string" } } }) },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/users/search": {
        get: {
          tags: ["Community"],
          summary: "Search discoverable learners (min 2 chars)",
          security: [{ BearerAuth: [] }],
          parameters: [{ name: "q", in: "query", required: true, schema: { type: "string", minLength: 2 } }, ...paginationParams],
          responses: {
            200: {
              description: "Users",
              content: okJson({
                type: "object",
                properties: { ...paginationProps, items: { type: "array", items: { type: "object", properties: { id: { type: "string" }, name: { type: "string" }, initials: { type: "string" }, college: { type: "string" }, isFriend: { type: "boolean" } } } } },
              }),
            },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/friends/add": {
        post: {
          tags: ["Community"],
          summary: "Send a friend request",
          security: [{ BearerAuth: [] }],
          requestBody: { required: true, content: okJson({ type: "object", required: ["userId"], properties: { userId: { type: "string" } } }) },
          responses: {
            200: { description: "Request sent", content: okJson({ type: "object", properties: { userId: { type: "string" }, status: { type: "string" } } }) },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/chats/friends/{friendId}/messages": {
        get: {
          tags: ["Chat"],
          summary: "List 1:1 direct messages",
          security: [{ BearerAuth: [] }],
          parameters: [{ name: "friendId", in: "path", required: true, schema: { type: "string" } }, ...paginationParams],
          responses: {
            200: {
              description: "Messages",
              content: okJson({
                type: "object",
                properties: {
                  friendId: { type: "string" },
                  ...paginationProps,
                  items: { type: "array", items: { type: "object", properties: { id: { type: "string" }, isMe: { type: "boolean" }, type: { type: "string" }, text: { type: ["string", "null"] }, imageFile: { type: ["string", "null"] }, fileName: { type: ["string", "null"] }, fileSize: { type: ["string", "null"] }, time: { type: "string" }, status: { type: "string" } } } },
                },
              }),
            },
            401: errResponses[401],
          },
        },
        post: {
          tags: ["Chat"],
          summary: "Send a 1:1 direct message",
          security: [{ BearerAuth: [] }],
          parameters: [{ name: "friendId", in: "path", required: true, schema: { type: "string" } }],
          requestBody: { required: true, content: okJson({ type: "object", properties: { type: { type: "string", enum: ["text", "image", "pdf"] }, text: { type: "string" }, fileUrl: { type: "string" }, fileName: { type: "string" }, fileSize: { type: "string" } } }) },
          responses: {
            201: { description: "Message sent", content: okJson({ type: "object", properties: { id: { type: "string" }, isMe: { type: "boolean" }, type: { type: "string" }, text: { type: ["string", "null"] }, time: { type: "string" }, status: { type: "string" } } }) },
            401: errResponses[401],
          },
        },
        delete: {
          tags: ["Chat"],
          summary: "Clear all 1:1 messages in a friend thread",
          security: [{ BearerAuth: [] }],
          parameters: [{ name: "friendId", in: "path", required: true, schema: { type: "string" } }],
          responses: {
            200: { description: "Cleared", content: okJson({ type: "object", properties: { friendId: { type: "string" }, cleared: { type: "boolean" }, deletedCount: { type: "integer" } } }) },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/chats/friends/{friendId}/messages/{messageId}": {
        delete: {
          tags: ["Chat"],
          summary: "Delete a 1:1 direct message",
          security: [{ BearerAuth: [] }],
          parameters: [{ name: "friendId", in: "path", required: true, schema: { type: "string" } }, { name: "messageId", in: "path", required: true, schema: { type: "string" } }],
          responses: {
            200: { description: "Deleted", content: okJson({ type: "object", properties: { messageId: { type: "string" }, deleted: { type: "boolean" } } }) },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/chats/communities/{communityId}/messages": {
        get: {
          tags: ["Chat"],
          summary: "List community group messages",
          security: [{ BearerAuth: [] }],
          parameters: [{ name: "communityId", in: "path", required: true, schema: { type: "string" } }, ...paginationParams],
          responses: {
            200: {
              description: "Group messages",
              content: okJson({
                type: "object",
                properties: {
                  communityId: { type: "string" },
                  ...paginationProps,
                  items: { type: "array", items: { type: "object", properties: { id: { type: "string" }, senderName: { type: "string" }, senderInitials: { type: "string" }, isAdmin: { type: "boolean" }, isMe: { type: "boolean" }, type: { type: "string" }, text: { type: ["string", "null"] }, time: { type: "string" }, status: { type: "string" } } } },
                },
              }),
            },
            401: errResponses[401],
          },
        },
        post: {
          tags: ["Chat"],
          summary: "Send a community group message",
          security: [{ BearerAuth: [] }],
          parameters: [{ name: "communityId", in: "path", required: true, schema: { type: "string" } }],
          requestBody: { required: true, content: okJson({ type: "object", properties: { type: { type: "string", enum: ["text", "image", "pdf"] }, text: { type: "string" }, fileUrl: { type: "string" } } }) },
          responses: {
            201: { description: "Sent", content: okJson({ type: "object", properties: { id: { type: "string" }, senderName: { type: "string" }, senderInitials: { type: "string" }, isAdmin: { type: "boolean" }, isMe: { type: "boolean" }, type: { type: "string" }, text: { type: ["string", "null"] }, time: { type: "string" }, status: { type: "string" } } }) },
            401: errResponses[401],
          },
        },
        delete: {
          tags: ["Chat"],
          summary: "Clear all messages in a community chat (admin only)",
          security: [{ BearerAuth: [] }],
          parameters: [{ name: "communityId", in: "path", required: true, schema: { type: "string" } }],
          responses: {
            200: { description: "Cleared", content: okJson({ type: "object", properties: { communityId: { type: "string" }, cleared: { type: "boolean" }, deletedCount: { type: "integer" } } }) },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/chats/communities/{communityId}/messages/{messageId}": {
        delete: {
          tags: ["Chat"],
          summary: "Delete a community group message",
          security: [{ BearerAuth: [] }],
          parameters: [{ name: "communityId", in: "path", required: true, schema: { type: "string" } }, { name: "messageId", in: "path", required: true, schema: { type: "string" } }],
          responses: {
            200: { description: "Deleted", content: okJson({ type: "object", properties: { messageId: { type: "string" }, deleted: { type: "boolean" } } }) },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/user/profile": {
        get: {
          tags: ["Account"],
          summary: "Get user profile, ranks, rating, streak, and subscription dates",
          security: [{ BearerAuth: [] }],
          responses: {
            200: {
              description: "Profile",
              content: okJson({
                type: "object",
                properties: {
                  userId: { type: "string" },
                  name: { type: "string" },
                  username: { type: "string" },
                  email: { type: "string" },
                  college: { type: "string" },
                  batch: { type: "string" },
                  stateName: { type: "string" },
                  isPaidMember: { type: "boolean" },
                  profileImageUrl: { type: ["string", "null"] },
                  nationalRank: { type: "integer" },
                  stateRank: { type: "integer" },
                  rating: { type: "integer" },
                  currentStreak: { type: "integer" },
                  purchasedOn: { type: ["string", "null"] },
                  expiresOn: { type: ["string", "null"] },
                },
              }),
            },
            401: errResponses[401],
          },
        },
        put: {
          tags: ["Account"],
          summary: "Update display name",
          security: [{ BearerAuth: [] }],
          requestBody: { required: true, content: okJson({ type: "object", required: ["name"], properties: { name: { type: "string", minLength: 2 } } }) },
          responses: {
            200: { description: "Updated", content: okJson({ type: "object", properties: { userId: { type: "string" }, name: { type: "string" }, username: { type: "string" } } }) },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/user/profile/photo": {
        post: {
          tags: ["Account"],
          summary: "Update profile photo (max 5 MB)",
          security: [{ BearerAuth: [] }],
          requestBody: { required: true, content: okJson({ type: "object", properties: { imageBase64: { type: "string" }, dataUrl: { type: "string" } } }) },
          responses: {
            200: { description: "Photo updated", content: okJson({ type: "object", properties: { profileImageUrl: { type: "string" } } }) },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/user/summary": {
        get: {
          tags: ["Account"],
          summary: "Get More tab summary (level, XP, tokens, rank, rating)",
          security: [{ BearerAuth: [] }],
          responses: {
            200: {
              description: "User summary",
              content: okJson({
                type: "object",
                properties: {
                  userName: { type: "string" },
                  userLevel: { type: "integer" },
                  userXp: { type: "integer" },
                  tokens: { $ref: "#/components/schemas/TokenStatus" },
                  nationalRank: { type: "integer" },
                  userRating: { type: "integer" },
                },
              }),
            },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/notifications": {
        get: {
          tags: ["Notifications"],
          summary: "List user notifications",
          security: [{ BearerAuth: [] }],
          parameters: [{ name: "type", in: "query", schema: { type: "string", enum: ["all", "updates", "reminders", "offers"], default: "all" } }, ...paginationParams],
          responses: {
            200: {
              description: "Notifications",
              content: okJson({
                type: "object",
                properties: {
                  unreadCount: { type: "integer" },
                  ...paginationProps,
                  items: { type: "array", items: { type: "object", properties: { id: { type: "string" }, title: { type: "string" }, description: { type: "string" }, timeText: { type: "string" }, type: { type: "string" }, section: { type: "string" }, isUnread: { type: "boolean" } } } },
                },
              }),
            },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/notifications/{notificationId}/read": {
        put: {
          tags: ["Notifications"],
          summary: "Mark notification as read",
          security: [{ BearerAuth: [] }],
          parameters: [{ name: "notificationId", in: "path", required: true, schema: { type: "string" } }],
          responses: {
            200: { description: "Marked read", content: okJson({ type: "object", properties: { id: { type: "string" }, isUnread: { type: "boolean" } } }) },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/subscriptions/plans": {
        get: {
          tags: ["Subscriptions"],
          summary: "List subscription plans and current user plan status",
          security: [{ BearerAuth: [] }],
          responses: {
            200: {
              description: "Plans",
              content: okJson({
                type: "object",
                properties: {
                  currentPlan: { type: ["string", "null"] },
                  hasPracticeAccess: { type: "boolean" },
                  plans: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        id: { type: "string" },
                        price: { type: "number" },
                        originalPrice: { type: "number" },
                        discountPercent: { type: "integer" },
                        tokensPerDay: { type: "integer" },
                        isMostPopular: { type: "boolean" },
                        features: { type: "array", items: { type: "object", properties: { key: { type: "string" }, isIncluded: { type: "boolean" } } } },
                      },
                    },
                  },
                },
              }),
            },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/subscriptions/checkout": {
        post: {
          tags: ["Subscriptions"],
          summary: "Initiate subscription checkout order",
          security: [{ BearerAuth: [] }],
          requestBody: { required: true, content: okJson({ type: "object", required: ["planId"], properties: { planId: { type: "string", enum: ["lite", "ultra", "premium"] } } }) },
          responses: {
            200: {
              description: "Order created",
              content: okJson({
                type: "object",
                properties: { orderId: { type: "string" }, planId: { type: "string" }, amount: { type: "number" }, currency: { type: "string" }, status: { type: "string" } },
              }),
            },
            400: errResponses[400],
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/auth/metadata": {
        get: {
          tags: ["Auth"],
          summary: "Get MBBS batches and state list for signup dropdowns",
          responses: {
            200: { description: "Metadata", content: okJson({ type: "object", properties: { batches: { type: "array", items: { type: "integer" } }, states: { type: "array", items: { type: "string" } } } }) },
          },
        },
      },
      "/api/mobile/v1/auth/forgot-password": {
        post: {
          tags: ["Auth"],
          summary: "Request a password reset code",
          requestBody: { required: true, content: okJson({ type: "object", required: ["email"], properties: { email: { type: "string", format: "email" } } }) },
          responses: {
            200: { description: "Reset sent", content: okJson({ type: "object", properties: { sent: { type: "boolean" }, expiresInSeconds: { type: "integer" } } }) },
          },
        },
      },
      "/api/mobile/v1/auth/reset-password": {
        post: {
          tags: ["Auth"],
          summary: "Reset password using verification code",
          requestBody: { required: true, content: okJson({ type: "object", required: ["email", "code", "newPassword"], properties: { email: { type: "string" }, code: { type: "string" }, newPassword: { type: "string" } } }) },
          responses: {
            200: { description: "Password reset", content: okJson({ type: "object", properties: { reset: { type: "boolean" } } }) },
            400: errResponses[400],
          },
        },
      },
      "/api/mobile/v1/auth/oauth": {
        post: {
          tags: ["Auth"],
          summary: "Sign in or sign up via Google or Apple",
          requestBody: { required: true, content: okJson({ type: "object", required: ["provider", "idToken", "email"], properties: { provider: { type: "string", enum: ["google", "apple"] }, idToken: { type: "string" }, email: { type: "string" }, name: { type: "string" } } }) },
          responses: {
            200: { description: "Authenticated", content: okJson({ $ref: "#/components/schemas/AuthTokenResponse" }) },
            400: errResponses[400],
          },
        },
      },
      "/api/mobile/v1/practice/subjects/{subjectId}/years": {
        get: {
          tags: ["Practice"],
          summary: "Get year-wise PYQ question and answered counts for a subject",
          security: [{ BearerAuth: [] }],
          parameters: [{ name: "subjectId", in: "path", required: true, schema: { type: "string" } }, { name: "mode", in: "query", schema: { type: "string" } }],
          responses: {
            200: { description: "Year breakdown", content: okJson({ type: "object", properties: { mode: { type: "string" }, subjectId: { type: "string" }, years: { type: "array", items: { type: "object", properties: { year: { type: "integer" }, questionCount: { type: "integer" }, unlockedCount: { type: "integer" }, answeredCount: { type: "integer" } } } } } }) },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/practice/questions/{questionId}": {
        get: {
          tags: ["Practice"],
          summary: "Get single practice question detail (for bookmark review)",
          security: [{ BearerAuth: [] }],
          parameters: [{ name: "questionId", in: "path", required: true, schema: { type: "string" } }, { name: "mode", in: "query", schema: { type: "string" } }, { name: "subjectId", in: "query", schema: { type: "string" } }],
          responses: {
            200: { description: "Question detail", content: okJson({ type: "object", properties: { id: { type: "string" }, subjectId: { type: "string" }, mode: { type: "string" }, locked: { type: "boolean" }, prompt: { type: "string" }, options: { type: "array", items: { type: "string" } }, answerIndex: { type: "integer" }, explanation: { type: "string" }, bookmarked: { type: "boolean" }, flagged: { type: "boolean" } } }) },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/practice/questions/{questionId}/flag": {
        post: {
          tags: ["Practice"],
          summary: "Toggle flag on a practice question",
          security: [{ BearerAuth: [] }],
          parameters: [{ name: "questionId", in: "path", required: true, schema: { type: "string" } }],
          responses: {
            200: { description: "Flag updated", content: okJson({ type: "object", properties: { questionId: { type: "string" }, flagged: { type: "boolean" } } }) },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/theory/short-notes/questions/{questionId}": {
        get: {
          tags: ["Theory"],
          summary: "Get short-note question detail",
          security: [{ BearerAuth: [] }],
          parameters: [{ name: "questionId", in: "path", required: true, schema: { type: "string" } }],
          responses: {
            200: { description: "Detail", content: okJson({ type: "object", properties: { id: { type: "string" }, title: { type: "string" }, type: { type: "string" }, isStarred: { type: "boolean" }, isReviewed: { type: "boolean" }, aiScore: { type: ["integer", "null"] }, pdfUrl: { type: ["string", "null"] } } }) },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/theory/short-notes/questions/{questionId}/pdf": {
        get: {
          tags: ["Theory"],
          summary: "Get model answer PDF URL for a short-note question",
          security: [{ BearerAuth: [] }],
          parameters: [{ name: "questionId", in: "path", required: true, schema: { type: "string" } }],
          responses: {
            200: { description: "PDF link", content: okJson({ type: "object", properties: { questionId: { type: "string" }, available: { type: "boolean" }, pdfUrl: { type: ["string", "null"] } } }) },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/theory/short-notes/questions/{questionId}/star": {
        post: {
          tags: ["Theory"],
          summary: "Toggle star on a short-note question",
          security: [{ BearerAuth: [] }],
          parameters: [{ name: "questionId", in: "path", required: true, schema: { type: "string" } }],
          responses: {
            200: { description: "Updated", content: okJson({ type: "object", properties: { questionId: { type: "string" }, isStarred: { type: "boolean" } } }) },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/tests/{testId}/leaderboard": {
        get: {
          tags: ["Tests"],
          summary: "Get leaderboard for a specific test",
          security: [{ BearerAuth: [] }],
          parameters: [{ name: "testId", in: "path", required: true, schema: { type: "string" } }, ...paginationParams],
          responses: {
            200: { description: "Leaderboard", content: okJson({ type: "object", properties: { testId: { type: "string" }, ...paginationProps, items: { type: "array", items: { type: "object", properties: { rank: { type: "integer" }, participant: { type: "string" }, score: { type: "string" }, totalScore: { type: "integer" } } } } } }) },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/compete/matchmaking/{matchId}": {
        get: {
          tags: ["Compete"],
          summary: "Poll matchmaking status",
          security: [{ BearerAuth: [] }],
          parameters: [{ name: "matchId", in: "path", required: true, schema: { type: "string" } }],
          responses: {
            200: { description: "Matchmaking status", content: okJson({ type: "object", properties: { matchId: { type: "string" }, mode: { type: "string" }, status: { type: "string" }, duelId: { type: ["string", "null"] } } }) },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/compete/rooms/{roomId}": {
        get: {
          tags: ["Compete"],
          summary: "Get challenge room status",
          security: [{ BearerAuth: [] }],
          parameters: [{ name: "roomId", in: "path", required: true, schema: { type: "string" } }],
          responses: {
            200: { description: "Room status", content: okJson({ type: "object", properties: { roomId: { type: "string" }, status: { type: "string" }, questionCount: { type: "integer" }, participantIds: { type: "array", items: { type: "string" } }, duelId: { type: ["string", "null"] } } }) },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/compete/rooms/{roomId}/join": {
        post: {
          tags: ["Compete"],
          summary: "Join a challenge room (auto-starts duel when 2+ players join)",
          security: [{ BearerAuth: [] }],
          parameters: [{ name: "roomId", in: "path", required: true, schema: { type: "string" } }],
          responses: {
            200: { description: "Joined room", content: okJson({ type: "object", properties: { roomId: { type: "string" }, status: { type: "string" }, participantIds: { type: "array", items: { type: "string" } }, duelId: { type: ["string", "null"] } } }) },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/compete/duels/{duelId}": {
        get: {
          tags: ["Compete"],
          summary: "Get live duel questions and scores",
          security: [{ BearerAuth: [] }],
          parameters: [{ name: "duelId", in: "path", required: true, schema: { type: "string" } }],
          responses: {
            200: { description: "Duel state", content: okJson({ type: "object", properties: { duelId: { type: "string" }, status: { type: "string" }, playerIds: { type: "array", items: { type: "string" } }, scores: { type: "object" }, winnerId: { type: ["string", "null"] }, questions: { type: "array", items: { type: "object" } } } }) },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/compete/duels/{duelId}/answer": {
        post: {
          tags: ["Compete"],
          summary: "Submit an answer in a live duel",
          security: [{ BearerAuth: [] }],
          parameters: [{ name: "duelId", in: "path", required: true, schema: { type: "string" } }],
          requestBody: { required: true, content: okJson({ type: "object", required: ["questionId", "selectedIndex"], properties: { questionId: { type: "string" }, selectedIndex: { type: "integer" } } }) },
          responses: {
            200: { description: "Answer recorded", content: okJson({ type: "object", properties: { duelId: { type: "string" }, questionId: { type: "string" }, correct: { type: "boolean" }, scores: { type: "object" }, status: { type: "string" }, winnerId: { type: ["string", "null"] } } }) },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/compete/duels/{duelId}/forfeit": {
        post: {
          tags: ["Compete"],
          summary: "Forfeit an active live duel",
          security: [{ BearerAuth: [] }],
          parameters: [{ name: "duelId", in: "path", required: true, schema: { type: "string" } }],
          responses: {
            200: { description: "Forfeited", content: okJson({ type: "object", properties: { duelId: { type: "string" }, status: { type: "string" }, winnerId: { type: ["string", "null"] } } }) },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/communities/{communityId}/leave": {
        post: {
          tags: ["Community"],
          summary: "Leave a joined community",
          security: [{ BearerAuth: [] }],
          parameters: [{ name: "communityId", in: "path", required: true, schema: { type: "string" } }],
          responses: {
            200: { description: "Left community", content: okJson({ type: "object", properties: { communityId: { type: "string" }, joined: { type: "boolean" }, membersCount: { type: "string" } } }) },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/chats/live": {
        get: {
          tags: ["Realtime"],
          summary: "SSE stream for live friend/community messages and duel events (also available via WebSocket at /api/mobile/v1/ws)",
          security: [{ BearerAuth: [] }],
          responses: {
            200: { description: "text/event-stream", content: okJson({ type: "string" }) },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/compete/live": {
        get: {
          tags: ["Realtime"],
          summary: "SSE stream for live duel & room updates (also available via WebSocket at /api/mobile/v1/ws)",
          security: [{ BearerAuth: [] }],
          responses: {
            200: { description: "text/event-stream", content: okJson({ type: "string" }) },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/notifications/device-token": {
        post: {
          tags: ["Notifications"],
          summary: "Register FCM / APNs device token for push notifications",
          security: [{ BearerAuth: [] }],
          requestBody: { required: true, content: okJson({ type: "object", required: ["fcmToken"], properties: { fcmToken: { type: "string" }, platform: { type: "string", enum: ["android", "ios"] } } }) },
          responses: {
            200: { description: "Registered", content: okJson({ type: "object", properties: { registered: { type: "boolean" }, count: { type: "integer" } } }) },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/subscriptions/verify": {
        post: {
          tags: ["Subscriptions"],
          summary: "Verify Razorpay payment and activate subscription plan",
          security: [{ BearerAuth: [] }],
          requestBody: { required: true, content: okJson({ type: "object", required: ["orderId", "paymentId"], properties: { orderId: { type: "string" }, paymentId: { type: "string" }, signature: { type: "string" } } }) },
          responses: {
            200: { description: "Verified", content: okJson({ type: "object", properties: { verified: { type: "boolean" }, orderId: { type: "string" }, planId: { type: "string" }, hasPracticeAccess: { type: "boolean" }, expiresAt: { type: ["string", "null"] } } }) },
            400: errResponses[400],
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/subscriptions/validate-coupon": {
        post: {
          tags: ["Subscriptions"],
          summary: "Validate a subscription promo/coupon code",
          security: [{ BearerAuth: [] }],
          requestBody: { required: true, content: okJson({ type: "object", required: ["code"], properties: { code: { type: "string" }, planId: { type: "string" } } }) },
          responses: {
            200: { description: "Coupon valid", content: okJson({ type: "object", properties: { valid: { type: "boolean" }, code: { type: "string" }, discountPercent: { type: "integer" }, originalPrice: { type: "number" }, finalPrice: { type: "number" } } }) },
            400: errResponses[400],
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/tokens/topup": {
        post: {
          tags: ["Subscriptions"],
          summary: "Top up bonus tokens for the user",
          security: [{ BearerAuth: [] }],
          requestBody: { required: false, content: okJson({ type: "object", properties: { packId: { type: "string", enum: ["pack_50", "pack_100", "pack_250"] } } }) },
          responses: {
            200: { description: "Topped up", content: okJson({ type: "object", properties: { packId: { type: "string" }, added: { type: "integer" }, tokens: { $ref: "#/components/schemas/TokenStatus" } } }) },
            401: errResponses[401],
          },
        },
      },
      "/api/mobile/v1/auth/register": {
        post: {
          tags: ["Auth"],
          summary: "Register a new student account (alias for /auth/signup supporting multipart/form-data image upload and Flutter keys)",
          requestBody: {
            required: true,
            content: {
              "multipart/form-data": {
                schema: {
                  type: "object",
                  required: ["username", "email", "password"],
                  properties: {
                    username: { type: "string" },
                    email: { type: "string", format: "email" },
                    mbbsBatch: { type: "integer" },
                    batch: { type: "string", example: "2022 Batch" },
                    contactNumber: { type: "string" },
                    phone: { type: "string" },
                    medicalState: { type: "string" },
                    state: { type: "string" },
                    city: { type: "string" },
                    medicalCountry: { type: "string" },
                    country: { type: "string" },
                    medicalCollege: { type: "string" },
                    password: { type: "string" },
                    image: { type: "string", format: "binary", description: "Optional profile photo (PNG, JPEG, WebP, or GIF up to 5 MB)" },
                  },
                },
              },
              "application/json": {
                schema: {
                  type: "object",
                  required: ["username", "email", "password"],
                  properties: {
                    username: { type: "string" },
                    email: { type: "string", format: "email" },
                    mbbsBatch: { type: "integer" },
                    batch: { type: "string", example: "2022 Batch" },
                    contactNumber: { type: "string" },
                    phone: { type: "string" },
                    medicalState: { type: "string" },
                    state: { type: "string" },
                    city: { type: "string" },
                    medicalCountry: { type: "string" },
                    country: { type: "string" },
                    medicalCollege: { type: "string" },
                    password: { type: "string" },
                  },
                },
              },
            },
          },
          responses: {
            201: { description: "Account created", content: okJson({ $ref: "#/components/schemas/AuthTokenResponse" }) },
            400: errResponses[400],
          },
        },
      },
      "/api/mobile/v1/reference/countries": {
        get: {
          tags: ["Reference"],
          summary: "List countries with ISO code and name",
          parameters: [{ name: "search", in: "query", schema: { type: "string" } }, ...paginationParams],
          responses: {
            200: { description: "Countries", content: okJson({ type: "object", properties: { ...paginationProps, items: { type: "array", items: { type: "object", properties: { code: { type: "string" }, name: { type: "string" } } } } } }) },
          },
        },
        post: {
          tags: ["Reference"],
          summary: "Add a custom country if not found in the database",
          requestBody: { required: true, content: okJson({ type: "object", required: ["name"], properties: { code: { type: "string" }, name: { type: "string" } } }) },
          responses: {
            201: { description: "Country added", content: okJson({ type: "object", properties: { created: { type: "boolean" }, country: { type: "object", properties: { code: { type: "string" }, name: { type: "string" } } } } }) },
            400: errResponses[400],
          },
        },
      },
      "/api/mobile/v1/reference/states": {
        get: {
          tags: ["Reference"],
          summary: "List states for a country (default IN)",
          parameters: [{ name: "country", in: "query", schema: { type: "string", default: "IN" } }, { name: "search", in: "query", schema: { type: "string" } }, ...paginationParams],
          responses: {
            200: { description: "States", content: okJson({ type: "object", properties: { country: { type: "string" }, ...paginationProps, items: { type: "array", items: { type: "object", properties: { name: { type: "string" }, countryCode: { type: "string" } } } } } }) },
          },
        },
        post: {
          tags: ["Reference"],
          summary: "Add a custom state if not found in the database",
          requestBody: { required: true, content: okJson({ type: "object", required: ["name"], properties: { countryCode: { type: "string", default: "IN" }, name: { type: "string" } } }) },
          responses: {
            201: { description: "State added", content: okJson({ type: "object", properties: { created: { type: "boolean" }, state: { type: "object", properties: { name: { type: "string" }, countryCode: { type: "string" } } } } }) },
            400: errResponses[400],
          },
        },
      },
      "/api/mobile/v1/reference/cities": {
        get: {
          tags: ["Reference"],
          summary: "List cities filtered by state and/or country",
          parameters: [{ name: "state", in: "query", schema: { type: "string" } }, { name: "country", in: "query", schema: { type: "string", default: "IN" } }, { name: "search", in: "query", schema: { type: "string" } }, ...paginationParams],
          responses: {
            200: { description: "Cities", content: okJson({ type: "object", properties: { state: { type: ["string", "null"] }, country: { type: "string" }, ...paginationProps, items: { type: "array", items: { type: "object", properties: { name: { type: "string" }, state: { type: "string" }, countryCode: { type: "string" } } } } } }) },
          },
        },
        post: {
          tags: ["Reference"],
          summary: "Add a custom city if not found in the database",
          requestBody: { required: true, content: okJson({ type: "object", required: ["state", "name"], properties: { countryCode: { type: "string", default: "IN" }, state: { type: "string" }, name: { type: "string" } } }) },
          responses: {
            201: { description: "City added", content: okJson({ type: "object", properties: { created: { type: "boolean" }, city: { type: "object", properties: { name: { type: "string" }, state: { type: "string" }, countryCode: { type: "string" } } } } }) },
            400: errResponses[400],
          },
        },
      },
      "/api/mobile/v1/reference/batches": {
        get: {
          tags: ["Reference"],
          summary: "List MBBS batches",
          responses: {
            200: { description: "Batches", content: okJson({ type: "object", properties: { total: { type: "integer" }, items: { type: "array", items: { type: "object", properties: { year: { type: "integer" }, label: { type: "string" } } } } } }) },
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
