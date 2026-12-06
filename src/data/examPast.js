// Every past quiz question in one place, in chapter order — a drill, not a timed exam.
import { chapters, unitOf, isPastQuiz, UNITS } from './chapters.js';

export const exam = chapters.flatMap((ch) =>
  ch.questions.filter(isPastQuiz).map((q) => ({ ...q, chapter: `${ch.label} · ${ch.title}`, section: unitOf(ch.id) }))
);

export const examConfig = {
  subject: 'AST 1002 Final',
  title: 'Past-Quiz Marathon — every ♻️ question',
  intro:
    'All of the past quiz questions from every chapter on the final, in chapter order (the Black Holes quiz is left out except for its neutron-star and galaxy-center questions, because Ch 15 has no lecture slides). Saved separately from the chapter tabs, so you can run the whole bank again as a final pass.',
  totalQuestions: exam.length,
  timed: false,
  passThreshold: 80,
  sections: Object.fromEntries(UNITS.map((u) => [u.name, `Chapters ${u.ids.join(', ')}`]))
};
