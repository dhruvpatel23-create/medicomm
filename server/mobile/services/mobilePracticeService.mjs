import { randomUUID } from "node:crypto";
import { HttpError, sessionHash } from "../../security.mjs";
import { filterLibraryByPlan } from "../../../src/data/planAccess.js";
import { normalizePracticeMode } from "../validators/practiceValidator.mjs";

/**
 * Mobile App API: Practice MCQs, progress, and bookmarks service.
 * Returns minimal key-only payloads (no UI labels, headings, or full user model).
 */
export function createMobilePracticeService({
  readDatabase,
  writeDatabase,
  readPracticeQuestionBank,
  buildPracticeLibrary,
  subscriptionDetails,
  tokenStatus,
  practiceProgressData,
  recordPracticeAttempt,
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

  function resolveSubjectsByMode(library, mode) {
    if (mode === "ai") return library.aiSubjects ?? [];
    if (mode === "fmge") return library.fmgeSessions ?? [];
    if (mode === "usmle") return [...(library.usmleSubjects ?? []), ...(library.usmleModules ?? [])];
    return library.subjects ?? [];
  }

  function buildProgressIndex(database, userId) {
    const progress = practiceProgressData(database, userId);
    const bySubjectCount = new Map();
    for (const entry of Object.values(progress)) {
      if (!entry?.subjectId) continue;
      bySubjectCount.set(entry.subjectId, (bySubjectCount.get(entry.subjectId) ?? 0) + 1);
    }
    return { progress, bySubjectCount };
  }

  function getOverview({ token }) {
    const database = readDatabase();
    const user = requireSessionUser(database, token);
    const membership = subscriptionDetails(database, user.id);
    const library = filterLibraryByPlan(
      buildPracticeLibrary(readPracticeQuestionBank(), database.questions ?? []),
      membership,
    );
    const { progress, bySubjectCount } = buildProgressIndex(database, user.id);

    // Find the most recently answered subject for "continue practice" without N+1 scans.
    let latestAttempt = null;
    for (const entry of Object.values(progress)) {
      if (!entry?.subjectId || !entry.answeredAt) continue;
      if (!latestAttempt || entry.answeredAt > latestAttempt.answeredAt) {
        latestAttempt = entry;
      }
    }

    let continueSubject = null;
    if (latestAttempt) {
      for (const mode of ["pyq", "ai", "fmge", "usmle"]) {
        const subject = resolveSubjectsByMode(library, mode).find((s) => s.id === latestAttempt.subjectId);
        if (subject) {
          continueSubject = {
            mode,
            subjectId: subject.id,
            answeredCount: bySubjectCount.get(subject.id) ?? 0,
            questionCount: (subject.questions ?? []).length,
          };
          break;
        }
      }
    }

    return {
      hasPracticeAccess: Boolean(membership.hasPracticeAccess),
      plan: membership.plan || null,
      tokens: tokenStatus(database, user.id),
      stats: {
        attemptedCount: Object.keys(progress).length,
        correctCount: Object.values(progress).filter((item) => item.correct === true).length,
        streak: Number.isFinite(user.streak) ? user.streak : 0,
        rating: Number.isFinite(user.rating) ? user.rating : 1480,
      },
      continueSubject,
      counts: {
        pyqSubjects: (library.subjects ?? []).length,
        aiSubjects: (library.aiSubjects ?? []).length,
        fmgeSessions: (library.fmgeSessions ?? []).length,
        usmleSubjects: (library.usmleSubjects ?? []).length,
        usmleModules: (library.usmleModules ?? []).length,
        bookmarks: Array.isArray(user.questionBookmarks) ? user.questionBookmarks.length : 0,
      },
    };
  }

  function getSubjects({ token, mode: rawMode, search = "", limit = 20, offset = 0 }) {
    const mode = normalizePracticeMode(rawMode, "pyq");
    const database = readDatabase();
    const user = requireSessionUser(database, token);
    const membership = subscriptionDetails(database, user.id);
    const library = filterLibraryByPlan(
      buildPracticeLibrary(readPracticeQuestionBank(), database.questions ?? []),
      membership,
    );
    const { bySubjectCount } = buildProgressIndex(database, user.id);

    const safeLimit = Math.min(100, Math.max(1, Number.isFinite(Number(limit)) ? Math.trunc(Number(limit)) : 20));
    const safeOffset = Math.max(0, Number.isFinite(Number(offset)) ? Math.trunc(Number(offset)) : 0);
    const normalizedSearch = String(search ?? "").trim().toLowerCase();

    const subjects = resolveSubjectsByMode(library, mode)
      .filter((subject) => !normalizedSearch || String(subject.id ?? "").toLowerCase().includes(normalizedSearch) || String(subject.title ?? "").toLowerCase().includes(normalizedSearch))
      .map((subject) => {
        const questions = subject.questions ?? [];
        const years = [...new Set(questions.map((q) => q.year).filter((y) => Number.isFinite(y)))].sort((a, b) => b - a);
        const unlockedCount = questions.filter((q) => !q.locked).length;
        return {
          id: subject.id,
          questionCount: questions.length,
          unlockedCount,
          answeredCount: bySubjectCount.get(subject.id) ?? 0,
          years,
        };
      });

    return {
      mode,
      total: subjects.length,
      limit: safeLimit,
      offset: safeOffset,
      items: subjects.slice(safeOffset, safeOffset + safeLimit),
    };
  }

  function getQuestions({ token, mode: rawMode, subjectId, year, topic, search = "", limit = 20, offset = 0 }) {
    const mode = normalizePracticeMode(rawMode, "pyq");
    const cleanSubjectId = String(subjectId ?? "").trim();
    if (!cleanSubjectId) {
      throw new HttpError(400, "subjectId is required.");
    }

    const database = readDatabase();
    const user = requireSessionUser(database, token);
    const membership = subscriptionDetails(database, user.id);
    const library = filterLibraryByPlan(
      buildPracticeLibrary(readPracticeQuestionBank(), database.questions ?? []),
      membership,
    );
    const subject = resolveSubjectsByMode(library, mode).find((item) => item.id === cleanSubjectId);
    if (!subject) {
      throw new HttpError(404, "Practice subject not found.");
    }

    const { progress } = buildProgressIndex(database, user.id);
    const bookmarkedIds = new Set(
      (user.questionBookmarks ?? [])
        .filter((b) => b?.mode === mode && b?.subjectId === cleanSubjectId)
        .map((b) => b.questionId),
    );

    const parsedYear = year !== undefined && year !== "" ? Number(year) : null;
    const cleanTopic = String(topic ?? "").trim().toLowerCase();
    const cleanSearch = String(search ?? "").trim().toLowerCase();
    const safeLimit = Math.min(100, Math.max(1, Number.isFinite(Number(limit)) ? Math.trunc(Number(limit)) : 20));
    const safeOffset = Math.max(0, Number.isFinite(Number(offset)) ? Math.trunc(Number(offset)) : 0);

    const filtered = (subject.questions ?? []).filter((q) => {
      if (Number.isFinite(parsedYear) && q.year !== parsedYear) return false;
      if (cleanTopic && String(q.topic ?? q.chapterTitle ?? "").toLowerCase() !== cleanTopic) return false;
      if (cleanSearch) {
        const text = `${q.prompt ?? ""} ${q.leadIn ?? ""} ${q.topic ?? ""}`.toLowerCase();
        if (!text.includes(cleanSearch)) return false;
      }
      return true;
    });

    const items = filtered.slice(safeOffset, safeOffset + safeLimit).map((q) => {
      const attempt = progress[q.id] ?? null;
      if (q.locked) {
        return {
          id: q.id,
          locked: true,
          year: Number.isFinite(q.year) ? q.year : null,
          topic: q.topic ?? q.chapterTitle ?? null,
          bookmarked: bookmarkedIds.has(q.id),
          attempt,
        };
      }
      const options = Array.isArray(q.options) ? q.options : [];
      const answerIndex = Number.isInteger(q.answerIndex) ? q.answerIndex : options.indexOf(q.answer);
      return {
        id: q.id,
        locked: false,
        year: Number.isFinite(q.year) ? q.year : null,
        topic: q.topic ?? q.chapterTitle ?? null,
        prompt: q.prompt ?? "",
        leadIn: q.leadIn ?? "",
        options,
        answerIndex,
        explanation: q.explanation ?? "",
        imageUrls: Array.isArray(q.imageUrls) ? q.imageUrls : [],
        bookmarked: bookmarkedIds.has(q.id),
        attempt,
      };
    });

    return {
      mode,
      subjectId: cleanSubjectId,
      total: filtered.length,
      limit: safeLimit,
      offset: safeOffset,
      items,
    };
  }

  async function submitAttempt({ token, payload }) {
    const mode = normalizePracticeMode(payload.mode);
    const subjectId = payload.subjectId.trim();
    const questionId = payload.questionId.trim();
    const attemptId = payload.id ?? `mob_${randomUUID().replace(/-/g, "")}`;
    const rawBank = readPracticeQuestionBank();

    try {
      const result = await writeDatabase.transact((latest) => {
        const user = requireSessionUser(latest, token);
        const library = filterLibraryByPlan(
          buildPracticeLibrary(rawBank, latest.questions ?? []),
          subscriptionDetails(latest, user.id),
        );
        const subject = resolveSubjectsByMode(library, mode).find((item) => item.id === subjectId);
        const question = subject?.questions?.find((item) => item.id === questionId && !item.locked);
        if (!subject || !question) {
          throw new HttpError(404, "Practice question is not available.");
        }
        const selectedAnswer = Number.isInteger(payload.selectedIndex)
          ? question.options?.[payload.selectedIndex]
          : String(payload.selectedAnswer).trim();

        return recordPracticeAttempt(
          latest,
          user.id,
          {
            id: attemptId,
            mode,
            subjectId,
            questionId,
            selectedAnswer,
            durationSeconds: payload.durationSeconds,
          },
          subject,
          question,
        );
      });

      return {
          attempt: {
          id: result.attempt.id,
          questionId: result.attempt.questionId,
          subjectId: result.attempt.subjectId,
          mode: result.attempt.mode,
          correct: result.attempt.correct === true,
          firstAttemptCorrect: result.attempt.firstAttemptCorrect === true,
          confidenceLevel: Number.isInteger(payload.confidenceLevel) ? payload.confidenceLevel : null,
          answeredAt: result.attempt.answeredAt,
        },
        progress: result.progress,
        rating: result.user.rating,
        streak: result.user.streak,
      };
    } catch (error) {
      if (error instanceof HttpError) throw error;
      throw new HttpError(400, error.message);
    }
  }

  function getBookmarks({ token, mode: rawMode = "", limit = 20, offset = 0 }) {
    const database = readDatabase();
    const user = requireSessionUser(database, token);
    const cleanMode = rawMode ? normalizePracticeMode(rawMode) : "";
    const safeLimit = Math.min(100, Math.max(1, Number.isFinite(Number(limit)) ? Math.trunc(Number(limit)) : 20));
    const safeOffset = Math.max(0, Number.isFinite(Number(offset)) ? Math.trunc(Number(offset)) : 0);

    const all = (Array.isArray(user.questionBookmarks) ? user.questionBookmarks : [])
      .filter((b) => !cleanMode || b.mode === cleanMode);

    return {
      total: all.length,
      limit: safeLimit,
      offset: safeOffset,
      items: all.slice(safeOffset, safeOffset + safeLimit).map((b) => ({
        questionId: b.questionId,
        subjectId: b.subjectId,
        mode: b.mode,
        topic: b.topic ?? null,
        year: Number.isFinite(b.year) ? b.year : null,
        preview: b.preview ?? "",
        savedAt: b.savedAt ?? null,
      })),
    };
  }

  async function setBookmark({ token, payload }) {
    const mode = normalizePracticeMode(payload.mode);
    const subjectId = payload.subjectId.trim();
    const questionId = payload.questionId.trim();
    const shouldSave = payload.saved === true;
    const rawBank = readPracticeQuestionBank();

    return await writeDatabase.transact((latest) => {
      const user = requireSessionUser(latest, token);
      const matches = (b) => b.questionId === questionId && b.subjectId === subjectId && b.mode === mode;
      const existing = Array.isArray(user.questionBookmarks) ? user.questionBookmarks : [];
      const filtered = existing.filter((b) => !matches(b));

      if (!shouldSave) {
        user.questionBookmarks = filtered;
        return { questionId, subjectId, mode, saved: false, totalBookmarks: filtered.length };
      }

      const library = filterLibraryByPlan(
        buildPracticeLibrary(rawBank, latest.questions ?? []),
        subscriptionDetails(latest, user.id),
      );
      const subject = resolveSubjectsByMode(library, mode).find((item) => item.id === subjectId);
      const question = subject?.questions?.find((item) => item.id === questionId);
      if (!subject || !question || question.locked) {
        throw new HttpError(404, "Practice question is not available.");
      }

      const entry = {
        questionId,
        subjectId,
        mode,
        subjectTitle: String(subject.title ?? question.subjectTitle ?? "Practice").slice(0, 120),
        topic: String(question.chapterTitle ?? question.topic ?? "General review").slice(0, 180),
        year: Number.isFinite(question.year) ? question.year : null,
        preview: String(question.leadIn ?? question.prompt ?? "").trim().slice(0, 500),
        savedAt: new Date().toISOString(),
      };
      user.questionBookmarks = [entry, ...filtered].slice(0, 500);
      return {
        questionId,
        subjectId,
        mode,
        saved: true,
        totalBookmarks: user.questionBookmarks.length,
      };
    });
  }

  function getSubjectYears({ token, mode: rawMode = "pyq", subjectId }) {
    const mode = normalizePracticeMode(rawMode, "pyq");
    const cleanSubjectId = String(subjectId ?? "").trim();
    if (!cleanSubjectId) throw new HttpError(400, "subjectId is required.");

    const database = readDatabase();
    const user = requireSessionUser(database, token);
    const membership = subscriptionDetails(database, user.id);
    const library = filterLibraryByPlan(
      buildPracticeLibrary(readPracticeQuestionBank(), database.questions ?? []),
      membership,
    );
    const subject = resolveSubjectsByMode(library, mode).find((item) => item.id === cleanSubjectId);
    if (!subject) throw new HttpError(404, "Practice subject not found.");

    const { progress } = buildProgressIndex(database, user.id);
    const byYear = new Map();
    for (const q of subject.questions ?? []) {
      const y = Number.isFinite(q.year) ? q.year : 0;
      const entry = byYear.get(y) ?? { year: y, questionCount: 0, unlockedCount: 0, answeredCount: 0 };
      entry.questionCount += 1;
      if (!q.locked) entry.unlockedCount += 1;
      if (progress[q.id]) entry.answeredCount += 1;
      byYear.set(y, entry);
    }
    const years = [...byYear.values()].sort((a, b) => b.year - a.year);
    return { mode, subjectId: cleanSubjectId, years };
  }

  function getQuestionDetail({ token, mode: rawMode = "pyq", subjectId = "", questionId }) {
    const mode = normalizePracticeMode(rawMode, "pyq");
    const cleanQid = String(questionId ?? "").trim();
    if (!cleanQid) throw new HttpError(400, "questionId is required.");

    const database = readDatabase();
    const user = requireSessionUser(database, token);
    const membership = subscriptionDetails(database, user.id);
    const library = filterLibraryByPlan(
      buildPracticeLibrary(readPracticeQuestionBank(), database.questions ?? []),
      membership,
    );
    const subjects = resolveSubjectsByMode(library, mode);
    let foundSubject = null;
    let foundQuestion = null;
    for (const s of subjects) {
      if (subjectId && s.id !== subjectId) continue;
      const q = (s.questions ?? []).find((item) => item.id === cleanQid);
      if (q) {
        foundSubject = s;
        foundQuestion = q;
        break;
      }
    }
    if (!foundSubject || !foundQuestion) throw new HttpError(404, "Practice question not found.");

    const { progress } = buildProgressIndex(database, user.id);
    const bookmarked = (user.questionBookmarks ?? []).some((b) => b.questionId === cleanQid);
    const flagged = (user.flaggedQuestions ?? []).includes(cleanQid);
    const attempt = progress[cleanQid] ?? null;

    if (foundQuestion.locked) {
      return {
        id: foundQuestion.id,
        subjectId: foundSubject.id,
        mode,
        locked: true,
        bookmarked,
        flagged,
        attempt,
      };
    }

    const options = Array.isArray(foundQuestion.options) ? foundQuestion.options : [];
    const answerIndex = Number.isInteger(foundQuestion.answerIndex)
      ? foundQuestion.answerIndex
      : options.indexOf(foundQuestion.answer);
    return {
      id: foundQuestion.id,
      subjectId: foundSubject.id,
      mode,
      locked: false,
      year: Number.isFinite(foundQuestion.year) ? foundQuestion.year : null,
      topic: foundQuestion.topic ?? foundQuestion.chapterTitle ?? null,
      prompt: foundQuestion.prompt ?? "",
      leadIn: foundQuestion.leadIn ?? "",
      options,
      answerIndex,
      explanation: foundQuestion.explanation ?? "",
      imageUrls: Array.isArray(foundQuestion.imageUrls) ? foundQuestion.imageUrls : [],
      bookmarked,
      flagged,
      attempt,
    };
  }

  async function toggleQuestionFlag({ token, questionId, active }) {
    const cleanQid = String(questionId ?? "").trim();
    if (!cleanQid) throw new HttpError(400, "questionId is required.");

    return await writeDatabase.transact((latest) => {
      const user = requireSessionUser(latest, token);
      const set = new Set(Array.isArray(user.flaggedQuestions) ? user.flaggedQuestions : []);
      if (active === false || (active === undefined && set.has(cleanQid))) {
        set.delete(cleanQid);
      } else {
        set.add(cleanQid);
      }
      user.flaggedQuestions = [...set];
      return { questionId: cleanQid, flagged: set.has(cleanQid) };
    });
  }

  return {
    getOverview,
    getSubjects,
    getSubjectYears,
    getQuestions,
    getQuestionDetail,
    submitAttempt,
    getBookmarks,
    setBookmark,
    toggleQuestionFlag,
  };
}
