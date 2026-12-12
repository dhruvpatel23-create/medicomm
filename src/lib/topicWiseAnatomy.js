const anatomyChapterTitles = [
  'General Anatomy', 'Upper Limb', 'Lower Limb', 'Thorax',
  'Abdomen', 'Head and Neck', 'Brain',
];

const anatomyChapterOrders = new Map(anatomyChapterTitles.map((title, index) => [title.toLowerCase(), index + 1]));

anatomyChapterOrders.set('abdomen & pelvis', 5);
anatomyChapterOrders.set('abdomen and pelvis', 5);
anatomyChapterOrders.set('head & neck', 6);

export function isNeetPgTopicQuestion(question) {
  return question.isNeetPg === true || question.section === 'neet-pg'
    || /^for\s+neet[-\s\u2010-\u2015]*pg\b/i.test(String(question.topic ?? question.topicTitle ?? '').trim());
}

export function normalizeAnatomyTopicQuestion(question) {
  const title = String(question.chapterTitle ?? '').trim().toLowerCase();
  const chapterOrder = title ? anatomyChapterOrders.get(title) : Number(question.chapterOrder);
  const chapterTitle = anatomyChapterTitles[chapterOrder - 1];
  if (!chapterTitle) return null;

  const normalized = { ...question, chapterTitle, chapterOrder };
  return isNeetPgTopicQuestion(question)
    ? { ...normalized, topic: 'For NEET-PG', topicTitle: 'For NEET-PG' }
    : normalized;
}
