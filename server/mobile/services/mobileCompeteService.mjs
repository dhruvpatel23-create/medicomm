import { randomUUID } from "node:crypto";
import { HttpError, sessionHash } from "../../security.mjs";

function getInitials(name) {
  const parts = String(name ?? "M").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "M";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

/**
 * Mobile App API: Compete/Duels, Analytics, and Leaderboard service.
 */
export function createMobileCompeteService({
  readDatabase,
  writeDatabase,
  tokenStatus,
  getDuelQuestionPool,
  pickDuelQuestions,
  analyticsEventsData,
  realtimeService = null,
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

  function computeRankedUsers(users) {
    return [...(users ?? [])]
      .sort((a, b) => (Number(b.rating ?? 1480) - Number(a.rating ?? 1480)) || String(a.id).localeCompare(String(b.id)))
      .map((u, idx) => ({
        user: u,
        rank: idx + 1,
        rating: Number.isFinite(u.rating) ? u.rating : 1480,
      }));
  }

  // ---------------- COMPETE ----------------

  function getCompeteStats({ token }) {
    const database = readDatabase();
    const user = requireSessionUser(database, token);
    const ranked = computeRankedUsers(database.users);
    const myRank = ranked.find((r) => r.user.id === user.id)?.rank ?? 1;

    const userDuels = (database.duels ?? []).filter((d) => d.results && d.results[user.id]);
    const wins = userDuels.filter((d) => d.winnerId === user.id).length;
    const winRate = userDuels.length > 0 ? Math.round((wins / userDuels.length) * 100) : 0;

    return {
      tokens: tokenStatus(database, user.id),
      rating: Number.isFinite(user.rating) ? user.rating : 1480,
      globalRank: myRank,
      winRate,
    };
  }

  async function startMatchmaking({ token, payload }) {
    return await writeDatabase.transact((latest) => {
      const user = requireSessionUser(latest, token);
      const matchId = `match_${randomUUID().replace(/-/g, "")}`;
      const queue = (latest.mobileMatchmaking ??= []);
      queue.push({
        id: matchId,
        userId: user.id,
        mode: String(payload.mode).trim(),
        tokenCost: Number(payload.tokenCost ?? 5),
        createdAt: new Date().toISOString(),
      });
      if (queue.length > 200) queue.splice(0, queue.length - 200);

      return {
        matchId,
        status: "queued",
        tokens: tokenStatus(latest, user.id),
      };
    });
  }

  async function createRoom({ token, payload }) {
    return await writeDatabase.transact((latest) => {
      const user = requireSessionUser(latest, token);
      const roomId = `room_${randomUUID().replace(/-/g, "").slice(0, 12)}`;
      const rooms = (latest.mobileChallengeRooms ??= []);
      const questionCount = Number(payload.questionCount ?? 5);
      rooms.push({
        id: roomId,
        creatorId: user.id,
        subjects: Array.isArray(payload.subjects) ? payload.subjects : [],
        questionCount,
        status: "open",
        createdAt: new Date().toISOString(),
      });
      return {
        roomId,
        roomUrl: `/compete/room/${roomId}`,
        questionCount,
      };
    });
  }

  async function cancelRoom({ token, roomId }) {
    return await writeDatabase.transact((latest) => {
      const user = requireSessionUser(latest, token);
      const rooms = latest.mobileChallengeRooms ?? [];
      const idx = rooms.findIndex((r) => r.id === roomId && r.creatorId === user.id);
      if (idx === -1) throw new HttpError(404, "Challenge room not found.");
      rooms.splice(idx, 1);
      return { roomId, cancelled: true };
    });
  }

  function getPracticeDuelQuestions({ token, count = 5 }) {
    const database = readDatabase();
    requireSessionUser(database, token);
    const safeCount = Math.min(20, Math.max(1, Number.isFinite(Number(count)) ? Math.trunc(Number(count)) : 5));
    const pool = getDuelQuestionPool?.(database) ?? [];
    const picked = pickDuelQuestions ? pickDuelQuestions(pool, safeCount) : pool.slice(0, safeCount);

    const items = picked.map((q) => {
      const options = Array.isArray(q.options) ? q.options : [];
      const correctIndex = Number.isInteger(q.answerIndex) ? q.answerIndex : options.indexOf(q.answer);
      return {
        id: q.id,
        question: q.prompt ?? q.question ?? "",
        options,
        correctIndex,
      };
    });

    return { total: items.length, items };
  }

  async function submitPracticeDuel({ token, payload }) {
    return await writeDatabase.transact((latest) => {
      const user = requireSessionUser(latest, token);
      const duelId = `pduel_${randomUUID().replace(/-/g, "")}`;
      const userScore = Number(payload.userScore ?? 0);
      const botScore = Number(payload.botScore ?? 0);
      const won = userScore > botScore;
      const results = (latest.mobilePracticeDuels ??= []);
      results.push({
        id: duelId,
        userId: user.id,
        userScore,
        botScore,
        durationSeconds: Number(payload.durationSeconds ?? 0),
        won,
        submittedAt: new Date().toISOString(),
      });
      return {
        duelId,
        userScore,
        botScore,
        won,
        rating: Number.isFinite(user.rating) ? user.rating : 1480,
      };
    });
  }

  // ---------------- ANALYTICS ----------------

  function getAnalyticsOverview({ token, period = "30d" }) {
    const database = readDatabase();
    const user = requireSessionUser(database, token);
    const days = period === "7d" ? 7 : period === "90d" ? 90 : 30;
    const cutoffMs = Date.now() - days * 86400000;

    const events = (analyticsEventsData?.(database, user.id) ?? []).filter((e) => {
      const t = Date.parse(e.answeredAt);
      return !Number.isFinite(t) || t >= cutoffMs;
    });

    const questionsSolved = events.length;
    const correctCount = events.filter((e) => e.correct).length;
    const accuracyPercent = questionsSolved > 0 ? Math.round((correctCount / questionsSolved) * 100) : 0;
    const totalSeconds = events.reduce((sum, e) => sum + (Number(e.durationSeconds) || 0), 0);
    const averagePaceSeconds = questionsSolved > 0 ? Math.round(totalSeconds / questionsSolved) : 0;
    const studyTimeMinutes = Math.round(totalSeconds / 60);
    const practiceTestsCount = (database.mobileTestAttempts ?? []).filter((a) => a.userId === user.id && a.submittedAt).length;

    const dayMap = new Map();
    const subjectMap = new Map();
    const topicMap = new Map();
    const activityMap = new Map([["practice", 0], ["analysis", 0], ["revision", 0], ["notes", 0]]);

    for (const e of events) {
      const day = String(e.answeredAt ?? "").slice(0, 10) || "recent";
      const d = dayMap.get(day) ?? { total: 0, correct: 0 };
      d.total += 1;
      if (e.correct) d.correct += 1;
      dayMap.set(day, d);

      const subj = e.subject || e.subjectId || "General";
      const s = subjectMap.get(subj) ?? { total: 0, correct: 0 };
      s.total += 1;
      if (e.correct) s.correct += 1;
      subjectMap.set(subj, s);

      const topic = e.topic || "General review";
      const t = topicMap.get(topic) ?? { total: 0, correct: 0 };
      t.total += 1;
      if (e.correct) t.correct += 1;
      topicMap.set(topic, t);

      const act = activityMap.has(e.activity) ? e.activity : "practice";
      activityMap.set(act, (activityMap.get(act) ?? 0) + 1);
    }

    const accuracyTrend = [...dayMap.entries()].slice(-10).map(([dateLabel, v]) => ({
      dateLabel,
      percent: Math.round((v.correct / v.total) * 100),
    }));

    const subjectMasteryList = [...subjectMap.entries()].map(([subject, v]) => ({
      subject,
      accuracyPercent: Math.round((v.correct / v.total) * 100),
      attempts: v.total,
    }));

    const totalAct = [...activityMap.values()].reduce((a, b) => a + b, 0);
    const activityTimes = [...activityMap.entries()].map(([activity, count]) => ({
      activity,
      percent: totalAct > 0 ? Math.round((count / totalAct) * 100) : 0,
    }));

    const weakTopics = [...topicMap.entries()]
      .map(([title, v]) => ({
        title,
        accuracyPercent: Math.round((v.correct / v.total) * 100),
        questionCount: v.total,
      }))
      .sort((a, b) => a.accuracyPercent - b.accuracyPercent)
      .slice(0, 5);

    return {
      period,
      accuracyPercent,
      correctCount,
      questionsSolved,
      averagePaceSeconds,
      studyTimeMinutes,
      practiceTestsCount,
      accuracyTrend,
      subjectMasteryList,
      activityTimes,
      weakTopics,
    };
  }

  // ---------------- LEADERBOARD ----------------

  function getLeaderboard({ token, scope = "national", state = "", college = "", search = "", limit = 20, offset = 0 }) {
    const database = readDatabase();
    const currentUser = requireSessionUser(database, token);
    const rankedAll = computeRankedUsers(database.users);

    const myNationalRank = rankedAll.find((r) => r.user.id === currentUser.id)?.rank ?? 1;
    const myRating = Number.isFinite(currentUser.rating) ? currentUser.rating : 1480;

    const stateRanked = rankedAll.filter((r) => !currentUser.medicalState || r.user.medicalState === currentUser.medicalState);
    const myStateRank = Math.max(1, stateRanked.findIndex((r) => r.user.id === currentUser.id) + 1);

    const cleanState = String(state ?? "").trim().toLowerCase();
    const cleanCollege = String(college ?? "").trim().toLowerCase();
    const cleanSearch = String(search ?? "").trim().toLowerCase();

    const filtered = rankedAll.filter((r) => {
      if (scope === "state" && cleanState && String(r.user.medicalState ?? "").toLowerCase() !== cleanState) return false;
      if (cleanCollege && String(r.user.medicalCollege ?? "").toLowerCase() !== cleanCollege) return false;
      if (cleanSearch && !String(r.user.name ?? "").toLowerCase().includes(cleanSearch)) return false;
      return true;
    });

    const mapped = filtered.map((r, idx) => ({
      rank: idx + 1,
      initials: getInitials(r.user.name),
      name: r.user.username ?? r.user.name,
      location: [r.user.medicalCollege, r.user.medicalState].filter(Boolean).join(", "),
      rating: r.rating,
      streakDays: Number.isFinite(r.user.streak) ? r.user.streak : 0,
      stateName: r.user.medicalState ?? "",
      collegeName: r.user.medicalCollege ?? "",
    }));

    const safeLimit = Math.min(100, Math.max(1, Number.isFinite(Number(limit)) ? Math.trunc(Number(limit)) : 20));
    const safeOffset = Math.max(0, Number.isFinite(Number(offset)) ? Math.trunc(Number(offset)) : 0);

    return {
      scope,
      myNationalRank,
      myStateRank,
      myRating,
      pointsDelta: 0,
      totalLearners: rankedAll.length,
      top3: mapped.slice(0, 3),
      total: mapped.length,
      limit: safeLimit,
      offset: safeOffset,
      entries: mapped.slice(safeOffset, safeOffset + safeLimit),
    };
  }

  function getLeaderboardFilters({ token }) {
    const database = readDatabase();
    requireSessionUser(database, token);
    const stateCollegesMap = {};
    for (const u of database.users ?? []) {
      const st = String(u.medicalState ?? "").trim();
      const col = String(u.medicalCollege ?? "").trim();
      if (!st) continue;
      stateCollegesMap[st] ??= [];
      if (col && !stateCollegesMap[st].includes(col)) {
        stateCollegesMap[st].push(col);
      }
    }
    const stateList = Object.keys(stateCollegesMap).sort();
    return { stateList, stateCollegesMap };
  }

  async function joinRoom({ token, roomId }) {
    const result = await writeDatabase.transact((latest) => {
      const user = requireSessionUser(latest, token);
      const room = (latest.mobileChallengeRooms ?? []).find((r) => r.id === roomId);
      if (!room) throw new HttpError(404, "Challenge room not found.");
      room.participantIds ??= [room.creatorId];
      if (!room.participantIds.includes(user.id)) {
        room.participantIds.push(user.id);
      }
      if (room.participantIds.length >= 2 && !room.duelId) {
        const pool = getDuelQuestionPool?.(latest) ?? [];
        const picked = pickDuelQuestions ? pickDuelQuestions(pool, room.questionCount) : pool.slice(0, room.questionCount);
        const duelId = `duel_${randomUUID().replace(/-/g, "").slice(0, 12)}`;
        const duel = {
          id: duelId,
          roomId: room.id,
          playerIds: [...room.participantIds],
          questions: picked.map((q) => {
            const options = Array.isArray(q.options) ? q.options : [];
            const correctIndex = Number.isInteger(q.answerIndex) ? q.answerIndex : options.indexOf(q.answer);
            return { id: q.id, question: q.prompt ?? q.question ?? "", options, correctIndex };
          }),
          answers: {},
          scores: Object.fromEntries(room.participantIds.map((id) => [id, 0])),
          status: "active",
          createdAt: new Date().toISOString(),
        };
        (latest.mobileLiveDuels ??= []).push(duel);
        room.duelId = duelId;
        room.status = "started";
      }
      return {
        roomId: room.id,
        status: room.status,
        participantIds: room.participantIds,
        duelId: room.duelId ?? null,
      };
    });
    realtimeService?.publishToUsers(result.participantIds, "room_update", result);
    return result;
  }

  function getRoomStatus({ token, roomId }) {
    const database = readDatabase();
    requireSessionUser(database, token);
    const room = (database.mobileChallengeRooms ?? []).find((r) => r.id === roomId);
    if (!room) throw new HttpError(404, "Challenge room not found.");
    return {
      roomId: room.id,
      status: room.status,
      questionCount: room.questionCount,
      participantIds: room.participantIds ?? [room.creatorId],
      duelId: room.duelId ?? null,
    };
  }

  function getMatchmakingStatus({ token, matchId }) {
    const database = readDatabase();
    const user = requireSessionUser(database, token);
    const entry = (database.mobileMatchmaking ?? []).find((m) => m.id === matchId && m.userId === user.id);
    if (!entry) throw new HttpError(404, "Matchmaking ticket not found.");
    return {
      matchId: entry.id,
      mode: entry.mode,
      status: entry.duelId ? "matched" : "queued",
      duelId: entry.duelId ?? null,
    };
  }

  function getDuelState({ token, duelId }) {
    const database = readDatabase();
    const user = requireSessionUser(database, token);
    const duel = (database.mobileLiveDuels ?? []).find((d) => d.id === duelId && d.playerIds.includes(user.id));
    if (!duel) throw new HttpError(404, "Duel not found.");
    return {
      duelId: duel.id,
      status: duel.status,
      playerIds: duel.playerIds,
      scores: duel.scores,
      winnerId: duel.winnerId ?? null,
      questions: duel.questions,
    };
  }

  async function submitDuelAnswer({ token, duelId, payload }) {
    const result = await writeDatabase.transact((latest) => {
      const user = requireSessionUser(latest, token);
      const duel = (latest.mobileLiveDuels ?? []).find((d) => d.id === duelId && d.playerIds.includes(user.id));
      if (!duel) throw new HttpError(404, "Duel not found.");
      if (duel.status !== "active") throw new HttpError(400, "Duel is already finished.");

      const qId = String(payload?.questionId ?? "").trim();
      const selectedIndex = Number(payload?.selectedIndex);
      const q = duel.questions.find((item) => item.id === qId);
      if (!q) throw new HttpError(404, "Question not found in duel.");

      duel.answers[user.id] ??= {};
      const alreadyAnswered = Object.hasOwn(duel.answers[user.id], qId);
      const isCorrect = selectedIndex === q.correctIndex;
      if (!alreadyAnswered) {
        duel.answers[user.id][qId] = { selectedIndex, correct: isCorrect };
        if (isCorrect) duel.scores[user.id] = (duel.scores[user.id] ?? 0) + 1;
      }

      const allDone = duel.playerIds.every(
        (pid) => Object.keys(duel.answers[pid] ?? {}).length >= duel.questions.length,
      );
      if (allDone) {
        duel.status = "completed";
        const [p1, p2] = duel.playerIds;
        if ((duel.scores[p1] ?? 0) > (duel.scores[p2] ?? 0)) duel.winnerId = p1;
        else if ((duel.scores[p2] ?? 0) > (duel.scores[p1] ?? 0)) duel.winnerId = p2;
        else duel.winnerId = null;
      }

      return {
        duelId: duel.id,
        questionId: qId,
        correct: isCorrect,
        scores: duel.scores,
        status: duel.status,
        winnerId: duel.winnerId ?? null,
        playerIds: duel.playerIds,
      };
    });
    realtimeService?.publishToUsers(result.playerIds, "duel_update", result);
    const { playerIds: _omit, ...publicResult } = result;
    return publicResult;
  }

  async function forfeitDuel({ token, duelId }) {
    const result = await writeDatabase.transact((latest) => {
      const user = requireSessionUser(latest, token);
      const duel = (latest.mobileLiveDuels ?? []).find((d) => d.id === duelId && d.playerIds.includes(user.id));
      if (!duel) throw new HttpError(404, "Duel not found.");
      duel.status = "forfeited";
      duel.winnerId = duel.playerIds.find((id) => id !== user.id) ?? null;
      return {
        duelId: duel.id,
        status: duel.status,
        winnerId: duel.winnerId,
        playerIds: duel.playerIds,
      };
    });
    realtimeService?.publishToUsers(result.playerIds, "duel_update", result);
    const { playerIds: _omit, ...publicResult } = result;
    return publicResult;
  }

  return {
    getCompeteStats,
    startMatchmaking,
    getMatchmakingStatus,
    createRoom,
    joinRoom,
    getRoomStatus,
    cancelRoom,
    getDuelState,
    submitDuelAnswer,
    forfeitDuel,
    getPracticeDuelQuestions,
    submitPracticeDuel,
    getAnalyticsOverview,
    getLeaderboard,
    getLeaderboardFilters,
  };
}
