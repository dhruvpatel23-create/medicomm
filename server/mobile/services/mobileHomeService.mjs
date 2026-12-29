import { HttpError, sessionHash } from "../../security.mjs";
import { HOME_PROMOTION } from "../../promotions.mjs";
import { UNIVERSITY_PREP_SUBJECTS } from "../../../src/data/universityPrep.js";

/**
 * Mobile App API: Home screen & Grand Test registration service.
 * Returns minimal key-only payloads (no UI labels, headings, or full user model).
 */
export function createMobileHomeService({
  readDatabase,
  writeDatabase,
  tokenStatus,
  getPracticeQuestionCount,
  shortNoteBank,
  promotion = HOME_PROMOTION,
  now = () => Date.now(),
}) {
  function requireSessionUser(database, token) {
    if (!token) {
      throw new HttpError(401, "Authentication required.");
    }
    const session = database.sessions?.[sessionHash(token)];
    if (!session || typeof session !== "object" || !Number.isFinite(session.expiresAt) || session.expiresAt <= Date.now()) {
      throw new HttpError(401, "Authentication required.");
    }
    const user = (database.users ?? []).find((entry) => entry.id === session.userId);
    if (!user) {
      throw new HttpError(401, "Authentication required.");
    }
    return user;
  }

  function buildSubjectStats(reviewedIds) {
    const bySubject = new Map();
    for (const subject of shortNoteBank?.subjects ?? []) {
      let questionCount = 0;
      let reviewedCount = 0;
      for (const topic of subject.topics ?? []) {
        for (const question of topic.questions ?? []) {
          questionCount += 1;
          if (reviewedIds.has(question.id)) {
            reviewedCount += 1;
          }
        }
      }
      bySubject.set(subject.id, { questionCount, reviewedCount });
    }
    return bySubject;
  }

  function getHome({ token }) {
    const database = readDatabase();
    const user = requireSessionUser(database, token);

    const unreadNotificationsCount = (database.notifications ?? []).filter(
      (entry) => entry?.userId === user.id && !entry.read && !entry.readAt,
    ).length;

    const mcqCount = Number(getPracticeQuestionCount?.() ?? 0);
    const communitiesCount = (database.communities ?? []).length;

    let grandTest = null;
    if (promotion?.enabled) {
      const registered = (database.promotionRegistrations ?? []).some(
        (entry) => entry?.promotionId === promotion.id && entry?.userId === user.id,
      );
      const registrationOpen = now() < Date.parse(promotion.latestStartAt);
      grandTest = {
        id: promotion.id,
        testId: promotion.testId,
        startsAt: promotion.startsAt,
        waitingRoomOpensAt: promotion.waitingRoomOpensAt,
        latestStartAt: promotion.latestStartAt,
        timeZone: promotion.timeZone,
        registered,
        registrationOpen,
      };
    }

    return {
      userId: user.id,
      name: user.name,
      profileImageUrl: user.profileImagePath ? `/uploads/${user.profileImagePath}` : null,
      tokens: tokenStatus(database, user.id),
      unreadNotificationsCount,
      stats: {
        mcqCount,
        communitiesCount,
      },
      grandTest,
    };
  }

  function getUniversitySubjects({ token, search = "", limit = 20, offset = 0 }) {
    const database = readDatabase();
    const user = requireSessionUser(database, token);

    const safeLimit = Math.min(100, Math.max(1, Number.isFinite(Number(limit)) ? Math.trunc(Number(limit)) : 20));
    const safeOffset = Math.max(0, Number.isFinite(Number(offset)) ? Math.trunc(Number(offset)) : 0);
    const normalizedSearch = String(search ?? "").trim().toLowerCase();

    // Pre-index reviewed question IDs for this user to avoid N+1 scans.
    const reviewedIds = new Set();
    for (const review of database.shortNoteReviews ?? []) {
      if (review?.userId === user.id && review.questionId) {
        reviewedIds.add(review.questionId);
      }
    }

    const statsBySubject = buildSubjectStats(reviewedIds);
    const allItems = UNIVERSITY_PREP_SUBJECTS
      .map((entry) => {
        const id = typeof entry === "string" ? entry : entry.id;
        const stats = statsBySubject.get(id) ?? { questionCount: 0, reviewedCount: 0 };
        return {
          id,
          questionCount: stats.questionCount,
          reviewedCount: stats.reviewedCount,
        };
      })
      .filter((item) => !normalizedSearch || item.id.toLowerCase().includes(normalizedSearch));

    return {
      total: allItems.length,
      limit: safeLimit,
      offset: safeOffset,
      items: allItems.slice(safeOffset, safeOffset + safeLimit),
    };
  }

  async function registerGrandTest({ token }) {
    const currentMs = now();
    return await writeDatabase.transact((latest) => {
      const user = requireSessionUser(latest, token);
      if (!promotion?.enabled) {
        throw new HttpError(404, "Grand test promotion is not active.");
      }
      if (currentMs >= Date.parse(promotion.latestStartAt)) {
        throw new HttpError(400, "Grand test registration is closed.");
      }
      const list = (latest.promotionRegistrations ??= []);
      const existing = list.find(
        (entry) => entry?.promotionId === promotion.id && entry?.userId === user.id,
      );
      if (existing) {
        return {
          registered: true,
          promotionId: promotion.id,
          testId: promotion.testId,
          registeredAt: existing.registeredAt,
        };
      }
      const registeredAt = new Date(currentMs).toISOString();
      list.push({
        promotionId: promotion.id,
        userId: user.id,
        registeredAt,
      });
      return {
        registered: true,
        promotionId: promotion.id,
        testId: promotion.testId,
        registeredAt,
      };
    });
  }

  return {
    getHome,
    getUniversitySubjects,
    registerGrandTest,
  };
}
