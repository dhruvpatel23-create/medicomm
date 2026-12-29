/**
 * Health, readiness, and platform summary controller.
 */
export function createHealthController({
  readDatabase,
  readPracticeQuestionBank,
  buildPracticeLibrary,
  getAllPracticeQuestions,
  isStopping,
  getStateStore,
  isFirebaseEnabled,
  isSupabaseEnabled,
  firebaseState,
  readSupabaseDatabase,
  sendJson,
}) {
  function summary(response) {
    const database = readDatabase();
    const practiceLibrary = buildPracticeLibrary(readPracticeQuestionBank(), database.questions);
    const uniqueQuestionIds = new Set(getAllPracticeQuestions(practiceLibrary).map((question) => question.id));
    const attemptedQuestions = database.users.reduce(
      (total, user) => total + (Number.isFinite(user.attemptedQuestions) ? user.attemptedQuestions : 0),
      0,
    );
    const correctAnswers = database.users.reduce(
      (total, user) => total + (Number.isFinite(user.correctAnswers) ? user.correctAnswers : 0),
      0,
    );

    return sendJson(response, 200, {
      users: database.users.length,
      communities: database.communities.length,
      practiceQuestions: uniqueQuestionIds.size,
      attemptedQuestions,
      correctAnswers,
    });
  }

  async function storageStatus(response) {
    let ready = !isStopping() && getStateStore().healthy;
    if (ready && isFirebaseEnabled) {
      try { await firebaseState.check(); } catch { ready = false; }
    } else if (ready && isSupabaseEnabled) {
      try { await readSupabaseDatabase(); } catch { ready = false; }
    }
    return sendJson(response, ready ? 200 : 503, { status: ready ? "ready" : "unavailable" });
  }

  function live(response) {
    const stopping = isStopping();
    return sendJson(response, stopping ? 503 : 200, { status: stopping ? "stopping" : "alive" });
  }

  return { summary, storageStatus, live };
}
