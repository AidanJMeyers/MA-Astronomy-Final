import React from 'react';
import { Callout, Table, Eq, Worked, Figure, ExamTip, Mnemonic, AnchorImage } from '../components/Visual.jsx';

// ---------------------------------------------------------------------------
// Small helpers for this chapter
// ---------------------------------------------------------------------------

const INK = '#334155';
const SUN = '#f59e0b';
const SKY = '#0284c7';
const RED = '#e11d48';
const GRID = '#e2e8f0';

/** Small floated portrait so the history blocks don't get swamped by tall photos. */
function Portrait({ src, alt, caption }) {
  return (
    <figure className="float-right ml-4 mb-2 w-32 sm:w-40">
      <img src={`${import.meta.env.BASE_URL}images/${src}`} alt={alt} className="rounded-lg border border-slate-200 shadow-sm w-full h-auto" loading="lazy" />
      <figcaption className="text-xs text-slate-500 mt-1 italic">{caption}</figcaption>
    </figure>
  );
}

/** Clears floated portraits so later tables/figures start below them. */
function Clear() {
  return <div className="clear-both" />;
}

/** Solve Kepler's equation M = E − e sin E for the eccentric anomaly E. */
function eccAnomaly(M, e) {
  let E = M;
  for (let i = 0; i < 30; i++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
  return E;
}

/** Kepler's 2nd law drawn to scale: two wedges spanning equal time (equal mean anomaly) have equal areas. */
function EqualAreas({ maxWidth = 480 }) {
  const W = 560, H = 320, cx = 230, cy = 150, a = 190, e = 0.75;
  const b = a * Math.sqrt(1 - e * e);
  const fx = cx + a * e; // Sun at the focus on the perihelion side
  const pt = (E) => `${(cx + a * Math.cos(E)).toFixed(1)},${(cy - b * Math.sin(E)).toFixed(1)}`;
  const wedge = (M1, M2) => {
    const pts = [`${fx.toFixed(1)},${cy}`];
    for (let i = 0; i <= 30; i++) pts.push(pt(eccAnomaly(M1 + ((M2 - M1) * i) / 30, e)));
    return pts.join(' ');
  };
  const orbit = [];
  for (let i = 0; i <= 120; i++) orbit.push(pt((2 * Math.PI * i) / 120));
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth }} role="img" aria-label="Kepler's second law: equal areas swept in equal times">
      <polygon points={wedge(-0.28, 0.28)} fill="#fecdd3" stroke={RED} strokeWidth="1.2" />
      <polygon points={wedge(Math.PI - 0.28, Math.PI + 0.28)} fill="#bae6fd" stroke={SKY} strokeWidth="1.2" />
      <polyline points={orbit.join(' ')} fill="none" stroke={INK} strokeWidth="1.8" />
      <line x1={cx} y1={cy} x2={cx + a} y2={cy} stroke="#94a3b8" strokeDasharray="4 3" />
      <text x={cx + 8} y={cy + 16} fontSize="11" fill="#64748b">semimajor axis a</text>
      <circle cx={fx} cy={cy} r="11" fill={SUN} />
      <text x={fx - 16} y={cy - 8} fontSize="11" fill="#b45309" textAnchor="end" fontWeight="700">Sun (focus)</text>
      <circle cx={cx - a * e} cy={cy} r="4" fill="white" stroke={INK} />
      <text x={cx - a * e} y={cy + 18} fontSize="10" fill={INK} textAnchor="middle">empty focus</text>
      <text x={cx + a + 10} y={cy - 40} fontSize="11" fill={RED} fontWeight="700">perihelion: closest,</text>
      <text x={cx + a + 10} y={cy - 26} fontSize="11" fill={RED} fontWeight="700">moves FASTEST</text>
      <text x={cx - a + 32} y={cy + 44} fontSize="11" fill={SKY} fontWeight="700">aphelion: farthest,</text>
      <text x={cx - a + 32} y={cy + 58} fontSize="11" fill={SKY} fontWeight="700">moves SLOWEST</text>
      <text x={W / 2} y={H - 22} fontSize="11" fill={INK} textAnchor="middle">The two shaded wedges are swept in the same time and have the same area.</text>
      <text x={W / 2} y={H - 8} fontSize="10" fill="#64748b" textAnchor="middle">(Drawn with e = 0.75 — far more stretched than any planet’s orbit.)</text>
    </svg>
  );
}

/** Inverse-square law: force at r, 2r, 3r, 4r. */
function InverseSquare({ maxWidth = 420 }) {
  const W = 420, H = 230, x0 = 50, y0 = 185, top = 25;
  const rows = [
    { r: 'r', f: 1, lab: 'F' },
    { r: '2r', f: 1 / 4, lab: 'F/4' },
    { r: '3r', f: 1 / 9, lab: 'F/9' },
    { r: '4r', f: 1 / 16, lab: 'F/16' }
  ];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth }} role="img" aria-label="Gravitational force falls off with the square of the distance">
      <line x1={x0} y1={y0} x2={W - 20} y2={y0} stroke={INK} strokeWidth="1.5" />
      <line x1={x0} y1={y0} x2={x0} y2={top - 5} stroke={INK} strokeWidth="1.5" />
      {[0.25, 0.5, 0.75].map((g) => <line key={g} x1={x0} x2={W - 20} y1={y0 - g * (y0 - top)} y2={y0 - g * (y0 - top)} stroke={GRID} />)}
      {rows.map((d, i) => {
        const x = x0 + 30 + i * 85;
        const h = d.f * (y0 - top);
        return (
          <g key={d.r}>
            <rect x={x} y={y0 - h} width="50" height={h} fill={i ? SKY : RED} opacity="0.85" />
            <text x={x + 25} y={y0 - h - 6} fontSize="12" fill={INK} textAnchor="middle" fontWeight="700">{d.lab}</text>
            <text x={x + 25} y={y0 + 16} fontSize="12" fill={INK} textAnchor="middle">{d.r}</text>
          </g>
        );
      })}
      <text x={(x0 + W) / 2} y={H - 6} fontSize="11" fill={INK} textAnchor="middle">distance between the centers →</text>
      <text x={16} y={(y0 + top) / 2} fontSize="11" fill={INK} textAnchor="middle" transform={`rotate(-90 16 ${(y0 + top) / 2})`}>gravitational force</text>
    </svg>
  );
}

// ---------------------------------------------------------------------------

