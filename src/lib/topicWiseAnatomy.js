const anatomyChapterTitles = new Map([
  ['abdomen & pelvis', 'Abdomen'],
  ['abdomen and pelvis', 'Abdomen'],
  ['head & neck', 'Head and Neck'],
  ['head and neck', 'Head and Neck'],
]);

export function isNeetPgTopicQuestion(question) {
  return question.isNeetPg === true || question.section === 'neet-pg'
    || /^for\s+neet[-\s\u2010-\u2015]*pg\b/i.test(String(question.topic ?? question.topicTitle ?? '').trim());
}

export function normalizeAnatomyTopicQuestion(question) {
  const chapterTitle = anatomyChapterTitles.get(String(question.chapterTitle ?? '').trim().toLowerCase())
    ?? question.chapterTitle;
  if (isNeetPgTopicQuestion(question)) {
    return { ...question, chapterTitle, topic: 'For NEET-PG', topicTitle: 'For NEET-PG' };
  }
  return chapterTitle === question.chapterTitle ? question : { ...question, chapterTitle };
}
