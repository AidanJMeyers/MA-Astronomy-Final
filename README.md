# AST 1002 Astronomy Final — Study Dashboard

Interactive study guide for the cumulative, all-multiple-choice AST 1002 final.

**Live:** https://aidanjmeyers.github.io/MA-Astronomy-Final/

## What's in it
- **16 chapters** (every chapter with lecture slides: Ch 1–4, 6–9, 11, 13, 14, 16–20 of Comins & Kaufmann, *Discovering the Universe*, 11th ed.). Each has:
  - **Study Guide** — teaching blocks that open with the slide figures, with plain-English explanations, comparison tables, exam tips and NSFW mnemonics.
  - **⚡ High-Yield Review** — must-know list, vocab, key numbers, compare/contrast, mnemonics.
  - **♻️ Practice Questions** — every past quiz question (from the course's Quizlet quiz sets, answer keys checked and corrected where wrong) plus new questions in the same test-bank style. Every explanation covers each choice and ends with a 🔑 takeaway.
- **Practice Final A** (past quiz questions, sampled across all chapters), **Practice Final B** (all new), and a **Past-Quiz Marathon** (every past quiz question).
- **⚡ Cram Sheet** — every chapter's high-yield list on one page (printable).
- Review checkboxes, 1–5 confidence, notes (collected in **Review Later**); progress saves in the browser.

## Develop
```
npm install
npm run dev
node scripts/check_data.mjs src/chapters/ch06_solar_system_formation.jsx   # validate a chapter module
python scripts/build_manifest.py                                           # rebuild public/images/MANIFEST.md
npm run build
```
Pushing to `main` deploys to GitHub Pages via `.github/workflows/deploy.yml`.

Lecture-slide figures © W. H. Freeman / Macmillan Learning, used here for personal study.