export default {
  id: 2,
  label: 'Ch 2',
  longLabel: 'Chapter 2',
  title: 'Gravitation and the Motion of the Planets',
  subtitle:
    'The scientific method, retrograde motion, geocentric vs heliocentric models, planetary configurations & periods, parallax and distance units, Kepler’s laws, Galileo’s evidence, Newton’s laws and universal gravitation',
  objective:
    'Chapter 2 tells how we learned that Earth orbits the Sun and why the planets move as they do. It covers what makes an idea scientific, how the Earth-centered model (Ptolemy’s epicycles) and the Sun-centered model (Copernicus) each explain retrograde motion, planetary configurations and synodic vs sidereal periods, Tycho’s data and parallax, Kepler’s three laws (ellipses, equal areas, P² = a³), Galileo’s telescope discoveries, Newton’s three laws of motion, angular momentum, and the inverse-square law of gravity. The final asks “who did what,” applies Kepler’s laws (fastest at perihelion; P² = a³), and tests retrograde motion, configurations, units such as the light-year, and how gravity changes with mass and distance.',
  blocks: [
    // -----------------------------------------------------------------------
    {
      id: 'science-method',
      title: 'Science & the scientific method',
      subtitle: 'Science as knowledge and process, testable theories, Occam’s razor, and the Greek idea that nature follows math',
      images: [
        {
          src: 'ch02_gravitation/ch02_s004_1.jpg',
          alt: 'Flowchart of the scientific method: observations and experiments lead to hypotheses and theories, which make predictions that are tested by new observations, with the theory modified or discarded if the predictions fail',
          caption: 'Slide 4 — Fig 2-1: the scientific method is a loop of observing, explaining, predicting and testing.'
        }
      ],
      content: (
        <>
          <p>
            <strong>Science</strong> is two things at once: a <em>body of knowledge</em> gathered through observations and experiments,
            and a <em>process</em> for gaining more knowledge in a way that anyone can test and check. That process is the{' '}
            <strong>scientific method</strong>: scientists observe nature or do experiments, propose an explanation (a{' '}
            <strong>hypothesis</strong> or <strong>model</strong>), use it to make predictions, and then test those predictions with new
            observations. If the predictions fail, the idea is modified, limited to a narrower set of situations, or thrown out. You can
            enter the loop anywhere — many discoveries start with a surprising observation, others with a new idea.
          </p>
          <p>
            A <strong>scientific theory</strong> is a well-tested explanation that ties many observations together and keeps making
            successful predictions. (In everyday speech “theory” means a guess; in science it is the highest level of understanding.) The
            key requirement: <strong>a scientific theory must be testable — it must be potentially possible to disprove it</strong>. “Mars
            moves on an ellipse” can be checked and could have failed; “invisible spirits push the planets in undetectable ways” cannot, so
            it is not science.
          </p>
          <Table
            headers={['Is part of science', 'Is NOT part of science']}
            rows={[
              ['Making observations and doing experiments', 'Accepting a claim because an authority (a famous scholar, a ruler, a holy book) says so'],
              ['Analyzing results and comparing them with predictions', 'Throwing out observations because they disagree with a favorite theory'],
              ['Skepticism: doubting claims until they are tested', 'Faith and acceptance without evidence'],
              ['Occam’s razor: when two theories explain the data equally well, prefer the simpler one', 'Pure reasoning from “first principles” with no check against nature']
            ]}
          />
          <p>
            The intellectual foundation of science is therefore <strong>observation, logic, and skepticism</strong>.{' '}
            <strong>Occam’s razor</strong> is a rule of thumb, not a law of nature: the explanation with fewer assumptions is preferred
            until the evidence forces something more complicated. Copernicus’s Sun-centered system appealed to people partly because it was
            simpler than Ptolemy’s.
          </p>
          <p>
            <strong>Where it started.</strong> The ancient Greeks laid the groundwork by claiming that the universe is{' '}
            <em>comprehensible</em> — it follows rules we can figure out. <strong>Pythagoras</strong> (6th century BC) is the first person
            known to claim that nature can be described with <strong>mathematics</strong>. That idea runs through this whole chapter:
            Kepler’s P² = a³ and Newton’s law of gravity are exactly the kind of mathematical description Pythagoras imagined.{' '}
            <strong>Cosmology</strong> is the study of the structure and history of the universe as a whole; this chapter traces the shift
            from an Earth-centered to a Sun-centered cosmology.
          </p>
          <Callout kind="warn" title="Authority is not evidence">
            For about 1400 years the Earth-centered universe was accepted largely because Aristotle and Ptolemy said so, and questioning it
            could be dangerous (ask Galileo). Science advanced when observations were allowed to overrule authority. On the exam, any choice
            like “check that the result agrees with recognized authorities” is NOT a step of the scientific method.
          </Callout>
          <Mnemonic title="Science is a skeptical bitch" means="Foundation of science = observation, logic, skepticism; theories must be testable (falsifiable); Occam’s razor = prefer the simpler explanation.">
            Science doesn’t give a damn who you are: show me the data (observation), make it make sense (logic), and I still don’t believe
            you until it’s tested (skepticism). If your idea can’t possibly be proven wrong, it’s not science, it’s bullshit. And if two
            explanations fit, Occam’s razor shaves off the extra crap — pick the simpler one.
          </Mnemonic>
          <ExamTip>
            Quiz 2 #1 (Pythagoras was first to say nature can be described by math), #3 (foundation = observation, logic, skepticism) and #4
            (agreeing with authorities is NOT part of the method) come from here. Expect “what makes a theory scientific?” (it must be
            testable / potentially disprovable) and an Occam’s razor question.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'geocentric-retrograde',
      title: 'Retrograde motion & the geocentric model',
      subtitle: 'Planets that back up among the stars, and Ptolemy’s epicycles and deferents',
      images: [
        {
          src: 'ch02_gravitation/ch02_s007_1.jpg',
          alt: 'Mars photographed on one plate over months, tracing a loop as it moves eastward, then westward, then eastward again among the stars; star charts show a loop and an S-shaped retrograde path',
          caption: 'Slide 7 — Fig 2-2: Mars’s retrograde loop (a, b) and an S-shaped retrograde path (c).'
        },
        {
          src: 'ch02_gravitation/ch02_s008_1.jpg',
          alt: 'Ptolemaic model: a planet moves on a small circle called an epicycle whose center moves along a large circle called the deferent around Earth; when the two motions add the planet moves forward, when they oppose it moves backward',
          caption: 'Slide 8 — Fig GD2-1: Ptolemy’s epicycle on a deferent; opposing motions produce retrograde.'
        }
      ],
      content: (
        <>
          <p>
            Like the Sun and Moon, the planets rise in the east and set in the west every day because Earth rotates. But if you note a
            planet’s position against the background stars night after night, you find it usually drifts slowly <strong>eastward</strong>{' '}
            — this normal motion is called <strong>direct</strong> (or <strong>prograde</strong>) <strong>motion</strong>. Every so often,
            though, a planet slows, stops, and drifts <strong>westward</strong> relative to the stars for weeks or months before turning
            around and continuing east. This backward drift is <strong>retrograde motion</strong>. The path can make a loop north or south
            of the planet’s usual track, or a zigzag S-shape (Fig 2-2). Mars, Jupiter, Saturn, Mercury and Venus all do it. The Moon and
            the Sun never do.
          </p>
          <Callout kind="warn" title="Don’t confuse two westward motions">
            <strong>Daily (diurnal) motion</strong>: everything rises in the east and sets in the west every day, caused by Earth’s rotation.{' '}
            <strong>Retrograde motion</strong>: a planet’s slow westward drift <em>relative to the stars</em>, seen only by comparing its
            position over many nights.
          </Callout>
          <p>
            <strong>Why people believed in an Earth-centered (geocentric) universe.</strong> Common sense: you can’t feel Earth move, nothing
            flies off the ground, and the sky really looks like it is turning around us. The Greeks also argued that if Earth moved around the
            Sun, nearby stars should shift position during the year (stellar parallax), and nobody could see such a shift — the stars are far
            too distant for the naked eye to detect it. So ancient astronomers concluded that Earth stays put while everything in the heavens
            circles it. In the Greek era this geocentric view was almost universal.
          </p>
          <p>
            <strong>Ptolemy’s model.</strong> The challenge for a geocentric model was retrograde motion: how can a planet circling Earth turn
            around? Ptolemy of Alexandria (about AD 150), in his book the <em>Almagest</em>, solved it with circles on circles. Each planet
            moves around a small circle, the <strong>epicycle</strong>, whose center moves around Earth on a large circle, the{' '}
            <strong>deferent</strong>. Most of the time the planet’s motion on the epicycle adds to the epicycle’s motion along the deferent,
            and the planet moves eastward. When the planet is on the inner part of its epicycle, its motion there points opposite to the
            deferent motion and is faster, so seen from Earth it appears to move backward — retrograde. By adjusting the sizes and speeds of
            the circles, Ptolemy predicted planetary positions far better than earlier models, and his system was used for about 1400 years.
          </p>
          <Table
            headers={['Model', 'Who / when', 'What’s at the center', 'How retrograde works']}
            rows={[
              ['Geocentric (Ptolemaic)', 'Aristotle; Ptolemy, ~AD 150 (Almagest)', 'Earth, stationary', 'Planet loops backward on its epicycle as the epicycle rides the deferent'],
              ['Heliocentric (Copernican)', 'Copernicus, 1543', 'Sun', 'Illusion: Earth overtakes a slower outer planet (or is overtaken by a faster inner one) — next block']
            ]}
          />
          <Mnemonic title="Epicycle on a deferent" means="Ptolemy (geocentric): planet rides a small circle (epicycle) on a big circle (deferent) around Earth; backward loops = retrograde.">
            Ptolemy’s planets are drunk guys riding a merry-go-round while also spinning in their own little circles (the epicycle) on the big
            ride (the deferent). Every so often the little spin carries them backward faster than the ride carries them forward, so from the
            middle (Earth) it looks like they’re puking their way backward: retrograde.
          </Mnemonic>
          <ExamTip>
            Quiz 2 #5 (the Greeks believed Earth was at the center), #6 (retrograde = WESTWARD motion relative to the stars), #7 (the Moon
            never goes retrograde) and #8 (Ptolemy devised a geocentric model). The test bank also asks how epicycles produce retrograde
            motion.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'copernicus-heliocentric',
      title: 'Copernicus & the heliocentric model',
      subtitle: 'A Sun-centered system that explains retrograde motion simply — but still used circles',
      images: [
        {
          src: 'ch02_gravitation/ch02_s010_1.jpg',
          alt: 'Earth on an inner orbit and Mars on an outer orbit at numbered positions 1 to 7; lines of sight from Earth to Mars projected onto the background stars show Mars moving backward from positions 4 to 6 as Earth passes it',
          caption: 'Slide 10 — Fig 2-3: as faster Earth overtakes Mars, Mars appears to move backward (positions 4–6).'
        }
      ],
      content: (
        <>
          <Portrait
            src="ch02_gravitation/ch02_s011_1.jpg"
            alt="Portrait of Nicolaus Copernicus"
            caption="Slide 11 — Nicolaus Copernicus (1473–1543)."
          />
          <p>
            <strong>Nicolaus Copernicus</strong> (1473–1543) was born in Toruń, Poland, studied canon law and medicine in Italy, and spent
            decades developing a <strong>heliocentric</strong> (Sun-centered) theory. He published it just before his death in 1543 as{' '}
            <em>De revolutionibus orbium coelestium</em> (On the Revolutions of the Heavenly Spheres). A Greek, Aristarchus, had suggested a
            Sun-centered universe centuries earlier, but Copernicus was the first to build a <strong>comprehensive, worked-out model</strong>{' '}
            of it.
          </p>
          <p>
            <strong>Retrograde motion becomes an illusion of perspective.</strong> In the heliocentric picture all the planets orbit the Sun,
            and the closer a planet is to the Sun, the faster it moves. Earth travels faster than Mars, so every couple of years Earth catches
            up with Mars and passes it on the inside track. As Earth overtakes it, our line of sight to Mars swings backward against the
            distant stars, and Mars <em>appears</em> to move westward for a few months (Fig 2-3, positions 4 to 6) — exactly like a slower car
            seeming to slide backward as you pass it on the highway. No planet ever really reverses. This happens when Mars is at opposition,
            closest to Earth and brightest. Inner planets (Mercury, Venus) go retrograde when they overtake Earth. The Moon, which really does
            orbit Earth, never shows retrograde motion.
          </p>
          <Clear />
          <p>
            Copernicus also found the <strong>order of the planets</strong> and their <strong>relative distances</strong> from the Sun, using
            the geometry of their configurations (next block). His values are remarkably close to modern ones:
          </p>
          <Table
            headers={['Planet', 'Copernicus (au)', 'Modern (au)']}
            rows={[
              ['Mercury', '0.38', '0.39'], ['Venus', '0.72', '0.72'], ['Earth', '1.00', '1.00'], ['Mars', '1.52', '1.52'],
              ['Jupiter', '5.22', '5.20'], ['Saturn', '9.07', '9.54'], ['Uranus', 'unknown', '19.19'], ['Neptune', 'unknown', '30.06']
            ]}
          />
          <p>
            <strong>The flaw: circles.</strong> Copernicus kept the ancient assumption that celestial motion must be in perfect circles. Real
            orbits are slightly elliptical, so his model still needed small epicycles to match the data and, in the end,{' '}
            <strong>predicted planetary positions no more accurately than Ptolemy’s</strong>. Its advantages were simplicity and a natural
            explanation of retrograde motion (Occam’s razor), not precision. Kepler fixed the circles about 60 years later.
          </p>
          <Callout kind="info" title="Heliocentric means the solar system, not the universe">
            The heliocentric idea says the planets and smaller debris of our solar system orbit the Sun. It does not mean the Sun is the
            center of the universe: other stars do not orbit the Sun (the Sun itself orbits the center of the Milky Way, Ch 16).
          </Callout>
          <Mnemonic title="Passing a slowpoke" means="Heliocentric retrograde: faster inner Earth overtakes a slower outer planet, which only appears to move backward (westward) against the stars.">
            Retrograde is what you see when you blow past a slowpoke on the highway: for a moment he seems to roll backward, so you flip him
            off. Earth is in the fast inside lane; Mars is the grandpa in the slow lane. Nobody actually goes backward.
          </Mnemonic>
          <ExamTip>
            Quiz 2 #9 (Copernicus was first to develop a comprehensive Sun-centered model) and #10 (his system was Sun-centered with
            perfect circles). Watch the traps: telescope = Galileo, ellipses = Kepler, gravity = Newton. The test bank also asks why Mars
            retrogrades in the heliocentric model (Earth overtakes it).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'configurations-periods',
      title: 'Planetary configurations & periods',
      subtitle: 'Inferior vs superior planets, conjunction, opposition, elongation, and synodic vs sidereal periods',
      images: [
        {
          src: 'ch02_gravitation/ch02_s022_1.jpg',
          alt: 'Diagram of orbits of an inferior planet, Earth, and a superior planet with labeled configurations: inferior and superior conjunction, greatest eastern and western elongation, conjunction and opposition, with notes on when each is visible',
          caption: 'Slide 22 — Fig 2-4: named planetary configurations and when each planet is visible.'
        },
        {
          src: 'ch02_gravitation/ch02_s023_1.jpg',
          alt: 'Earth and Mercury at two successive inferior conjunctions 116 days apart, with Earth at a different place in its orbit at the end of the period',
          caption: 'Slide 23 — Fig 2-5: Mercury’s synodic period — 116 days between consecutive conjunctions.'
        }
      ],
      content: (
        <>
          <p>
            Copernicus sorted the planets into two groups by whether their orbits lie inside or outside Earth’s, and named the key
            line-ups (<strong>configurations</strong>) of a planet, Earth and the Sun.
          </p>
          <Table
            headers={['', 'Inferior planets', 'Superior planets']}
            rows={[
              ['Which', 'Mercury, Venus (orbits inside Earth’s)', 'Mars, Jupiter, Saturn, Uranus, Neptune (orbits outside Earth’s)'],
              ['Conjunctions', 'Inferior conjunction (between Earth and Sun) and superior conjunction (on the far side of the Sun)', 'Conjunction (behind the Sun)'],
              ['Opposition?', 'NEVER — they can’t get on the opposite side of Earth from the Sun', 'Yes: opposite the Sun in the sky, closest and brightest, up all night'],
              ['How far from the Sun in our sky', 'Limited: greatest elongation 18°–28° (Mercury), 47° (Venus)', 'Any angle, 0° to 180°'],
              ['When visible', 'Only in the evening (west, after sunset) or morning (east, before sunrise) — never at midnight', 'Best at opposition: rises at sunset, highest at midnight']
            ]}
          />
          <ul className="list-disc ml-6 space-y-1">
            <li>
              <strong>Elongation</strong> is the angle between a planet and the Sun as seen from Earth. An inferior planet at{' '}
              <strong>greatest eastern elongation</strong> is east of the Sun and visible after sunset as an “evening star”; at{' '}
              <strong>greatest western elongation</strong> it is visible before sunrise as a “morning star.”
            </li>
            <li>
              At any <strong>conjunction</strong> a planet is in the same direction as the Sun, so it is up only in daylight and can’t be seen
              at night.
            </li>
            <li>
              A superior planet at <strong>opposition</strong> is opposite the Sun: it rises at sunset, is highest at midnight, is closest to
              Earth and brightest, and is in the middle of its retrograde loop (Earth is passing it).
            </li>
            <li>
              <strong>Syzygy</strong> is the general word for three bodies lined up in a straight line (conjunctions, oppositions, and the
              Sun–Earth–Moon line-up of an eclipse).
            </li>
          </ul>
          <p>
            <strong>Two kinds of period.</strong> A planet’s <strong>sidereal period</strong> is the time to orbit the Sun once relative to the
            stars — the length of that planet’s year. Its <strong>synodic period</strong> is the time between repeats of the same configuration
            as seen from Earth, such as opposition to opposition or conjunction to conjunction. They differ <strong>because Earth moves</strong>:
            when the planet finishes an orbit, Earth is somewhere else, so one of them has to catch up with the other (Fig 2-5).
          </p>
          <Table
            headers={['Planet', 'Synodic (yr)', 'Sidereal (yr)']}
            rows={[
              ['Mercury', '0.318 (116 d)', '0.241 (88 d)'], ['Venus', '1.599', '0.616'], ['Earth', '—', '1.0'], ['Mars', '2.136', '1.9'],
              ['Jupiter', '1.092', '11.9'], ['Saturn', '1.035', '29.5'], ['Uranus', '1.013', '84.0'], ['Neptune', '1.008', '164.8']
            ]}
          />
          <p>
            Notice the pattern: the slow outer planets have synodic periods just over 1 year, because they barely move while Earth laps them
            (Earth returns to the same line-up a few days after one year). Mars has the longest synodic period (over 2 years) because it is
            only a little slower than Earth, so Earth takes a long time to lap it. Copernicus could measure synodic periods directly and then
            calculate the true sidereal periods:
          </p>
          <Eq note="E = 1 year; P = sidereal period; S = synodic period (optional — for seeing why the table works)">
            inferior planet: 1/S = 1/P − 1/E &nbsp;&nbsp;|&nbsp;&nbsp; superior planet: 1/S = 1/E − 1/P
          </Eq>
          <Mnemonic title="Inferior planets are clingy" means="Inferior planets (Mercury, Venus) stay near the Sun (max elongation 28°, 47°), never reach opposition, never up at midnight; superior planets reach opposition.">
            Mercury and Venus are the Sun’s clingy little bitches — they never get more than 28° or 47° away from it, so they’re only out at
            dusk or dawn and NEVER at opposition or up at midnight. The superior planets are the independent ones that can sit opposite the
            Sun and party all night.
          </Mnemonic>
          <Mnemonic title="Sidereal vs synodic" means="Sidereal = true orbit relative to the stars (the planet’s year). Synodic = repeat of the same Earth–planet–Sun line-up; differs because Earth moves.">
            SIDEREAL is the planet’s real lap, with the stars as witnesses. SYNODIC is the “same position again” booty call as seen from Earth —
            and since Earth keeps moving too, the timing depends on both schedules.
          </Mnemonic>
          <ExamTip>
            Quiz 2 #11: synodic and sidereal periods differ because <em>Earth moves</em>. Test-bank variants: inferior planets can never be at
            opposition; which configuration makes a superior planet brightest (opposition); when Venus is an evening star (eastern elongation).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'tycho-parallax-units',
      title: 'Tycho, parallax & distance units',
      subtitle: 'The best naked-eye data ever taken, the 1572 supernova, and the au, light-year and parsec',
      images: [
        {
          src: 'ch02_gravitation/ch02_s025_1.jpg',
          alt: 'Two observers in different places see a nearby object in different directions against far-away background objects, illustrating parallax',
          caption: 'Slide 25 — Fig 2-6: parallax — a nearby object appears to shift against the distant background when the observer moves.'
        },
        {
          src: 'ch02_gravitation/ch02_s026_1.jpg',
          alt: 'If an object is near Earth, telescopes pointed at it from different places in Earth’s rotation point in different directions; Tycho found the 1572 supernova showed no such shift, shown by parallel telescopes, so it was far away',
          caption: 'Slide 26 — Fig 2-7: Tycho saw no parallax for the 1572 supernova, so it lay far beyond the Moon.'
        }
      ],
      content: (
        <>
          <Portrait
            src="ch02_gravitation/ch02_s013_1.jpg"
            alt="Portrait of Tycho Brahe with his metal nose replacement"
            caption="Slide 13 — Tycho Brahe (1546–1601)."
          />
          <p>
            <strong>Tycho Brahe</strong> (1546–1601) was a Danish nobleman (born in Knudstrup, now in Sweden) and the greatest observer before
            the telescope. At age 20 he lost part of his nose in a duel and wore a metal replacement for the rest of his life. In 1576 King
            Frederick II gave him an island and built him an observatory, <strong>Uraniborg</strong>, where Tycho spent decades measuring
            planetary positions with naked-eye instruments to about 1 arc minute — far more precisely than anyone before him. That mountain of
            precise data, especially on Mars, is what Kepler later turned into his laws.
          </p>
          <p>
            Tycho rejected both Ptolemy’s and Copernicus’s systems and proposed a compromise, the <strong>Tychonic system</strong>: Earth is
            stationary at the center, the Sun and the Moon revolve around Earth, and all the other planets revolve around the Sun. His reason
            for keeping Earth still was partly that he could detect no stellar parallax — the stars are simply too far away for naked-eye
            instruments.
          </p>
          <Clear />
          <p>
            <strong>Parallax</strong> is the apparent shift in position of a nearby object relative to more distant objects when the{' '}
            <strong>observer</strong> changes position. Hold up a finger and look at it with one eye and then the other: it jumps against the
            background. Bring the finger closer and the jump gets bigger. So the size of the shift tells you the distance — astronomers,
            surveyors and sailors all use it.
          </p>
          <p>
            <strong>The 1572 “new star.”</strong> Aristotle taught that the heavens beyond the Moon are perfect and unchanging. In 1572 a
            brilliant new star (a supernova, Ch 14) appeared. Tycho reasoned that if it were close to Earth, like the Moon, its position against
            the stars would shift during the night as Earth carried him around (in his view, as the sky turned). He measured carefully and found{' '}
            <strong>no parallax</strong> (Fig 2-7, the parallel telescopes), so the object had to be far beyond the Moon. Conclusion: the
            heavens do change. He later showed the same for a comet in 1577.
          </p>
          <AnchorImage
            src="ch02_gravitation/ch02_s033_1.jpg"
            alt="Diagram defining the parsec: at a distance of 1 parsec, a baseline of 1 au perpendicular to the line of sight makes an angle of 1 arcsecond"
            caption="Slide 33 — the parsec: the distance at which 1 au spans an angle of 1 arc second (1 pc ≈ 3.26 ly)."
          />
          <p>
            <strong>Units of astronomical distance</strong> (slide 33). Kilometers become absurd beyond the Moon, so astronomers use bigger
            rulers:
          </p>
          <Table
            headers={['Unit', 'Definition', 'Size']}
            rows={[
              [<strong key="au">Astronomical unit (au)</strong>, 'Average distance between Earth and the Sun', '≈ 1.5 × 10⁸ km ≈ 9.3 × 10⁷ mi'],
              [<strong key="ly">Light-year (ly)</strong>, 'DISTANCE light travels in one year in a vacuum', '≈ 9.46 × 10¹² km ≈ 63,200 au'],
              [<strong key="pc">Parsec (pc)</strong>, 'Distance at which 1 au (perpendicular to the line of sight) makes an angle of 1 arc second — “parallax of one arcsecond”', '≈ 3.09 × 10¹³ km ≈ 3.26 ly']
            ]}
          />
          <Callout kind="warn" title="A light-year is a distance, not a time">
            The “year” is how long the light travels; the unit measures how far it gets. Same for the parsec: “second” refers to an arc
            second of angle, not time.
          </Callout>
          <Mnemonic title="Light-year = distance" means="Light-year is a distance (9.46 × 10¹² km); parsec = 3.26 ly, defined by a 1-arcsecond parallax over 1 au.">
            Saying a star is “4 light-years away” is like saying your ex lives “a 6-pack away” — it sounds like time but it’s DISTANCE. A
            parsec is the PARallax-of-one-arcSECond distance, 3.26 light-years — a little over three.
          </Mnemonic>
          <Mnemonic title="Parallax" means="Parallax: the OBSERVER moves, a nearby object appears to shift against the background; closer = bigger shift.">
            Wink one eye, then the other, at your thumb: it jumps. Shove the thumb right up in your face and it jumps more. You moved, not the
            thumb — that’s parallax, and the closer the thing, the bigger the jump.
          </Mnemonic>
          <ExamTip>
            Quiz 2 #13 (parallax = shift caused by the OBSERVER’s motion), #14 (Tycho’s assistant was Kepler) and #20 (a light-year is a
            distance) all live here. Likely variants: what Tycho concluded from the 1572 supernova, what a parsec is, and how parallax changes
            with distance.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'kepler-laws',
      title: 'Kepler’s three laws',
      subtitle: 'Ellipses with the Sun at a focus, equal areas in equal times, and P² = a³',
      images: [
        {
          src: 'ch02_gravitation/ch02_s030_1.jpg',
          alt: 'Highly elliptical orbit with the Sun at one focus; two burgundy wedges swept in equal times, a short wide one near the Sun from C to D and a long thin one far from the Sun from A to B, have equal areas',
          caption: 'Slide 30 — Fig 2-9: Kepler’s first and second laws (Sun at one focus; equal areas in equal times).'
        },
        {
          src: 'ch02_gravitation/ch02_s027_1.jpg',
          alt: 'Drawing an ellipse with a pencil, a loop of string and two thumbtacks at the foci; the sum of the distances to the two foci is constant',
          caption: 'Slide 27 — Fig 2-8a: drawing an ellipse with string and two thumbtacks (the foci).'
        }
      ],
      content: (
        <>
          <Portrait
            src="ch02_gravitation/ch02_s015_1.jpg"
            alt="Portrait of Johannes Kepler"
            caption="Slide 15 — Johannes Kepler (1571–1630)."
          />
          <p>
            <strong>Johannes Kepler</strong> (1571–1630) studied mathematics, philosophy and theology in Germany. In 1596 he published a bold
            but completely wrong mathematical scheme for the planetary orbits; its originality impressed Tycho, who hired him in 1600. When
            Tycho died the next year, Kepler inherited his data. After years of trying to fit Mars’s positions with circles (and missing by
            about 8 arc minutes — too much, given Tycho’s precision), he realized the orbit was an <strong>ellipse</strong>. His three laws
            describe orbits far more accurately than any circle-based model.
          </p>
          <Clear />
          <p>
            <strong>Ellipse vocabulary.</strong> An ellipse is a stretched circle. Every point on it has the same <em>sum</em> of distances to
            two fixed points inside, the <strong>foci</strong> (singular: <strong>focus</strong>) — that’s why string and two thumbtacks draw
            one. The <strong>major axis</strong> is the longest diameter, passing through the center and both foci; half of it is the{' '}
            <strong>semimajor axis, a</strong>, which equals the planet’s average distance from the Sun. <strong>Eccentricity, e</strong>,
            measures how stretched the ellipse is: 0 for a circle, approaching 1 for a long, nearly flat ellipse.{' '}
            <strong>All eight planets have e below 0.21</strong> — nearly circular, which is why circles almost worked. The closest point to
            the Sun is <strong>perihelion</strong>; the farthest is <strong>aphelion</strong>.
          </p>
          <AnchorImage
            src="ch02_gravitation/ch02_s028_1.jpg"
            alt="A row of ellipses with eccentricities from 0 (a circle) through increasingly flattened shapes approaching 1"
            caption="Slide 28 — Fig 2-8b: eccentricity runs from 0 (circle) to just under 1 (nearly a line); every planet is below 0.21."
          />
          <Table
            headers={['Law', 'Statement', 'What it means']}
            rows={[
              ['1st — law of ellipses', 'Each planet’s orbit is an ellipse with the Sun at one focus.', 'Not a circle, and the Sun is off-center (the other focus is empty), so distance varies: perihelion and aphelion.'],
              ['2nd — law of equal areas', 'The line joining a planet and the Sun sweeps out equal areas in equal intervals of time.', 'The planet moves FASTEST at perihelion and SLOWEST at aphelion.'],
              ['3rd — harmonic law', 'The square of the sidereal period is proportional to the cube of the semimajor axis.', 'P² = a³ (P in years, a in au): farther planets take much longer to orbit and move more slowly.']
            ]}
          />
          <Figure caption="Kepler’s 2nd law drawn to scale: the fat wedge near the Sun and the skinny wedge far away cover equal areas in equal times, so the planet must move faster near perihelion.">
            <EqualAreas maxWidth={470} />
          </Figure>
          <AnchorImage
            src="ch02_gravitation/ch02_s029_1.jpg"
            alt="Mercury’s eccentric orbit gives greatest elongations ranging from 18 to 28 degrees, while Venus’s nearly circular orbit gives greatest elongations of 47 degrees on both sides"
            caption="Slide 29 — Fig 2-8c: Mercury’s eccentric orbit gives greatest elongations of 18°–28°; nearly circular Venus always reaches 47°."
          />
          <Eq label="Kepler’s 3rd law" note="P = sidereal period in years; a = semimajor axis (average distance) in au. Works for anything orbiting the Sun.">
            P² = a³
          </Eq>
          <Table
            headers={['Planet', 'P (yr)', 'a (au)', 'P²', 'a³']}
            rows={[
              ['Mercury', '0.24', '0.39', '0.06', '0.06'], ['Venus', '0.61', '0.72', '0.37', '0.37'], ['Earth', '1.00', '1.00', '1.00', '1.00'],
              ['Mars', '1.88', '1.52', '3.53', '3.51'], ['Jupiter', '11.86', '5.20', '140.7', '140.6'], ['Saturn', '29.46', '9.54', '867.9', '868.3'],
              ['Uranus', '84.01', '19.19', '7058', '7067'], ['Neptune', '164.79', '30.06', '27,160', '27,160']
            ]}
          />
          <Worked
            title="Worked example — period from distance"
            given="An asteroid orbits the Sun with a = 2 au."
            steps={['Cube the distance: a³ = 2³ = 8.', 'Set P² = 8.', 'Take the square root: P = √8 ≈ 2.83.']}
            answer="P ≈ 2.8 years"
          />
          <Worked
            title="Worked example — distance from period"
            given="A comet takes 8 years to orbit the Sun."
            steps={['Square the period: P² = 8² = 64.', 'Set a³ = 64.', 'Take the cube root: a = ∛64 = 4.']}
            answer="a = 4 au"
          />
          <p>
            Kepler’s laws are <em>descriptions</em>: they say how planets move, not why. Seventy years later Newton showed that all three follow
            from his laws of motion plus gravity (last block). Kepler’s signature contribution to know for the exam:{' '}
            <strong>planetary orbits are not circles</strong>.
          </p>
          <AnchorImage
            src="ch02_gravitation/ch02_s031_1.jpg"
            alt="Cartoon titled Johannes Kepler’s Uphill Battle: Kepler explains that the orbit of a planet is elliptical while his listeners think What’s an orbit, What’s a planet, What’s elliptical"
            caption="Slide 31 — “Johannes Kepler’s uphill battle” (cartoon)."
          />
          <Mnemonic title="Kepler’s three laws" means="1) Ellipse, Sun at one focus. 2) Equal areas in equal times → fastest at perihelion. 3) P² = a³ (years, au).">
            Law 1: every orbit is an Ellipse, and the Sun sits in just one of the two hot spots (foci) — the other one stays empty and lonely.
            Law 2: equal areas, equal times — a planet speeds up when it gets close to the hot one and drags its feet when it’s far away. Law 3:
            “Pee squared equals ass cubed”: P² = a³.
          </Mnemonic>
          <Mnemonic title="Perihelion vs aphelion" means="Perihelion = closest to the Sun, fastest; aphelion = farthest, slowest. (Earth: perihelion early January.)">
            PERIhelion = Pressed Right In: closest to the Sun, and like anyone that close to the hot one, it goes fastest. APhelion = Away,
            Pulled out: farthest and slowest, sad and limp.
          </Mnemonic>
          <ExamTip>
            Six past questions: #12 (Kepler showed orbits aren’t circles), #15 (ellipse with the Sun at one focus), #16 (major axis = longest
            diameter through both foci), #17 (fastest when closest to the Sun), #18 (so Earth’s orbital speed changes during the year) and #19
            (P² = a³). The test bank adds a calculation: a = 2 au → P ≈ 2.8 years.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'galileo',
      title: 'Galileo’s telescope evidence',
      subtitle: 'The phases of Venus, the moons of Jupiter, and the law of falling bodies',
      images: [
        {
          src: 'ch02_gravitation/ch02_s034_1.jpg',
          alt: 'Venus at positions around its orbit as seen from Earth: full and small (10 arcseconds) beyond the Sun, gibbous at 15 arcseconds, half at 24, crescent at 42, and new and largest at 58 arcseconds when between Earth and the Sun',
          caption: 'Slide 34 — Fig 2-10: Venus’s phases and angular size — small and full beyond the Sun, large and crescent near Earth.'
        },
        {
          src: 'ch02_gravitation/ch02_s036_1.jpg',
          alt: 'Photograph of overexposed Jupiter with its four Galilean moons lined up beside it',
          caption: 'Slide 36 — Fig 2-11b: Jupiter and its four Galilean moons.'
        }
      ],
      content: (
        <>
          <Portrait
            src="ch02_gravitation/ch02_s017_1.jpg"
            alt="Portrait of Galileo Galilei"
            caption="Slide 17 — Galileo Galilei (1564–1642)."
          />
          <p>
            <strong>Galileo Galilei</strong> (1564–1642), born in Pisa, studied medicine but switched to mathematics and became a professor
            at Padua and Pisa. He formulated the <strong>law of falling bodies</strong>: all objects fall with the same acceleration
            regardless of their weight (when air resistance doesn’t matter) — contradicting Aristotle, who said heavy things fall faster. In
            1609 he built a telescope (he didn’t invent it, but he was the first to use one systematically on the sky) and made discoveries
            that contradicted Aristotle and the teachings of the Church. He summed up his case for the Sun-centered system in his{' '}
            <em>Dialogue Concerning the Two Chief World Systems</em> (1632), which got him tried by the Inquisition and confined to house
            arrest.
          </p>
          <Clear />
          <p>
            <strong>1. The phases of Venus.</strong> Galileo saw Venus go through a <em>full set</em> of phases, like the Moon, and saw its
            angular size change with the phase (Fig 2-10): when Venus is a thin <strong>crescent</strong> it looks <strong>large</strong>{' '}
            (about 58″ near new) because it is near <strong>inferior conjunction</strong>, between us and the Sun and closest to Earth; when it
            is nearly <strong>full</strong> it looks <strong>small</strong> (about 10″) because it is on the far side of the Sun near superior
            conjunction. In Ptolemy’s model Venus always stays between Earth and the Sun (its epicycle is pinned to the Sun–Earth line), so it
            could only ever show crescent and new phases — never gibbous or full. The full set of phases means Venus must orbit the Sun.
          </p>
          <AnchorImage
            src="ch02_gravitation/ch02_s035_1.jpg"
            alt="Hand-drawn chart from 1620 by Jesuit observers showing Jupiter and the positions of its four moons on successive nights"
            caption="Slide 35 — Fig 2-11a: Jesuit observations (1620) of Jupiter’s four moons shifting from night to night."
          />
          <p>
            <strong>2. The moons of Jupiter.</strong> In 1610 Galileo found four “stars” that moved back and forth beside Jupiter from night to
            night — four moons orbiting Jupiter, now called the <strong>Galilean moons</strong> (Io, Europa, Ganymede, Callisto). Each would be
            visible to the naked eye if Jupiter’s glare didn’t drown it out. This proved that <strong>not everything orbits Earth</strong>, and
            it showed that a moving planet can carry moons with it (critics had argued a moving Earth would leave its Moon behind).
          </p>
          <Table
            headers={['Galileo saw…', 'Why it mattered']}
            rows={[
              ['Venus shows ALL phases, with size changing with phase', 'Only possible if Venus orbits the Sun — rules out Ptolemy’s arrangement'],
              ['Four moons orbiting Jupiter', 'Not everything orbits Earth; a moving planet keeps its moons'],
              ['Mountains and craters on the Moon, spots on the Sun', 'The heavens are not perfect and unchanging, as Aristotle claimed'],
              ['Countless faint stars in the Milky Way', 'The universe is far bigger than the naked eye suggests'],
              ['All objects fall with the same acceleration', 'Overturned Aristotle’s physics; set up Newton’s work']
            ]}
          />
          <Mnemonic title="Venus: crescent = close" means="Venus is a big crescent near inferior conjunction (close, between Earth and Sun) and a small full disk near superior conjunction (far side). A full set of phases = Venus orbits the Sun.">
            Venus is like a shy hookup: when she’s really close to you (inferior conjunction) she only shows you a thin sliver, but she looks
            HUGE. When she’s far away behind the Sun she shows you everything (full) — but she’s tiny. Showing you every phase proves she’s
            going around the Sun, not around you.
          </Mnemonic>
          <ExamTip>
            No past quiz question hit Galileo, but the test bank does: Venus looks like a crescent near inferior conjunction; the full cycle of
            Venus’s phases supports heliocentrism; Jupiter’s moons show not everything orbits Earth. Also remember who did NOT do what:
            Copernicus never used a telescope.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'newton-motion',
      title: 'Newton’s laws, momentum & angular momentum',
      subtitle: 'Inertia, F = ma, action–reaction, velocity and acceleration, mass vs weight, and spinning skaters',
      images: [
        {
          src: 'ch02_gravitation/ch02_s039_1.jpg',
          alt: 'Figure skater spinning slowly with arms and leg extended, then spinning rapidly with arms and leg pulled in close to her body',
          caption: 'Slide 39 — Fig 2-12: pulling her arms and leg in, the skater spins faster to conserve angular momentum.'
        },
        {
          src: 'ch02_gravitation/ch02_s041_1.jpg',
          alt: 'A force aimed through an object’s rotation axis or center of mass exerts no torque; a force applied off-center exerts a torque that changes the object’s spin',
          caption: 'Slide 41 — angular momentum and torque: only an off-center force (a torque) changes an object’s spin.'
        }
      ],
      content: (
        <>
          <Portrait
            src="ch02_gravitation/ch02_s019_1.jpg"
            alt="Portrait of Isaac Newton"
            caption="Slide 19 — Isaac Newton (1642–1727)."
          />
          <p>
            <strong>Isaac Newton</strong> (1642–1727) loved building gadgets (sundials, windmill models, a water clock). At Cambridge he began
            developing calculus (invented independently by Gottfried Leibniz), built the first <strong>reflecting telescope</strong>, and
            showed that white light is a mixture of all colors. His masterpiece, the <em>Principia</em> (1687), set out his laws of motion and
            of gravitation; <em>Opticks</em> (1704) covered light. He was the first scientist buried in Westminster Abbey.
          </p>
          <Clear />
          <p>
            <strong>Terms first.</strong> <strong>Velocity</strong> is speed <em>and</em> direction together. <strong>Acceleration</strong> is
            the rate at which velocity changes — so speeding up, slowing down, <em>or changing direction</em> are all accelerations. A planet on
            a circular orbit at constant speed is constantly accelerating, because its direction keeps changing. A <strong>force</strong> is a
            push or pull. <strong>Mass</strong> is the amount of matter in an object; <strong>weight</strong> is the force with which a world’s
            gravity pulls on that mass (what a scale reads). On the Moon your mass is unchanged but you weigh about 1/6 as much.
          </p>
          <Table
            headers={['Newton’s law', 'Statement', 'Everyday picture']}
            rows={[
              ['1st — law of inertia', 'An object stays at rest, or keeps moving in a straight line at constant speed, unless a net external force acts on it. (Inertia = the resistance to changes in motion.)', 'A hockey puck slides on and on across ice; a planet would fly off in a straight line if gravity vanished.'],
              ['2nd — force law', 'Acceleration is directly proportional to the net force and inversely proportional to the mass: F = ma.', 'The same shove accelerates a shopping cart far more than a truck.'],
              ['3rd — law of action and reaction', 'Whenever one object exerts a force on a second, the second exerts an equal and opposite force on the first.', 'A rocket pushes gas backward and the gas pushes the rocket forward; Earth pulls the Moon exactly as hard as the Moon pulls Earth.']
            ]}
          />
          <Eq label="Newton’s 2nd law">F = m a &nbsp;&nbsp;⇔&nbsp;&nbsp; a = F / m</Eq>
          <p>
            <strong>Energy.</strong> <strong>Kinetic energy</strong> is energy of motion; <strong>potential energy</strong> is energy stored
            because of an object’s location (a rock held high, a comet far from the Sun). An orbiting comet trades one for the other: falling
            toward the Sun it loses potential energy and gains kinetic energy (speeds up), then climbs back out and slows. <strong>Work</strong>{' '}
            is done when a force moves an object through a distance.
          </p>
          <p>
            <strong>Momentum.</strong> <strong>Linear momentum</strong> (mass × velocity) measures an object’s motion in a straight line; by{' '}
            <strong>conservation of linear momentum</strong>, it stays constant unless a net external force acts. <strong>Angular
            momentum</strong> measures how much rotation or revolution an object has; it depends on the mass, how fast it spins, and how far the
            mass is from the axis (the <strong>moment of inertia</strong>). By <strong>conservation of angular momentum</strong>, it stays
            constant unless an external <strong>torque</strong> (an off-center, twisting force) acts. So when a spinning skater pulls her arms
            in (smaller moment of inertia), she must spin faster; arms out, she slows. A force aimed straight through the axis or the center of
            mass exerts no torque.
          </p>
          <Callout kind="info" title="Angular momentum shows up everywhere">
            A planet speeds up near perihelion (Kepler’s 2nd law is conservation of angular momentum in disguise); a collapsing gas cloud spins
            faster and flattens into a disk (solar system formation, Ch 6); a collapsing star core becomes a rapidly spinning pulsar (Ch 14).
          </Callout>
          <Mnemonic title="Newton’s three laws" means="1) Inertia: no net force → no change in motion. 2) F = ma. 3) Every force has an equal and opposite reaction.">
            1st: a couch potato stays on the couch and a drunk keeps stumbling in a straight line until somebody shoves him (inertia). 2nd: shove
            a fat guy and a skinny guy equally hard — the skinny one accelerates more (a = F/m). 3rd: every fart pushes you forward a tiny bit —
            gas goes back, you go forward. That’s literally how rockets work.
          </Mnemonic>
          <Mnemonic title="Mass vs weight" means="Mass = amount of matter (same everywhere); weight = gravity’s pull on it (about 1/6 as much on the Moon).">
            Mass is how much junk you’ve got — same ass on Earth, the Moon or in orbit. Weight is how hard a planet yanks that junk down: on
            the Moon your ass weighs a sixth as much, but it’s the same ass.
          </Mnemonic>
          <Mnemonic title="Angular momentum" means="Conservation of angular momentum: pull mass in → spin faster; push it out → spin slower (no external torque).">
            Like a pole dancer: pull everything in tight and you whip around faster; stick a leg out and you slow down. Nobody pushed you — that’s
            conservation of angular momentum.
          </Mnemonic>
          <ExamTip>
            No past quiz question came from this block, but the test bank tests it: the law of inertia, what counts as acceleration (a change in
            direction does), mass vs weight, action–reaction pairs, and why a skater spins faster with arms pulled in.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'gravity-orbits',
      title: 'Universal gravitation & orbits',
      subtitle: 'The inverse-square law, why orbits are falling, barycenters, conic sections and Halley’s Comet',
      images: [
        {
          src: 'ch02_gravitation/ch02_s047_1.jpg',
          alt: 'Panels showing gravity at work at all scales: objects falling on Earth, a space station orbiting Earth, the Moon and planets in orbit, stars in the Milky Way, and clusters of galaxies attracting each other',
          caption: 'Slide 47 — Fig 2-16: gravity works at all scales, from falling objects to clusters of galaxies.'
        },
        {
          src: 'ch02_gravitation/ch02_s045_1.jpg',
          alt: 'A cone sliced by planes at different angles producing a circle, an ellipse, a parabola and a hyperbola',
          caption: 'Slide 45 — Fig 2-14: conic sections — circle, ellipse, parabola, hyperbola.'
        }
      ],
      content: (
        <>
          <p>
            Newton’s great leap was realizing that the force pulling an apple — or you — toward Earth is the <em>same</em> force that holds the
            Moon in orbit and the planets around the Sun. Gravity is <strong>universal</strong>: every object with mass attracts every other.
          </p>
          <Eq label="Newton’s law of universal gravitation" note="G = universal constant of gravitation (6.67 × 10⁻¹¹ N·m²/kg²); r = distance between the centers">
            F = G m₁ m₂ / r²
          </Eq>
          <p>
            In words: two objects attract each other with a force that is <strong>directly proportional to the product of their masses</strong>{' '}
            and <strong>inversely proportional to the square of the distance</strong> between them. This is the <strong>inverse-square
            law</strong>, and the exam loves ratio questions:
          </p>
          <Table
            headers={['Change', 'Effect on the force']}
            rows={[
              ['Double one mass', '× 2'],
              ['Double both masses', '× 4'],
              ['Double the distance', '× ¼ (2² = 4 in the denominator)'],
              ['Triple the distance', '× ⅑'],
              ['Halve the distance', '× 4'],
              ['Double one mass AND double the distance', '× 2 ÷ 4 = × ½']
            ]}
          />
          <Figure caption="Inverse-square law: twice as far → one-quarter the force; three times as far → one-ninth.">
            <InverseSquare maxWidth={400} />
          </Figure>
          <AnchorImage
            src="ch02_gravitation/ch02_s001_1.jpg"
            alt="Astronaut Bruce McCandless floating untethered in a jet pack high above Earth, far from the space shuttle"
            caption="Slide 1 — an astronaut in orbit still feels almost full-strength Earth gravity: he is falling toward Earth but continually missing it."
          />
          <p>
            <strong>Why don’t orbiting things fall down?</strong> They do — continuously. An astronaut a few hundred kilometers up feels nearly
            the same pull of gravity as you do. But he is also moving sideways so fast (about 8 km/s) that as he falls toward Earth, the curved
            surface drops away beneath him just as fast. He keeps falling and keeps missing: that is an orbit. The Moon does the same thing
            around Earth, and Earth around the Sun. Astronauts feel “weightless” because they and their spacecraft are falling together, not
            because gravity is gone.
          </p>
          <p>
            <strong>Newton explains Kepler.</strong> Using his three laws of motion plus gravitation, Newton mathematically derived all three of
            Kepler’s laws: elliptical orbits, faster motion near the Sun, and P² = a³ (in a more general form that includes the masses, which
            lets astronomers weigh planets and stars from their satellites’ orbits). Kepler described <em>how</em>; Newton explained{' '}
            <em>why</em>.
          </p>
          <AnchorImage
            src="ch02_gravitation/ch02_s043_1.jpg"
            alt="The barycenter of the Earth–Moon system follows a smooth elliptical path around the Sun while Earth and the Moon weave around it"
            caption="Slide 43 — Fig 2-13a: the Earth–Moon barycenter follows the smooth orbit; Earth and the Moon wobble around it."
          />
          <p>
            <strong>Barycenter.</strong> Because of the 3rd law, the Moon pulls on Earth as hard as Earth pulls on the Moon, so Earth doesn’t
            sit still while the Moon circles it. Both orbit their common <strong>center of mass</strong>, the <strong>barycenter</strong>, which
            lies closer to the more massive body — for Earth–Moon it is actually inside Earth, about 4700 km from Earth’s center. It is the
            barycenter that follows a smooth elliptical orbit around the Sun, while Earth and the Moon weave around it (this is why the slides
            say the Moon doesn’t “really” orbit Earth). The sliding-disks photo shows the same thing: the center of mass moves in a straight
            line while the parts curve around it.
          </p>
          <AnchorImage
            src="ch02_gravitation/ch02_s044_1.jpg"
            alt="Time-lapse of two different-mass disks joined by a stick sliding across a table; their center of mass moves in a straight line closer to the heavier disk"
            caption="Slide 44 — Fig 2-13b: the center of mass of two connected disks travels in a straight line, nearer the heavier disk."
          />
          <p>
            <strong>Orbit shapes: conic sections.</strong> Slice a cone with a plane and you get a circle, an ellipse, a parabola or a hyperbola.
            Newton showed that any object moving under gravity follows one of these curves. <strong>Ellipses (including circles) are bound
            orbits</strong> — the object comes back again and again. <strong>Parabolas and hyperbolas are open (unbound)</strong> — the object
            swings past once and flies away forever. A circle is just an ellipse whose two foci sit at the same point.
          </p>
          <AnchorImage
            src="ch02_gravitation/ch02_s046_1.jpg"
            alt="Halley’s Comet in 1986 with a long tail spreading across the sky"
            caption="Slide 46 — Fig 2-15: Halley’s Comet in 1986 — a bound, very elongated elliptical orbit with a ~76-year period."
          />
          <p>
            <strong>Halley’s Comet</strong> is the classic example of a long, bound ellipse: it returns about every <strong>76 years</strong>{' '}
            (1910, 1986, next 2061). Edmond Halley used Newton’s laws to predict its return — a triumph for the theory. Most comets that we see
            again and again are on elongated ellipses; only some first-time visitors follow nearly parabolic or hyperbolic paths.
          </p>
          <Callout kind="warn" title="Gravity: the only universal attraction">
            Gravity has the longest reach of any force and works at every scale (Fig 2-16): it makes things fall, keeps the space station and
            the Moon in orbit, holds the planets around the Sun, stars in the Milky Way, and galaxies in clusters — even clusters pull on other
            clusters.
          </Callout>
          <Mnemonic title="Inverse-square law" means="F ∝ m₁m₂ / r²: double the distance → ¼ the force; triple → ⅑; double a mass → 2×.">
            Gravity is a long-distance relationship: move twice as far apart and the attraction drops to a quarter; three times as far, a
            ninth. But if either partner doubles their mass (gets thicc), the attraction doubles.
          </Mnemonic>
          <Mnemonic title="Bound vs open orbits" means="Ellipse/circle = bound (returns); parabola/hyperbola = open (escapes forever). Halley’s Comet: ellipse, ~76 yr.">
            An ellipse is a committed relationship — it keeps coming back (Halley’s booty call every 76 years). Parabolas and hyperbolas are
            one-night stands: one close pass and they’re gone forever.
          </Mnemonic>
          <ExamTip>
            Quiz 2 #2: Newton was first to realize the force holding us on Earth also holds the solar system together. The test bank adds the
            inverse-square law (double the distance → ¼ the force), why astronauts in orbit are “falling,” where the barycenter is, and which
            orbit shapes are bound.
          </ExamTip>
        </>
      )
    }
  ],
  keyReview: {
    highYield: [
      <>A <strong>scientific theory must be testable</strong> — potentially possible to disprove. Science rests on <strong>observation, logic and skepticism</strong>, not authority; Occam’s razor prefers the simpler explanation.</>,
      <><strong>Pythagoras</strong> first claimed nature can be described by math; <strong>Newton</strong> first realized the force holding us to Earth also holds the solar system together.</>,
      <><strong>Retrograde motion</strong> = a planet’s temporary <strong>westward</strong> drift relative to the stars. All planets do it; the Moon never does.</>,
      <><strong>Ptolemy</strong> (geocentric) explained retrograde with <strong>epicycles</strong> riding on <strong>deferents</strong>; <strong>Copernicus</strong> (heliocentric) explained it as Earth overtaking slower outer planets.</>,
      <>Copernicus’s model used <strong>circles</strong>, so it was no more accurate than Ptolemy’s — just simpler.</>,
      <><strong>Inferior planets</strong> (Mercury, Venus) never reach opposition; a superior planet at <strong>opposition</strong> is closest, brightest, up all night and retrograde.</>,
      <><strong>Synodic</strong> period (configuration to configuration) ≠ <strong>sidereal</strong> period (true orbit vs the stars) because <strong>Earth moves</strong>.</>,
      <><strong>Tycho</strong> made the best naked-eye data; no parallax for the 1572 supernova → it was beyond the Moon. His assistant <strong>Kepler</strong> used the data to find the laws.</>,
      <><strong>Parallax</strong> = apparent shift of a nearby object caused by the <strong>observer’s</strong> motion; closer = bigger shift.</>,
      <><strong>Kepler 1</strong>: ellipse with the Sun at one focus. <strong>Kepler 2</strong>: equal areas in equal times → fastest at perihelion. <strong>Kepler 3</strong>: P² = a³ (a = 2 au → P ≈ 2.8 yr).</>,
      <>A <strong>light-year</strong> is a distance (9.46 × 10¹² km); 1 pc = 3.26 ly; 1 au ≈ 1.5 × 10⁸ km.</>,
      <><strong>Galileo</strong>: full set of Venus’s phases (crescent and large near inferior conjunction) and Jupiter’s four moons supported heliocentrism.</>,
      <>Newton’s laws: <strong>inertia</strong>, <strong>F = ma</strong>, <strong>action–reaction</strong>. A change in direction is an acceleration. Mass is constant; weight depends on the world.</>,
      <><strong>Gravity ∝ m₁m₂/r²</strong>: double the distance → ¼ the force. Orbits are continuous falling; ellipses are bound, parabolas/hyperbolas escape.</>
    ],
    vocab: [
      { term: 'Scientific method', def: 'Observe → hypothesize/theorize → predict → test → revise or discard.', tag: 'science', tagColor: 'slate' },
      { term: 'Scientific theory / model', def: 'A tested explanation that makes predictions; must be potentially disprovable.', tag: 'science', tagColor: 'slate' },
      { term: 'Occam’s razor', def: 'When explanations fit the data equally well, prefer the simplest.', tag: 'science', tagColor: 'slate' },
      { term: 'Cosmology', def: 'Study of the structure and evolution of the universe as a whole.' },
      { term: 'Geocentric / heliocentric cosmology', def: 'Earth-centered (Ptolemy) / Sun-centered (Copernicus) model of the planets’ motions.', tag: 'models', tagColor: 'amber' },
      { term: 'Direct (prograde) motion', def: 'A planet’s normal eastward drift relative to the background stars.' },
      { term: 'Retrograde motion', def: 'A planet’s temporary westward drift relative to the stars.', tag: 'core', tagColor: 'sky' },
      { term: 'Epicycle / deferent', def: 'Ptolemy’s small circle a planet rides / large circle around Earth that carries the epicycle.', tag: 'models', tagColor: 'amber' },
      { term: 'Inferior / superior planet', def: 'Orbit inside Earth’s (Mercury, Venus) / outside Earth’s (Mars and beyond).' },
      { term: 'Configuration', def: 'A named geometric arrangement of a planet, Earth and the Sun.' },
      { term: 'Conjunction (inferior / superior)', def: 'Planet in the same direction as the Sun; inferior = between Earth and Sun, superior = beyond the Sun.' },
      { term: 'Opposition', def: 'Superior planet opposite the Sun in our sky: closest, brightest, up all night.' },
      { term: 'Elongation', def: 'Angle between a planet and the Sun as seen from Earth (greatest: Mercury 18°–28°, Venus 47°).' },
      { term: 'Syzygy', def: 'Three bodies lined up in a straight line.' },
      { term: 'Sidereal / synodic period', def: 'True orbital period relative to the stars / time between repeats of the same configuration as seen from Earth.', tag: 'core', tagColor: 'sky' },
      { term: 'Parallax', def: 'Apparent shift of a nearby object against distant ones caused by the observer’s change in position.', tag: 'core', tagColor: 'sky' },
      { term: 'Astronomical unit (au)', def: 'Average Earth–Sun distance ≈ 1.5 × 10⁸ km.', tag: 'units', tagColor: 'violet' },
      { term: 'Light-year (ly)', def: 'Distance light travels in a year in a vacuum ≈ 9.46 × 10¹² km ≈ 63,200 au.', tag: 'units', tagColor: 'violet' },
      { term: 'Parsec (pc)', def: 'Distance at which 1 au subtends 1 arcsec ≈ 3.26 ly ≈ 3.09 × 10¹³ km.', tag: 'units', tagColor: 'violet' },
      { term: 'Ellipse / focus', def: 'Oval curve where the sum of distances to two foci is constant; the Sun sits at one focus of each orbit.' },
      { term: 'Semimajor axis (a)', def: 'Half the longest diameter of an ellipse; a planet’s average distance from the Sun.' },
      { term: 'Eccentricity (e)', def: 'How stretched an ellipse is: 0 = circle, near 1 = very elongated; all planets below 0.21.' },
      { term: 'Perihelion / aphelion', def: 'Point of an orbit closest to / farthest from the Sun.' },
      { term: 'Kepler’s laws', def: 'Ellipse with Sun at one focus; equal areas in equal times (law of equal areas); P² = a³.', tag: 'laws', tagColor: 'green' },
      { term: 'Galilean moons', def: 'Jupiter’s four large moons (Io, Europa, Ganymede, Callisto), found by Galileo in 1610.' },
      { term: 'Velocity / acceleration', def: 'Speed plus direction / rate of change of velocity (speeding up, slowing down or turning).' },
      { term: 'Force / force law', def: 'A push or pull / Newton’s 2nd law, F = ma.' },
      { term: 'Newton’s laws of motion', def: 'Law of inertia; force law (F = ma); law of action and reaction.', tag: 'laws', tagColor: 'green' },
      { term: 'Mass / weight', def: 'Amount of matter (constant) / force of a world’s gravity on that mass.' },
      { term: 'Kinetic / potential energy; work', def: 'Energy of motion / energy of position; work = force acting through a distance.' },
      { term: 'Momentum / angular momentum', def: 'Mass × velocity, conserved without external force / rotational motion, conserved without external torque.' },
      { term: 'Moment of inertia; torque', def: 'How mass is spread around the spin axis / an off-center force that changes rotation.' },
      { term: 'Law of universal gravitation', def: 'F = G m₁m₂/r²; G is the universal constant of gravitation.', tag: 'laws', tagColor: 'green' },
      { term: 'Barycenter', def: 'Center of mass of two orbiting bodies; both orbit it (Earth–Moon’s lies inside Earth).' },
      { term: 'Parabola / hyperbola', def: 'Open conic-section orbits: the object passes once and escapes.' }
    ],
    laws: [
      { name: 'Kepler’s 1st law', desc: 'Orbit = ellipse with the Sun at one focus' },
      { name: 'Kepler’s 2nd law (equal areas)', desc: 'Sun–planet line sweeps equal areas in equal times → fastest at perihelion, slowest at aphelion' },
      { name: 'Kepler’s 3rd law', desc: 'P² = a³ (P in years, a in au); a = 2 au → P ≈ 2.8 yr; P = 8 yr → a = 4 au' },
      { name: 'Newton’s 1st law (inertia)', desc: 'No net force → stays at rest or moves in a straight line at constant speed' },
      { name: 'Newton’s 2nd law (force law)', desc: 'F = ma (acceleration ∝ force, ∝ 1/mass)' },
      { name: 'Newton’s 3rd law', desc: 'Every force has an equal and opposite reaction force' },
      { name: 'Universal gravitation', desc: 'F = G m₁m₂ / r² (inverse-square: 2× distance → ¼ force)' },
      { name: 'Conservation laws', desc: 'Linear momentum conserved without net external force; angular momentum conserved without external torque' },
      { name: 'Distance units', desc: '1 au ≈ 1.5 × 10⁸ km; 1 ly ≈ 9.46 × 10¹² km ≈ 63,200 au; 1 pc ≈ 3.26 ly ≈ 3.09 × 10¹³ km' },
      { name: 'Eccentricities', desc: 'Circle e = 0; all eight planets e < 0.21' },
      { name: 'Greatest elongations', desc: 'Mercury 18°–28°; Venus 47°' },
      { name: 'Example periods', desc: 'Mercury sidereal 0.241 yr / synodic 116 d; Mars sidereal 1.9 yr / synodic 2.14 yr; Jupiter 11.9 yr / 1.09 yr' },
      { name: 'Halley’s Comet', desc: 'Period ≈ 76 yr (1910, 1986, 2061); bound elliptical orbit' },
      { name: 'Key dates', desc: 'Pythagoras ~500s BC · Ptolemy ~AD 150 · Copernicus 1543 · Tycho’s supernova 1572 · Galileo’s telescope 1609–10 · Kepler’s laws 1609–1619 · Newton’s Principia 1687' }
    ],
    methods: [
      { name: 'Who did what', expand: 'match the person to the “first”', desc: 'Pythagoras: nature is mathematical. Aristotle/Ptolemy: Earth-centered (Ptolemy’s epicycles). Copernicus: comprehensive Sun-centered model, circles. Tycho: precise naked-eye data, Tychonic hybrid, 1572 supernova. Kepler: ellipses + 3 laws. Galileo: telescope — Venus phases, Jupiter’s moons, falling bodies. Newton: laws of motion + universal gravitation.' },
      { name: 'Geocentric vs heliocentric retrograde', expand: 'epicycle loop vs overtaking', desc: 'Ptolemy: the planet really moves backward on its epicycle. Copernicus: nothing reverses; the line of sight swings backward as Earth passes a slower outer planet (at opposition) or an inner planet passes Earth.' },
      { name: 'Inferior vs superior planets', expand: 'inside vs outside Earth’s orbit', desc: 'Inferior: inferior/superior conjunctions and greatest elongations, never opposition, only seen near sunrise/sunset. Superior: conjunction and opposition; best at opposition (up all night, brightest, retrograde).' },
      { name: 'Sidereal vs synodic period', expand: 'stars vs repeat of the line-up', desc: 'Sidereal = planet’s true year. Synodic = configuration to configuration, from moving Earth. Outer planets: synodic just over 1 yr. Mars: longest synodic (2.1 yr).' },
      { name: 'Using P² = a³', expand: 'cube & square-root, or square & cube-root', desc: 'Given a (au): P = √(a³) years. Given P (yr): a = ∛(P²) au. Check: farther → longer period; Earth gives 1 = 1.' },
      { name: 'Inverse-square ratios', expand: 'mass on top, distance² on the bottom', desc: 'Multiply the force by each mass factor, divide by the distance factor squared. 2× distance → ¼; 3× → ⅑; ½ distance → 4×; 2× mass → 2×.' },
      { name: 'Mass vs weight', expand: 'stuff vs pull', desc: 'Mass (kg) is the same everywhere. Weight is the gravitational force on that mass and changes with the world (≈ 1/6 on the Moon, ≈ 0 felt in free fall).' },
      { name: 'Bound vs unbound orbits', expand: 'ellipse vs parabola/hyperbola', desc: 'Circle and ellipse = bound, repeat forever (planets, Halley’s Comet). Parabola and hyperbola = open, one pass then escape.' },
      { name: 'Venus’s phases as evidence', expand: 'size + phase together', desc: 'Crescent & large → near inferior conjunction (close). Gibbous/full & small → far side of the Sun. A full set of phases is impossible in Ptolemy’s model → Venus orbits the Sun.' }
    ],
    mnemonics: [
      { name: 'Science is a skeptical bitch', mnemonic: 'Show me the data (observation), make it make sense (logic), and I still don’t believe you until it’s tested (skepticism). Can’t possibly be proven wrong? Then it’s bullshit, not science. Occam’s razor shaves off the extra crap.', means: 'Observation + logic + skepticism; theories must be falsifiable; prefer the simpler explanation.' },
      { name: 'History in order (bodily-function edition)', mnemonic: '“Pee And Poop Can Totally Kill Good Noses.”', means: 'Pythagoras → Aristotle → Ptolemy → Copernicus → Tycho → Kepler → Galileo → Newton (Kepler and Galileo were contemporaries).' },
      { name: 'Epicycle on a deferent', mnemonic: 'Drunks spinning in little circles (epicycles) while riding a big merry-go-round (deferent) around Earth; sometimes the little spin carries them backward = retrograde.', means: 'Ptolemy’s geocentric explanation of retrograde motion.' },
      { name: 'Passing a slowpoke', mnemonic: 'Blow past grandpa in the slow lane and he seems to roll backward — flip him off. Earth is the fast inside lane; Mars is grandpa.', means: 'Heliocentric retrograde: Earth overtakes a slower outer planet; nothing really reverses.' },
      { name: 'Inferior planets are clingy', mnemonic: 'Mercury and Venus are the Sun’s clingy little bitches — never more than 28° or 47° away, out only at dusk or dawn, never at opposition.', means: 'Inferior planets can’t reach opposition or be up at midnight.' },
      { name: 'Kepler’s three laws', mnemonic: 'Ellipse with the Sun in one of two hot spots; speed up when close to the hot one; “Pee squared equals ass cubed.”', means: 'Ellipse + focus; equal areas (fast at perihelion); P² = a³.' },
      { name: 'Perihelion vs aphelion', mnemonic: 'PERIhelion = Pressed Right In: closest and fastest. APhelion = Away, Pulled out: farthest, slowest, limp.', means: 'Perihelion closest & fastest; aphelion farthest & slowest.' },
      { name: 'Light-year = distance', mnemonic: '“4 light-years away” is like “your ex lives a 6-pack away” — sounds like time, it’s distance. Parsec = PARallax of one arcSECond = 3.26 ly.', means: 'ly and pc are distances; 1 pc = 3.26 ly.' },
      { name: 'Venus: crescent = close', mnemonic: 'Up close (inferior conjunction) she shows only a sliver but looks HUGE; far behind the Sun she shows everything (full) but she’s tiny.', means: 'Crescent + large near inferior conjunction; full + small near superior conjunction; full set of phases → orbits the Sun.' },
      { name: 'Newton’s three laws', mnemonic: 'Drunk keeps stumbling straight until shoved (inertia); shove a fat guy and a skinny guy, the skinny one flies (F = ma); every fart pushes you forward (action–reaction, how rockets work).', means: '1st inertia, 2nd F = ma, 3rd equal and opposite reaction.' },
      { name: 'Mass vs weight', mnemonic: 'Same ass on the Moon, it just weighs a sixth as much.', means: 'Mass constant; weight = gravity’s pull.' },
      { name: 'Inverse-square law', mnemonic: 'Long-distance relationship: twice as far apart → a quarter of the attraction; either partner gets twice as thicc → twice the attraction.', means: 'F ∝ m₁m₂/r².' }
    ],
    diagrams: [
      { title: 'Kepler’s 2nd law — equal areas', visual: <EqualAreas maxWidth={440} />, caption: 'Equal areas in equal times → fastest at perihelion, slowest at aphelion.' },
      { title: 'Inverse-square law', visual: <InverseSquare maxWidth={380} />, caption: 'Force at r, 2r, 3r, 4r = F, F/4, F/9, F/16.' }
    ]
  },
  questions: [
    // ===================== Past quiz questions (Quiz 2) =====================
    {
      source: 'Quiz 2 #1',
      type: 'mcq',
      q: 'So far as we know, the first person who claimed that natural phenomena could be described by mathematics was',
      choices: ['Copernicus.', 'Pythagoras.', 'Aristotle.', 'Ptolemy.'],
      correct: 1,
      difficulty: 'E',
      explanation:
        'Pythagoras (6th century BC) and his followers taught that nature can be described with numbers and mathematical relationships — the idea behind every equation in this chapter, from Kepler’s P² = a³ to Newton’s law of gravity.\n• "Copernicus." — 16th century; he put the Sun at the center using mathematics the Greeks had long since developed.\n• "Aristotle." — argued about nature mostly through philosophy and “common sense,” and lived after Pythagoras.\n• "Ptolemy." — built a detailed mathematical geocentric model around AD 150, some 700 years after Pythagoras.',
      takeaway: 'Pythagoras = nature is mathematical; Aristotle = Earth-centered physics; Ptolemy = epicycles; Copernicus = Sun-centered; Kepler = ellipses; Newton = gravity. Match the person to their “first.”'
    },
    {
      source: 'Quiz 2 #2',
      type: 'mcq',
      q: 'The first person to realize that the force holding us onto Earth is the same force that holds the solar system together was apparently',
      choices: ['Plato.', 'Aristotle.', 'Newton.', 'Einstein.'],
      correct: 2,
      difficulty: 'E',
      explanation:
        'Newton saw that the gravity making an apple fall is the same force that keeps the Moon in orbit and the planets circling the Sun — universal gravitation, published in the Principia (1687).\n• "Plato." — believed heavenly motions were perfect circles; he had no theory of gravity.\n• "Aristotle." — taught that earthly and heavenly objects obey completely different rules, the opposite of Newton’s insight.\n• "Einstein." — improved our understanding of gravity in 1915 (general relativity), more than two centuries after Newton unified it.',
      takeaway: 'Newton’s key idea is universality: one law of gravity for falling objects, moons, planets and galaxies. Einstein refined it later; Newton was first.'
    },
    {
      source: 'Quiz 2 #3',
      type: 'mcq',
      q: 'The intellectual foundation of science is',
      choices: [
        'observation, faith, and acceptance.',
        'rejection of all observations that disagree with theory.',
        'logical derivation entirely from fundamental principles.',
        'observation, logic, and skepticism.'
      ],
      correct: 3,
      difficulty: 'E',
      explanation:
        'Science rests on observation (evidence from nature), logic (reasoning from the evidence to explanations and testable predictions) and skepticism (doubting a claim until it is tested — including your own ideas).\n• "observation, faith, and acceptance." — faith and acceptance are the opposite of scientific skepticism.\n• "rejection of all observations that disagree with theory." — backward: observations that disagree are exactly how theories get corrected or discarded.\n• "logical derivation entirely from fundamental principles." — pure reasoning without checking nature is how the perfect-circles, Earth-centered universe survived for centuries.',
      takeaway: 'Science = evidence + reasoning + doubt. Any answer involving faith, authority, or ignoring data is not science.'
    },
    {
      source: 'Quiz 2 #4',
      type: 'mcq',
      q: 'Which one of the following is not part of the scientific method?',
      choices: [
        'make an observation or do an experiment',
        'analyze results',
        'determine consistence with recognized authorities',
        'choose the simplest existing theory'
      ],
      correct: 2,
      difficulty: 'E',
      explanation:
        'The scientific method tests ideas against nature, not against who said them. Deferring to recognized authorities (Aristotle, Ptolemy) is exactly what kept the Earth-centered universe alive for 1400 years.\n• "make an observation or do an experiment" — the starting point and the test of every idea.\n• "analyze results" — needed to compare predictions with the data.\n• "choose the simplest existing theory" — this is Occam’s razor, a genuine guideline when theories explain the data equally well.',
      takeaway: 'Evidence beats authority. Occam’s razor (prefer the simpler explanation) IS part of the method; “agrees with the experts” is not.'
    },
    {
      source: 'Quiz 2 #5',
      type: 'mcq',
      q: 'In the ancient Greek era, it was almost universally believed that the',
      choices: [
        'pole star represented the center of the universe about which Earth and all other objects revolved.',
        'Milky Way represented the observable universe, and its center was the center of the universe.',
        'Sun was at the center of the universe.',
        'Earth was at the center of the universe.'
      ],
      correct: 3,
      difficulty: 'E',
      explanation:
        'Greek astronomy was geocentric: Earth sat motionless at the center while the Sun, Moon, planets and stars moved around it. It fit common sense — nobody can feel Earth move, and no stellar parallax could be seen. (Aristarchus suggested a Sun-centered system, but almost no one accepted it.)\n• "pole star represented the center…" — the pole star marks the direction of the sky’s pivot, not a center that Earth revolves around.\n• "Milky Way represented the observable universe…" — its nature as a huge system of stars wasn’t known until Galileo and much later.\n• "Sun was at the center…" — the heliocentric view won out only after Copernicus (1543), Kepler and Galileo.',
      takeaway: 'Ancient = geocentric (Earth at the center, based on common sense). The heliocentric revolution is 16th–17th century.'
    },
    {
      source: 'Quiz 2 #6',
      type: 'mcq',
      q: 'Retrograde motion of a planet refers to which motion, when viewed from Earth?',
      choices: [
        'setting of the planet in the west to any observer caused by Earth rotation',
        'eastward apparent motion with respect to the stars',
        'southward motion of the planet as it moves away from the northern sky',
        'westward apparent motion with respect to the stars'
      ],
      correct: 3,
      difficulty: 'E',
      explanation:
        'Night to night, planets usually drift EASTWARD relative to the background stars (direct, or prograde, motion). Retrograde motion is the temporary reversal, when the planet drifts WESTWARD against the stars for weeks or months before resuming its eastward course.\n• "setting of the planet in the west … caused by Earth rotation" — that is daily (diurnal) motion, which every object shares.\n• "eastward apparent motion with respect to the stars" — that is the normal direct motion.\n• "southward motion of the planet…" — a retrograde loop can bulge north or south, but the definition is about the east–west reversal.',
      takeaway: 'Retrograde = westward drift relative to the stars, seen over many nights. Don’t confuse it with the daily east-to-west rising and setting.'
    },
    {
      source: 'Quiz 2 #7',
      type: 'mcq',
      q: 'Which of the following objects does not experience retrograde motion when viewed from Earth?',
      choices: ['Mercury', 'Mars', 'the Moon', 'Jupiter'],
      correct: 2,
      difficulty: 'E',
      explanation:
        'The Moon orbits Earth itself, so as seen from Earth it always moves eastward among the stars (about 13° a day) and never reverses. Retrograde motion is an illusion that appears when Earth passes a planet or a planet passes Earth as both orbit the Sun.\n• "Mercury" — retrogrades when it overtakes Earth near inferior conjunction.\n• "Mars" — the classic case, retrograde around opposition as Earth passes it.\n• "Jupiter" — retrograde for a few months every ~13 months when Earth laps it.',
      takeaway: 'Every planet retrogrades as seen from Earth; the Moon (and the Sun) never do, because their apparent motion isn’t caused by one planet overtaking another.'
    },
    {
      source: 'Quiz 2 #8',
      type: 'mcq',
      q: 'The Greek mathematician Ptolemy devised a',
      choices: ['sundial.', 'geocentric model for the solar system.', 'heliocentric model for the solar system.', "method to measure Earth's radius."],
      correct: 1,
      difficulty: 'E',
      explanation:
        'Ptolemy of Alexandria (about AD 150) wrote the Almagest, a mathematical Earth-centered model in which each planet rides an epicycle carried around Earth on a deferent. It predicted planetary positions well enough to be used for about 1400 years.\n• "sundial." — sundials existed long before Ptolemy.\n• "heliocentric model…" — that was Copernicus in 1543.\n• "method to measure Earth’s radius." — that was Eratosthenes, around 240 BC.',
      takeaway: 'Ptolemy = geocentric with epicycles and deferents. Copernicus = heliocentric with circles. Kepler = heliocentric with ellipses.'
    },
    {
      source: 'Quiz 2 #9',
      type: 'mcq',
      q: 'Nicolaus Copernicus was the first person to',
      choices: [
        'develop a comprehensive model for a Sun-centered solar system.',
        'use a telescope to observe the sky at night.',
        'use ellipses to describe the orbits of the planets.',
        'describe planetary orbits using the force of gravity.'
      ],
      correct: 0,
      difficulty: 'E',
      explanation:
        'Copernicus’s De revolutionibus (1543) was the first complete, worked-out Sun-centered model: Earth as one of the planets, the planets in order with calculated relative distances, and retrograde motion explained as a perspective effect.\n• "use a telescope to observe the sky…" — Galileo, 1609, long after Copernicus died.\n• "use ellipses…" — Kepler; Copernicus kept perfect circles.\n• "describe planetary orbits using the force of gravity" — Newton, 1687.',
      takeaway: 'Copernicus = first comprehensive heliocentric model; Galileo = telescope; Kepler = ellipses; Newton = gravity. These four are the most-swapped names on the exam.'
    },
    {
      source: 'Quiz 2 #10',
      type: 'mcq',
      q: 'The Copernican system for planetary motions is',
      choices: [
        'Earth-centered, with the planets, the Sun, and the stars mounted on crystal spheres, pivoted to allow the correct motions around Earth.',
        'Earth-centered, with the planets moving in epicycles around Earth.',
        'Sun-centered, with the planets moving in elliptical orbits and the Sun at one focus of the ellipse.',
        'Sun-centered, with the planets moving in perfect circles around the Sun.'
      ],
      correct: 3,
      difficulty: 'E',
      explanation:
        'Copernicus put the Sun at the center but, following ancient tradition, kept perfectly circular orbits. That is why his simpler model predicted positions no better than Ptolemy’s (he even needed some small epicycles). Kepler later replaced the circles with ellipses.\n• "Earth-centered … crystal spheres" — the Aristotelian picture.\n• "Earth-centered, with … epicycles" — Ptolemy’s model.\n• "Sun-centered … elliptical orbits … Sun at one focus" — that is Kepler’s first law, not Copernicus.',
      takeaway: 'Copernicus = Sun-centered + circles (simpler, not more accurate). Kepler = Sun-centered + ellipses (far more accurate).'
    },
    {
      source: 'Quiz 2 #11',
      type: 'mcq',
      q: "A planet's sidereal year is different from its synodic year because the",
      choices: [
        'Earth moves.',
        "planet's speed changes along its elliptical orbit.",
        'planet rotates about its own axis in addition to its orbital motion.',
        'the planet moves.'
      ],
      correct: 0,
      difficulty: 'M',
      explanation:
        'The sidereal period is the planet’s true orbit, measured against the stars. The synodic period is the time until the same Earth–planet–Sun arrangement repeats, as seen from Earth. They differ because Earth is moving too: when the planet completes one orbit, Earth is somewhere else in its own orbit, so one of the two must catch up before the line-up repeats. If Earth stood still, the two periods would be equal.\n• "planet’s speed changes along its elliptical orbit." — true, but even perfectly circular orbits would give different synodic and sidereal periods.\n• "planet rotates about its own axis…" — rotation sets the planet’s day, not its orbital periods.\n• "the planet moves." — the planet’s motion sets its sidereal period; the DIFFERENCE between the periods comes from Earth’s motion.',
      takeaway: 'Synodic ≠ sidereal only because we observe from a moving Earth — the same reason the solar day and synodic month are longer than their sidereal versions (Ch 1).'
    },
    {
      source: 'Quiz 2 #12',
      type: 'mcq',
      q: 'A significant contribution of Kepler to our understanding of the solar system was the',
      choices: [
        'discovery that Earth orbits the Sun.',
        'discovery that planetary orbits are not circular.',
        'observation of the phases of Venus.',
        'idea of a gravitational force between Earth and the Sun.'
      ],
      correct: 1,
      difficulty: 'E',
      explanation:
        'Working from Tycho’s precise observations of Mars, Kepler found that planets move on ellipses, not circles — breaking a 2000-year-old assumption that celestial motions must be perfectly circular.\n• "discovery that Earth orbits the Sun." — proposed by Copernicus (and Aristarchus before him).\n• "observation of the phases of Venus." — Galileo, with his telescope.\n• "idea of a gravitational force…" — Newton’s universal gravitation.',
      takeaway: 'Kepler’s signature contribution: orbits are ellipses (plus equal areas and P² = a³), built on Tycho’s data — not telescopes, not gravity.'
    },
    {
      source: 'Quiz 2 #13',
      type: 'mcq',
      q: 'The phenomenon of parallax is the',
      choices: [
        'change in the apparent position of a nearby object compared to background objects as a result of the motion of the object.',
        'change in direction of motion of a planet from retrograde to direct motion.',
        'apparent change in angular size of an object as it moves toward or away from an observer.',
        'change in apparent position of a nearby object compared to background objects as a result of the motion of the observer.'
      ],
      correct: 3,
      difficulty: 'M',
      explanation:
        'Parallax is the apparent shift of a nearby object against a more distant background caused by a change in the OBSERVER’s position — your thumb jumping when you look with one eye and then the other. The closer the object, the bigger the shift, which is why parallax measures distance.\n• "…as a result of the motion of the object." — the object’s own motion across the sky is a real change in position, not parallax.\n• "change in direction of motion of a planet from retrograde to direct" — that is the end of a retrograde loop.\n• "apparent change in angular size…" — that is a change in angular diameter, not a shift in position.',
      takeaway: 'Parallax = the observer moves, a nearby object seems to shift against the background. Bigger shift = closer object. It underlies the parsec and stellar distances.'
    },
    {
      source: 'Quiz 2 #14',
      type: 'mcq',
      q: 'The Danish astronomer Tycho Brahe had a young assistant who became famous himself some time later. His name was',
      choices: ['Nicolaus Copernicus.', 'Galileo Galilei.', 'Johannes Kepler.', 'Ptolemy.'],
      correct: 2,
      difficulty: 'E',
      explanation:
        'Johannes Kepler joined Tycho’s staff in 1600. When Tycho died in 1601, Kepler used his decades of precise observations of Mars to derive the three laws of planetary motion.\n• "Nicolaus Copernicus." — died in 1543, three years before Tycho was born.\n• "Galileo Galilei." — an Italian contemporary who worked independently in Padua and Pisa.\n• "Ptolemy." — lived about 1400 years earlier.',
      takeaway: 'The chain: Tycho (data) → Kepler (laws from the data) → Newton (physics explaining the laws).'
    },
    {
      source: 'Quiz 2 #15',
      type: 'mcq',
      q: "Kepler's first law states that the orbit of a planet about the Sun is a(n)",
      choices: ['circle with the Sun at the center.', 'oval with the Sun at the center.', 'ellipse with the Sun at one focus.', 'ellipse with the Sun at the center.'],
      correct: 2,
      difficulty: 'E',
      explanation:
        'Kepler’s first law: each planet orbits on an ellipse with the Sun at one focus; the other focus is empty.\n• "circle with the Sun at the center." — Copernicus’s assumption; real orbits are slightly elliptical.\n• "oval with the Sun at the center." — vague shape, and the Sun is not at the center.\n• "ellipse with the Sun at the center." — the center of an ellipse is midway between the foci; the Sun is offset at one focus, which is why planets have a perihelion and an aphelion.',
      takeaway: 'First law = ellipse with the Sun at ONE FOCUS, not the center. That offset creates perihelion (closest) and aphelion (farthest).'
    },
    {
      source: 'Quiz 2 #16',
      type: 'mcq',
      q: 'In an ellipse, the major axis is a distance measured',
      choices: [
        'from focus to focus.',
        'along the longer diameter, passing through the foci of the ellipse.',
        'along the shorter diameter.',
        'along the circumference, between the closest point to and the farthest point from one focus.'
      ],
      correct: 1,
      difficulty: 'M',
      explanation:
        'The major axis is the longest diameter of the ellipse, running from one end to the other through the center and both foci. Half of it is the semimajor axis, a — a planet’s average distance from the Sun and the “a” in P² = a³.\n• "from focus to focus." — that is just the distance between the foci, which is shorter than the major axis.\n• "along the shorter diameter." — that is the minor axis.\n• "along the circumference…" — the axes are straight lines across the ellipse, not curved paths along its edge.',
      takeaway: 'Major axis = longest diameter, through both foci; semimajor axis a = half of it = average distance from the Sun.'
    },
    {
      source: 'Quiz 2 #17',
      type: 'mcq',
      q: "Kepler's second law states that a planet moves fastest when it",
      choices: ['passes through the minor axis.', 'is closest to the Sun.', 'is farthest from the Sun.', 'is at conjunction.'],
      correct: 1,
      difficulty: 'E',
      explanation:
        'The second law says the Sun–planet line sweeps out equal areas in equal times. Near the Sun that line is short, so to sweep the same area the planet must cover more distance in the same time: it moves fastest at perihelion (closest) and slowest at aphelion (farthest). Physically, the Sun’s gravity speeds the planet up as it falls inward.\n• "passes through the minor axis." — that is in between, neither fastest nor slowest.\n• "is farthest from the Sun." — that is aphelion, where it is SLOWEST.\n• "is at conjunction." — conjunction is a line-up as seen from Earth and says nothing about the planet’s orbital speed.',
      takeaway: 'Closer to the Sun = faster. Perihelion is fastest, aphelion slowest; Earth moves fastest in early January.'
    },
    {
      source: 'Quiz 2 #18',
      type: 'mcq',
      q: "Two of Kepler's laws of planetary motion applied to Earth are that the radius vector from the Sun to Earth sweeps out equal areas in equal times and that Earth's orbit is an ellipse with the Sun at one focus. One consequence of these laws is that the",
      choices: [
        'Earth must rotate on its axis.',
        'Sun must rotate on its axis.',
        'Earth moves at different orbital speeds at different times of the year.',
        "Earth's orbital plane lies in the same plane as the orbits of the other planets."
      ],
      correct: 2,
      difficulty: 'M',
      explanation:
        'On an ellipse with the Sun at a focus, Earth’s distance from the Sun changes; equal areas in equal times then forces Earth to move faster when closer and slower when farther. So Earth’s orbital speed varies through the year — fastest near perihelion (early January), slowest near aphelion (early July).\n• "Earth must rotate on its axis." — Kepler’s laws describe orbits, not spin.\n• "Sun must rotate on its axis." — true, but it doesn’t follow from these laws.\n• "Earth’s orbital plane lies in the same plane…" — roughly true for the planets, but nothing in these two laws requires it.',
      takeaway: 'Kepler 1 + Kepler 2 ⇒ changing orbital speed (fast near the Sun, slow far away). Laws about orbits tell you nothing about rotation.'
    },
    {
      source: 'Quiz 2 #19',
      type: 'mcq',
      q: "The simplified version of Kepler's third law of planetary motion relates the period P (in sidereal years) to the length of the semimajor axis a (in astronomical units) in which way?",
      choices: ['P² = a³', 'P = a²', 'P = 1/a²', 'P³ = a²'],
      correct: 0,
      difficulty: 'E',
      explanation:
        'In years and astronomical units, Kepler’s third law is P² = a³: the square of the period equals the cube of the semimajor axis (Earth: 1² = 1³; Jupiter: 11.86² ≈ 140.7 ≈ 5.20³).\n• "P = a²" — wrong powers; Jupiter would take 27 years instead of 11.9.\n• "P = 1/a²" — would make distant planets orbit FASTER, the opposite of reality.\n• "P³ = a²" — exponents swapped; Jupiter would take only about 3 years.',
      takeaway: 'P² = a³ (years, au): farther → longer period. Given a: cube it, then square-root. Given P: square it, then cube-root.'
    },
    {
      source: 'Quiz 2 #20',
      type: 'mcq',
      q: 'A light-year is a measure of',
      choices: ['angle.', 'arc length along an orbit.', 'distance.', 'time.'],
      correct: 2,
      difficulty: 'E',
      explanation:
        'A light-year is the DISTANCE light travels in one year in a vacuum — about 9.46 × 10¹² km, or 63,200 au. The “year” says how long the light travels; the unit measures how far it gets.\n• "angle." — angles are degrees, arc minutes and arc seconds.\n• "arc length along an orbit." — it is a general distance unit, not tied to any orbit.\n• "time." — the classic trap: “year” is in the name, but it is a length.',
      takeaway: 'Light-year and parsec (3.26 ly) are distances; the au (≈ 1.5 × 10⁸ km) is the Earth–Sun distance. “Year” or “second” in a unit’s name doesn’t make it a time.'
    },

    // ===================== New questions (block order) =====================
    {
      source: 'New · Science & the scientific method',
      type: 'mcq',
      q: 'Which requirement must an idea meet to count as a scientific theory?',
      choices: [
        'It must be accepted by most experts in the field.',
        'It must be testable — there must be some possible observation that could prove it wrong.',
        'It must have been proven absolutely true.',
        'It must be derived purely from logic, without relying on observations.'
      ],
      correct: 1,
      difficulty: 'E',
      explanation:
        'A scientific theory makes predictions that can be checked against nature, so it must be potentially possible to disprove it. If no conceivable observation could contradict an idea, it can’t be tested and isn’t science.\n• "accepted by most experts" — popularity and authority aren’t evidence; plenty of accepted ideas (the geocentric universe) were wrong.\n• "proven absolutely true" — science never proves theories absolutely; well-tested theories survive repeated attempts to disprove them and can still be refined (Newton’s gravity was refined by Einstein).\n• "derived purely from logic…" — without observation there is nothing to test the idea against.',
      takeaway: 'Scientific = testable and falsifiable. Theories are supported by evidence, never “proven” by authority or pure reasoning.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'How did Ptolemy’s geocentric model produce the retrograde motion of the planets?',
      choices: [
        'Earth itself moved backward in its orbit for part of the year.',
        'The planets physically stopped and reversed direction in their orbits around the Sun.',
        'Each planet moved on a small circle (an epicycle) whose center moved around Earth on a larger circle (the deferent); when the planet’s motion on the epicycle opposed the deferent’s motion, it appeared to move backward.',
        'Earth overtook the slower outer planets as both orbited the Sun.'
      ],
      correct: 2,
      difficulty: 'M',
      explanation:
        'Ptolemy kept Earth fixed at the center and combined two circular motions. Most of the time the planet’s motion on its epicycle added to the deferent motion (eastward), but on the inner part of the epicycle it ran the other way faster than the deferent carried it forward, so the planet really did loop backward in his model.\n• "Earth itself moved backward…" — in a geocentric model Earth doesn’t move at all.\n• "The planets physically stopped and reversed … around the Sun" — no model claims that; in Ptolemy’s the planets circle Earth, and in reality nothing reverses.\n• "Earth overtook the slower outer planets…" — that is the Copernican (heliocentric) explanation.',
      takeaway: 'Two explanations of retrograde: geocentric = epicycle loops (the planet really goes backward); heliocentric = Earth overtaking (it only looks backward). Know which is which.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'In the heliocentric model, why does Mars appear to move westward (retrograde) against the stars for a few months every two years or so?',
      choices: [
        'Earth, moving faster on its smaller orbit, catches up with and passes Mars, so our line of sight to Mars swings backward against the distant stars.',
        'Mars’s gravity periodically pulls it backward along its orbit.',
        'Mars slows down at aphelion and briefly moves backward.',
        'Earth’s rotation reverses direction for a few months.'
      ],
      correct: 0,
      difficulty: 'M',
      explanation:
        'Planets closer to the Sun move faster. Around opposition, Earth on its inner track overtakes Mars; as we pass it, Mars appears to drift backward against the far-off stars, then resumes its eastward motion once we’re well past — like a slower car seeming to roll backward as you pass it.\n• "Mars’s gravity … pulls it backward" — a planet’s gravity can’t reverse its own orbit, and Mars never actually reverses.\n• "Mars slows down at aphelion and briefly moves backward" — it slows at aphelion (Kepler’s 2nd law) but never stops or reverses.\n• "Earth’s rotation reverses…" — Earth always spins the same way; rotation causes daily motion, not retrograde loops.',
      takeaway: 'Heliocentric retrograde is a perspective effect of one planet overtaking another, which is why an outer planet retrogrades at opposition, when it is closest and brightest.'
    },
    {
      source: 'New · Copernicus & the heliocentric model',
      type: 'mcq',
      q: 'Why did Copernicus’s Sun-centered model predict planetary positions no more accurately than Ptolemy’s Earth-centered model?',
      choices: [
        'Copernicus put Earth at the center by mistake.',
        'He used Tycho’s data, which were inaccurate.',
        'He used the Tychonic system, with the Sun orbiting Earth.',
        'He kept perfectly circular orbits, while real orbits are slightly elliptical.'
      ],
      correct: 3,
      difficulty: 'M',
      explanation:
        'Copernicus got the arrangement right (Sun at the center) but kept the ancient belief in perfect circles. Because real orbits are ellipses, circles can’t match the observations exactly, so his model still needed small corrections and was no more accurate than Ptolemy’s — just simpler. Kepler’s ellipses finally fixed this.\n• "put Earth at the center by mistake" — his whole point was the Sun at the center.\n• "used Tycho’s data…" — Copernicus died in 1543, before Tycho was born; and Tycho’s data were the best of the era.\n• "used the Tychonic system…" — that was Tycho’s later compromise model (Earth fixed, Sun orbiting Earth, other planets orbiting the Sun).',
      takeaway: 'Right center + wrong shape (circles) = no gain in accuracy. Accuracy came with Kepler’s ellipses; simplicity was Copernicus’s main advantage.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'Why can Venus never be seen at opposition?',
      choices: [
        'Venus is too small and faint to be seen when it is opposite the Sun.',
        'Venus’s orbit lies inside Earth’s, so it can never appear on the opposite side of the sky from the Sun.',
        'Venus rotates backward, which prevents oppositions.',
        'Venus is always hidden behind the Sun.'
      ],
      correct: 1,
      difficulty: 'M',
      explanation:
        'Opposition means the planet is on the far side of Earth from the Sun, so it appears opposite the Sun in our sky. An inferior planet (Venus or Mercury) orbits inside Earth’s orbit, so from Earth it can never get farther than its greatest elongation from the Sun — 47° for Venus, 18°–28° for Mercury. That’s why Venus is only an evening or morning “star” and is never up at midnight.\n• "too small and faint…" — Venus is the brightest planet; size has nothing to do with it.\n• "rotates backward…" — Venus’s slow backward spin is real (Ch 8) but irrelevant to its configurations.\n• "always hidden behind the Sun" — Venus is behind the Sun only near superior conjunction; at other times it is easy to see.',
      takeaway: 'Inferior planets: conjunctions and greatest elongations, never opposition. Superior planets: conjunction and opposition. Opposition requires an orbit outside Earth’s.'
    },
    {
      source: 'New · Planetary configurations & periods',
      type: 'mcq',
      q: 'When Jupiter is at opposition, which of the following is true?',
      choices: [
        'It is behind the Sun and cannot be seen.',
        'It is visible only shortly before sunrise.',
        'It rises around sunset, is highest around midnight, and is near its closest and brightest — and in the middle of its retrograde motion.',
        'It is between Earth and the Sun.'
      ],
      correct: 2,
      difficulty: 'M',
      explanation:
        'At opposition Earth lies between the Sun and Jupiter, so Jupiter is opposite the Sun in our sky — it rises as the Sun sets and is up all night, like a full Moon. Earth is also as close to Jupiter as it gets and is passing it, so Jupiter is at its brightest and in mid-retrograde.\n• "behind the Sun and cannot be seen" — that is conjunction.\n• "visible only shortly before sunrise" — that describes an inferior planet near greatest western elongation, or a superior planet shortly after conjunction.\n• "between Earth and the Sun" — only inferior planets can be there (inferior conjunction).',
      takeaway: 'Opposition = best viewing for a superior planet: opposite the Sun, up all night, closest, brightest, retrograde. Conjunction = lost in the Sun’s glare.'
    },
    {
      source: 'New · Tycho, parallax & distance units',
      type: 'mcq',
      q: 'Tycho Brahe measured no parallax for the bright “new star” of 1572. What did he conclude?',
      choices: [
        'It was far beyond the Moon, so the heavens are not perfect and unchanging as Aristotle had taught.',
        'It was in Earth’s atmosphere, like a meteor.',
        'Earth must be orbiting the Sun.',
        'His instruments were broken.'
      ],
      correct: 0,
      difficulty: 'M',
      explanation:
        'A nearby object (like the Moon) shifts measurably against the stars as the observer’s viewpoint changes during the night. Tycho’s precise instruments showed no shift for the 1572 supernova, so it had to be much farther away than the Moon — out among the stars, where Aristotle insisted nothing ever changes. A new star there meant the heavens do change.\n• "in Earth’s atmosphere, like a meteor" — anything that close would show a huge parallax.\n• "Earth must be orbiting the Sun" — Tycho never accepted a moving Earth; his conclusion was about distance, not Earth’s motion.\n• "His instruments were broken" — they were the most accurate of the pre-telescope era (≈ 1 arc minute).',
      takeaway: 'No measurable parallax → very far away. Tycho used that logic to put the 1572 supernova (and the 1577 comet) beyond the Moon, cracking the idea of unchanging heavens.'
    },
    {
      source: 'New · Tycho, parallax & distance units',
      type: 'mcq',
      q: 'A parsec is',
      choices: [
        'the time light takes to travel 1 au.',
        'the average distance between Earth and the Sun.',
        'an angle of one arc second.',
        'the distance at which 1 au spans an angle of 1 arc second — about 3.26 light-years.'
      ],
      correct: 3,
      difficulty: 'M',
      explanation:
        'The parsec (“parallax of one arcsecond”) is a distance: from 1 parsec away, the 1-au Earth–Sun separation would look 1″ wide. It equals about 3.09 × 10¹³ km, or 3.26 light-years — the natural unit for measuring star distances by parallax.\n• "the time light takes to travel 1 au" — that is about 8.3 minutes, a time, not a distance.\n• "the average distance between Earth and the Sun" — that is the astronomical unit.\n• "an angle of one arc second" — the arc second is part of the definition, but the parsec itself is a distance.',
      takeaway: 'au (1.5 × 10⁸ km) < light-year (9.46 × 10¹² km) < parsec (3.26 ly). All three are distances.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'An asteroid orbits the Sun with a semimajor axis of 2 au. About how long does it take to complete one orbit?',
      choices: ['2 years', '4 years', 'about 2.8 years', '8 years'],
      correct: 2,
      difficulty: 'M',
      explanation:
        'Kepler’s third law, P² = a³ (P in years, a in au): a³ = 2³ = 8, so P² = 8 and P = √8 ≈ 2.83 years.\n• "2 years" — assumes P = a, ignoring the powers.\n• "4 years" — that is a², which would be P = a².\n• "8 years" — that is a³, forgetting to take the square root.',
      takeaway: 'For P² = a³: cube the distance, then take the square root. Twice as far from the Sun means about 2.8 times as long a year — not twice as long.'
    },
    {
      source: 'New · Kepler’s three laws',
      type: 'mcq',
      q: 'According to Kepler’s third law, how does a planet farther from the Sun compare with one closer in?',
      choices: [
        'It has a shorter period and moves faster.',
        'It has a longer period, and it also moves more slowly along its orbit.',
        'It has the same period but a bigger orbit.',
        'It has a longer period only because its orbit is more eccentric.'
      ],
      correct: 1,
      difficulty: 'M',
      explanation:
        'P² = a³ means the period grows faster than the distance: Neptune at 30 au takes 165 years. Its orbit is only 30 times longer than Earth’s, but it takes 165 times as long, so it must also move more slowly (about 5 km/s vs Earth’s 30 km/s). Distant planets have farther to go AND go slower, because the Sun’s gravity is weaker out there.\n• "shorter period and moves faster" — the reverse.\n• "same period but a bigger orbit" — that would make P independent of a, contradicting P² = a³.\n• "longer period only because its orbit is more eccentric" — period depends on the semimajor axis, not on eccentricity.',
      takeaway: 'Farther from the Sun → longer year AND slower orbital speed. Period depends on a (average distance), not on how elliptical the orbit is.'
    },
    {
      source: 'New · Kepler’s three laws',
      type: 'mcq',
      q: 'What does an eccentricity of 0 mean for an orbit, and what is true of the planets’ eccentricities?',
      choices: [
        'e = 0 is a perfect circle; all eight planets have eccentricities below about 0.21, so their orbits are nearly circular.',
        'e = 0 is a straight line; the planets’ orbits are highly elongated.',
        'e = 0 means the Sun is at the center of a long ellipse; the planets all have e = 0.',
        'e = 0 is a parabola; planets have e above 1.'
      ],
      correct: 0,
      difficulty: 'E',
      explanation:
        'Eccentricity measures how stretched an ellipse is: 0 is a perfect circle (both foci at the center), and values approaching 1 are long, nearly flat ellipses. All eight planets have e < 0.21 (Mercury is the most eccentric; Earth is about 0.017), which is why circular orbits almost worked for Copernicus.\n• "e = 0 is a straight line…" — the opposite end of the scale; e near 1 is nearly a line.\n• "the planets all have e = 0" — none is a perfect circle; that is what Kepler discovered.\n• "e = 0 is a parabola; planets have e above 1" — e above 1 is a hyperbola, an open orbit; planets are bound on ellipses.',
      takeaway: 'Eccentricity: 0 = circle, toward 1 = elongated ellipse, ≥ 1 = open orbit. Planets are only slightly elliptical (e < 0.21); comets can be very elliptical.'
    },
    {
      source: 'New · Galileo’s telescope evidence',
      type: 'mcq',
      q: 'Galileo saw Venus go through a full set of phases, including gibbous and nearly full. Why was this strong evidence for the heliocentric model?',
      choices: [
        'It proved that Venus has an atmosphere.',
        'It showed that Venus orbits Earth more slowly than the Moon.',
        'It showed that Venus makes its own light.',
        'A gibbous or full Venus is possible only if Venus can be on the far side of the Sun from Earth — that is, if Venus orbits the Sun; Ptolemy’s model allowed only crescent and new phases.'
      ],
      correct: 3,
      difficulty: 'M',
      explanation:
        'To look nearly full, Venus must be on the far side of the Sun, with its sunlit face turned toward us. In Ptolemy’s arrangement Venus always stays between Earth and the Sun, so we could only ever see its mostly dark side (crescent or new). Galileo also saw Venus look small when gibbous and large when crescent, exactly as expected if it circles the Sun.\n• "proved that Venus has an atmosphere" — phases say nothing about an atmosphere.\n• "Venus orbits Earth more slowly than the Moon" — the observation shows Venus orbits the Sun, not Earth.\n• "Venus makes its own light" — phases are the signature of REFLECTED sunlight, the opposite.',
      takeaway: 'A full set of phases + size changing with phase = Venus orbits the Sun. That single observation ruled out Ptolemy’s geocentric arrangement.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'When does Venus look like a large, thin crescent through a telescope?',
      choices: [
        'Near superior conjunction, on the far side of the Sun',
        'At opposition',
        'Near inferior conjunction, when it is between Earth and the Sun and closest to us',
        'At greatest elongation, when it is exactly half lit'
      ],
      correct: 2,
      difficulty: 'M',
      explanation:
        'Near inferior conjunction Venus lies almost between Earth and the Sun, so its sunlit side faces mostly away from us — we see only a thin crescent. It is also at its closest, so it looks biggest (about 42″–58″ in Fig 2-10).\n• "Near superior conjunction…" — there Venus is far away, small (about 10″), and nearly full.\n• "At opposition" — Venus, an inferior planet, can never reach opposition.\n• "At greatest elongation, when it is exactly half lit" — at greatest elongation Venus does look about half lit (24″), not a thin crescent.',
      takeaway: 'For Venus, phase and size go together: crescent = close and large (inferior conjunction side); full = far and small (superior conjunction side).'
    },
    {
      source: 'New · Galileo’s telescope evidence',
      type: 'mcq',
      q: 'What did Galileo’s discovery of four moons orbiting Jupiter show?',
      choices: [
        'Jupiter is the center of the universe.',
        'Not every object in the heavens orbits Earth, and a moving planet can keep its moons.',
        'Moons can only orbit the largest planets.',
        'Earth has more than one moon.'
      ],
      correct: 1,
      difficulty: 'E',
      explanation:
        'The four “stars” Galileo saw moving back and forth beside Jupiter were moons circling Jupiter — clear proof that there was another center of motion besides Earth. It also answered a common objection to a moving Earth (that it would leave the Moon behind): Jupiter moves and keeps its moons.\n• "Jupiter is the center of the universe" — it is only the center of its own moon system.\n• "Moons can only orbit the largest planets" — the discovery says nothing like that; Earth and Mars have moons too.\n• "Earth has more than one moon" — the discovery was about Jupiter, not Earth.',
      takeaway: 'Galileo’s two big telescope arguments for heliocentrism: Jupiter’s moons (not everything orbits Earth) and Venus’s full set of phases (Venus orbits the Sun).'
    },
    {
      source: 'New · Newton’s laws, momentum & angular momentum',
      type: 'mcq',
      q: 'According to Newton’s first law, what happens to a spacecraft coasting through empty space far from any planet or star, with its engines off?',
      choices: [
        'It keeps moving in a straight line at constant speed.',
        'It gradually slows down and stops.',
        'It begins to move in a circle.',
        'It speeds up until it reaches the speed of light.'
      ],
      correct: 0,
      difficulty: 'E',
      explanation:
        'Newton’s first law (inertia): with no net force acting, an object at rest stays at rest and a moving object keeps moving in a straight line at constant speed. Nothing is needed to keep it moving — a force is needed only to change its motion.\n• "gradually slows down and stops" — Aristotle’s idea; on Earth things slow because of friction and air drag, which are forces. In empty space there’s nothing to slow it.\n• "begins to move in a circle" — curving requires a force (such as gravity) pulling it sideways.\n• "speeds up…" — speeding up is an acceleration, which requires a force.',
      takeaway: 'Forces change motion; they aren’t needed to maintain it. No net force = straight line at constant speed (or rest).'
    },
    {
      source: 'New · Newton’s laws, momentum & angular momentum',
      type: 'mcq',
      q: 'Which of the following is NOT an example of acceleration?',
      choices: [
        'A car slowing down at a red light',
        'The Moon moving around Earth at nearly constant speed',
        'A ball speeding up as it falls',
        'A train moving along a straight track at a constant 60 km/h'
      ],
      correct: 3,
      difficulty: 'M',
      explanation:
        'Acceleration is any change in velocity — and velocity includes both speed and direction. A train going straight at constant speed changes neither, so it is not accelerating (the net force on it is zero).\n• "A car slowing down" — a decrease in speed is an acceleration.\n• "The Moon moving around Earth at nearly constant speed" — its direction changes constantly, so it is always accelerating toward Earth; Earth’s gravity provides the force.\n• "A ball speeding up as it falls" — an increase in speed is an acceleration (caused by gravity).',
      takeaway: 'Speeding up, slowing down, or turning = acceleration. Anything moving in a curved orbit is accelerating, which is why an orbit needs a force (gravity).'
    },
    {
      source: 'New · Newton’s laws, momentum & angular momentum',
      type: 'mcq',
      q: 'A spinning figure skater pulls her arms and leg in close to her body and spins much faster. Why?',
      choices: [
        'Pulling her arms in adds energy from her muscles to her spin.',
        'Air resistance decreases when her arms are in.',
        'Her angular momentum is conserved, so when she pulls her mass closer to the spin axis she must spin faster.',
        'Her mass decreases when she pulls her arms in.'
      ],
      correct: 2,
      difficulty: 'M',
      explanation:
        'With no outside torque, angular momentum stays constant. Angular momentum depends on both spin rate and how far the mass is from the axis (moment of inertia). Pull the mass inward and the spin rate must go up to keep the total the same; arms back out, she slows down.\n• "adds energy from her muscles to her spin" — her muscles do some work pulling in, but the spin-up is dictated by conservation of angular momentum, not by an extra push around the axis.\n• "Air resistance decreases…" — a tiny effect that couldn’t produce a several-fold speed-up.\n• "Her mass decreases…" — mass doesn’t change when you move your arms.',
      takeaway: 'Conservation of angular momentum: smaller → faster spin. The same rule makes planets speed up near perihelion and collapsing clouds and stars spin faster.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'If the distance between two objects is doubled (with their masses unchanged), the gravitational force between them becomes',
      choices: ['half as strong.', 'one-fourth as strong.', 'twice as strong.', 'four times as strong.'],
      correct: 1,
      difficulty: 'E',
      explanation:
        'Newton’s law F = G m₁m₂/r² has the distance squared in the denominator. Doubling r multiplies r² by 2² = 4, so the force drops to ¼ of its original value.\n• "half as strong" — that would be a 1/r law; gravity is inverse-SQUARE.\n• "twice as strong" — increasing the distance weakens gravity, never strengthens it.\n• "four times as strong" — that is what happens if you HALVE the distance.',
      takeaway: 'Inverse-square law: 2× distance → ¼, 3× → ⅑, ½× → 4×. Masses enter directly: 2× one mass → 2× the force.'
    },
    {
      source: 'New · Universal gravitation & orbits',
      type: 'mcq',
      q: 'Earth and the Moon both orbit their common center of mass, the barycenter. Where is it?',
      choices: [
        'Inside Earth, about 4700 km from Earth’s center, because Earth is far more massive than the Moon',
        'Exactly halfway between Earth and the Moon',
        'At the center of the Moon',
        'At the center of the Sun'
      ],
      correct: 0,
      difficulty: 'M',
      explanation:
        'The barycenter is the balance point of the two masses, and it lies closer to the more massive body. Earth has about 81 times the Moon’s mass, so the balance point sits inside Earth, roughly 4700 km from its center (about 1700 km below the surface). It is this point that follows a smooth elliptical orbit around the Sun while Earth and the Moon wobble around it.\n• "Exactly halfway…" — that would be true only for equal masses.\n• "At the center of the Moon" — the barycenter is near the HEAVIER body, not the lighter one.\n• "At the center of the Sun" — the Sun is the focus of the barycenter’s orbit, not the Earth–Moon balance point.',
      takeaway: 'Two bodies orbit their barycenter, which is closer to the more massive one. By Newton’s 3rd law, each pulls on the other equally hard; the lighter one simply moves more.'
    },
    {
      source: 'New · Universal gravitation & orbits',
      type: 'mcq',
      q: 'Which statement about the possible orbit shapes under gravity is correct?',
      choices: [
        'All comets follow open parabolic or hyperbolic orbits and never return.',
        'Only circular orbits are stable; ellipses always decay.',
        'Hyperbolic orbits are bound, and elliptical orbits escape.',
        'Circles and ellipses are bound orbits that repeat; parabolas and hyperbolas are open orbits on which an object passes once and escapes.'
      ],
      correct: 3,
      difficulty: 'M',
      explanation:
        'The possible orbits are conic sections. Circles (ellipses with both foci together) and ellipses are bound: the object returns again and again. Parabolas and hyperbolas are open: the object swings past once and flies away forever. Halley’s Comet, on a long bound ellipse, returns about every 76 years.\n• "All comets follow open … orbits" — a common flashcard error: most comets we see repeatedly (like Halley’s) are on bound, very elongated ellipses.\n• "Only circular orbits are stable…" — every planet is on a stable ellipse.\n• "Hyperbolic orbits are bound, and elliptical orbits escape" — exactly reversed.',
      takeaway: 'Ellipse (incl. circle) = bound, periodic; parabola/hyperbola = unbound, one pass. Most returning comets are bound on long ellipses.'
    }
  ],
  finalExam: [
    {
      source: 'New · final',
      type: 'mcq',
      q: 'A newly found object takes 8 years to orbit the Sun. What is the semimajor axis of its orbit?',
      choices: ['2 au', '4 au', '8 au', '64 au'],
      correct: 1,
      difficulty: 'H',
      explanation:
        'Kepler’s third law, P² = a³: P² = 8² = 64, so a³ = 64 and a = ∛64 = 4 au. Check: 4³ = 64 = 8². ✓\n• "2 au" — that is ∛8, taking the cube root of P instead of P².\n• "8 au" — assumes a = P.\n• "64 au" — stops at P² and forgets the cube root.',
      takeaway: 'Working backward from a period: square P, then take the cube root to get a. Always check by plugging both numbers back into P² = a³.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'An astronaut with a mass of 80 kg travels from Earth to the Moon, where gravity is about one-sixth as strong. Which statement is correct?',
      choices: [
        'Her mass and weight both drop to one-sixth.',
        'Her mass drops to about 13 kg, but her weight stays the same.',
        'Her mass stays 80 kg, but her weight is about one-sixth of what it was on Earth.',
        'Both her mass and her weight stay the same.'
      ],
      correct: 2,
      difficulty: 'E',
      explanation:
        'Mass is the amount of matter in her body, which doesn’t depend on where she is. Weight is the force of a world’s gravity on that mass; the Moon’s weaker gravity pulls on her about 1/6 as hard, so a scale there reads about 1/6 of her Earth weight.\n• "mass and weight both drop" — mass doesn’t change with location.\n• "mass drops … weight stays the same" — exactly backward.\n• "Both … stay the same" — weight depends on the local gravity, so it must change.',
      takeaway: 'Mass = how much stuff (constant everywhere). Weight = gravity’s pull on that stuff (changes from world to world).'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'Earth is about 81 times more massive than the Moon. How does the gravitational force Earth exerts on the Moon compare with the force the Moon exerts on Earth?',
      choices: [
        'They are exactly equal in strength and opposite in direction.',
        'Earth’s pull on the Moon is 81 times stronger.',
        'The Moon’s pull on Earth is 81 times stronger.',
        'The Moon exerts no force on Earth.'
      ],
      correct: 0,
      difficulty: 'M',
      explanation:
        'Newton’s third law: forces come in equal and opposite pairs. In F = G m₁m₂/r² both masses appear in the same product, so each body feels the same size force. The difference is in the RESPONSE: by F = ma, the much less massive Moon accelerates far more, which is why the Moon swings around in a big orbit while Earth only wobbles around the barycenter.\n• "Earth’s pull … is 81 times stronger" — confuses force with the effect of the force.\n• "The Moon’s pull … is 81 times stronger" — no reason for that; reversed and wrong.\n• "The Moon exerts no force on Earth" — the Moon’s pull raises Earth’s ocean tides and makes Earth wobble.',
      takeaway: 'Action–reaction: the forces are always equal; the lighter body accelerates more (a = F/m). Equal forces, unequal motions.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'An astronaut floating outside the space station a few hundred kilometers above Earth feels “weightless.” What is actually happening?',
      choices: [
        'Earth’s gravity is essentially zero at that height.',
        'The astronaut is beyond the reach of Earth’s gravity because there is no air.',
        'The Sun’s gravity cancels Earth’s gravity there.',
        'Earth’s gravity is nearly as strong as on the ground; the astronaut and the station are falling toward Earth together while moving sideways so fast that they keep missing it.'
      ],
      correct: 3,
      difficulty: 'M',
      explanation:
        'A few hundred kilometers up is only a few percent farther from Earth’s center than the ground, so by the inverse-square law gravity is still about 90% as strong. An orbit is continuous free fall: the astronaut falls toward Earth, but the sideways speed (~8 km/s) carries the ground away beneath him as fast as he falls. Because he and the station fall together, nothing pushes on him — he feels weightless.\n• "gravity is essentially zero at that height" — gravity weakens only gradually with distance; it reaches all the way to the Moon and beyond.\n• "beyond the reach of Earth’s gravity because there is no air" — gravity doesn’t need air.\n• "The Sun’s gravity cancels…" — the Sun pulls on Earth and the astronaut almost equally; it doesn’t cancel Earth’s pull.',
      takeaway: 'Orbiting = falling while moving sideways fast enough to keep missing. “Weightless” means falling freely, not that gravity is gone.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'Two different models explain the same set of planetary observations equally well, but one needs far fewer assumptions. According to Occam’s razor, scientists should',
      choices: [
        'accept whichever model was proposed first.',
        'reject both models until one is proven absolutely true.',
        'prefer the simpler model, at least until new evidence favors the other.',
        'choose the model supported by the most famous scientist.'
      ],
      correct: 2,
      difficulty: 'E',
      explanation:
        'Occam’s razor says that when competing explanations fit the evidence equally well, the one with fewer assumptions is preferred. It is a guideline, not a proof — if new observations favor the more complicated model, the evidence wins. The simplicity of Copernicus’s Sun-centered system was part of its early appeal.\n• "whichever model was proposed first" — age doesn’t make an idea better (the geocentric model came first and was wrong).\n• "reject both … until one is proven absolutely true" — science never proves anything absolutely; it works with the best-supported model.\n• "the model supported by the most famous scientist" — authority isn’t evidence.',
      takeaway: 'Equal evidence → choose the simpler explanation; new evidence can always overrule that choice. Neither age nor authority decides in science.'
    }
  ]
};

