export const FMGE_FORMAT = { parts: 2, questionsPerPart: 150, minutesPerPart: 150, correctPoints: 1, incorrectPoints: 0, passMark: 150 };
export const NEETPG_FORMAT = { parts: 5, questionsPerPart: 36, minutesPerPart: 42, correctPoints: 4, incorrectPoints: -1, passMark: null };

export const testFormat = exam => exam === 'neetpg' ? NEETPG_FORMAT : FMGE_FORMAT;
export const testQuestionCount = format => format.parts * format.questionsPerPart;
export const testMaximumScore = format => testQuestionCount(format) * format.correctPoints;
