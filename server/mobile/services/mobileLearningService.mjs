import { randomUUID } from "node:crypto";
import { HttpError, sessionHash } from "../../security.mjs";
import { filterLibraryByPlan } from "../../../src/data/planAccess.js";
import { UNIVERSITY_PREP_SUBJECTS } from "../../../src/data/universityPrep.js";

function slugId(value) {
  return String(value ?? "general")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "general";
}

/**
 * Mobile App API: Topic-Wise, Custom Modules, Theory Practice, and Mock/Grand Tests service.
 * Returns minimal key-only payloads aligned with Flutter UI models.
 */
export function createMobileLearningService({
  readDatabase,
  writeDatabase,
  readPracticeQuestionBank,
  buildPracticeLibrary,
  subscriptionDetails,
  tokenStatus,
  practiceProgressData,
  recordPracticeAttempt,
  shortNoteBank,
  readFmgeTests,
  readNeetPgTests,
  runtimeDataDir,
}) {
  function requireSessionUser(database, token) {
    if (!token) throw new HttpError(401, "Authentication required.");
    const session = database.sessions?.[sessionHash(token)];
    if (!session || typeof session !== "object" || !Number.isFinite(session.expiresAt) || session.expiresAt <= Date.now()) {
      throw new HttpError(401, "Authentication required.");
    }
    const user = (database.users ?? []).find((entry) => entry.id === session.userId);
    if (!user) throw new HttpError(401, "Authentication required.");
    return user;
  }

  function getFilteredLibrary(database, userId) {
    return filterLibraryByPlan(
      buildPracticeLibrary(readPracticeQuestionBank(), database.questions ?? []),
      subscriptionDetails(database, userId),
    );
  }

  function paginate(items, limit, offset) {
    const safeLimit = Math.min(100, Math.max(1, Number.isFinite(Number(limit)) ? Math.trunc(Number(limit)) : 20));
    const safeOffset = Math.max(0, Number.isFinite(Number(offset)) ? Math.trunc(Number(offset)) : 0);
    return {
      total: items.length,
      limit: safeLimit,
      offset: safeOffset,
      items: items.slice(safeOffset, safeOffset + safeLimit),
    };
  }

  // ---------------- TOPIC-WISE ----------------

  function getTopicWiseYearsSubjects({ token }) {
    const database = readDatabase();
    const user = requireSessionUser(database, token);
    const library = getFilteredLibrary(database, user.id);

    const subjectCountMap = new Map();
    for (const s of library.subjects ?? []) {
      subjectCountMap.set(s.id, (s.questions ?? []).length);
    }

    const years = (library.years ?? []).map((year) => ({
      id: year.id,
      subjects: (year.subjectIds ?? []).map((subjectId) => ({
        id: subjectId,
        questionCount: subjectCountMap.get(subjectId) ?? 0,
      })),
    }));

    return { years };
  }

  function getTopicWiseChapters({ token, subjectId }) {
    const cleanSubjectId = String(subjectId ?? "").trim();
    if (!cleanSubjectId) throw new HttpError(400, "subjectId is required.");

    const database = readDatabase();
    const user = requireSessionUser(database, token);
    const library = getFilteredLibrary(database, user.id);
    const subject = (library.subjects ?? []).find((s) => s.id === cleanSubjectId);
    if (!subject) throw new HttpError(404, "Subject not found.");

    const progress = practiceProgressData(database, user.id);
    const answeredSet = new Set(Object.keys(progress));

    const chapterMap = new Map();
    for (const q of subject.questions ?? []) {
      const chTitle = q.chapterTitle || "General";
      const chId = slugId(chTitle);
      if (!chapterMap.has(chId)) {
        chapterMap.set(chId, {
          id: chId,
          number: chapterMap.size + 1,
          title: chTitle,
          questionCount: 0,
          answeredCount: 0,
          neetPgQuestionCount: 0,
          neetPgAnsweredCount: 0,
          topicMap: new Map(),
        });
      }
      const ch = chapterMap.get(chId);
      ch.questionCount += 1;
      const isAnswered = answeredSet.has(q.id);
      if (isAnswered) ch.answeredCount += 1;
      if (q.isNeetPg || /neet/i.test(q.examId ?? "")) {
        ch.neetPgQuestionCount += 1;
        if (isAnswered) ch.neetPgAnsweredCount += 1;
      }

      const tTitle = q.topicTitle || q.topic || "General";
      const tId = slugId(tTitle);
      if (!ch.topicMap.has(tId)) {
        ch.topicMap.set(tId, {
          id: tId,
          number: ch.topicMap.size + 1,
          title: tTitle,
          questionCount: 0,
          answeredCount: 0,
        });
      }
      const topic = ch.topicMap.get(tId);
      topic.questionCount += 1;
      if (isAnswered) topic.answeredCount += 1;
    }

    const chapters = [...chapterMap.values()].map(({ topicMap, ...ch }) => ({
      ...ch,
      topicCount: topicMap.size,
      topics: [...topicMap.values()],
    }));

    return { subjectId: cleanSubjectId, chapters };
  }

  function getTopicWiseQuestions({ token, subjectId, chapterId = "", topicId = "", mode = "topic", limit = 20, offset = 0 }) {
    const cleanSubjectId = String(subjectId ?? "").trim();
    if (!cleanSubjectId) throw new HttpError(400, "subjectId is required.");

    const database = readDatabase();
    const user = requireSessionUser(database, token);
    const library = getFilteredLibrary(database, user.id);
    const subject = (library.subjects ?? []).find((s) => s.id === cleanSubjectId);
    if (!subject) throw new HttpError(404, "Subject not found.");

    const progress = practiceProgressData(database, user.id);
    const savedSet = new Set((user.questionBookmarks ?? []).filter((b) => b.subjectId === cleanSubjectId).map((b) => b.questionId));
    const flaggedSet = new Set(Array.isArray(user.flaggedQuestions) ? user.flaggedQuestions : []);

    const cleanCh = String(chapterId ?? "").trim();
    const cleanTopic = String(topicId ?? "").trim();
    const filtered = (subject.questions ?? []).filter((q) => {
      if (cleanCh && slugId(q.chapterTitle || "General") !== cleanCh) return false;
      if (cleanTopic && slugId(q.topicTitle || q.topic || "General") !== cleanTopic) return false;
      if (mode === "neet_pg" && !q.isNeetPg && !/neet/i.test(q.examId ?? "")) return false;
      return true;
    });

    const mapped = filtered.map((q) => {
      if (q.locked) {
        return { id: q.id, locked: true, saved: savedSet.has(q.id), flagged: flaggedSet.has(q.id), attempt: progress[q.id] ?? null };
      }
      const options = Array.isArray(q.options) ? q.options : [];
      const correctIndex = Number.isInteger(q.answerIndex) ? q.answerIndex : options.indexOf(q.answer);
      return {
        id: q.id,
        locked: false,
        question: q.prompt ?? q.leadIn ?? "",
        options,
        correctIndex,
        explanation: q.explanation ?? "",
        saved: savedSet.has(q.id),
        flagged: flaggedSet.has(q.id),
        attempt: progress[q.id] ?? null,
      };
    });

    return {
      subjectId: cleanSubjectId,
      chapterId: cleanCh || null,
      topicId: cleanTopic || null,
      mode,
      ...paginate(mapped, limit, offset),
    };
  }

  async function submitTopicWiseAttempts({ token, payload }) {
    const subjectId = payload.subjectId.trim();
    const rawBank = readPracticeQuestionBank();

    return await writeDatabase.transact((latest) => {
      const user = requireSessionUser(latest, token);
      const library = filterLibraryByPlan(buildPracticeLibrary(rawBank, latest.questions ?? []), subscriptionDetails(latest, user.id));
      const subject = (library.subjects ?? []).find((s) => s.id === subjectId);
      if (!subject) throw new HttpError(404, "Subject not found.");

      const qMap = new Map((subject.questions ?? []).map((q) => [q.id, q]));
      let score = 0;
      let savedCount = 0;

      for (const ans of payload.answers) {
        const question = qMap.get(ans.questionId);
        if (!question || question.locked) continue;
        const selectedAnswer = question.options?.[ans.selectedIndex];
        if (!selectedAnswer) continue;
        const res = recordPracticeAttempt(
          latest,
          user.id,
          { id: `tw_${randomUUID().replace(/-/g, "")}`, mode: "pyq", subjectId, questionId: question.id, selectedAnswer },
          subject,
          question,
        );
        savedCount += 1;
        if (res.attempt.correct) score += 1;
      }

      return {
        subjectId,
        savedCount,
        score,
        total: payload.answers.length,
        rating: user.rating,
        streak: user.streak,
      };
    });
  }

  async function toggleTopicWiseQuestionState({ token, questionId, kind, active }) {
    const cleanQid = String(questionId ?? "").trim();
    if (!cleanQid) throw new HttpError(400, "questionId is required.");

    return await writeDatabase.transact((latest) => {
      const user = requireSessionUser(latest, token);
      if (kind === "flag") {
        const set = new Set(Array.isArray(user.flaggedQuestions) ? user.flaggedQuestions : []);
        if (active === false || (active === undefined && set.has(cleanQid))) set.delete(cleanQid);
        else set.add(cleanQid);
        user.flaggedQuestions = [...set];
        return { questionId: cleanQid, flagged: set.has(cleanQid) };
      }
      const list = Array.isArray(user.questionBookmarks) ? user.questionBookmarks : [];
      const exists = list.some((b) => b.questionId === cleanQid);
      const nextSaved = active === undefined ? !exists : Boolean(active);
      if (!nextSaved) {
        user.questionBookmarks = list.filter((b) => b.questionId !== cleanQid);
      } else if (!exists) {
        user.questionBookmarks = [{ questionId: cleanQid, subjectId: "topic-wise", mode: "pyq", savedAt: new Date().toISOString() }, ...list].slice(0, 500);
      }
      return { questionId: cleanQid, saved: nextSaved };
    });
  }

  // ---------------- CUSTOM MODULES ----------------

  function getCustomSyllabus({ token, q = "" }) {
    const database = readDatabase();
    const user = requireSessionUser(database, token);
    const library = getFilteredLibrary(database, user.id);
    const search = String(q ?? "").trim().toLowerCase();

    const subjects = (library.subjects ?? []).map((subject) => {
      const chapterMap = new Map();
      for (const question of subject.questions ?? []) {
        if (question.locked) continue;
        const chTitle = question.chapterTitle || "General";
        const chId = `${subject.id}:${slugId(chTitle)}`;
        if (search && !String(subject.title ?? subject.id).toLowerCase().includes(search) && !chTitle.toLowerCase().includes(search)) {
          continue;
        }
        const entry = chapterMap.get(chId) ?? { id: chId, title: chTitle, questionCount: 0 };
        entry.questionCount += 1;
        chapterMap.set(chId, entry);
      }
      const chapters = [...chapterMap.values()];
      return {
        id: subject.id,
        title: subject.title ?? subject.id,
        totalQuestions: chapters.reduce((sum, c) => sum + c.questionCount, 0),
        chapters,
      };
    }).filter((s) => s.chapters.length > 0);

    return { subjects };
  }

  async function createCustomTest({ token, payload }) {
    const rawBank = readPracticeQuestionBank();
    const desiredCount = Number(payload.questionCount);
    const chapterSet = new Set((payload.chapterIds ?? []).map(String));
    const subjectSet = new Set((payload.subjectIds ?? []).map(String));

    return await writeDatabase.transact((latest) => {
      const user = requireSessionUser(latest, token);
      const library = filterLibraryByPlan(buildPracticeLibrary(rawBank, latest.questions ?? []), subscriptionDetails(latest, user.id));

      const pool = [];
      for (const subject of library.subjects ?? []) {
        for (const q of subject.questions ?? []) {
          if (q.locked) continue;
          const chId = `${subject.id}:${slugId(q.chapterTitle || "General")}`;
          const matchChapter = chapterSet.size > 0 && chapterSet.has(chId);
          const matchSubject = subjectSet.size > 0 && subjectSet.has(subject.id);
          if (matchChapter || matchSubject || (chapterSet.size === 0 && subjectSet.size === 0)) {
            const options = Array.isArray(q.options) ? q.options : [];
            const correctIndex = Number.isInteger(q.answerIndex) ? q.answerIndex : options.indexOf(q.answer);
            pool.push({
              id: q.id,
              subject: subject.title ?? subject.id,
              question: q.prompt ?? q.leadIn ?? "",
              options,
              correctIndex,
              explanation: q.explanation ?? "",
            });
          }
        }
      }

      if (pool.length === 0) {
        throw new HttpError(400, "No unlocked questions match the selected chapters.");
      }

      const selected = pool.slice(0, desiredCount);
      const testId = `cm_${randomUUID().replace(/-/g, "")}`;
      const tests = (latest.customModuleTests ??= []);
      tests.push({
        id: testId,
        userId: user.id,
        questionIds: selected.map((q) => q.id),
        correctIndexById: Object.fromEntries(selected.map((q) => [q.id, q.correctIndex])),
        createdAt: new Date().toISOString(),
        submittedAt: null,
      });
      if (tests.length > 200) tests.splice(0, tests.length - 200);

      return { testId, totalQuestions: selected.length, questions: selected };
    });
  }

  async function submitCustomTest({ token, testId, payload }) {
    return await writeDatabase.transact((latest) => {
      const user = requireSessionUser(latest, token);
      const test = (latest.customModuleTests ?? []).find((t) => t.id === testId && t.userId === user.id);
      if (!test) throw new HttpError(404, "Custom module test not found.");

      let correctCount = 0;
      for (const ans of payload.answers) {
        if (ans && test.correctIndexById?.[ans.questionId] === ans.selectedIndex) {
          correctCount += 1;
        }
      }
      test.submittedAt = new Date().toISOString();
      test.correctCount = correctCount;
      test.elapsedSeconds = Math.max(0, Math.trunc(Number(payload.elapsedSeconds) || 0));

      return {
        testId,
        correctCount,
        totalQuestions: test.questionIds.length,
        elapsedSeconds: test.elapsedSeconds,
        submittedAt: test.submittedAt,
      };
    });
  }

  // ---------------- THEORY PRACTICE ----------------

  function getTheorySubjects({ token }) {
    const database = readDatabase();
    const user = requireSessionUser(database, token);
    const subjectsByYear = new Map();

    for (const entry of UNIVERSITY_PREP_SUBJECTS) {
      const id = typeof entry === "string" ? entry : entry.id;
      const yearId = (typeof entry === "object" && entry.yearId) ? entry.yearId : "all";
      const list = subjectsByYear.get(yearId) ?? [];
      list.push({ id, isHighlighted: true });
      subjectsByYear.set(yearId, list);
    }

    return {
      tokens: tokenStatus(database, user.id),
      years: [...subjectsByYear.entries()].map(([id, subjects]) => ({ id, subjects })),
    };
  }

  function getClinicalCaseChapters({ token, subjectId }) {
    const cleanSubjectId = String(subjectId ?? "").trim();
    if (!cleanSubjectId) throw new HttpError(400, "subjectId is required.");

    const database = readDatabase();
    const user = requireSessionUser(database, token);
    const subject = (shortNoteBank?.subjects ?? []).find((s) => s.id === cleanSubjectId);
    const chapters = (subject?.topics ?? []).map((topic, idx) => ({
      id: topic.id ?? slugId(topic.title),
      numberLabel: String(idx + 1).padStart(2, "0"),
      title: topic.title ?? topic.id,
      questionCount: (topic.questions ?? []).length,
    }));

    return {
      tokens: tokenStatus(database, user.id),
      subjectId: cleanSubjectId,
      chapters,
    };
  }

  async function generateClinicalCases({ token, payload }) {
    const subjectId = payload.subjectId.trim();
    const chapterIds = new Set((payload.chapterIds ?? []).map(String));

    return await writeDatabase.transact((latest) => {
      const user = requireSessionUser(latest, token);
      const subject = (shortNoteBank?.subjects ?? []).find((s) => s.id === subjectId);
      const topics = (subject?.topics ?? []).filter((t) => chapterIds.size === 0 || chapterIds.has(t.id ?? slugId(t.title)));
      const cases = topics.slice(0, 3).map((topic, idx) => {
        const q = topic.questions?.[0];
        return {
          id: `cc_${slugId(subjectId)}_${slugId(topic.id ?? topic.title)}_${idx + 1}`,
          chapterName: topic.title ?? topic.id ?? subjectId,
          difficulty: "medium",
          stem: q?.prompt ?? q?.title ?? `Clinical case scenario for ${topic.title ?? subjectId}`,
          questions: [
            { label: "a", question: q?.title ?? "State the most likely diagnosis and reasoning.", marks: 5 },
          ],
        };
      });
      return { tokens: tokenStatus(latest, user.id), cases };
    });
  }

  async function submitClinicalCase({ token, caseId, payload }) {
    return await writeDatabase.transact((latest) => {
      const user = requireSessionUser(latest, token);
      const list = (latest.clinicalCaseSubmissions ??= []);
      const submission = {
        id: randomUUID(),
        userId: user.id,
        caseId,
        responseText: String(payload?.responseText ?? "").slice(0, 5000),
        aiScore: 7,
        submittedAt: new Date().toISOString(),
      };
      list.push(submission);
      return {
        caseId,
        tokens: tokenStatus(latest, user.id),
        aiScore: submission.aiScore,
        submittedAt: submission.submittedAt,
      };
    });
  }

  function getShortNoteTopics({ token, subjectId }) {
    const cleanSubjectId = String(subjectId ?? "").trim();
    if (!cleanSubjectId) throw new HttpError(400, "subjectId is required.");

    const database = readDatabase();
    const user = requireSessionUser(database, token);
    const subject = (shortNoteBank?.subjects ?? []).find((s) => s.id === cleanSubjectId);
    const reviewedSet = new Set(
      (database.shortNoteReviews ?? []).filter((r) => r?.userId === user.id).map((r) => r.questionId),
    );

    let reviewedQuestions = 0;
    let totalQuestions = 0;
    const topics = (subject?.topics ?? []).map((topic, idx) => {
      const qs = topic.questions ?? [];
      const rev = qs.filter((q) => reviewedSet.has(q.id)).length;
      const longCount = qs.filter((q) => q.type === "longAnswer" || q.format === "LAQ").length;
      totalQuestions += qs.length;
      reviewedQuestions += rev;
      return {
        id: topic.id ?? slugId(topic.title),
        numberLabel: String(idx + 1).padStart(2, "0"),
        title: topic.title ?? topic.id,
        questionCount: qs.length,
        longAnswerCount: longCount,
        reviewedCount: rev,
        isCustomNotes: false,
      };
    });

    const customNotesCount = (database.customShortNotes ?? []).filter((n) => n.userId === user.id && n.subjectId === cleanSubjectId).length;
    return { subjectId: cleanSubjectId, reviewedQuestions, totalQuestions, customNotesCount, topics };
  }

  function generateShortNotePrompt({ token, payload }) {
    const database = readDatabase();
    requireSessionUser(database, token);
    const subjectId = String(payload?.subjectId ?? "").trim();
    const promptTopic = String(payload?.promptTopic ?? "").trim();
    if (!subjectId || !promptTopic) throw new HttpError(400, "subjectId and promptTopic are required.");
    return {
      subjectId,
      promptTopic,
      questionText: `Describe the etiology, pathophysiology, and management of ${promptTopic}.`,
    };
  }

  async function createCustomShortNote({ token, payload }) {
    return await writeDatabase.transact((latest) => {
      const user = requireSessionUser(latest, token);
      const list = (latest.customShortNotes ??= []);
      const note = {
        id: `sn_${randomUUID().replace(/-/g, "")}`,
        userId: user.id,
        subjectId: payload.subjectId.trim(),
        questionText: payload.questionText.trim(),
        format: String(payload.format ?? "SAQ").toUpperCase(),
        createdAt: new Date().toISOString(),
      };
      list.push(note);
      return note;
    });
  }

  function getShortNoteQuestions({ token, subjectId, topicId = "", q = "", starredOnly = false, filter = "0", limit = 20, offset = 0 }) {
    const cleanSubjectId = String(subjectId ?? "").trim();
    if (!cleanSubjectId) throw new HttpError(400, "subjectId is required.");

    const database = readDatabase();
    const user = requireSessionUser(database, token);
    const subject = (shortNoteBank?.subjects ?? []).find((s) => s.id === cleanSubjectId);

    const reviewByQid = new Map();
    for (const r of database.shortNoteReviews ?? []) {
      if (r?.userId === user.id && r.questionId) reviewByQid.set(r.questionId, r);
    }

    const search = String(q ?? "").trim().toLowerCase();
    const onlyStarred = String(starredOnly) === "true";
    const items = [];

    for (const topic of subject?.topics ?? []) {
      const tId = topic.id ?? slugId(topic.title);
      if (topicId && tId !== topicId) continue;
      for (const item of topic.questions ?? []) {
        const rev = reviewByQid.get(item.id);
        const type = item.type ?? (item.format === "LAQ" ? "longAnswer" : "shortNote");
        const isReviewed = Boolean(rev);
        const isStarred = Boolean(item.isStarred);
        if (onlyStarred && !isStarred) continue;
        if (filter === "1" && !isReviewed) continue;
        if (filter === "2" && type !== "shortNote") continue;
        if (filter === "3" && type !== "longAnswer") continue;
        if (filter === "4" && isReviewed) continue;
        if (search && !String(item.title ?? "").toLowerCase().includes(search)) continue;

        items.push({
          id: item.id,
          number: items.length + 1,
          title: item.title ?? "",
          type,
          isStarred,
          starCount: Number(item.starCount ?? 0),
          isReviewed,
          aiScore: rev?.aiScore ?? null,
          pageCount: Number(item.pageCount ?? 1),
        });
      }
    }

    return paginate(items, limit, offset);
  }

  async function submitShortNoteAnswer({ token, questionId, payload }) {
    return await writeDatabase.transact((latest) => {
      const user = requireSessionUser(latest, token);
      const reviews = (latest.shortNoteReviews ??= []);
      const entry = {
        id: randomUUID(),
        userId: user.id,
        questionId,
        answerText: String(payload.answerText ?? "").slice(0, 8000),
        aiScore: 8,
        submittedAt: new Date().toISOString(),
      };
      reviews.push(entry);
      return {
        questionId,
        isReviewed: true,
        aiScore: entry.aiScore,
        tokens: tokenStatus(latest, user.id),
      };
    });
  }

  async function saveNotepad({ token, payload }) {
    return await writeDatabase.transact((latest) => {
      const user = requireSessionUser(latest, token);
      const drafts = (latest.notepadDrafts ??= []);
      const existing = drafts.find((d) => d.userId === user.id && d.promptId === payload.promptId);
      const savedAt = new Date().toISOString();
      if (existing) {
        existing.strokes = payload.strokes;
        existing.savedAt = savedAt;
      } else {
        drafts.push({ userId: user.id, promptId: payload.promptId, strokes: payload.strokes, savedAt });
      }
      return { promptId: payload.promptId, savedAt, strokeCount: payload.strokes.length };
    });
  }

  // ---------------- MOCK & GRAND TESTS (NEET-PG & FMGE) ----------------

  function getExamDefinitions(exam) {
    if (exam === "neetpg") return readNeetPgTests?.(runtimeDataDir) ?? { blueprint: [], tests: [] };
    return readFmgeTests?.() ?? { blueprint: [], tests: [] };
  }

  function listTests({ token, exam = "fmge", type = "practice" }) {
    const database = readDatabase();
    const user = requireSessionUser(database, token);
    const defs = getExamDefinitions(exam);
    const attempts = (database.mobileTestAttempts ?? []).filter((a) => a.userId === user.id && a.exam === exam);
    const resumableSet = new Set(attempts.filter((a) => !a.submittedAt).map((a) => a.testId));

    const items = (defs.tests ?? [])
      .filter((t) => (type === "grand" ? t.category === "grand" : t.category !== "grand"))
      .map((t, idx) => ({
        id: t.id,
        numberLabel: String(idx + 1).padStart(2, "0"),
        title: t.title,
        category: t.category ?? "practice",
        access: t.access ?? "free",
        isResumable: resumableSet.has(t.id),
      }));

    return { exam, type, items };
  }

  function getTestBlueprint({ token, exam = "fmge" }) {
    const database = readDatabase();
    requireSessionUser(database, token);
    const defs = getExamDefinitions(exam);
    const subjects = Object.entries(defs.blueprint ?? {}).map(([name, count]) => ({ name, count: Number(count) }));
    return { exam, subjects };
  }

  function getTestAttempts({ token, exam = "fmge", limit = 20, offset = 0 }) {
    const database = readDatabase();
    const user = requireSessionUser(database, token);
    const attempts = (database.mobileTestAttempts ?? [])
      .filter((a) => a.userId === user.id && a.exam === exam && a.submittedAt)
      .sort((a, b) => String(b.submittedAt).localeCompare(String(a.submittedAt)))
      .map((a) => ({
        testId: a.testId,
        title: a.title ?? a.testId,
        scoreLabel: `${a.totalScore ?? 0}/${a.maxScore ?? 300}`,
        dateLabel: a.submittedAt,
        isPassed: Boolean(a.isPassed),
      }));

    return { exam, ...paginate(attempts, limit, offset) };
  }

  async function startTest({ token, testId, exam = "fmge" }) {
    const defs = getExamDefinitions(exam);
    const test = (defs.tests ?? []).find((t) => t.id === testId);
    if (!test) throw new HttpError(404, "Test not found.");

    return await writeDatabase.transact((latest) => {
      const user = requireSessionUser(latest, token);
      const attempts = (latest.mobileTestAttempts ??= []);
      let attempt = attempts.find((a) => a.userId === user.id && a.testId === testId && !a.submittedAt);

      if (!attempt) {
        attempt = {
          id: randomUUID(),
          userId: user.id,
          exam,
          testId,
          title: test.title,
          currentPart: 1,
          remainingSeconds: 9000,
          selectedAnswers: [],
          markedForReview: [],
          part1Score: 0,
          maxScore: (test.questions ?? []).length || 300,
          startedAt: new Date().toISOString(),
          submittedAt: null,
        };
        attempts.push(attempt);
      }

      const questions = (test.questions ?? []).map((q) => {
        const options = Array.isArray(q.options) ? q.options : [];
        const correctIndex = Number.isInteger(q.answerIndex) ? q.answerIndex : options.indexOf(q.answer);
        return {
          id: q.id,
          question: q.prompt ?? q.question ?? "",
          options,
          correctIndex,
        };
      });

      return {
        testId,
        exam,
        part: attempt.currentPart,
        remainingSeconds: attempt.remainingSeconds,
        part1Score: attempt.part1Score,
        savedAnswers: attempt.selectedAnswers,
        markedForReview: attempt.markedForReview,
        questions,
      };
    });
  }

  async function saveExitTest({ token, testId, payload }) {
    return await writeDatabase.transact((latest) => {
      const user = requireSessionUser(latest, token);
      const attempt = (latest.mobileTestAttempts ?? []).find((a) => a.userId === user.id && a.testId === testId && !a.submittedAt);
      if (!attempt) throw new HttpError(404, "Active test attempt not found.");

      attempt.currentPart = Number(payload.currentPart);
      attempt.remainingSeconds = Math.max(0, Math.trunc(Number(payload.remainingSeconds) || 0));
      attempt.selectedAnswers = payload.selectedAnswers;
      attempt.markedForReview = Array.isArray(payload.markedForReview) ? payload.markedForReview : [];

      return {
        testId,
        saved: true,
        currentPart: attempt.currentPart,
        remainingSeconds: attempt.remainingSeconds,
      };
    });
  }

  async function submitTestPart({ token, testId, payload }) {
    const part = Number(payload.part);
    return await writeDatabase.transact((latest) => {
      const user = requireSessionUser(latest, token);
      const attempt = (latest.mobileTestAttempts ?? []).find((a) => a.userId === user.id && a.testId === testId && !a.submittedAt);
      if (!attempt) throw new HttpError(404, "Active test attempt not found.");

      const defs = getExamDefinitions(attempt.exam);
      const test = (defs.tests ?? []).find((t) => t.id === testId);
      const questions = test?.questions ?? [];

      let partScore = 0;
      const offset = part === 2 ? Math.floor(questions.length / 2) : 0;
      for (let i = 0; i < payload.selectedAnswers.length; i += 1) {
        const q = questions[offset + i];
        if (!q) continue;
        const options = Array.isArray(q.options) ? q.options : [];
        const correctIndex = Number.isInteger(q.answerIndex) ? q.answerIndex : options.indexOf(q.answer);
        if (payload.selectedAnswers[i] === correctIndex) partScore += 1;
      }

      if (part === 1) {
        attempt.part1Score = partScore;
        attempt.currentPart = 2;
        attempt.remainingSeconds = 9000;
        return { testId, part: 1, partScore, totalScore: partScore, isPassed: false };
      }

      const totalScore = (attempt.part1Score ?? 0) + partScore;
      const maxScore = attempt.maxScore || questions.length || 300;
      const isPassed = totalScore >= Math.ceil(maxScore * 0.5);
      attempt.totalScore = totalScore;
      attempt.isPassed = isPassed;
      attempt.submittedAt = new Date().toISOString();

      return { testId, part: 2, partScore, totalScore, maxScore, isPassed };
    });
  }

  function getTestResult({ token, testId, exam = "fmge" }) {
    const database = readDatabase();
    const user = requireSessionUser(database, token);
    const attempt = (database.mobileTestAttempts ?? []).find(
      (a) => a.userId === user.id && a.testId === testId && a.exam === exam && a.submittedAt,
    );
    if (!attempt) throw new HttpError(404, "Completed test result not found.");
    return {
      testId: attempt.testId,
      exam: attempt.exam,
      totalScore: attempt.totalScore ?? 0,
      maxScore: attempt.maxScore ?? 300,
      isPassed: Boolean(attempt.isPassed),
      completedAt: attempt.submittedAt,
    };
  }

  function listCustomShortNotes({ token, subjectId = "" }) {
    const database = readDatabase();
    const user = requireSessionUser(database, token);
    const cleanSubjectId = String(subjectId ?? "").trim();
    const items = (database.customShortNotes ?? [])
      .filter((n) => n.userId === user.id && (!cleanSubjectId || n.subjectId === cleanSubjectId))
      .map((n) => ({
        id: n.id,
        subjectId: n.subjectId,
        questionText: n.questionText,
        format: n.format,
        createdAt: n.createdAt,
      }));
    return { total: items.length, items };
  }

  async function toggleShortNoteStar({ token, questionId, active }) {
    const cleanQid = String(questionId ?? "").trim();
    if (!cleanQid) throw new HttpError(400, "questionId is required.");
    return await writeDatabase.transact((latest) => {
      const user = requireSessionUser(latest, token);
      const set = new Set(Array.isArray(user.starredShortNotes) ? user.starredShortNotes : []);
      if (active === false || (active === undefined && set.has(cleanQid))) set.delete(cleanQid);
      else set.add(cleanQid);
      user.starredShortNotes = [...set];
      return { questionId: cleanQid, isStarred: set.has(cleanQid) };
    });
  }

  function getShortNoteQuestionDetail({ token, questionId }) {
    const cleanQid = String(questionId ?? "").trim();
    if (!cleanQid) throw new HttpError(400, "questionId is required.");
    const database = readDatabase();
    const user = requireSessionUser(database, token);

    let found = null;
    for (const s of shortNoteBank?.subjects ?? []) {
      for (const t of s.topics ?? []) {
        const q = (t.questions ?? []).find((item) => item.id === cleanQid);
        if (q) {
          found = q;
          break;
        }
      }
      if (found) break;
    }
    if (!found) throw new HttpError(404, "Short note question not found.");

    const review = (database.shortNoteReviews ?? []).find((r) => r.userId === user.id && r.questionId === cleanQid);
    const starredSet = new Set(Array.isArray(user.starredShortNotes) ? user.starredShortNotes : []);

    return {
      id: found.id,
      title: found.title ?? "",
      type: found.type ?? (found.format === "LAQ" ? "longAnswer" : "shortNote"),
      isStarred: starredSet.has(found.id) || Boolean(found.isStarred),
      isReviewed: Boolean(review),
      aiScore: review?.aiScore ?? null,
      pageCount: Number(found.pageCount ?? 1),
      introParagraph: found.introParagraph ?? "",
      sectionTitle: found.sectionTitle ?? "",
      bullets: Array.isArray(found.bullets) ? found.bullets : [],
      pdfUrl: found.pdfPath ? `/theory-answers/${found.pdfPath}` : null,
    };
  }

  function getShortNotePdf({ token, questionId }) {
    const detail = getShortNoteQuestionDetail({ token, questionId });
    return { questionId: detail.id, available: Boolean(detail.pdfUrl), pdfUrl: detail.pdfUrl };
  }

  function getTestLeaderboard({ token, testId, limit = 20, offset = 0 }) {
    const database = readDatabase();
    requireSessionUser(database, token);
    const userMap = new Map((database.users ?? []).map((u) => [u.id, u]));
    const completed = (database.mobileTestAttempts ?? [])
      .filter((a) => a.testId === testId && a.submittedAt)
      .sort((a, b) => (Number(b.totalScore ?? 0) - Number(a.totalScore ?? 0)) || String(a.submittedAt).localeCompare(String(b.submittedAt)))
      .map((a, idx) => {
        const u = userMap.get(a.userId);
        return {
          rank: idx + 1,
          participant: u?.username ?? u?.name ?? "Learner",
          score: `${a.totalScore ?? 0}/${a.maxScore ?? 300}`,
          totalScore: a.totalScore ?? 0,
        };
      });
    return { testId, ...paginate(completed, limit, offset) };
  }

  return {
    getTopicWiseYearsSubjects,
    getTopicWiseChapters,
    getTopicWiseQuestions,
    submitTopicWiseAttempts,
    toggleTopicWiseQuestionState,
    getCustomSyllabus,
    createCustomTest,
    submitCustomTest,
    getTheorySubjects,
    getClinicalCaseChapters,
    generateClinicalCases,
    submitClinicalCase,
    getShortNoteTopics,
    generateShortNotePrompt,
    createCustomShortNote,
    listCustomShortNotes,
    getShortNoteQuestions,
    getShortNoteQuestionDetail,
    getShortNotePdf,
    toggleShortNoteStar,
    submitShortNoteAnswer,
    saveNotepad,
    listTests,
    getTestBlueprint,
    getTestAttempts,
    startTest,
    saveExitTest,
    submitTestPart,
    getTestResult,
    getTestLeaderboard,
  };
}
