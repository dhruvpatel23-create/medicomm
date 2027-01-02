import { HttpError, sessionHash } from "../../security.mjs";
import { HOME_PROMOTION } from "../../promotions.mjs";

const DEFAULT_UNIVERSITY_SUBJECTS = [
  { id: 1, name: "Anatomy", iconPath: "/icons/subjects/anatomy.svg", bg_color: "#E7F2FF" },
  { id: 2, name: "Physiology", iconPath: "/icons/subjects/physiology.svg", bg_color: "#ECE3FB" },
  { id: 3, name: "Biochemistry", iconPath: "/icons/subjects/biochemistry.svg", bg_color: "#DCFCE7" },
  { id: 4, name: "Pathology", iconPath: "/icons/subjects/pathology.svg", bg_color: "#FBEEE3" },
  { id: 5, name: "Pharmacology", iconPath: "/icons/subjects/pharmacology.svg", bg_color: "#E7F2FF" },
  { id: 6, name: "Microbiology", iconPath: "/icons/subjects/microbiology.svg", bg_color: "#DCFCE7" },
  { id: 7, name: "Forensic Medicine", iconPath: "/icons/subjects/forensic-medicine.svg", bg_color: "#F7E0EE" },
  { id: 8, name: "Community Medicine", iconPath: "/icons/subjects/community-medicine.svg", bg_color: "#D2F9F3" },
  { id: 9, name: "ENT", iconPath: "/icons/subjects/ent.svg", bg_color: "#E7F2FF" },
  { id: 10, name: "Ophthalmology", iconPath: "/icons/subjects/ophthalmology.svg", bg_color: "#ECE3FB" },
  { id: 11, name: "Orthopaedics", iconPath: "/icons/subjects/orthopaedics.svg", bg_color: "#FFF3D8" },
  { id: 12, name: "General Medicine", iconPath: "/icons/subjects/general-medicine.svg", bg_color: "#E7F2FF" },
  { id: 13, name: "General Surgery", iconPath: "/icons/subjects/general-surgery.svg", bg_color: "#FBEEE3" },
  { id: 14, name: "OBGYN", iconPath: "/icons/subjects/obgyn.svg", bg_color: "#F7E0EE" },
  { id: 15, name: "Pediatrics", iconPath: "/icons/subjects/pediatrics.svg", bg_color: "#DCFCE7" },
  { id: 16, name: "Psychiatry", iconPath: "/icons/subjects/psychiatry.svg", bg_color: "#ECE3FB" },
  { id: 17, name: "Dermatology", iconPath: "/icons/subjects/dermatology.svg", bg_color: "#FFF3D8" },
  { id: 18, name: "Radiology", iconPath: "/icons/subjects/radiology.svg", bg_color: "#CAF5FA" },
  { id: 19, name: "Anesthesiology", iconPath: "/icons/subjects/anesthesiology.svg", bg_color: "#E7F2FF" },
];

/**
 * Mobile App API: Idempotently seed university subjects into the database in UI order.
 */
export function ensureUniversitySubjectsSeeded(database) {
  if (!Array.isArray(database.universitySubjects) || database.universitySubjects.length === 0) {
    database.universitySubjects = DEFAULT_UNIVERSITY_SUBJECTS.map((entry) => ({ ...entry }));
  }
  return database;
}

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

  function getUniversitySubjects({ token, search = "", baseUrl = "" }) {
    const database = readDatabase();
    requireSessionUser(database, token);

    const normalizedSearch = String(search ?? "").trim().toLowerCase();
    const subjects = Array.isArray(database.universitySubjects) && database.universitySubjects.length > 0
      ? database.universitySubjects
      : DEFAULT_UNIVERSITY_SUBJECTS;

    const cleanBase = String(baseUrl ?? "").replace(/\/+$/, "");
    const data = subjects
      .filter((entry) => !normalizedSearch || String(entry.name ?? "").toLowerCase().includes(normalizedSearch))
      .map((entry) => {
        const iconPath = String(entry.iconPath ?? entry.image ?? "");
        const image = /^https?:\/\//i.test(iconPath)
          ? iconPath
          : (cleanBase ? `${cleanBase}${iconPath}` : iconPath);
        return {
          id: entry.id,
          name: entry.name,
          image,
          bg_color: entry.bg_color,
        };
      });

    return {
      status: true,
      message: "University subjects fetched successfully",
      data,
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
