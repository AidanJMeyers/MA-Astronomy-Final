// Practice Final A — built ONLY from the past quiz questions (the Quizlet sets
// that came from the course quizzes / publisher test bank). Questions are taken
// straight from each chapter module, so answer-key fixes and explanations there
// show up here too. Picks are spread evenly through each chapter's quiz set so
// every part of the chapter is sampled.
import { chapters, unitOf, isPastQuiz, UNITS } from './chapters.js';

const PER_CHAPTER = { default: 5, 7: 6, 8: 6, 9: 6, 13: 6 };

function spread(arr, n) {
  if (arr.length <= n) return arr;
  return Array.from({ length: n }, (_, i) => arr[Math.floor(((i + 0.5) * arr.length) / n)]);
}

export const exam = chapters.flatMap((ch) =>
  spread(ch.questions.filter(isPastQuiz), PER_CHAPTER[ch.id] ?? PER_CHAPTER.default).map((q) => ({
    ...q,
    chapter: `${ch.label} · ${ch.title}`,
    section: unitOf(ch.id)
  }))
);

export const examConfig = {
  subject: 'AST 1002 Final',
  title: 'Practice Final A — past quiz questions',
  intro:
    'A full-length cumulative final assembled entirely from the past quiz questions (♻️), sampled evenly across every chapter that has lecture slides. These are the questions most likely to come back word-for-word or as close variants. Answer-key errors in the original Quizlet sets have been corrected and are flagged with ⚠️. Sit it in one go with the timer on, then study the 🔑 takeaway on every miss.',
  totalQuestions: exam.length,
  timed: true,
  timeLimitMin: 90,
  passThreshold: 70,
  sections: Object.fromEntries(UNITS.map((u) => [u.name, `Chapters ${u.ids.join(', ')} · multiple choice`]))
};
