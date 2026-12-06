// Practice Final B — all-new questions written in the test-bank style. Each
// chapter module contributes its own `finalExam` set (never repeated in the
// chapter practice tab), so this exam tests whether the ideas transfer.
import { chapters, unitOf, UNITS } from './chapters.js';

export const exam = chapters.flatMap((ch) =>
  (ch.finalExam || []).map((q) => ({ ...q, chapter: `${ch.label} · ${ch.title}`, section: unitOf(ch.id) }))
);

export const examConfig = {
  subject: 'AST 1002 Final',
  title: 'Practice Final B — all-new questions',
  intro:
    'A second full-length cumulative final with questions you have not seen anywhere else in the dashboard: same multiple-choice style as the test bank, same chapter coverage, fresh wording and new angles. Take it after Final A to check that you understand the ideas rather than remembering the old questions.',
  totalQuestions: exam.length,
  timed: true,
  timeLimitMin: 90,
  passThreshold: 70,
  sections: Object.fromEntries(UNITS.map((u) => [u.name, `Chapters ${u.ids.join(', ')} · multiple choice`]))
};
