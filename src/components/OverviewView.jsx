import React from 'react';
import { Card, Table, Callout } from './Visual.jsx';
import { UNITS } from '../data/chapters.js';

// One row per chapter on the final: the big ideas and where its past quiz
// questions came from (the EFSC quiz sets follow the 10th-edition numbering,
// so from the solar-system chapters on, quiz number = chapter number − 1).
const AT_A_GLANCE = {
  1: ['Constellations, celestial sphere & coordinates (RA/Dec), seasons from tilt, Moon phases, eclipses, precession, powers of ten', 'Quiz 1'],
  2: ['Geocentric vs heliocentric, retrograde motion, Kepler’s 3 laws, Galileo, Newton’s laws & universal gravitation', 'Quiz 2'],
  3: ['EM spectrum, wave/particle light, refraction vs reflecting telescopes, light-gathering & resolving power, observatories off Earth', 'Quiz 3'],
  4: ['Blackbody radiation (Wien, Stefan–Boltzmann), Kirchhoff’s laws, atoms & spectral lines, Bohr model, Doppler shift', 'Quiz 4'],
  6: ['Solar nebula → disk, snow line, planetesimals, how each planet formed, classes of solar-system objects, Kuiper belt & Oort cloud', 'Quiz 5'],
  7: ['Earth’s interior, plate tectonics, atmosphere & magnetosphere, the Moon’s surface, origin (giant impact) & tides', 'Quiz 6'],
  8: ['Mercury, Venus and Mars compared: atmospheres, greenhouse effect, surfaces, water on Mars, missions', 'Quiz 7'],
  9: ['Jupiter, Saturn, Uranus, Neptune: interiors, storms, rings, magnetic fields and their major moons', 'Quiz 8'],
  11: ['Sun’s layers, energy from fusion (p–p chain), neutrinos, sunspots & the solar cycle, active-Sun phenomena', 'Quiz 10'],
  13: ['Star birth (nebulae, protostars), the main sequence, H-R diagram, star clusters, red giants & middle age', 'Quiz 12'],
  14: ['Low- vs high-mass deaths, planetary nebulae, white dwarfs, novae, supernovae (Ia vs II), neutron stars & pulsars', 'Quiz 13 (+2 from Quiz 14)'],
  16: ['Size & shape of the Milky Way, our place in it, spiral arms, rotation curve & dark matter, the central black hole', 'Quiz 15–17'],
  17: ['Hubble classification, distance ladder & Cepheids, clusters & superclusters, colliding galaxies, Hubble’s law', 'Quiz 15–17'],
  18: ['Quasars, active galactic nuclei, Seyferts, radio galaxies & blazars, supermassive black holes & the unified model', 'Quiz 15–17 (+2 from Quiz 14)'],
  19: ['Expansion & the Big Bang, cosmic microwave background, early-universe timeline & forces, inflation, dark energy', 'Quiz 18–19'],
  20: ['Requirements for life, Miller–Urey, where to look in the solar system, exoplanets & habitable zones, SETI, Drake equation', 'Quiz 18–19']
};

// Numbers that come up across many chapters (values as in the 11th-edition slides).
const NUMBERS = [
  ['Speed of light, c', '3.0 × 10⁵ km/s (300,000 km/s)', 'Ch 3'],
  ['1 astronomical unit (au)', '1.496 × 10⁸ km — average Earth–Sun distance', 'Ch 1'],
  ['1 light-year (ly)', '≈ 9.46 × 10¹² km ≈ 63,000 au — a DISTANCE, not a time', 'Ch 1'],
  ['1 parsec (pc)', '3.26 ly', 'Ch 1, 16'],
  ['Stars visible to the naked eye', '≈ 6000 in the whole sky, ≈ 3000 at one time', 'Ch 1'],
  ['Constellations', '88, covering the whole sky', 'Ch 1'],
  ['Precession period', '≈ 26,000 years', 'Ch 1'],
  ['Age of the solar system', '≈ 4.6 billion years', 'Ch 6, 11'],
  ['Sun: photosphere / core temperature', '5800 K / ≈ 15.5 million K', 'Ch 11'],
  ['Sun’s main-sequence life', '4.6 billion yr so far, ≈ 5 billion more (≈ 10 billion total)', 'Ch 11, 13'],
  ['Smallest true star', '0.08 M⊙ (below that: brown dwarf)', 'Ch 13'],
  ['Chandrasekhar limit (max white dwarf)', '1.4 M⊙', 'Ch 14'],
  ['Max neutron-star mass', '≈ 3 M⊙ (more → black hole)', 'Ch 14'],
  ['Milky Way disk', '≈ 100,000 ly across, ≈ 2000 ly thick', 'Ch 16'],
  ['Sun’s distance from galactic center / orbit time', '≈ 26,000 ly (≈ 8 kpc) / ≈ 230 million years', 'Ch 16'],
  ['Hubble’s law', 'v = H₀ × d — farther galaxies recede faster', 'Ch 17, 19'],
  ['Cosmic microwave background', '2.73 K blackbody, peak ≈ 1.1 mm', 'Ch 19'],
  ['Age of the universe', '≈ 13.4 billion yr in the slides (13.8 is the current best value)', 'Ch 19']
];

export default function OverviewView({ chapters, progress, onNavigate, exams = [] }) {
  const pastCount = chapters.reduce((n, c) => n + c.questions.filter((q) => /quiz/i.test(q.source || '')).length, 0);
  const totalQs = chapters.reduce((n, c) => n + c.questions.length, 0);
  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
      <div className="bg-gradient-to-r from-indigo-800 via-violet-700 to-sky-700 text-white rounded-xl p-6 shadow-lg">
        <div className="text-xs uppercase tracking-wider font-bold text-sky-100">AST 1002 · Introduction to Astronomy</div>
        <h1 className="text-3xl font-bold mt-1">🌌 Astronomy Final Study Dashboard</h1>
        <p className="text-sky-50 mt-2 max-w-3xl">
          Every chapter that has lecture slides, taught from the slides up: the textbook figures, plain-English explanations,
          and a ⚡ high-yield review for each chapter. Then {totalQs} practice questions, including all {pastCount} past quiz questions (♻️),
          and two full practice finals. Every answer explains why each choice is right or wrong and ends with a 🔑 takeaway you can
          use on new questions. Filthy mnemonics included, because they work.
        </p>
      </div>

      <Card title="What the final looks like">
        <div className="grid md:grid-cols-3 gap-4 text-sm">
          <div className="bg-slate-50 rounded p-3 border border-slate-200">
            <div className="text-xs uppercase font-bold text-slate-500">Format</div>
            <div className="font-semibold text-slate-900 mt-1">100% multiple choice</div>
            <div className="text-slate-600">Same style as the chapter quizzes, so every practice question here is multiple choice too.</div>
          </div>
          <div className="bg-slate-50 rounded p-3 border border-slate-200">
            <div className="text-xs uppercase font-bold text-slate-500">Scope</div>
            <div className="font-semibold text-slate-900 mt-1">Cumulative, slides-only chapters</div>
            <div className="text-slate-600">Ch 1–4, 6–9, 11, 13, 14, 16–20. <strong>Not on it:</strong> Ch 5, 10 (comets/asteroids), 12 (characterizing stars), 15 (black holes), which had no slides.</div>
          </div>
          <div className="bg-slate-50 rounded p-3 border border-slate-200">
            <div className="text-xs uppercase font-bold text-slate-500">Reuse</div>
            <div className="font-semibold text-slate-900 mt-1">Quiz questions come back</div>
            <div className="text-slate-600">Questions tagged <span className="font-semibold text-rose-700">♻️ Past Quiz</span> are from the course quizzes. Do every one; expect them or close variants.</div>
          </div>
        </div>
      </Card>

      <Callout kind="info" title="Where the questions come from">
        <p>
          The quiz questions come from the publisher’s <strong>test bank</strong> for Comins &amp; Kaufmann, <em>Discovering the Universe</em>
          (Macmillan / W. H. Freeman). That test bank is sold only to verified instructors, so it can’t be pulled in directly. The quiz sets here are
          the Quizlet copies of this course’s quizzes (one per chapter; the combined sets were split by topic). Other students have posted
          other copies of the same quizzes. Their topics were checked too, and new questions tagged{' '}
          <span className="font-semibold text-sky-700">test-bank topic</span> cover concepts those sets test that yours don’t.
        </p>
        <p className="mt-2">
          Quizlet answer keys are sometimes wrong. Every past question’s answer was checked against the slides; where the Quizlet set
          marked the wrong choice, the dashboard uses the right one and shows a <span className="font-semibold text-orange-700">⚠️ Answer-key note</span>.
        </p>
      </Callout>

      <Callout kind="warn" title="A plan that works">
        <ol className="list-decimal ml-5 space-y-1 mt-1">
          <li><strong>Per chapter, in order:</strong> read the <em>⚡ High-Yield Review</em> tab first (5–10 min). Then do the <em>♻️ Practice Questions</em>, past quiz ones first. Read the 🔑 takeaway on every miss, and open the matching Study Guide block for anything that still feels shaky.</li>
          <li><strong>Rate yourself:</strong> tick “reviewed” and set a 1–5 confidence on each Study Guide block, so the table of contents shows your weak spots at a glance.</li>
          <li><strong>Then:</strong> sit <em>Practice Final A</em> (past quiz questions) in one go with the 90-minute timer. The chapter breakdown at the end shows where to go back.</li>
          <li><strong>Then:</strong> take <em>Practice Final B</em> (all-new questions) to prove you understand the ideas rather than recognizing the old questions.</li>
          <li><strong>Night before / morning of:</strong> read the <em>⚡ Cram Sheet</em> and run the <em>Past-Quiz Marathon</em> on the chapters you missed most.</li>
        </ol>
      </Callout>

      <Card title="Your progress by chapter">
        {UNITS.map((u) => (
          <div key={u.name} className="mb-4 last:mb-0">
            <div className="text-[11px] uppercase tracking-wider font-bold text-slate-500 mb-2">{u.name}</div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {chapters.filter((c) => u.ids.includes(c.id)).map((ch) => {
                const p = progress[`ch${ch.id}`] || { reviewed: 0, total: ch.blocks.length, answered: 0, correct: 0, qTotal: ch.questions.length };
                const pct = p.total ? Math.round((p.reviewed / p.total) * 100) : 0;
                return (
                  <button
                    key={ch.id}
                    onClick={() => onNavigate(`ch${ch.id}`)}
                    className="text-left border border-slate-200 rounded-lg p-3 hover:border-sky-400 hover:bg-sky-50 transition"
                  >
                    <div className="text-[11px] font-bold text-sky-700 uppercase">{ch.label}</div>
                    <div className="font-semibold text-slate-900 text-sm leading-tight">{ch.title}</div>
                    <div className="w-full h-1.5 bg-slate-100 rounded mt-2 overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-sky-500 to-emerald-500" style={{ width: `${pct}%` }} />
                    </div>
                    <div className="text-[11px] text-slate-500 mt-1">
                      {p.reviewed}/{p.total} blocks · {p.answered}/{p.qTotal} questions · {p.correct} correct
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
        <div className="grid sm:grid-cols-3 gap-3 mt-4 pt-4 border-t border-slate-100">
          {exams.map((e) => {
            const p = progress[e.key] || { reviewed: 0, total: e.exam.length };
            const pct = p.total ? Math.round((p.reviewed / p.total) * 100) : 0;
            return (
              <button
                key={e.key}
                onClick={() => onNavigate(e.key)}
                className="text-left border border-emerald-200 rounded-lg p-3 hover:border-emerald-400 hover:bg-emerald-50 transition"
              >
                <div className="text-[11px] font-bold text-emerald-700 uppercase">{e.icon} {e.title}</div>
                <div className="font-semibold text-slate-900 text-sm leading-tight">{e.sub} · {e.exam.length} Qs</div>
                <div className="w-full h-1.5 bg-slate-100 rounded mt-2 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-500" style={{ width: `${pct}%` }} />
                </div>
                <div className="text-[11px] text-slate-500 mt-1">{p.reviewed}/{p.total} answered</div>
              </button>
            );
          })}
        </div>
      </Card>

      <Card title="Every chapter at a glance">
        <Table
          headers={['Ch', 'Title', 'Big ideas', 'Past quiz set']}
          rows={chapters.map((ch) => [
            <button key={ch.id} onClick={() => onNavigate(`ch${ch.id}`)} className="font-semibold text-sky-700 hover:underline whitespace-nowrap">{ch.label}</button>,
            ch.title,
            AT_A_GLANCE[ch.id]?.[0] || ch.subtitle,
            AT_A_GLANCE[ch.id]?.[1] || '—'
          ])}
        />
        <p className="text-xs text-slate-500 mt-2">
          The quiz sets use the 10th-edition numbering, so from the solar-system chapters on the quiz number is one less than the
          11th-edition chapter number on the slides (Quiz 6 = Ch 7 Earth &amp; Moon, and so on).
        </p>
      </Card>

      <Card title="Numbers worth memorizing (they show up in several chapters)">
        <Table headers={['Quantity', 'Value', 'Chapter']} rows={NUMBERS} />
      </Card>

      <Card title="How to use this dashboard">
        <ul className="list-disc ml-5 text-sm space-y-1 text-slate-700">
          <li>Each chapter has three tabs. <strong>Study Guide</strong> has teaching blocks that open with the matching slide figures. <strong>⚡ High-Yield Review</strong> has must-know facts, vocab, key numbers, compare/contrast and 🔞 mnemonics. <strong>♻️ Practice Questions</strong> can be filtered to past-quiz only, new only, missed, or unanswered.</li>
          <li>Question tags: <span className="font-semibold text-rose-700">♻️ Past Quiz N #k</span> is a real past quiz question, <span className="font-semibold text-sky-700">test-bank topic</span> is a new question on a concept the test bank is known to ask about, and <span className="font-semibold text-slate-600">New</span> is written to cover the rest of the slides.</li>
          <li>After you submit, the explanation shows why the right answer is right and why each wrong choice is wrong. The <strong>🔑 Takeaway</strong> is the rule to carry into new questions.</li>
          <li>Use the 📝 note box on any block or question you want to revisit; every note collects in <em>Review Later</em>.</li>
          <li>Progress saves in this browser only (separately from other study dashboards). “Reset All Progress” clears it.</li>
        </ul>
      </Card>
    </div>
  );
}
