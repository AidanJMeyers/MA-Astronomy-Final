import React from 'react';
import { Callout, Table, Eq, Worked, Figure, ExamTip, Mnemonic, AnchorImage } from '../components/Visual.jsx';

// ---------------------------------------------------------------------------
// Local diagrams for Chapter 17
// ---------------------------------------------------------------------------
const AX = '#334155';
const GRID = '#e2e8f0';
const BLUE = '#2563eb';
const ROSE = '#e11d48';
const AMBER = '#d97706';

/** Points of a two-armed logarithmic spiral (trailing arms). */
function spiralArm(cx, cy, r0, b, theta0, rmax) {
  const pts = [];
  const tmax = Math.log(rmax / r0) / b;
  for (let t = 0; t <= tmax + 0.001; t += 0.12) {
    const r = r0 * Math.exp(b * t);
    const a = theta0 - t;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  return pts.join(' ');
}

function SpiralIcon({ cx, cy, bulge, b, bar }) {
  const r0 = bar ? 14 : bulge + 1;
  return (
    <g>
      {[0, Math.PI].map((t0, i) => (
        <polyline key={i} points={spiralArm(cx, cy, r0, b, t0, 32)} fill="none" stroke={BLUE} strokeWidth="2.2" strokeLinecap="round" />
      ))}
      {bar && <rect x={cx - 15} y={cy - 3} width="30" height="6" rx="3" fill="#fcd34d" stroke={AMBER} />}
      <ellipse cx={cx} cy={cy} rx={bulge} ry={bulge * 0.85} fill="#fde68a" stroke={AMBER} />
    </g>
  );
}

/** Hubble's tuning-fork diagram. */
function TuningFork({ maxWidth = 660 }) {
  const ell = [[45, 22, 22, 'E0'], [110, 22, 15, 'E3'], [175, 22, 10, 'E5'], [240, 22, 6, 'E7']];
  const spirals = [[430, 11, 0.18, 'Sa'], [520, 7, 0.32, 'Sb'], [610, 4, 0.55, 'Sc']];
  const barred = [[430, 9, 0.18, 'SBa'], [520, 6, 0.32, 'SBb'], [610, 4, 0.55, 'SBc']];
  return (
    <svg viewBox="0 0 660 300" width="100%" style={{ maxWidth }} role="img" aria-label="Hubble tuning-fork diagram: ellipticals E0 to E7 on the handle, S0 at the junction, spirals Sa to Sc on the upper prong and barred spirals SBa to SBc on the lower prong">
      <polyline points="20,150 350,150 380,70 650,70" fill="none" stroke={GRID} strokeWidth="6" strokeLinejoin="round" />
      <polyline points="350,150 380,230 650,230" fill="none" stroke={GRID} strokeWidth="6" strokeLinejoin="round" />
      {ell.map(([x, rx, ry, l]) => (
        <g key={l}>
          <ellipse cx={x} cy="150" rx={rx} ry={ry} fill="#fde68a" stroke={AMBER} />
          <text x={x} y="120" fontSize="12" textAnchor="middle" fill={AX} fontWeight="700">{l}</text>
        </g>
      ))}
      <ellipse cx="320" cy="150" rx="30" ry="6" fill="#fef3c7" stroke={AMBER} />
      <ellipse cx="320" cy="150" rx="12" ry="9" fill="#fde68a" stroke={AMBER} />
      <text x="320" y="120" fontSize="12" textAnchor="middle" fill={AX} fontWeight="700">S0</text>
      <text x="320" y="178" fontSize="10" textAnchor="middle" fill={AX}>lenticular: disk +</text>
      <text x="320" y="190" fontSize="10" textAnchor="middle" fill={AX}>bulge, NO arms</text>
      <text x="140" y="196" fontSize="11" textAnchor="middle" fill={AX} fontWeight="700">ELLIPTICALS</text>
      <text x="140" y="210" fontSize="10" textAnchor="middle" fill={AX}>E0 round → E7 most elongated</text>
      {spirals.map(([x, bu, b, l]) => (
        <g key={l}>
          <SpiralIcon cx={x} cy={70} bulge={bu} b={b} />
          <text x={x} y="24" fontSize="12" textAnchor="middle" fill={AX} fontWeight="700">{l}</text>
        </g>
      ))}
      {barred.map(([x, bu, b, l]) => (
        <g key={l}>
          <SpiralIcon cx={x} cy={230} bulge={bu} b={b} bar />
          <text x={x} y="285" fontSize="12" textAnchor="middle" fill={AX} fontWeight="700">{l}</text>
        </g>
      ))}
      <text x="520" y="140" fontSize="10.5" textAnchor="middle" fill={ROSE} fontWeight="700">a → c: bulge shrinks, arms unwind</text>
      <text x="520" y="160" fontSize="10.5" textAnchor="middle" fill={AX}>top: spirals (S) · bottom: barred spirals (SB)</text>
      <text x="520" y="175" fontSize="10" textAnchor="middle" fill="#64748b">irregulars (Irr) don’t fit on the fork</text>
    </svg>
  );
}

/** Hubble's law: recession velocity vs distance. */
function HubbleLawPlot({ maxWidth = 460 }) {
  const x0 = 60, y0 = 250, x1 = 440, y1 = 30;
  const X = (d) => x0 + (d / 400) * (x1 - x0);
  const Y = (v) => y0 - (v / 30000) * (y0 - y1);
  const ds = [20, 35, 50, 60, 75, 90, 110, 130, 150, 175, 200, 230, 260, 300, 340, 380];
  const fs = [1.1, 0.9, 1.05, 1.12, 0.93, 1.0, 1.08, 0.95, 1.03, 0.97, 1.06, 0.94, 1.02, 1.07, 0.96, 1.0];
  return (
    <svg viewBox="0 0 460 300" width="100%" style={{ maxWidth }} role="img" aria-label="Hubble's law: recession velocity rises in a straight line with distance">
      {[10000, 20000, 30000].map((v) => <line key={v} x1={x0} x2={x1} y1={Y(v)} y2={Y(v)} stroke={GRID} />)}
      <line x1={x0} y1={y0} x2={x1} y2={y0} stroke={AX} strokeWidth="1.5" />
      <line x1={x0} y1={y0} x2={x0} y2={y1} stroke={AX} strokeWidth="1.5" />
      {[0, 100, 200, 300, 400].map((d) => <text key={d} x={X(d)} y={y0 + 15} fontSize="10" textAnchor="middle" fill={AX}>{d}</text>)}
      {[0, 10000, 20000, 30000].map((v) => <text key={v} x={x0 - 6} y={Y(v) + 4} fontSize="10" textAnchor="end" fill={AX}>{v.toLocaleString('en-US')}</text>)}
      <text x={(x0 + x1) / 2} y={y0 + 34} fontSize="12" textAnchor="middle" fill={AX}>distance d (Mpc)</text>
      <text x="14" y={(y0 + y1) / 2} fontSize="12" textAnchor="middle" fill={AX} transform={`rotate(-90 14 ${(y0 + y1) / 2})`}>recession velocity v (km/s)</text>
      <line x1={X(0)} y1={Y(0)} x2={X(400)} y2={Y(28000)} stroke={ROSE} strokeWidth="2.5" />
      {ds.map((d, i) => <circle key={d} cx={X(d)} cy={Y(70 * d * fs[i])} r="3.5" fill={AX} />)}
      <line x1={X(100)} y1={y0} x2={X(100)} y2={Y(7000)} stroke={BLUE} strokeDasharray="4 3" />
      <line x1={x0} y1={Y(7000)} x2={X(100)} y2={Y(7000)} stroke={BLUE} strokeDasharray="4 3" />
      <text x={X(105)} y={Y(3500)} fontSize="10.5" fill={BLUE} fontWeight="700">100 Mpc → ≈ 7000 km/s</text>
      <text x="80" y="52" fontSize="13" fill={ROSE} fontWeight="700">v = H₀ × d</text>
      <text x="80" y="70" fontSize="10.5" fill={AX}>slope = H₀ ≈ 70 km/s/Mpc</text>
      <text x="80" y="84" fontSize="10" fill="#64748b">(the textbook’s Fig 17-34 fit: 73.5)</text>
    </svg>
  );
}

export default {
  id: 17,
  label: 'Ch 17',
  longLabel: 'Chapter 17',
  title: 'Galaxies',
  subtitle: 'Hubble classification and the tuning fork, spiral arms and density waves, clusters and superclusters, colliding galaxies, dark matter and lensing, the distance ladder and Hubble’s law',
  objective:
    'Chapter 17 moves beyond the Milky Way. It covers how Edwin Hubble sorted galaxies by shape (spirals Sa–Sc, barred spirals SBa–SBc, lenticulars S0, ellipticals E0–E7, irregulars) and summarized them in his tuning fork; what makes spiral arms; how galaxies gather into groups, clusters, superclusters and filaments around voids; what happens when galaxies collide, merge and cannibalize each other; how rotation curves, cluster motions and gravitational lensing reveal dark matter; and how standard candles and Hubble’s law (v = H₀ × d) measure the distances of galaxies. The final asks you to classify galaxies from descriptions, know who did what (Hubble), and apply the Hubble law and the Hubble flow.',
  blocks: [
    // -----------------------------------------------------------------------
    {
      id: 'spirals',
      title: 'Spiral galaxies & Hubble’s classification',
      subtitle: 'Edwin Hubble’s scheme; Sa, Sb, Sc by bulge size and arm winding; Andromeda',
      images: [
        { src: 'ch17_galaxies/ch17_s004_1.jpg', alt: 'Three face-on spiral galaxies: an Sa with a big bright bulge and tightly wound arms, an Sb with a medium bulge, and an Sc with a small bulge and loose open arms', caption: 'Slides 4–5 — Fig 17-1: face-on spirals. Sa: largest bulge, tightest arms. Sc: smallest bulge, loosest arms.' },
        { src: 'ch17_galaxies/ch17_s009_1.jpg', alt: 'Three edge-on spiral galaxies: the Sa NGC 7814 with a huge bulge, an Sb with a smaller bulge, and an Sc with a tiny bulge hidden by a dust lane', caption: 'Slides 9–10 — Fig 17-3: the same classes edge-on. NGC 7814 (Sa) is nearly all bulge; the Sc’s small bulge is hidden by dust.' }
      ],
      content: (
        <>
          <p>
            Once Edwin Hubble had proved (1920s) that the spiral “nebulae” are separate galaxies, he sorted them by shape. His{' '}
            <strong>Hubble classification</strong> uses five major types: <strong>spiral</strong> (S), <strong>barred spiral</strong> (SB),{' '}
            <strong>lenticular</strong> (S0), <strong>elliptical</strong> (E) and <strong>irregular</strong> (Irr). This block covers the
            spirals; the next blocks cover the rest and the tuning fork that ties them together.
          </p>
          <p>
            A <strong>spiral galaxy</strong> looks like the Milky Way: a flat disk of stars, gas and dust with spiral arms, a central bulge, and
            a halo. The arms look blue because they are full of hot young O and B stars and glowing H II regions; dark dust lanes run along
            them. The bulge looks yellowish because it holds older stars. Virtually all spiral arms are “trailing”: the tips point backward
            relative to the direction the galaxy spins (a <strong>trailing-arm spiral galaxy</strong>).
          </p>
          <p>
            Hubble subdivided spirals by <strong>how tightly the arms are wound</strong>; he noticed that the <strong>size of the central
            bulge</strong> goes along with it:
          </p>
          <Table
            headers={['Class', 'Central bulge', 'Spiral arms', 'Example in the slides']}
            rows={[
              ['Sa', 'Largest', 'Most tightly wound (wrapped close around the bulge)', 'NGC 7814 — edge-on, almost all bulge'],
              ['Sb', 'Medium', 'Moderately wound', 'Andromeda (M31) is an Sb'],
              ['Sc', 'Smallest', 'Least tightly wound (open, loose)', 'Edge-on Sc: bulge so small that dust hides it']
            ]}
          />
          <Callout kind="warn" title="Don’t flip the letters">
            “a” = BIG bulge + TIGHT arms. “c” = small bulge + loose arms. Going a → b → c, the bulge shrinks and the arms unwind. Whether there
            is a bar is a separate decision (S vs SB), and the same a/b/c rule applies to barred spirals.
          </Callout>
          <AnchorImage src="ch17_galaxies/ch17_s006_1.jpg" alt="The Andromeda Galaxy, a large tilted spiral, with its small companion galaxies M32 and M110 labeled" caption="Slides 6–8 — Fig 17-2: Andromeda (M31), 2.5 million ly (0.77 Mpc) away, with satellite galaxies M32 and M110. The scattered points are foreground stars in our own Galaxy." />
          <p>
            <strong>Andromeda (M31)</strong> is the nearest large spiral and the only galaxy easily visible to the naked eye from the northern
            hemisphere — a fuzzy blob in the constellation Andromeda. It is only <strong>2.5 million ly (0.77 Mpc)</strong> away and is
            gravitationally bound to the Milky Way; it covers about 5 times the area of the full Moon on the sky. Dim red giants extend half a
            million light-years from its nucleus, and Chandra has found 26 stellar-remnant black holes in it. Two satellite galaxies, M32 and
            M110, orbit it. Because it is bound to us, Andromeda is actually approaching the Milky Way rather than receding with the Hubble flow
            (last block); the two are expected to collide and merge in a few billion years.
          </p>
          <Mnemonic title="Sa vs Sc" means="Sa = largest bulge, most tightly wound arms; Sc = smallest bulge, loosest arms; Sb in between.">
            Sa: the “a” stands for “a huge ass” — the fattest bulge in the lineup, with the arms wrapped tight around it like a clingy ex who
            won’t let go. Sc: the “c” is for “can’t even see it” — a tiny bulge with the arms flopping wide open. Sb is the average Joe in the
            middle.
          </Mnemonic>
          <ExamTip>
            Quiz 15–17 #16 and #24 asked who invented the classification and the tuning fork (Edwin Hubble both times). #17 asked for a spiral
            with a large nuclear region and tightly wound arms (Sa) and #18 for a moderate bulge and moderately wound arms (Sb). Expect the
            mirror-image question too: small bulge + loose arms = Sc.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'spiral-arms',
      title: 'What makes spiral arms',
      subtitle: 'Flocculent vs grand-design spirals, the winding dilemma, spiral density waves, self-propagating star formation',
      images: [
        { src: 'ch17_galaxies/ch17_s011_1.jpg', alt: 'Left: a flocculent spiral with fuzzy, patchy arms. Right: a grand-design spiral with two sharp, well-defined arms', caption: 'Slides 11–12 — Fig 17-4: a flocculent spiral (fuzzy, poorly defined arms) and a grand-design spiral (well-defined arms).' },
        { src: 'ch17_galaxies/ch17_s013_1.jpg', alt: 'Four panels: four dots that start in a straight line orbiting at the same speed gradually wind into a tighter and tighter spiral', caption: 'Slides 13–15 — Fig 17-5: the winding dilemma. Stars moving at the same linear speed would wind a straight line into an ever-tighter spiral — not what galaxies show.' },
        { src: 'ch17_galaxies/ch17_s018_1.jpg', alt: 'Cars bunching up behind a slow vehicle on a highway, forming a compressed region that persists while individual cars pass through it', caption: 'Slides 18–20 — Fig 17-7: a compression wave in traffic, the analogy for a spiral density wave.' }
      ],
      content: (
        <>
          <p>
            Spiral arms come in two styles. <strong>Grand-design</strong> spirals have two long, sharp, well-defined arms.{' '}
            <strong>Flocculent</strong> (“fleecy”) spirals have fuzzy, patchy, broken arms. The difference suggests that at least two
            different mechanisms make spiral arms. First, though, a puzzle.
          </p>
          <p>
            <strong>The winding dilemma.</strong> Disk stars move at nearly the same linear speed at all distances (that’s the flat rotation
            curve from Ch 16). A star far out has a much bigger circle to cover at that same speed, so it takes longer to go around. Start
            with a straight line of stars (Fig 17-5a) and the inner stars race ahead while the outer ones lag: the line winds into a spiral
            that gets tighter and tighter. Galaxies have rotated dozens of times in their lives, so arms made of a fixed set of stars would
            by now be wound up like a watch spring. Such tightening is <strong>not observed</strong>. Conclusion: an arm can’t be a permanent
            group of the same stars. It must be a <em>pattern</em> that stars move through, or something that keeps being re-created.
          </p>
          <Table
            headers={['', 'Grand-design spirals', 'Flocculent spirals']}
            rows={[
              ['Look', 'Two sharp, continuous arms', 'Fuzzy, patchy, broken arm segments'],
              ['Theory', 'Spiral density wave theory', 'Self-propagating star formation'],
              ['How it works', 'A spiral-shaped wave of slightly higher density rotates rigidly around the disk. Its extra gravity compresses gas clouds that pass through, triggering star formation; new O and B stars light up the wave.', 'Star formation in one region (via supernova shock waves and stellar winds) triggers more star formation next door. Differential rotation stretches these star-forming patches into elongated arcs that look like pieces of arms.'],
              ['Why no wind-up', 'The wave pattern moves on its own; stars and gas just pass through it', 'Old patches fade and new ones keep forming']
            ]}
          />
          <p>
            <strong>The traffic-jam picture.</strong> When something slows traffic down, cars bunch up. The jam stays in place (or creeps
            slowly) while individual cars drive into it, slow down, and drive out the other side. A <strong>spiral density wave</strong> is
            the same: the wave is only a region of slightly denser matter, but that extra matter means extra gravity, which squeezes the gas
            clouds passing through. Compressed clouds collapse and form stars. The hot, massive O and B stars live only a few million years,
            so they explode before they can drift far — which is why bright blue stars and H II regions outline the arms.
          </p>
          <AnchorImage src="ch17_galaxies/ch17_s016_1.jpg" alt="Circular ripples spreading on a pond, and spiral ripples formed in rotating water" caption="Slides 16–17 — Fig 17-6: ripples in still water are circles; ripples in rotating water become spirals — as do ripples in a galaxy’s gas and dust." />
          <AnchorImage src="ch17_galaxies/ch17_s021_1.jpg" alt="Annotated photograph of a grand-design spiral galaxy with eight numbered notes about orbits, dust lanes, star formation, metal enrichment, the bulge, globular clusters and dark matter" caption="Slides 21–22 — Fig 17-8: dynamics of a grand-design spiral, summarized in eight numbered notes." />
          <p>The eight notes in Fig 17-8 are worth reading as one story:</p>
          <ul className="list-disc ml-6 space-y-1 text-sm">
            <li>All disk stars, gas and dust orbit the center in the same direction, held by the gravity of the whole galaxy.</li>
            <li>Dark dust lanes mark where the density wave piles up material; gas is compressed there, triggering star formation.</li>
            <li>O and B stars form in the dust lanes, appear fully formed a bit “downstream,” and die before traveling far.</li>
            <li>Most stars formed are faint, long-lived (≤ 1 M⊙) and drift all around the disk — the Sun has made over 20 trips.</li>
            <li>Dying stars return metal-enriched gas, so later generations (Population I, like the Sun) are metal-rich.</li>
            <li>Density waves don’t reach the center, so the bulge forms few new stars and looks yellowish (old Pop I + older Pop II).</li>
            <li>Globular clusters have no way to trigger star formation, so they hold only very old, metal-poor Pop II stars (first stars ≈ 13.6 billion years ago).</li>
            <li>A spherical dark-matter halo, invisible to every telescope, has at least 10 times the mass of all the visible matter.</li>
          </ul>
          <Mnemonic title="Density wave = traffic jam" means="A density wave is a pattern that stars and gas move through; compression in it triggers star formation, and short-lived O/B stars light up the arm.">
            A spiral density wave is a traffic jam behind a slow truck: cars (stars and gas) drive in, bunch up and drive out, but the jam
            stays. Gas gets squeezed so hard in the jam it gets knocked up — newborn O and B stars light up the arm and burn out and die before
            they can even get out of the jam.
          </Mnemonic>
          <ExamTip>
            No past quiz question in the packet hits this block, but the test bank asks: why spiral arms don’t wind up (the winding dilemma),
            what a density wave does (compresses gas → star formation), why arms are blue (short-lived O and B stars), and which theory fits
            flocculent vs grand-design arms.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'other-types',
      title: 'Barred spirals, ellipticals & irregulars',
      subtitle: 'SBa–SBc, giant and dwarf ellipticals E0–E7, Irr I and Irr II, ultradiffuse galaxies',
      images: [
        { src: 'ch17_galaxies/ch17_s023_1.jpg', alt: 'Three barred spiral galaxies: SBa with a big bulge and tight arms, SBb with medium bulge, SBc with small bulge and loose arms; arms begin at the ends of a central bar', caption: 'Slides 23–24 — Fig 17-9: barred spirals SBa, SBb, SBc. Arms start at the ends of a bar through the bulge.' },
        { src: 'ch17_galaxies/ch17_s029_1.jpg', alt: 'Three smooth elliptical galaxies ranging from nearly round to elongated', caption: 'Slides 29–30 — Fig 17-12: ellipticals are classified by how round they look: E0 round, E7 very elongated.' },
        { src: 'ch17_galaxies/ch17_s031_1.jpg', alt: 'The Large Magellanic Cloud with the pink Tarantula Nebula, and the small irregular galaxy NGC 4485 next to the distorted spiral NGC 4490', caption: 'Slides 31–32 — Fig 17-13: irregular galaxies. The LMC (Irr I) with the Tarantula Nebula, and NGC 4485 (Irr II) interacting with NGC 4490.' }
      ],
      content: (
        <>
          <p>
            <strong>Barred spirals (SB).</strong> In a <strong>barred spiral galaxy</strong> a straight bar of stars and gas runs through the
            nuclear bulge, and the spiral arms begin at the <em>ends of the bar</em>. They are sub-classified exactly like ordinary spirals:
            SBa (largest bulge, tightest arms), SBb (medium), SBc (smallest bulge, loosest arms). The Milky Way is a barred spiral.
          </p>
          <p>
            <strong>Ellipticals (E).</strong> An <strong>elliptical galaxy</strong> is a smooth, featureless ball or oval of stars with no
            disk and no spiral arms. Hubble classified ellipticals by how round they <em>appear</em>: <strong>E0</strong> is round,{' '}
            <strong>E7</strong> is very elongated (the number is 10 × (1 − short axis ÷ long axis)). Ellipticals contain much less interstellar
            gas and dust than spirals, so little star formation occurs; their stars are old (Population II and old Population I), giving them
            a yellow-red color, and they swarm in randomly oriented orbits rather than in a rotating disk.
          </p>
          <Callout kind="warn" title="E-numbers describe what we see, not the true shape">
            A galaxy shaped like a football looks perfectly round (E0) if we happen to view it end-on. So an E0 could be truly spherical or an
            elongated galaxy seen along its long axis. Hubble classes are based on apparent shape.
          </Callout>
          <p>
            Ellipticals span the widest range of any type, from the smallest galaxies to the largest:
          </p>
          <AnchorImage src="ch17_galaxies/ch17_s025_1.jpg" alt="The center of the Virgo cluster dominated by two large elliptical galaxies, M84 and M86, among many smaller galaxies" caption="Slides 25–26 — Fig 17-10: the center of the Virgo cluster (> 2000 galaxies, ≈ 54 million ly away). The two largest galaxies are the giant ellipticals M84 and M86." />
          <AnchorImage src="ch17_galaxies/ch17_s027_1.jpg" alt="The faint, sparse dwarf elliptical galaxy Leo I, so thin you can see background objects through it" caption="Slides 27–28 — Fig 17-11: Leo I, an E4 dwarf elliptical satellite of the Milky Way — 600,000 ly away, only 3000 ly across and see-through." />
          <p>
            <strong>Giant ellipticals</strong> like M84 and M86 sit near the centers of rich clusters and can reach 10¹³ M⊙ — the most
            massive galaxies known. <strong>Dwarf ellipticals</strong> like Leo I are tiny and sparse. At the extremes are{' '}
            <strong>ultracompact dwarf galaxies</strong> (very small, extremely dense galaxies, between a globular cluster and a dwarf galaxy in
            size) and <strong>ultradiffuse galaxies</strong> (as wide as a big galaxy but with so few stars they are barely visible).
          </p>
          <AnchorImage src="ch17_galaxies/ch17_s033_1.jpg" alt="Field of galaxies in the Coma cluster with an inset highlighting the very faint, diffuse galaxy Dragonfly 44" caption="Slides 33–34 — Fig 17-14: the ultradiffuse galaxy Dragonfly 44 in the Coma cluster, much dimmer than its neighbors; its stars’ motions suggest it is mostly dark matter." />
          <p>
            <strong>Irregulars (Irr).</strong> An <strong>irregular galaxy</strong> has no definite shape. Irregulars are rich in gas and dust
            and are actively forming stars (mostly Population I). <strong>Irr I</strong> galaxies still show some structure and resolve into
            stars and H II regions — like the <strong>Large Magellanic Cloud</strong>, 179,000 ly away and 62,000 ly across, spanning 22° of
            our sky. It holds the Tarantula Nebula (30 Doradus), 800 ly wide and 5 million M⊙, the most massive H II region known.{' '}
            <strong>Irr II</strong> galaxies are chaotic and disrupted, often by interactions — like NGC 4485 tangled with the distorted Sc
            galaxy NGC 4490, or the starburst M82.
          </p>
          <Table
            headers={['Type', 'Shape', 'Gas & dust', 'Star formation', 'Stars']}
            rows={[
              ['Spiral (Sa–Sc)', 'Disk + bulge + arms', 'Plenty, in disk', 'Active in the arms', 'Young Pop I in disk; Pop II in halo'],
              ['Barred spiral (SBa–SBc)', 'Same, with a bar; arms start at bar ends', 'Plenty', 'Active in arms', 'Same as spirals'],
              ['Lenticular (S0)', 'Disk + bulge, no arms', 'Little', 'Little', 'Mostly old'],
              ['Elliptical (E0–E7)', 'Smooth ball/oval, no disk', 'Very little', 'Little or none', 'Old Pop II + old Pop I'],
              ['Irregular (Irr I, Irr II)', 'No definite shape', 'Rich', 'Active', 'Mostly Pop I']
            ]}
          />
          <Mnemonic title="E0 to E7" means="Elliptical number = how flattened it looks: E0 round, E7 most elongated.">
            The E-number is how squashed the ass is: E0 is a perfectly round bubble butt (zero flattening). E7 has been sitting on a park
            bench for seven hours straight — flattened as far as it goes. Bigger number, flatter cheeks.
          </Mnemonic>
          <Mnemonic title="SB = spiral with a Bar" means="Barred spiral: a bar through the bulge, arms start at the bar’s ends; a/b/c same rule as spirals.">
            SB = Spiral with a Boner — a stiff bar jammed straight through the bulge, with the arms hanging off the two ends of it. SBa is still
            the fat-bulged, tightly wrapped one; SBc the small-bulged, loosey-goosey one.
          </Mnemonic>
          <ExamTip>
            Quiz 15–17 #19 asked what a barred spiral is (bar through the nuclear bulge, arms starting from its ends) and #20 asked for a big
            bulge + tight arms + bar (SBa). #21 and #22 asked for the round (E0) and very elongated (E7) smooth galaxies. Variants: which type
            has little gas and star formation (elliptical), which is gas-rich and shapeless (irregular), what the LMC is (irregular).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'tuning-fork',
      title: 'Hubble’s tuning fork & the properties of galaxy types',
      subtitle: 'Ellipticals on the handle, S0 at the junction, spirals and barred spirals on the prongs; masses, sizes, populations',
      images: [
        { src: 'ch17_galaxies/ch17_s035_1.jpg', alt: 'Hubble’s tuning-fork diagram with photographs: ellipticals E0 to E7 along the handle, S0 at the fork, normal spirals Sa to Sc on one prong and barred spirals SBa to SBc on the other', caption: 'Slides 35–36 — Fig 17-15: Hubble’s tuning-fork diagram. S0 (lenticular) galaxies sit between ellipticals and spirals.' }
      ],
      content: (
        <>
          <p>
            Hubble summarized his scheme in the <strong>tuning-fork diagram</strong>. The handle holds the ellipticals, from round E0 to
            elongated E7. At the junction sits the <strong>lenticular</strong> (S0, or SB0 if barred) galaxy, an intermediate type: it has a
            disk and a bulge like a spiral but <strong>no spiral arms</strong> and little gas, giving it a smooth light distribution like an
            elliptical. The fork then splits into two prongs: ordinary spirals Sa → Sb → Sc and barred spirals SBa → SBb → SBc. Irregular
            galaxies don’t fit anywhere on the fork.
          </p>
          <Figure caption="Hubble’s tuning fork. Along each prong the bulge shrinks and the arms open up from a to c.">
            <TuningFork />
          </Figure>
          <Callout kind="info" title="A classification, not a life story">
            Hubble once wondered whether galaxies evolve along the fork, and astronomers still call ellipticals “early” and spirals “late”
            types. But the fork is only a way of sorting shapes. Galaxies do change — mainly through collisions and mergers (later block) —
            but not by sliding along the fork.
          </Callout>
          <p>
            <strong>Table 17-1 — Some properties of galaxies</strong> (the numbers the test bank uses):
          </p>
          <Table
            headers={['', 'Spiral (S) & barred spiral (SB)', 'Elliptical (E)', 'Irregular (Irr)']}
            rows={[
              ['Mass (M⊙)', '10⁹ to 4 × 10¹¹', '10⁷ to 10¹³', '10⁸ to 3 × 10¹⁰'],
              ['Luminosity (L⊙)', '10⁸ to 2 × 10¹⁰', '3 × 10⁵ to 10¹¹', '10⁷ to 10⁹'],
              ['Diameter (ly)', '1.6 × 10⁴ to 8 × 10⁵', '3 × 10³ to 6.5 × 10⁵', '3 × 10³ to 3 × 10⁴'],
              ['Stellar populations', 'Disk: young Pop I; central bulge & halo: Pop II and old Pop I', 'Pop II and old Pop I', 'Mostly Pop I'],
              ['% of observed galaxies', '77%', '20%', '3%']
            ]}
          />
          <p>
            Three patterns to take away. (1) Ellipticals have the <em>widest</em> range: both the faintest dwarfs and the most massive giants
            are ellipticals. (2) Spirals are the most common type <em>among the galaxies we can see well</em> (77%); small, faint dwarf
            ellipticals and irregulars are actually very numerous but hard to spot at large distances. (3) Stellar population follows gas: where
            there is gas and dust (spiral disks, irregulars) there are young Population I stars; where gas is gone (ellipticals, halos, S0s) the
            stars are old.
          </p>
          <Mnemonic title="S0 = Spiral, zero arms" means="Lenticular (S0): disk + bulge, NO spiral arms, little gas; it sits at the junction of the tuning fork.">
            S0 means “Spiral with zero arms”: picture a guy with a big beer belly (bulge), a flat body (disk) and no arms at all — zero action,
            hardly any gas, no new stars. He stands right where the fork splits, too lazy to commit to being a spiral or an elliptical.
          </Mnemonic>
          <ExamTip>
            Quiz 15–17 #23 asked for the S0 description (disk and central bulge with smooth light and no spiral arms) and #24 asked who drew
            the tuning fork (Hubble). Expect: which type doesn’t fit the fork (irregulars), which type is most commonly observed (spirals,
            77%), which has the widest mass range / most massive members (ellipticals).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'clusters',
      title: 'Clusters, superclusters & the Local Group',
      subtitle: 'Rich vs poor and regular vs irregular clusters, the Local Group, hot cluster gas, filaments and voids',
      images: [
        { src: 'ch17_galaxies/ch17_s046_1.jpg', alt: 'Map of the Local Group showing the Milky Way and Andromeda (M31) with their satellites, M33 and many dwarf galaxies, with a 1-million-light-year scale bar', caption: 'Slides 46–48 — Fig 17-20: the Local Group, ≈ 50 galaxies dominated by the Milky Way and Andromeda, each with about a dozen satellites.' },
        { src: 'ch17_galaxies/ch17_s051_1.jpg', alt: 'Optical image of the Coma cluster’s many galaxies and a Chandra X-ray image of a glowing cloud of hot gas across its center', caption: 'Slides 51–52 — Fig 17-22: the Coma cluster — rich and regular, thousands of galaxies, 300 million ly away; its 100-million-K gas glows in X-rays.' },
        { src: 'ch17_galaxies/ch17_s042_1.jpg', alt: 'Two fan-shaped wedges of the 2dF redshift survey showing galaxies arranged in filaments and walls around empty voids', caption: 'Slides 42–43 — Fig 17-18: 62,559 galaxies out to 3.25 billion ly. Galaxies lie in thin sheets and filaments around huge voids.' }
      ],
      content: (
        <>
          <p>
            Galaxies are not scattered randomly. Most belong to groups or <strong>clusters of galaxies</strong>, held together by gravity
            (mostly dark matter’s). Clusters are described with two pairs of words:
          </p>
          <Table
            headers={['Term', 'Meaning', 'Typical members', 'Example']}
            rows={[
              ['Rich cluster', 'At least a thousand galaxies', '—', 'Virgo (> 2000), Coma (thousands)'],
              ['Poor cluster', 'A few dozen up to a thousand galaxies', '—', 'Local Group (≈ 50)'],
              ['Regular cluster', 'Nearly spherical, with a central concentration of galaxies', 'Mostly ellipticals and lenticulars (S0); giant ellipticals at the center; X-ray-emitting hot gas', 'Coma'],
              ['Irregular cluster', 'Lopsided, asymmetric distribution', 'More spirals and irregulars', 'Local Group, Virgo']
            ]}
          />
          <AnchorImage src="ch17_galaxies/ch17_s038_1.jpg" alt="The Hercules cluster: many elliptical and spiral galaxies scattered across the field" caption="Slides 38–39 — Fig 17-16: the Hercules cluster, ≈ 650 million ly away, with both elliptical and spiral galaxies." />
          <p>
            <strong>The Local Group.</strong> The Milky Way belongs to a poor, irregular cluster of about 50 galaxies called the{' '}
            <strong>Local Group</strong>. The Milky Way and Andromeda are the largest and most massive members; each is surrounded by about a
            dozen satellite galaxies (ours include the Large and Small Magellanic Clouds, Leo I and the Canis Major Dwarf — our nearest known
            neighbor; Andromeda’s include M32 and M110). The third spiral, M33, is smaller. The rest are dwarfs, and more keep turning up: the
            faint Antlia dwarf, with only about a million stars, was first detected in 1997.
          </p>
          <AnchorImage src="ch17_galaxies/ch17_s049_1.jpg" alt="Hubble image of the sparse Antlia dwarf galaxy, a faint smattering of stars with background galaxies visible" caption="Slides 49–50 — Fig 17-21: Antlia, a Local Group dwarf ≈ 3 million ly away with only ≈ 1 million stars, found in 1997." />
          <p>
            <strong>Rich clusters and their hot gas.</strong> The Coma cluster (≈ 300 million ly) is rich and regular, with thousands of
            galaxies, mostly ellipticals and S0s. Chandra shows its central 1.5 million ly filled with <strong>intergalactic gas</strong> at
            about <strong>100 million K</strong> — hot enough to glow in X-rays. That gas holds more mass than all the cluster’s stars, and the
            cluster still needs far more mass (dark matter) to hold the gas and the fast-moving galaxies together. Giant ellipticals are often
            found near the centers of rich clusters, where they grow by swallowing other galaxies (next block).
          </p>
          <p>
            <strong>Superclusters, filaments, walls and voids.</strong> Clusters gather into <strong>superclusters</strong> (clusters of
            clusters; ours is the Local Supercluster, which includes Virgo). On the largest scales, galaxy maps (Fig 17-18) and computer
            simulations (Fig 17-19) show a cosmic web: <strong>filaments</strong> and flatter <strong>walls</strong> of galaxies surround
            enormous, nearly empty <strong>voids</strong>. Clusters and superclusters sit where filaments meet.
          </p>
          <AnchorImage src="ch17_galaxies/ch17_s040_1.jpg" alt="Map of superclusters within 500 million light-years of Earth with voids and walls labeled" caption="Slides 40–41 — Fig 17-17: superclusters within 500 million ly, with voids (nearly empty regions) and walls (flat sheets of galaxies) labeled." />
          <AnchorImage src="ch17_galaxies/ch17_s044_1.jpg" alt="Computer simulation of a web of bright filaments of galaxies meeting at bright knots, with dark voids between them" caption="Slides 44–45 — Fig 17-19: simulation of a region 1.2 billion ly across. Clusters and superclusters form where filaments meet; dark regions are voids." />
          <Table
            headers={['Scale', 'Structure', 'Example']}
            rows={[
              ['≈ 100,000 ly', 'Galaxy', 'Milky Way'],
              ['≈ few million ly', 'Group / poor cluster', 'Local Group (≈ 50 galaxies)'],
              ['≈ 10 million ly', 'Rich cluster', 'Virgo (> 2000 galaxies, 54 Mly away), Coma'],
              ['≈ 100 million ly +', 'Supercluster', 'Local Supercluster'],
              ['Hundreds of millions of ly', 'Filaments & walls around voids', 'The cosmic web of Fig 17-18/17-19']
            ]}
          />
          <Mnemonic title="The Local Group swingers’ club" means="Local Group = poor, irregular cluster of ≈ 50 galaxies; Milky Way and Andromeda are the two biggest, each with about a dozen satellites.">
            The Local Group is a small-town swingers’ club: about 50 members, poor and irregular (lopsided), run by two big players — the Milky
            Way and Andromeda — each with a dozen little satellite hangers-on. Andromeda is already heading over for a merger in a few billion
            years.
          </Mnemonic>
          <Mnemonic title="Rich vs poor, regular vs irregular" means="Rich ≥ 1000 galaxies; regular = round and centrally concentrated, mostly E and S0, X-ray gas; irregular = lopsided with more spirals.">
            Rich regular clusters are the fancy, perfectly round orgy with a thousand-plus guests — mostly old elliptical and S0 swingers, a
            giant elliptical hogging the middle, and the room so hot (100 million K) it glows in X-rays. Poor irregular clusters are a sad,
            lopsided house party of a few dozen, mostly spirals and irregulars.
          </Mnemonic>
          <ExamTip>
            Quiz 15–17 #25 asked what the Local Group is (the cluster of galaxies containing the Milky Way — not our spiral arm, not the
            solar system, not a star cluster). Variants: its size (≈ 50 galaxies), its largest members (Milky Way and Andromeda), what kind of
            cluster it is (poor, irregular), what emits X-rays in rich clusters (hot intergalactic gas), and what voids and filaments are.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'collisions',
      title: 'Colliding, merging & cannibal galaxies',
      subtitle: 'Tidal tails, starbursts, ring galaxies, mergers with twin black holes, galactic cannibalism',
      images: [
        { src: 'ch17_galaxies/ch17_s062_1.jpg', alt: 'The colliding galaxies NGC 4676, the Mice, with long tails of stars and blue star-forming regions', caption: 'Slides 62–63 — Fig 17-26a: “the Mice” (NGC 4676), 300 million ly away — long tidal tails and a firestorm of new star formation; they will merge.' },
        { src: 'ch17_galaxies/ch17_s066_1.jpg', alt: 'The merging galaxy NGC 6240 with a blue-green starburst and an X-ray inset showing two black holes, and NGC 3393 with its two close black holes', caption: 'Slides 66–68 — Fig 17-27: mergers. NGC 6240 (two spirals merging, two supermassive black holes) and NGC 3393 (black holes only 490 ly apart).' },
        { src: 'ch17_galaxies/ch17_s069_1.jpg', alt: 'Computer simulation frames of a small galaxy being torn apart and absorbed by a larger disk galaxy, which develops spiral arms', caption: 'Slides 69–70 — Fig 17-28: simulated galactic cannibalism. The big disk galaxy eats the small one and develops spiral arms from the interaction.' }
      ],
      content: (
        <>
          <p>
            Compared with their sizes, galaxies in groups and clusters are close together — typically only a few to a few dozen galaxy
            diameters apart (stars are tens of millions of star diameters apart). So galaxies collide fairly often over billions of years, and
            collisions reshape them.
          </p>
          <p>
            <strong>What actually collides.</strong> When two galaxies collide, their <strong>stars initially pass each other</strong> —
            the gaps between stars are so huge that direct hits are almost unheard of. But interstellar <strong>gas and dust clouds</strong>{' '}
            fill large volumes, so they <strong>collide violently</strong>. The gas is either stripped out of the galaxies or compressed,
            triggering prolific star formation. Meanwhile the galaxies’ gravity (tidal forces) can fling long streams of stars and gas into
            “tails” and cast stars out into intergalactic space.
          </p>
          <AnchorImage src="ch17_galaxies/ch17_s064_1.jpg" alt="The interacting spirals NGC 2207 and IC 2163, tidally distorted by each other" caption="Slides 64–65 — Fig 17-26b: NGC 2207 and IC 2163 tidally distorting each other; their last close pass was 40 million years ago and they should eventually coalesce." />
          <p>
            <strong>Starburst galaxies.</strong> A <strong>starburst galaxy</strong> is forming stars at a furious rate, usually because an
            interaction compressed its gas. The chapter opener, <strong>M82</strong>, shows a frenzy of star formation in its center and jets of
            gas blasting out perpendicular to its disk — both triggered by a close passage near its neighbor <strong>M81</strong>. M82 belongs
            to the M81 group (about a dozen galaxies), and radio images show streamers of hydrogen gas connecting the galaxies, the wreckage of
            their encounters.
          </p>
          <AnchorImage src="ch17_galaxies/ch17_s001_1.jpg" alt="Composite image of the starburst galaxy M82 with red gas jets streaming out above and below its disk" caption="Slide 1 — chapter opener: starburst galaxy M82 (X-ray, visible and infrared). Its starburst and gas jets were set off by a passage near M81." />
          <AnchorImage src="ch17_galaxies/ch17_s059_1.jpg" alt="Visible-light image of M81, M82 and NGC 3077, and a radio image showing hydrogen streamers connecting them" caption="Slides 59–61 — Fig 17-25: the M81 group in visible light and in a VLA radio image showing hydrogen streamers linking the galaxies." />
          <AnchorImage src="ch17_galaxies/ch17_s057_1.jpg" alt="Spiral galaxy NGC 1512 with an inset showing a bright ring of star formation around its core" caption="Slides 57–58 — Fig 17-24: starburst galaxy NGC 1512 (30 Mly away, 70,000 ly across) with a 2400-ly ring of vigorous star formation, likely triggered by its companion NGC 1510." />
          <p>
            <strong>Ring galaxies.</strong> The Cartwheel Galaxy (500 million ly away) has a ring of bright blue stars. A smaller galaxy
            probably plunged straight through its middle, sending out a circular density wave — like the ripple from a rock thrown in a pond —
            that triggered a ring of star formation. Even Andromeda shows an infrared ring of hot dust, probably from a similar passage.
          </p>
          <AnchorImage src="ch17_galaxies/ch17_s053_1.jpg" alt="The Cartwheel Galaxy, a ring of blue stars around a central nucleus, with a smaller galaxy nearby" caption="Slides 53–54 — Fig 17-23a: the Cartwheel, a ring made when a smaller galaxy passed through the larger one’s center." />
          <AnchorImage src="ch17_galaxies/ch17_s055_1.jpg" alt="Infrared image of the Andromeda Galaxy showing a ring of warm dust" caption="Slides 55–56 — Fig 17-23b: Andromeda in infrared — a disturbed ring of hot dust from past galaxy encounters." />
          <p>
            <strong>Mergers vs cannibalism.</strong> In a <strong>galactic merger</strong>, two galaxies of comparable size combine into one.
            NGC 6240 is two spirals in the act of merging, with a huge burst of star formation and two supermassive black holes (one from each
            galaxy) that should merge within a few hundred million years. Mergers scramble the stars’ orderly disk orbits and use up gas in
            starbursts — one way to make an elliptical out of spirals. In <strong>galactic cannibalism</strong>, a large galaxy tidally pulls
            apart and absorbs a much smaller one. Giant ellipticals at the centers of rich clusters grow this way, and the Milky Way is doing
            it to the Canis Major Dwarf right now (Ch 16).
          </p>
          <Callout kind="warn" title="Collisions don’t mean stars smashing">
            In galaxy collisions, essentially no stars collide with other stars. It’s the gas and dust that collide — giving starbursts or
            gas stripping — plus gravity reshaping the orbits.
          </Callout>
          <Mnemonic title="Galaxy collisions" means="Stars pass each other; gas and dust collide (stripped or compressed → starbursts); tides fling out tails of stars.">
            A galaxy collision is two crowds of strangers walking straight through each other at a festival: nobody actually bumps into
            anybody (the stars), but everyone’s clouds of weed smoke (gas and dust) slam together, get compressed, and boom — a starburst baby
            boom nine months later. The clothes flung all over the place are the tidal tails.
          </Mnemonic>
          <Mnemonic title="Merger vs cannibalism" means="Merger = comparable galaxies combine; cannibalism = a big galaxy swallows a small one.">
            Merger: two equals hook up and become one (and their two black holes eventually do too). Cannibalism: a big galaxy swallows a
            little one whole — the Milky Way is a swallower (Canis Major Dwarf).
          </Mnemonic>
          <ExamTip>
            No past-quiz question here, but the key ideas are bankable: during collisions stars pass each other while gas collides; starbursts
            are triggered by interactions (M82–M81); ring galaxies come from a galaxy passing through another’s center; merger (equals) vs
            cannibalism (big eats small).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'dark-matter-lensing',
      title: 'Dark matter in galaxies & clusters',
      subtitle: 'Flat rotation curves, too-fast cluster galaxies, gravitational lensing, the Bullet Cluster, Abell 1689',
      images: [
        { src: 'ch17_galaxies/ch17_s071_1.jpg', alt: 'Graph of orbital speed versus distance from the center for four spiral galaxies; all the curves rise and then stay flat', caption: 'Slide 71 — Fig 17-29: rotation curves of four spirals stay flat far from their centers → extended dark-matter halos.' },
        { src: 'ch17_galaxies/ch17_s072_1.jpg', alt: 'Diagram of light from a distant galaxy bending around an intervening galaxy so that the distant galaxy appears in several places', caption: 'Slides 72–73 — Fig 17-30a: how a gravitational lens works — the foreground galaxy’s (and its dark matter’s) gravity bends light from a more distant galaxy.' },
        { src: 'ch17_galaxies/ch17_s078_1.jpg', alt: 'The Bullet Cluster: pink-red hot X-ray gas lies between two blue regions of mass mapped by gravitational lensing', caption: 'Slides 78–79 — Fig 17-30d: a cluster of > 1000 galaxies (the “Bullet Cluster”). Red = hot gas (X-rays); blue = dark matter (from lensing). They are in different places.' }
      ],
      content: (
        <>
          <p>
            Chapter 16 showed that the Milky Way’s flat rotation curve requires dark matter. Chapter 17 shows the same thing everywhere we
            look — almost every galaxy, and every cluster, is held together with the aid of dark matter.
          </p>
          <p>
            <strong>1. Rotation curves of other spirals.</strong> If most of each galaxy’s mass were concentrated near its center (where the
            light is), orbital speeds would fall off at large distances. Instead, the rotation curves of these and many other spirals stay{' '}
            <strong>flat</strong> (Fig 17-29) — so each galaxy sits inside an extended halo of dark matter.
          </p>
          <p>
            <strong>2. Clusters.</strong> No cluster of galaxies has enough <em>observable</em> mass to account for how fast its galaxies are
            moving. At those speeds the galaxies — and the 100-million-K X-ray gas — would have escaped long ago. A large amount of dark matter
            must lie <em>between</em> the galaxies.
          </p>
          <p>
            <strong>3. Gravitational lensing.</strong> Mass bends the path of light (general relativity). When a massive galaxy or cluster lies
            between us and a more distant galaxy or quasar, it acts like a lens: the distant object can appear as an arc, a complete ring, or
            two or more separate images, and it may be magnified. Because <em>all</em> mass bends light — visible or dark — the amount of
            bending measures the lens’s total mass and lets astronomers map where the dark matter is.
          </p>
          <AnchorImage src="ch17_galaxies/ch17_s074_1.jpg" alt="Three lensing examples: a blue ring around a red elliptical, a pair of blue images on either side of a red galaxy, and a blue arc below a group of four galaxies" caption="Slides 74–75 — Fig 17-30b: lensing makes a ring, a matched pair of images, and an arc." />
          <AnchorImage src="ch17_galaxies/ch17_s076_1.jpg" alt="A galaxy cluster with stretched arcs of a lensed background galaxy and multiple images of a lensed quasar" caption="Slides 76–77 — Fig 17-30c: a cluster lensing both a distant galaxy and a distant quasar." />
          <p>
            <strong>4. The Bullet Cluster.</strong> Fig 17-30d shows two clusters that collided. Most of the ordinary matter in a cluster is the
            hot gas (red, seen in X-rays). In the collision the gas clouds slammed into each other and slowed down, like gas in colliding
            galaxies. The dark matter (blue, mapped by lensing) — along with the galaxies — passed right through and kept going. So most of the
            mass is now in a different place from most of the ordinary matter. This is strong evidence that dark matter is real, is not
            ordinary gas, and interacts (almost) only through gravity.
          </p>
          <AnchorImage src="ch17_galaxies/ch17_s080_1.jpg" alt="Illustration of two clusters colliding: their hot gas clouds collide and lag behind while the dark matter moves ahead" caption="Slides 80–81 — Fig 17-30e: the proposed mechanism — colliding gas is slowed; dark matter passes through." />
          <AnchorImage src="ch17_galaxies/ch17_s082_1.jpg" alt="Lensing map revealing a filament of dark matter bridging two clusters of galaxies" caption="Slides 82–83 — Fig 17-30f: lensing reveals a filament of dark matter between two clusters — the cosmic web is mostly dark matter." />
          <AnchorImage src="ch17_galaxies/ch17_s084_1.jpg" alt="The cluster Abell 1689 with many curved, lensed background galaxy images and violet hot gas" caption="Slide 84 — Fig 17-31: Abell 1689 (2.3 billion ly) — intergalactic globular clusters, 100-million-degree gas (violet) and curved lensed images." />
          <Table
            headers={['Evidence', 'What is observed', 'Why it means dark matter']}
            rows={[
              ['Rotation curves', 'Flat out to large radii in spirals (and the Milky Way)', 'Enclosed mass keeps growing beyond the visible galaxy'],
              ['Cluster galaxy motions', 'Galaxies move too fast for the visible mass', 'Extra gravity needed to keep clusters bound'],
              ['Hot cluster gas', '10⁸-K gas stays in the cluster', 'Visible mass can’t hold gas that hot'],
              ['Gravitational lensing', 'Arcs, rings, multiple images; bending too strong for visible mass', 'Lensing measures total mass directly'],
              ['Bullet Cluster', 'Lensing mass separated from X-ray gas', 'Most mass is not ordinary gas; it passes through collisions']
            ]}
          />
          <Mnemonic title="Gravitational lensing" means="Mass (mostly dark matter) bends light from more distant objects into arcs, rings and multiple images; the bending measures total mass.">
            Gravitational lensing is the universe’s beer goggles: a fat cluster in front bends the light so hard that the galaxy behind it gets
            stretched into arcs, rings and double images. And most of the bending is done by the gut you can’t see — dark matter.
          </Mnemonic>
          <ExamTip>
            The past quiz covered dark matter in Ch 16 (#14, #15). For Ch 17 expect: what flat rotation curves of other galaxies imply (dark
            halos), why clusters must contain dark matter (galaxies too fast), what gravitational lensing is and what it measures (total mass).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'distances-hubble',
      title: 'Measuring distances & Hubble’s law',
      subtitle: 'Standard candles and the distance ladder, Tully–Fisher, redshifts, v = H₀ × d, the Hubble flow, the expanding universe',
      images: [
        { src: 'ch17_galaxies/ch17_s088_1.jpg', alt: 'Distance-ladder chart on a logarithmic scale from 1 pc to 1000 Mpc with colored bars showing the ranges of parallax, spectroscopic parallax, RR Lyrae, Cepheids, Tully–Fisher and Type Ia supernovae', caption: 'Slides 88–89 — Fig 17-33: the distance ladder. Each method works over a limited range; the brightest standard candles reach farthest.' },
        { src: 'ch17_galaxies/ch17_s085_1.jpg', alt: 'Five elliptical galaxies, each fainter than the last, with spectra showing the calcium H and K lines shifted farther to the red: 1,200, 15,000, 22,000, 39,000 and 61,000 km/s', caption: 'Slides 85–87 — Fig 17-32: fainter (more distant) galaxies have larger redshifts of the calcium H and K lines — from 1200 km/s (Virgo) to 61,000 km/s (Hydra).' },
        { src: 'ch17_galaxies/ch17_s092_1.jpg', alt: 'Graph of recession velocity versus distance in megaparsecs for many galaxies, with a straight best-fit line labeled H0 = 73.5 km/s/Mpc', caption: 'Slide 92 — Fig 17-34: the Hubble law — a straight-line fit of velocity vs distance (fit: H₀ = 73.5 km/s/Mpc).' }
      ],
      content: (
        <>
          <p>
            <strong>Standard candles.</strong> To measure distances to galaxies astronomers use <strong>standard candles</strong>: objects
            whose luminosity can be known without knowing their distance. Compare the known luminosity with the observed apparent brightness and
            the inverse-square law gives the distance. The slides list Cepheid variables, the brightest supergiants, globular clusters, H II
            regions, supernovae and the Tully–Fisher relation. Each works over a limited range, so they form a <strong>distance ladder</strong>:
            each rung is calibrated with the rung below it.
          </p>
          <Table
            headers={['Method (Fig 17-33)', 'Range', 'How it works']}
            rows={[
              ['Parallax (Gaia)', 'Out to ≈ 150 pc', 'Geometry: a star’s apparent shift as Earth orbits the Sun'],
              ['Spectroscopic parallax', '40 pc to 10 kpc', 'Spectrum → place on H-R diagram → luminosity'],
              ['RR Lyrae variables (Pop II)', '5 to 800 kpc', 'All ≈ 100 L⊙ — globular clusters, nearby galaxies'],
              ['Cepheid variables (Pop I)', '1 kpc to 50 Mpc', 'Period–luminosity relation (Ch 16)'],
              ['Tully–Fisher relation', '700 kpc to 150 Mpc', 'A spiral’s rotation speed (width of its 21-cm line) → its luminosity'],
              ['Type Ia supernovae', '1 to over 1000 Mpc', 'All peak at nearly the same enormous luminosity (Ch 14)'],
              ['Hubble’s law', 'The most remote galaxies', 'Measure redshift → velocity → distance = v / H₀']
            ]}
          />
          <p>
            The <strong>Tully–Fisher relation</strong> deserves a sentence: a spiral that rotates faster must be more massive, so it has more
            stars and is more luminous. Measure the rotation speed (from how broad its 21-cm line is), read off the luminosity, compare with
            the apparent brightness → distance. <strong>Type Ia supernovae</strong> (a white dwarf pushed past 1.4 M⊙) all peak at nearly the
            same luminosity, billions of times the Sun’s, so they can be seen across billions of light-years.
          </p>
          <p>
            <strong>Redshifts and the Hubble law.</strong> During the 1920s Edwin Hubble and Milton Humason recorded spectra of many galaxies
            (V. M. Slipher had already found that most spirals are redshifted). Nearly all galaxies, in every direction, are receding from the
            Milky Way. Using Cepheid distances, Hubble found a direct correlation: galaxies in distant superclusters move away faster than
            galaxies in nearby superclusters. Fig 17-32 shows it plainly — the fainter (more distant) the galaxy, the bigger the redshift of its
            calcium H and K lines. As a formula, this is the <strong>Hubble law</strong>:
          </p>
          <Eq label="Hubble law" note="v in km/s, d in Mpc, H₀ ≈ 70 km/s/Mpc (Fig 17-34’s fit: 73.5). Rearranged: d = v / H₀">recessional velocity = H₀ × distance &nbsp;&nbsp;(v = H₀d)</Eq>
          <Figure caption="Hubble law: velocity rises in a straight line with distance; the slope is the Hubble constant H₀.">
            <HubbleLawPlot />
          </Figure>
          <p>
            <strong>H₀</strong>, the <strong>Hubble constant</strong>, is about 70 km/s per megaparsec: every additional megaparsec of distance
            adds about 70 km/s of recession speed. (Distances between galaxies are usually quoted in Mpc; 1 Mpc = 3.26 million ly.) Because
            distances to remote galaxies are hard to measure, H₀ is not known with complete certainty — measured values range from about 67 to
            74 km/s/Mpc. This universal recession is called the <strong>Hubble flow</strong>. It applies between clusters and superclusters;
            galaxies inside a gravitationally bound group (like Andromeda in the Local Group) can move toward us instead.
          </p>
          <Worked
            title="Worked examples — using v = H₀d (take H₀ = 70 km/s/Mpc)"
            steps={[
              'Distance → speed: a galaxy 100 Mpc away recedes at v = 70 × 100 = 7000 km/s.',
              'Speed → distance: a galaxy receding at 14,000 km/s is d = v / H₀ = 14,000 / 70 = 200 Mpc (≈ 650 million ly).',
              'Ratios: a galaxy 3 times farther recedes 3 times faster — v is proportional to d.',
              'With the slide’s fit (73.5) the numbers shift by ≈ 5% (100 Mpc → ≈ 7350 km/s); pick the closest answer.'
            ]}
            answer="v = H₀ × d  ⟺  d = v ÷ H₀"
          />
          <p>
            <strong>What it means.</strong> Hubble’s law does not mean we are at the center. The universe is expanding, and every galaxy cluster
            sees every other one receding, faster the farther away it is. Picture a chocolate-chip cake rising in the weightless International
            Space Station: as the dough expands, every chip moves away from every other chip, and chips twice as far away separate twice as
            fast. The chips are like superclusters (they don’t expand themselves), and no chip is the center. The expansion and the Big Bang
            are Ch 19’s topic.
          </p>
          <AnchorImage src="ch17_galaxies/ch17_s095_1.jpg" alt="Sequence of a chocolate chip cake expanding as it bakes, with the chips moving farther apart" caption="Slide 95 — Fig GD17-2: the expanding chocolate-chip cake analogy — all chips recede from each other as the cake rises." />
          <p>
            <strong>Looking far = looking back.</strong> Light from distant galaxies left them long ago, so we see them as they were. The young
            cluster MS1054-03 is seen 8 billion years in the past, full of orbiting pairs and recent collisions; the Hubble Ultra Deep Field
            shows a compact galaxy 13.2 billion ly away as it was just 480 million years after the Big Bang.
          </p>
          <AnchorImage src="ch17_galaxies/ch17_s093_1.jpg" alt="The distant cluster MS1054-03 with close-ups of colliding galaxy pairs, and a deep field of hundreds of galaxies with a tiny red galaxy 13.2 billion light-years away" caption="Slides 93–94 — Fig 17-35: distant galaxies — MS1054-03 (8 billion ly; many collisions) and a galaxy 13.2 billion ly away, seen 480 million years after the Big Bang." />
          <Mnemonic title="Hubble’s law" means="v = H₀ × d: recession speed is proportional to distance; double the distance, double the speed.">
            Hubble’s law is how exes work: the farther away they already are, the faster they’re running from you — double the distance,
            double the speed (v = H₀ × d). And every single galaxy feels like everyone is running from them, so nobody’s the center.
          </Mnemonic>
          <Mnemonic title="The distance ladder, shortest to longest" means="Parallax → Spectroscopic parallax → RR Lyrae → Cepheids → Tully–Fisher → Type Ia Supernovae (→ Hubble’s law).">
            “Pervs Spy, Rarely Caught — Totally Shameless”: Parallax, Spectroscopic parallax, RR Lyrae, Cepheids, Tully–Fisher, Supernovae
            (Type Ia). The farther the perv can see, the brighter the candle he needs.
          </Mnemonic>
          <ExamTip>
            Quiz 15–17 #3 asked what Cepheids indicate (distance, especially to nearby galaxies); #26 asked who first showed recession speed
            increases with distance (Hubble, not Slipher); #27 asked what the Hubble flow is (speed increases with distance); #28 asked for
            the formula (v = H₀ × d). Expect a quick calculation (d = v / H₀) and “which method reaches farthest” (Type Ia supernovae).
          </ExamTip>
        </>
      )
    }
  ],
  keyReview: {
    highYield: [
      <><strong>Edwin Hubble</strong> created the galaxy classification and the <strong>tuning-fork diagram</strong>, and found the Hubble law.</>,
      <>Spirals: <strong>Sa</strong> = largest bulge + tightest arms; <strong>Sb</strong> = medium; <strong>Sc</strong> = smallest bulge + loosest arms.</>,
      <><strong>Barred spirals (SB)</strong>: a bar through the nuclear bulge with arms starting at the bar’s ends; SBa/SBb/SBc follow the same rule.</>,
      <><strong>Ellipticals</strong>: E0 (round) → E7 (very elongated); little gas and dust, little star formation, old stars; range from dwarfs to the most massive giants.</>,
      <><strong>S0 (lenticular)</strong>: disk + central bulge, smooth light, <strong>no spiral arms</strong>; sits at the fork’s junction.</>,
      <><strong>Irregulars</strong>: no definite shape, gas-rich, actively forming stars (e.g. the LMC); they don’t fit on the fork.</>,
      <>Grand-design arms = <strong>spiral density waves</strong> (compress gas → star formation, O/B stars light them up); flocculent arms = <strong>self-propagating star formation</strong>.</>,
      <>The <strong>winding dilemma</strong>: arms made of fixed stars would wind up under differential rotation — so arms are patterns.</>,
      <>The Milky Way is in the <strong>Local Group</strong>: a poor, irregular cluster of ≈ 50 galaxies, led by the Milky Way and Andromeda (2.5 Mly).</>,
      <>Rich (≥ 1000), regular clusters hold mostly ellipticals/S0s and <strong>100-million-K X-ray gas</strong>; giant ellipticals sit at their centers.</>,
      <>Clusters → <strong>superclusters</strong> → <strong>filaments and walls around voids</strong>.</>,
      <>In <strong>collisions</strong>, stars pass each other but gas collides (stripping or <strong>starbursts</strong>); mergers combine equals; <strong>cannibalism</strong> = big eats small.</>,
      <>Dark matter evidence: flat rotation curves, too-fast cluster galaxies, <strong>gravitational lensing</strong> (measures total mass), the Bullet Cluster.</>,
      <><strong>Cepheid P–L relation</strong> → distances to ≈ 50 Mpc; Tully–Fisher and <strong>Type Ia supernovae</strong> reach farther.</>,
      <><strong>Hubble law: v = H₀ × d</strong> (H₀ ≈ 70 km/s/Mpc); the <strong>Hubble flow</strong> = superclusters recede faster the farther they are.</>
    ],
    vocab: [
      { term: 'Hubble classification', def: 'Hubble’s scheme sorting galaxies by shape: spiral, barred spiral, lenticular, elliptical, irregular.', tag: 'types', tagColor: 'blue' },
      { term: 'Spiral galaxy (S)', def: 'Disk galaxy with spiral arms and a central bulge; Sa–Sc by bulge size and arm winding.', tag: 'types', tagColor: 'blue' },
      { term: 'Barred spiral galaxy (SB)', def: 'Spiral with a bar of stars and gas through the bulge; arms start at the bar’s ends.', tag: 'types', tagColor: 'blue' },
      { term: 'Lenticular galaxy (S0)', def: 'Disk + bulge with smooth light and no spiral arms; little gas.', tag: 'types', tagColor: 'blue' },
      { term: 'Elliptical galaxy (E0–E7)', def: 'Smooth, featureless oval of mostly old stars, little gas or dust; number = apparent flattening.', tag: 'types', tagColor: 'blue' },
      { term: 'Irregular galaxy (Irr I, Irr II)', def: 'Galaxy with no definite shape, rich in gas and star formation (e.g. LMC).', tag: 'types', tagColor: 'blue' },
      { term: 'Trailing-arm spiral galaxy', def: 'A spiral whose arm tips point backward relative to its rotation (nearly all spirals).' },
      { term: 'Ultradiffuse galaxy', def: 'Galaxy as large as a big galaxy but with very few stars, so extremely dim (Dragonfly 44).' },
      { term: 'Ultracompact dwarf galaxy', def: 'Very small, extremely dense dwarf galaxy, between a globular cluster and a dwarf galaxy.' },
      { term: 'Grand-design vs flocculent spiral', def: 'Two sharp, well-defined arms vs fuzzy, patchy arm segments.' },
      { term: 'Spiral density wave', def: 'Rotating spiral pattern of slightly higher density; compresses gas passing through it → star formation (grand-design arms).', tag: 'arms', tagColor: 'green' },
      { term: 'Self-propagating star formation', def: 'Star formation triggering more nearby, stretched into arcs by differential rotation (flocculent arms).', tag: 'arms', tagColor: 'green' },
      { term: 'Winding dilemma', def: 'Arms made of fixed stars would wind up tightly under differential rotation; not observed.', tag: 'arms', tagColor: 'green' },
      { term: 'Cluster (of galaxies)', def: 'Gravitationally bound collection of galaxies.', tag: 'clusters', tagColor: 'amber' },
      { term: 'Rich / poor cluster', def: 'Rich: at least a thousand galaxies. Poor: a few dozen up to a thousand.', tag: 'clusters', tagColor: 'amber' },
      { term: 'Regular / irregular cluster', def: 'Regular: nearly spherical with a central concentration (mostly E and S0). Irregular: asymmetric (more spirals and irregulars).', tag: 'clusters', tagColor: 'amber' },
      { term: 'Local Group', def: 'The poor, irregular cluster of ≈ 50 galaxies containing the Milky Way and Andromeda.', tag: 'core', tagColor: 'sky' },
      { term: 'Supercluster', def: 'A cluster of clusters of galaxies.', tag: 'clusters', tagColor: 'amber' },
      { term: 'Filaments / walls / voids', def: 'Thread-like and sheet-like concentrations of galaxies surrounding huge, nearly empty regions (voids).', tag: 'clusters', tagColor: 'amber' },
      { term: 'Intergalactic gas', def: 'Gas between galaxies in clusters; ≈ 10⁸ K in rich clusters, glows in X-rays.' },
      { term: 'Starburst galaxy', def: 'Galaxy undergoing a burst of intense star formation, usually triggered by an interaction (M82).', tag: 'interactions', tagColor: 'red' },
      { term: 'Galactic merger', def: 'Two galaxies of comparable size combining into one.', tag: 'interactions', tagColor: 'red' },
      { term: 'Galactic cannibalism', def: 'A large galaxy tidally pulling apart and absorbing a smaller one.', tag: 'interactions', tagColor: 'red' },
      { term: 'Gravitational lensing', def: 'Bending of light from a distant object by the gravity of an intervening mass → arcs, rings, multiple images.', tag: 'dark matter', tagColor: 'slate' },
      { term: 'Standard candle', def: 'Object of known luminosity used to find distance by comparing with apparent brightness.', tag: 'distance', tagColor: 'violet' },
      { term: 'Tully–Fisher relation', def: 'Spiral galaxy’s rotation speed (21-cm line width) ↔ its luminosity → distance.', tag: 'distance', tagColor: 'violet' },
      { term: 'Hubble law', def: 'Recessional velocity = H₀ × distance (v = H₀d).', tag: 'core', tagColor: 'sky' },
      { term: 'Hubble constant (H₀)', def: 'Slope of the Hubble law, ≈ 70 km/s/Mpc (fit in Fig 17-34: 73.5); not known with complete certainty.', tag: 'core', tagColor: 'sky' },
      { term: 'Hubble flow', def: 'The recession of distant superclusters from us (and each other), faster with greater distance.', tag: 'core', tagColor: 'sky' },
      { term: 'Andromeda Galaxy (M31)', def: 'Nearest large spiral, 2.5 Mly (0.77 Mpc); naked-eye; bound to the Milky Way.' }
    ],
    laws: [
      { name: 'Hubble law', desc: 'v = H₀ × d  ⟺  d = v / H₀; H₀ ≈ 70 km/s/Mpc (Fig 17-34 fit: 73.5)' },
      { name: 'Spiral subclasses', desc: 'Sa: largest bulge, tightest arms → Sc: smallest bulge, loosest arms (same for SBa–SBc)' },
      { name: 'Elliptical subclasses', desc: 'E0 round → E7 most elongated; En with n = 10(1 − b/a), based on apparent shape' },
      { name: 'Observed galaxy types (Table 17-1)', desc: 'Spirals + barred ≈ 77%, ellipticals ≈ 20%, irregulars ≈ 3%' },
      { name: 'Masses (Table 17-1)', desc: 'Spirals 10⁹–4 × 10¹¹ M⊙; ellipticals 10⁷–10¹³ M⊙ (widest range); irregulars 10⁸–3 × 10¹⁰ M⊙' },
      { name: 'Andromeda (M31)', desc: '2.5 Mly = 0.77 Mpc; ≈ 5 full-Moon areas on the sky; satellites M32, M110' },
      { name: 'Local Group', desc: '≈ 50 galaxies; poor, irregular; Milky Way + Andromeda each with ≈ a dozen satellites' },
      { name: 'Cluster sizes', desc: 'Rich ≥ 1000 galaxies; poor = few dozen to 1000; Virgo > 2000 (54 Mly); Coma = thousands (300 Mly)' },
      { name: 'Cluster gas', desc: 'Rich clusters: ≈ 100 million K intergalactic gas → X-rays' },
      { name: 'Large Magellanic Cloud', desc: 'Irr I, 179,000 ly away, 62,000 ly across; Tarantula Nebula = most massive known H II region' },
      { name: 'Distance-ladder ranges', desc: 'Parallax ≤ 150 pc; RR Lyrae 5–800 kpc; Cepheids 1 kpc–50 Mpc; Tully–Fisher 0.7–150 Mpc; Type Ia 1–1000+ Mpc' },
      { name: 'Units', desc: '1 Mpc = 3.26 million ly; galaxy distances usually given in Mpc' }
    ],
    methods: [
      { name: 'Classifying a galaxy from a description', expand: 'arms? → bar? → bulge/winding; no arms → disk? → shape', desc: 'Spiral arms? If yes: bar through the bulge → SB, otherwise S; then big bulge + tight arms = a, medium = b, small bulge + loose arms = c. No arms: disk + bulge → S0; smooth oval with no disk → E (E0 round … E7 elongated). No definite shape → Irr.' },
      { name: 'Spirals vs ellipticals vs irregulars', expand: 'gas → star formation → young stars', desc: 'Spirals: disk, arms, gas and dust, star formation in arms. Ellipticals: no disk, little gas, old stars, little star formation, from dwarf to giant. Irregulars: no shape, gas-rich, active star formation.' },
      { name: 'Grand-design vs flocculent arms', expand: 'density wave vs self-propagating star formation', desc: 'Grand-design (two sharp arms): spiral density wave compresses gas → stars. Flocculent (patchy arms): star formation triggers neighboring star formation; differential rotation stretches patches into arcs. Both avoid the winding dilemma.' },
      { name: 'Describing a cluster', expand: 'rich/poor × regular/irregular', desc: 'Count: ≥ 1000 = rich, fewer = poor. Shape: spherical and centrally concentrated = regular (mostly E/S0, X-ray gas, giant E at center); lopsided = irregular (more spirals/irregulars). Local Group = poor irregular.' },
      { name: 'Using Hubble’s law', expand: 'v = H₀d; d = v/H₀', desc: 'Velocity from redshift; divide by H₀ (≈ 70 km/s/Mpc) to get distance in Mpc. Proportional: 2× the distance → 2× the speed. Check units: km/s ÷ (km/s/Mpc) = Mpc.' },
      { name: 'Choosing a distance method', expand: 'brighter candle → farther reach', desc: 'Nearby stars: parallax. Globular clusters: RR Lyrae. Nearby galaxies (≤ 50 Mpc): Cepheids. Spirals to ≈ 150 Mpc: Tully–Fisher. Far galaxies: Type Ia supernovae. Most remote: Hubble’s law.' },
      { name: 'Evidence for dark matter', expand: 'motions + lensing', desc: 'Flat rotation curves (galaxies), galaxies and hot gas moving too fast to stay bound (clusters), lensing stronger than visible mass allows, and the Bullet Cluster’s separation of mass from gas.' },
      { name: 'Merger vs cannibalism vs collision', expand: 'equals combine / big eats small / stars miss, gas hits', desc: 'Collision: stars pass, gas collides → stripping or starburst, tidal tails. Merger: comparable galaxies become one (two black holes eventually merge). Cannibalism: big galaxy absorbs a small one.' }
    ],
    mnemonics: [
      { name: 'Sa vs Sc', mnemonic: 'Sa: “a huge ass” — the fattest bulge, arms wrapped tight around it like a clingy ex. Sc: “can’t even see it” — tiny bulge, arms flopping wide open. Sb = average Joe.', means: 'Sa largest bulge + tightest arms; Sc smallest bulge + loosest arms.' },
      { name: 'E0 to E7', mnemonic: 'E0 = a perfectly round bubble butt; E7 = sat on a park bench for seven hours, flattened as far as it goes. Bigger number, flatter cheeks.', means: 'E0 round → E7 most elongated (apparent shape).' },
      { name: 'SB', mnemonic: 'SB = Spiral with a Boner: a stiff bar jammed straight through the bulge, arms hanging off its ends.', means: 'Barred spiral: bar through bulge, arms from bar ends.' },
      { name: 'S0', mnemonic: 'S0 = Spiral with zero arms: beer belly (bulge) + flat body (disk), no arms, no action, standing at the fork too lazy to commit.', means: 'Lenticular: disk + bulge, no arms, little gas, at the tuning-fork junction.' },
      { name: 'Density wave', mnemonic: 'A traffic jam behind a slow truck: stars and gas drive through, the jam stays; gas gets squeezed and knocked up, and the O/B babies die before they can leave the jam.', means: 'Density wave compresses gas → star formation; short-lived O/B stars mark the arms.' },
      { name: 'Local Group', mnemonic: 'A small-town swingers’ club: ≈ 50 members, poor and lopsided, run by two big players (Milky Way, Andromeda) with a dozen hangers-on each; Andromeda is coming over for a merger.', means: 'Poor, irregular cluster of ≈ 50 galaxies; MW and M31 largest.' },
      { name: 'Rich regular clusters', mnemonic: 'The round, fancy orgy with 1000+ guests — mostly old elliptical and S0 swingers, a giant elliptical hogging the middle, and the room so hot (100 million K) it glows in X-rays.', means: 'Rich ≥ 1000; regular clusters: E/S0, central giant E, X-ray gas.' },
      { name: 'Galaxy collisions', mnemonic: 'Two festival crowds walking through each other: nobody bumps (stars), but the clouds of weed smoke (gas) slam together and spark a starburst baby boom; tidal tails = clothes flung everywhere.', means: 'Stars pass; gas collides → starbursts or stripping; tides make tails.' },
      { name: 'Merger vs cannibalism', mnemonic: 'Merger = two equals hook up and become one. Cannibalism = a big galaxy swallows a little one whole — the Milky Way swallows.', means: 'Merger: comparable sizes. Cannibalism: big absorbs small.' },
      { name: 'Gravitational lensing', mnemonic: 'The universe’s beer goggles: a fat cluster bends the light so hard the galaxy behind gets stretched into arcs, rings and doubles — mostly thanks to the gut you can’t see (dark matter).', means: 'Mass bends light; lensing measures total mass incl. dark matter.' },
      { name: 'Hubble’s law', mnemonic: 'Exes: the farther away they are, the faster they’re running — double the distance, double the speed (v = H₀d). Every galaxy thinks everyone is running from it.', means: 'v = H₀ × d; no center.' },
      { name: 'Distance ladder', mnemonic: '“Pervs Spy, Rarely Caught — Totally Shameless”: Parallax, Spectroscopic parallax, RR Lyrae, Cepheids, Tully–Fisher, Supernovae (Ia).', means: 'Methods in order of increasing range.' }
    ],
    diagrams: [
      { title: 'Hubble’s tuning fork', visual: <TuningFork maxWidth={600} />, caption: 'E0–E7 on the handle, S0 at the junction, Sa–Sc and SBa–SBc on the prongs; irregulars off the fork.' },
      { title: 'Hubble’s law', visual: <HubbleLawPlot maxWidth={420} />, caption: 'v = H₀ × d; the slope is H₀ ≈ 70 km/s/Mpc.' }
    ]
  },
  questions: [
    // ===================== Past quiz questions (Quiz 15–17) =====================
    {
      source: 'Quiz 15–17 #3',
      type: 'mcq',
      q: 'Cepheid variable stars are useful to astronomers as indicators of',
      choices: [
        'stars with very high-speed motion.',
        'white dwarf star behavior.',
        'the existence of black holes.',
        'distance, particularly to nearby galaxies.'
      ],
      correct: 3,
      difficulty: 'E',
      explanation: 'A Cepheid’s pulsation period gives its luminosity (period–luminosity relation); comparing that with its apparent brightness gives its distance. Cepheids are luminous supergiants, so they can be picked out in nearby galaxies — out to about 50 Mpc (Fig 17-33). Hubble used them to prove Andromeda is a separate galaxy.\n• "stars with very high-speed motion" — Speeds are measured from Doppler shifts, not from pulsation.\n• "white dwarf star behavior" — Cepheids are pulsating yellow supergiants, not white dwarfs.\n• "the existence of black holes" — Black holes are found from the orbits of stars or gas around them (e.g. Sgr A*) and X-rays, not from Cepheids.',
      takeaway: 'Cepheid = standard candle = DISTANCE (nearby galaxies, ≤ 50 Mpc). Farther out, Tully–Fisher and Type Ia supernovae take over.'
    },
    {
      source: 'Quiz 15–17 #16',
      type: 'mcq',
      q: 'Who developed the classification system that divides galaxies into spiral, elliptical, and irregular and classifies spirals by the size of their nuclear region and the tightness of the winding of their arms?',
      choices: [
        'Ejnar Hertzsprung',
        'Edwin Hubble',
        'Sir John Herschel',
        'Olaus Roemer'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'Edwin Hubble devised the classification (Hubble classification) in the 1920s, right after proving that spiral nebulae are other galaxies; he summarized it in the tuning-fork diagram.\n• "Ejnar Hertzsprung" — Co-creator of the Hertzsprung–Russell (H-R) diagram for STARS.\n• "Sir John Herschel" — 19th-century astronomer who catalogued nebulae and double stars (son of William Herschel), but did not classify galaxies.\n• "Olaus Roemer" — First measured the speed of light (1676) using Jupiter’s moons.',
      takeaway: 'Galaxy classification, the tuning fork, proof of other galaxies, and v = H₀d all point to Edwin Hubble. H-R diagram = Hertzsprung and Russell (stars).'
    },
    {
      source: 'Quiz 15–17 #17',
      type: 'mcq',
      q: 'What is the Hubble classification for a spiral galaxy with a large nuclear region and tightly wound arms?',
      choices: [
        'Sb',
        'SBc',
        'Sc',
        'Sa'
      ],
      correct: 3,
      difficulty: 'E',
      explanation: 'In Hubble’s scheme the “a” spirals have the largest central bulges (nuclear regions) and the most tightly wound arms. No bar is mentioned, so it is S rather than SB: Sa.\n• "Sb" — Medium bulge, moderately wound arms.\n• "SBc" — Has a bar, a small bulge and loose arms — wrong on all three counts.\n• "Sc" — Smallest bulge, loosest arms — the opposite end.',
      takeaway: 'Going a → b → c, the bulge shrinks and the arms unwind. Big bulge + tight arms = “a”; add “B” only if there’s a bar.'
    },
    {
      source: 'Quiz 15–17 #18',
      type: 'mcq',
      q: 'What is the Hubble classification for a spiral galaxy with a moderately sized nuclear region and moderately wound arms?',
      choices: [
        'Sc',
        'SBc',
        'Sa',
        'Sb'
      ],
      correct: 3,
      difficulty: 'E',
      explanation: 'The middle of the spiral sequence — medium bulge, moderately wound arms — is Sb (Andromeda is an example). No bar is mentioned, so it is not SB.\n• "Sc" — Small bulge, loosely wound arms.\n• "SBc" — Barred, small bulge, loose arms.\n• "Sa" — Large bulge, tightly wound arms.',
      takeaway: 'Sa = big/tight, Sb = medium/moderate, Sc = small/loose. Always check for the word “bar” before adding the B.'
    },
    {
      source: 'Quiz 15–17 #19',
      type: 'mcq',
      q: 'What is a barred spiral galaxy?',
      choices: [
        'galaxy with a bar through the nuclear bulge and the spiral arms starting from the ends of the bar',
        'spiral galaxy with a straight bar instead of a nuclear bulge',
        'galaxy in which the arms form straight bars instead of curved lines',
        'galaxy with a bar extending across the entire diameter and the arms starting at various positions along the bar'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'In a barred spiral a straight bar of stars and gas passes through the nuclear bulge, and the spiral arms begin at the two ends of the bar (Fig 17-9). The Milky Way is an example.\n• "a straight bar instead of a nuclear bulge" — Barred spirals still have bulges (SBa’s are large); the bar runs through it.\n• "arms form straight bars" — The arms are still curved spirals; only the central bar is straight.\n• "bar across the entire diameter … arms at various positions" — The bar is a central feature, much shorter than the disk, and the arms leave only from its ends.',
      takeaway: 'Barred spiral = bulge + central bar + arms from the bar’s ENDS. The a/b/c letters still describe bulge size and arm winding.'
    },
    {
      source: 'Quiz 15–17 #20',
      type: 'mcq',
      q: 'What is the designation given to a galaxy with a large nuclear bulge and tightly wound arms starting from a bar through the nuclear bulge?',
      choices: [
        'Sb',
        'SBa',
        'SBc',
        'Sa'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'Two decisions: (1) arms start from a bar → SB; (2) large bulge + tightly wound arms → “a”. Together: SBa.\n• "Sb" — No bar and only a medium bulge.\n• "SBc" — Right that it’s barred, but c means a small bulge and loose arms.\n• "Sa" — Right bulge and winding, but it ignores the bar.',
      takeaway: 'Classify spirals in two steps: bar or no bar (SB vs S), then bulge/winding (a, b, c).'
    },
    {
      source: 'Quiz 15–17 #21',
      type: 'mcq',
      q: 'What name is given to a galaxy with a smooth distribution of brightness and a round shape?',
      choices: [
        'SBa',
        'Sa',
        'E7',
        'E0'
      ],
      correct: 3,
      difficulty: 'E',
      explanation: 'Smooth brightness with no arms means an elliptical galaxy; a round appearance is the zero-flattening class, E0.\n• "SBa" — A barred spiral with arms.\n• "Sa" — A spiral with arms.\n• "E7" — The most elongated elliptical, not round.',
      takeaway: 'Smooth + no arms = elliptical (or S0 if it has a disk). The E-number measures apparent flattening: E0 round → E7 very elongated.'
    },
    {
      source: 'Quiz 15–17 #22',
      type: 'mcq',
      q: 'What name is given to a galaxy with a smooth distribution of brightness and a very elongated shape?',
      choices: [
        'Sc',
        'SBc',
        'E0',
        'E7'
      ],
      correct: 3,
      difficulty: 'E',
      explanation: 'Smooth, armless light means an elliptical; “very elongated” is the most flattened class, E7.\n• "Sc" — A spiral with loose arms and a small bulge.\n• "SBc" — A barred spiral with loose arms.\n• "E0" — A round elliptical.',
      takeaway: 'E-number = 10 × (1 − short axis ÷ long axis): higher number, flatter galaxy; E7 is the flattest class.'
    },
    {
      source: 'Quiz 15–17 #23',
      type: 'mcq',
      q: 'The Hubble classification description for an S0 galaxy is a',
      choices: [
        'small central bulge with loosely wound spiral arms.',
        'disk and central bulge with a smooth light distribution and no spiral arms.',
        'large central bulge with tightly wound spiral arms.',
        'round or spherical shape with a smooth light distribution and no disk or central bulge.'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'An S0 (lenticular) galaxy is the intermediate type at the junction of the tuning fork: it has a disk and a central bulge like a spiral, but no spiral arms and little gas, so its light is smooth like an elliptical’s.\n• "small central bulge with loosely wound spiral arms" — That is an Sc.\n• "large central bulge with tightly wound spiral arms" — That is an Sa.\n• "round … no disk or central bulge" — That is an E0 elliptical.',
      takeaway: 'S0 = “spiral with zero arms”: disk + bulge, smooth light, no arms — halfway between ellipticals and spirals.'
    },
    {
      source: 'Quiz 15–17 #24',
      type: 'mcq',
      q: 'Who developed the "tuning fork" diagram connecting the different shapes of elliptical and spiral galaxies?',
      choices: [
        'Stephen Hawking',
        'Ejnar Hertzsprung',
        'Martin Schwarzschild',
        'Edwin Hubble'
      ],
      correct: 3,
      difficulty: 'E',
      explanation: 'Edwin Hubble summarized his galaxy classification in the tuning-fork diagram (Fig 17-15): ellipticals on the handle, S0 at the junction, spirals and barred spirals on the prongs.\n• "Stephen Hawking" — Theorist known for black holes (Hawking radiation) and cosmology, born long after the fork was drawn.\n• "Ejnar Hertzsprung" — H-R diagram for stars.\n• "Martin Schwarzschild" — Astrophysicist who studied stellar structure and evolution (his father Karl gave black holes the Schwarzschild radius).',
      takeaway: 'Anything about classifying galaxies by shape — scheme or tuning fork — is Edwin Hubble.'
    },
    {
      source: 'Quiz 15–17 #25',
      type: 'mcq',
      q: 'The Local Group is',
      choices: [
        'the name of the spiral arm of the Milky Way Galaxy in which the Sun is located.',
        'a cluster of galaxies in which the Milky Way is located.',
        'the family of planets around the Sun.',
        'a star cluster to which the Sun belongs.'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'The Local Group is the poor, irregular cluster of about 50 galaxies that includes the Milky Way, Andromeda and their satellites.\n• "the spiral arm … in which the Sun is located" — That is the Local (Orion) arm — easy to confuse because both start with “Local.”\n• "the family of planets around the Sun" — That is the solar system.\n• "a star cluster to which the Sun belongs" — The Sun isn’t in a star cluster today (the cluster it was born in dispersed long ago).',
      takeaway: 'Nesting order: solar system → Local (Orion) arm → Milky Way → Local Group (≈ 50 galaxies) → Local Supercluster. “Group” = galaxies.'
    },
    {
      source: 'Quiz 15–17 #26',
      type: 'mcq',
      q: 'Who first showed that the recessional speeds of galaxies increase with increasing distance from Earth?',
      choices: [
        'V. M. Slipher',
        'Karl Jansky',
        'Edwin Hubble',
        'Albert Einstein'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'Edwin Hubble (working with Milton Humason) combined Cepheid-based distances with measured redshifts and showed in 1929 that recession speed rises in proportion to distance — the Hubble law.\n• "V. M. Slipher" — Slipher first measured that most spiral nebulae are redshifted (receding), but he had no distances, so he couldn’t show the speed–distance relation. This is the tempting wrong answer.\n• "Karl Jansky" — Discovered radio waves from space in the 1930s, founding radio astronomy.\n• "Albert Einstein" — Developed general relativity and originally assumed a static universe.',
      takeaway: 'Redshifts alone (Slipher) aren’t enough; redshifts + distances (Hubble & Humason) gave v = H₀d.'
    },
    {
      source: 'Quiz 15–17 #27',
      type: 'mcq',
      q: 'What is the Hubble flow?',
      choices: [
        'Distant superclusters of galaxies are all moving toward us on one side and away from us on the other, as part of a universal flow of galaxies throughout the universe.',
        'Distant superclusters of galaxies are all moving away from us at approximately the same speed.',
        'Distant superclusters of galaxies are all moving away from us, their speed increasing with increasing distance.',
        'Distant superclusters of galaxies are all moving away from us, their speed decreasing with increasing distance.'
      ],
      correct: 2,
      difficulty: 'E',
      explanation: 'The Hubble flow is the recession of distant superclusters in every direction, with speed increasing in proportion to distance (v = H₀d). It is the signature of an expanding universe.\n• "toward us on one side and away on the other" — That would be a one-directional drift; instead, distant superclusters recede in ALL directions.\n• "approximately the same speed" — Speed is proportional to distance, not constant.\n• "speed decreasing with increasing distance" — Exactly backwards.',
      takeaway: 'Hubble flow = everything distant recedes, and the farther it is, the faster it goes. Any option with “same speed,” “decreasing,” or “toward us” is wrong.'
    },
    {
      source: 'Quiz 15–17 #28',
      type: 'mcq',
      q: 'Hubble\'s law for distant galaxies, with H₀ being Hubble\'s constant, tells us that',
      choices: [
        'H₀ × recessional speed = distance.',
        'recessional speed = H₀ × distance.',
        'recessional speed = H₀, which is constant.',
        'recessional speed × distance = H₀.'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'The Hubble law is recessional velocity = H₀ × distance (v = H₀d), with H₀ ≈ 70 km/s/Mpc. A galaxy twice as far recedes twice as fast.\n• "H₀ × recessional speed = distance" — Inverted; the correct rearrangement is distance = speed ÷ H₀.\n• "recessional speed = H₀, which is constant" — Would mean every galaxy recedes at the same speed — contradicts the observations.\n• "recessional speed × distance = H₀" — Would make speed DEcrease with distance — backwards.',
      takeaway: 'v = H₀ × d; to find distance, d = v ÷ H₀. Check units: (km/s/Mpc) × Mpc = km/s.'
    },
    // ===================== New questions (block order) =====================
    {
      source: 'New · Spiral galaxies & Hubble’s classification',
      type: 'mcq',
      q: 'In Hubble’s classification, how do spiral galaxies change going from Sa to Sb to Sc?',
      choices: [
        'The central bulge gets larger and the arms become more tightly wound',
        'The central bulge gets smaller and the arms become more loosely wound',
        'The galaxies become more elongated, as ellipticals do from E0 to E7',
        'A bar appears and grows longer through the nucleus'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'Hubble ranked spirals by the tightness of their arms and noticed that bulge size goes along with it: Sa has the largest bulge and tightest arms, Sc the smallest bulge and loosest arms.\n• "bulge gets larger … more tightly wound" — That is the direction Sc → Sa, i.e. backwards.\n• "more elongated, as ellipticals do" — Elongation is how ellipticals are numbered, not spirals.\n• "A bar appears" — Bars are a separate distinction (S vs SB); each sequence has its own a, b, c.',
      takeaway: 'a → c: bulge shrinks, arms unwind. Bar vs no bar is a separate, independent choice.'
    },
    {
      source: 'New · What makes spiral arms',
      type: 'mcq',
      q: 'Why can’t a spiral arm simply be a permanent group of the same stars orbiting together?',
      choices: [
        'Stars in spiral arms are too young to orbit the galaxy',
        'The arms would be pulled apart by the dark-matter halo',
        'Spiral arms contain only gas, never stars',
        'Differential rotation would wind such arms tighter and tighter within a few rotations, which is not observed'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'This is the winding dilemma. Disk stars move at about the same linear speed at all radii, so inner stars complete their smaller orbits faster than outer stars. A fixed arm of stars would wind into an ever-tighter spiral (Fig 17-5), yet galaxies that have rotated dozens of times still have open arms. So arms must be patterns (density waves) or continually re-made (self-propagating star formation).\n• "too young to orbit" — Every star orbits the galaxy, young or old.\n• "pulled apart by the dark-matter halo" — The halo is smooth and spherical; it doesn’t shred arms.\n• "only gas, never stars" — Arms are full of stars, especially bright young O and B stars.',
      takeaway: 'If a feature would “wind up” under differential rotation but doesn’t, it must be a pattern that matter moves through, not a fixed set of objects.'
    },
    {
      source: 'New · What makes spiral arms',
      type: 'mcq',
      q: 'According to the spiral density wave theory, what is a spiral arm in a grand-design galaxy?',
      choices: [
        'A slightly denser region that moves around the disk while stars and gas pass through it, compressing the gas and triggering star formation',
        'A stream of stars permanently attached to the ends of the bar and rotating with it',
        'A jet of gas shot out of the central black hole',
        'A trail of debris left behind by a passing satellite galaxy'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'Like a traffic jam that persists while cars drive through it, the density wave is a region of slightly higher density (and so slightly stronger gravity) that moves around rigidly. Gas clouds passing through are compressed and form stars; the short-lived O and B stars highlight the arm.\n• "permanently attached stream of stars" — A fixed stream would wind up (the winding dilemma).\n• "jet of gas from the black hole" — Jets are narrow and point out of the disk; arms span the disk.\n• "trail of debris from a satellite" — Interactions can stir up arms, but a density-wave arm is a long-lived wave, not leftover debris.',
      takeaway: 'Density wave = traffic jam: the jam (arm) persists, stars and gas move through it, and compression in the jam forms new stars.'
    },
    {
      source: 'New · What makes spiral arms',
      type: 'mcq',
      q: 'Flocculent spiral galaxies have fuzzy, patchy arms. Which mechanism is thought to produce them?',
      choices: [
        'Spiral density waves sweeping smoothly around the disk',
        'Collisions with neighboring galaxies every few million years',
        'Self-propagating star formation: supernovae trigger star formation in nearby clouds, and differential rotation stretches these regions into arcs',
        'Gravitational lensing of background galaxies'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'In self-propagating star formation, a burst of star formation (with its supernova shock waves) triggers more star formation next door. Differential rotation stretches each star-forming patch into an elongated arch, so the galaxy shows many fuzzy arm segments rather than two clean arms.\n• "Spiral density waves" — These produce the sharp, continuous arms of grand-design spirals.\n• "Collisions every few million years" — Galaxy encounters are far rarer than that and aren’t the explanation for flocculent arms.\n• "Gravitational lensing" — Lensing distorts images of background objects; it doesn’t build arms.',
      takeaway: 'Two arm types, two causes: grand-design ↔ density waves; flocculent ↔ self-propagating star formation sheared by differential rotation.'
    },
    {
      source: 'New · What makes spiral arms',
      type: 'mcq',
      q: 'Why are hot, blue O and B stars found almost only in the spiral arms of a spiral galaxy?',
      choices: [
        'Radiation pressure from the bulge pushes them out into the arms',
        'They live only a few million years, so they die before they can travel far from the arm where they formed',
        'They are too massive to orbit the galaxy’s center',
        'Dark matter is concentrated in the arms and attracts massive stars'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'O and B stars form where the gas is compressed in the arms, and their main-sequence lifetimes are only a few million years — much shorter than the time to drift between arms. They explode as supernovae close to their birthplace, so they outline the arms. Long-lived, low-mass stars like the Sun drift all around the disk (the Sun has made over 20 trips).\n• "Radiation pressure from the bulge" — The bulge doesn’t push stars into arms.\n• "too massive to orbit" — A star’s orbit doesn’t depend on its own mass.\n• "Dark matter … in the arms" — Dark matter forms a smooth halo, not arms.',
      takeaway: 'Short-lived objects mark their birthplaces: O/B stars and H II regions trace where star formation is happening now — the arms.'
    },
    {
      source: 'New · Barred spirals, ellipticals & irregulars',
      type: 'mcq',
      q: 'Which statement best describes elliptical galaxies?',
      choices: [
        'They have little interstellar gas and dust, so little star formation occurs, and their stars are mostly old',
        'They are rich in gas and dust and are forming many new stars',
        'They have flat disks with spiral arms',
        'They are all small dwarf galaxies'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'Ellipticals contain much less interstellar gas and dust than spirals, so little star formation occurs; their stars are old (Population II and old Population I), giving them a yellow-red color.\n• "rich in gas … many new stars" — That describes irregulars and the arms of spirals.\n• "flat disks with spiral arms" — That is a spiral; ellipticals have no disk.\n• "all small dwarf galaxies" — Ellipticals range from dwarfs (Leo I, 3000 ly) to giants (M84, M86) of up to 10¹³ M⊙.',
      takeaway: 'No gas → no new stars → old, reddish galaxy (ellipticals, S0s). Gas-rich → active star formation → blue young stars (spiral arms, irregulars).'
    },
    {
      source: 'New · Barred spirals, ellipticals & irregulars',
      type: 'mcq',
      q: 'The Large Magellanic Cloud, which contains the giant Tarantula Nebula (the most massive H II region known), is best classified as',
      choices: [
        'an E0 elliptical galaxy',
        'an S0 lenticular galaxy',
        'a globular cluster in the Milky Way’s halo',
        'an irregular galaxy rich in gas and active star formation'
      ],
      correct: 3,
      difficulty: 'E',
      explanation: 'The LMC is an Irr I irregular galaxy, 179,000 ly away and 62,000 ly across. A huge H II region like the Tarantula Nebula (800 ly, 5 million M⊙) means lots of gas and young massive stars — typical of irregulars.\n• "E0 elliptical" — Ellipticals have little gas and no giant star-forming regions.\n• "S0 lenticular" — S0s have little gas and little star formation.\n• "globular cluster" — Globulars are tiny (≈ 100 ly), old and gas-free; the LMC is a whole galaxy.',
      takeaway: 'Giant H II regions = gas + newborn massive stars = a star-forming galaxy (irregular or spiral), never an elliptical or S0.'
    },
    {
      source: 'New · Barred spirals, ellipticals & irregulars',
      type: 'mcq',
      q: 'An elliptical galaxy that is truly shaped like a football (elongated) happens to be viewed end-on from Earth. How would it be classified?',
      choices: [
        'E7, because its true shape is elongated',
        'S0, because it must have a disk',
        'E0, because Hubble classes describe how round the galaxy appears from Earth',
        'Irr, because its shape cannot be determined'
      ],
      correct: 2,
      difficulty: 'H',
      explanation: 'Hubble classified ellipticals by apparent shape. A football seen end-on looks like a circle, so it would be called E0 even though it is really elongated. That’s why an E0 might be truly round or an elongated galaxy seen along its long axis.\n• "E7, because its true shape is elongated" — We can’t see the true shape directly; the class uses what we see.\n• "S0" — Nothing says it has a disk; it is a smooth elliptical.\n• "Irr" — Irregulars are chaotic; this galaxy has a smooth, regular shape.',
      takeaway: 'E-classes are about APPEARANCE from Earth. Orientation can make an elongated galaxy look round (E0).'
    },
    {
      source: 'New · Hubble’s tuning fork & the properties of galaxy types',
      type: 'mcq',
      q: 'Among galaxies bright enough to classify (Table 17-1), which type is most commonly observed?',
      choices: [
        'Ellipticals, about 77%',
        'Spirals and barred spirals, about 77%',
        'Irregulars, about 50%',
        'Lenticulars, about 90%'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'Table 17-1: spirals and barred spirals ≈ 77% of observed galaxies, ellipticals ≈ 20%, irregulars ≈ 3%. (Faint dwarf ellipticals and irregulars are actually very numerous, but they are hard to see at large distances, so they are under-counted.)\n• "Ellipticals, about 77%" — Ellipticals are ≈ 20%; this swaps the numbers.\n• "Irregulars, about 50%" — Irregulars are only ≈ 3% of observed galaxies.\n• "Lenticulars, about 90%" — S0s are a minority type; no type is 90%.',
      takeaway: 'Observed: spirals ≈ 77%, ellipticals ≈ 20%, irregulars ≈ 3%. Ellipticals hold the extremes of mass (smallest and largest).'
    },
    {
      source: 'New · Hubble’s tuning fork & the properties of galaxy types',
      type: 'mcq',
      q: 'Which type of galaxy does NOT fit anywhere on Hubble’s tuning-fork diagram?',
      choices: [
        'Lenticular (S0)',
        'Barred spiral (SBb)',
        'Elliptical (E5)',
        'Irregular (Irr)'
      ],
      correct: 3,
      difficulty: 'E',
      explanation: 'The fork has ellipticals on the handle, lenticulars (S0) at the junction, spirals on one prong and barred spirals on the other. Irregular galaxies have no regular shape, so they are listed separately rather than placed on the fork.\n• "Lenticular (S0)" — Sits right at the junction.\n• "Barred spiral (SBb)" — Middle of the barred prong.\n• "Elliptical (E5)" — On the handle between E0 and E7.',
      takeaway: 'Tuning fork = E (handle) → S0 (junction) → S and SB (prongs). Irregulars are the leftovers that don’t fit.'
    },
    {
      source: 'New · Clusters, superclusters & the Local Group',
      type: 'mcq',
      q: 'Which two galaxies are the largest and most massive members of the Local Group?',
      choices: [
        'The Milky Way and the Andromeda Galaxy (M31)',
        'The Large and Small Magellanic Clouds',
        'M84 and M86',
        'The Canis Major Dwarf and Leo I'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'The Local Group (≈ 50 galaxies) is dominated by two big spirals, the Milky Way and Andromeda, each surrounded by about a dozen satellite galaxies.\n• "Large and Small Magellanic Clouds" — Irregular satellites of the Milky Way, much smaller.\n• "M84 and M86" — Giant ellipticals at the center of the Virgo cluster, 54 million ly away — not in the Local Group.\n• "Canis Major Dwarf and Leo I" — Dwarf satellites of the Milky Way.',
      takeaway: 'Local Group = two big spirals (Milky Way, Andromeda) + dozens of dwarfs. Giant ellipticals live in rich clusters like Virgo.'
    },
    {
      source: 'New · Clusters, superclusters & the Local Group',
      type: 'mcq',
      q: 'X-ray telescopes such as Chandra see strong X-ray emission filling the space between the galaxies of rich clusters like Coma. What produces it?',
      choices: [
        'Millions of X-ray binary stars inside the galaxies',
        'Supermassive black holes in every galaxy',
        'Hot intergalactic gas at about 100 million K filling the cluster',
        'Gravitational lensing that amplifies background X-ray sources'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'Rich clusters are filled with intergalactic gas so hot (≈ 100 million K) that it glows in X-rays (hotter objects emit shorter wavelengths). The emission is spread smoothly between the galaxies, not concentrated in them. Keeping such hot gas bound also requires dark matter.\n• "X-ray binary stars" — These are inside galaxies, not spread through the space between them.\n• "Supermassive black holes" — They would make point sources at galaxy centers, not a smooth glow across the cluster.\n• "Gravitational lensing" — Lensing bends light; it doesn’t create a cloud of X-ray emission.',
      takeaway: 'Diffuse X-rays across a cluster = very hot intergalactic gas. X-rays in general signal millions of degrees.'
    },
    {
      source: 'New · Clusters, superclusters & the Local Group',
      type: 'mcq',
      q: 'On the largest scales mapped by galaxy surveys, how are galaxies distributed?',
      choices: [
        'Uniformly, like evenly spaced raisins in a cake',
        'In filaments and walls of clusters and superclusters surrounding huge, nearly empty voids',
        'In one giant sphere centered on the Milky Way',
        'In a single flat disk, like the stars of a spiral galaxy'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'Surveys such as 2dF (62,559 galaxies out to 3.25 billion ly) and computer simulations show a cosmic web: galaxies, clusters and superclusters lie along filaments and flatter walls surrounding enormous voids. Clusters sit where filaments meet.\n• "Uniformly" — Galaxies are strongly clumped, with big empty voids.\n• "One sphere centered on the Milky Way" — There is no center; the pattern looks similar in every direction.\n• "A single flat disk" — Disks describe individual spiral galaxies, not the universe.',
      takeaway: 'Hierarchy: galaxies → groups/clusters → superclusters → filaments and walls around voids (the cosmic web).'
    },
    {
      source: 'New · Clusters, superclusters & the Local Group',
      type: 'mcq',
      q: 'Giant elliptical galaxies such as M84 and M86 are most often found',
      choices: [
        'isolated in the voids between superclusters',
        'inside the spiral arms of large disk galaxies',
        'as small satellites orbiting the Milky Way',
        'near the centers of rich clusters of galaxies'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'Rich, regular clusters are dominated by ellipticals and lenticulars, and giant ellipticals sit near their centers (M84 and M86 are the largest galaxies in the Virgo cluster). Galaxies that sink toward a cluster’s center merge with or are cannibalized by the central giant, which keeps growing.\n• "isolated in the voids" — Voids are nearly empty, and giant ellipticals are found in the densest places.\n• "inside spiral arms" — Arms are parts of a single galaxy; a giant galaxy can’t sit in another’s arm.\n• "small satellites of the Milky Way" — Our satellites are dwarfs like Leo I and the Magellanic Clouds.',
      takeaway: 'Environment shapes galaxies: crowded rich clusters → ellipticals and S0s (giants at the center); sparse groups → spirals and irregulars.'
    },
    {
      source: 'New · Colliding, merging & cannibal galaxies',
      type: 'mcq',
      q: 'When two galaxies collide, what usually happens to their stars and to their interstellar gas?',
      choices: [
        'The stars smash together and explode, while the gas passes through untouched',
        'Both stars and gas pass straight through with no effect at all',
        'The stars almost never hit each other, but the gas clouds collide violently, which can strip the gas or trigger bursts of star formation',
        'All the stars are swallowed by the galaxies’ central black holes'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'Stars are tiny compared with the distances between them, so they initially pass each other. Gas and dust clouds fill large volumes, so they collide violently — either stripping gas from the galaxies or compressing it and triggering prolific star formation. Gravity can also fling stars into tidal tails and intergalactic space.\n• "stars smash together … gas untouched" — Exactly backwards.\n• "no effect at all" — The gas collides and tidal forces reshape both galaxies (e.g. the Mice).\n• "swallowed by black holes" — Black holes affect only nearby material; nearly all stars are unaffected.',
      takeaway: 'Galaxy collision rule: stars miss, gas hits. Gas collisions → starbursts or stripping; gravity → tails and mergers.'
    },
    {
      source: 'New · Colliding, merging & cannibal galaxies',
      type: 'mcq',
      q: 'The starburst galaxy M82 (the chapter-opening image) shows a frenzy of star formation and jets of gas. What most likely triggered this?',
      choices: [
        'A close passage near its neighbor M81, whose gravity disturbed and compressed M82’s gas',
        'Its central black hole suddenly forming out of nothing',
        'Its gas finally cooling after 13 billion years in total isolation',
        'Dark matter turning into stars'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'Both M82’s central starburst and its gas jets are believed to have been initiated by its passage near M81. The tidal interaction compressed M82’s gas clouds, setting off a burst of star formation; radio images show hydrogen streamers linking the galaxies of the M81 group.\n• "black hole forming out of nothing" — Black holes don’t appear suddenly, and the slides credit the interaction.\n• "cooling after 13 billion years in isolation" — M82 isn’t isolated — it’s in a group of about a dozen galaxies.\n• "Dark matter turning into stars" — Dark matter doesn’t form stars; it only adds gravity.',
      takeaway: 'Starbursts are usually set off by gravitational interactions — close passes, collisions and mergers — that compress gas.'
    },
    {
      source: 'New · Colliding, merging & cannibal galaxies',
      type: 'mcq',
      q: 'The Cartwheel Galaxy has a bright ring of young blue stars. How do astronomers think the ring formed?',
      choices: [
        'It is an ordinary Sa galaxy seen exactly face-on',
        'Dark matter in its halo glows blue',
        'Its central black hole blew a bubble of hot gas',
        'A smaller galaxy plunged through its center, sending out a circular density wave — like a ripple from a rock thrown in a pond — that triggered star formation'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'The Cartwheel (500 million ly away) is likely the result of a smaller galaxy passing through the middle of the larger one. The passage created a circular density wave, analogous to a ripple in a pond, which compressed gas and triggered a ring of new, bright blue and white stars.\n• "ordinary Sa seen face-on" — Sa galaxies show tightly wound spiral arms around a big bulge, not an empty ring.\n• "Dark matter glows blue" — Dark matter emits no light at all.\n• "black hole blew a bubble" — The ring is star formation in the disk, linked to the intruder galaxy.',
      takeaway: 'Rings and arms both come from density waves: a spiral wave makes arms; a head-on collision makes a circular wave and a ring of new stars.'
    },
    {
      source: 'New · Colliding, merging & cannibal galaxies',
      type: 'mcq',
      q: 'What is the difference between a galactic merger and galactic cannibalism?',
      choices: [
        'There is no difference; they are two names for the same event',
        'In a merger, galaxies of comparable size combine; in cannibalism, a large galaxy pulls apart and absorbs a much smaller one',
        'A merger involves only gas, while cannibalism involves only stars',
        'Mergers happen only between ellipticals; cannibalism only between spirals'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'Both end with one galaxy, but the size ratio differs. In a merger, comparable galaxies combine (e.g. the two spirals of NGC 6240, whose two supermassive black holes will also merge). In cannibalism, a big galaxy tidally shreds and absorbs a small one (the Milky Way and the Canis Major Dwarf; giant ellipticals at cluster centers).\n• "no difference" — The key terms are defined differently by relative size.\n• "only gas … only stars" — Both involve whole galaxies — stars, gas and dark matter.\n• "only ellipticals … only spirals" — Any types can merge or be cannibalized; NGC 6240 is two spirals.',
      takeaway: 'Merger = equals combine. Cannibalism = big eats small. Both build bigger galaxies, and mergers of spirals can make ellipticals.'
    },
    {
      source: 'New · Dark matter in galaxies & clusters',
      type: 'mcq',
      q: 'What is gravitational lensing?',
      choices: [
        'The bending of light from a distant object by the gravity of a massive galaxy or cluster between it and us, producing arcs, rings or multiple images',
        'The magnification of starlight by the lenses of a large refracting telescope',
        'The blurring of starlight by turbulence in Earth’s atmosphere',
        'The redshifting of light from galaxies moving away from us'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'Mass bends the path of light. A massive galaxy or cluster (including its dark matter) between us and a more distant galaxy or quasar acts like a lens, so the distant object appears in different places than it really is — as arcs, rings or multiple images, often magnified. The amount of bending reveals the lens’s total mass.\n• "lenses of a large refracting telescope" — That’s ordinary optics (Ch 3), not gravity.\n• "blurring by Earth’s atmosphere" — That is seeing, corrected by adaptive optics.\n• "redshifting of receding galaxies" — That is the Doppler/cosmological redshift behind Hubble’s law.',
      takeaway: 'Gravitational lensing = gravity bending light. Because all mass bends light, lensing weighs visible + dark matter together — the best way to map dark matter.'
    },
    {
      source: 'New · Dark matter in galaxies & clusters',
      type: 'mcq',
      q: 'Galaxies in clusters move so fast that the cluster’s visible mass could not hold them together. What do astronomers conclude?',
      choices: [
        'The clusters are flying apart and will disappear within a few million years',
        'Hubble’s law speeds up the galaxies inside clusters',
        'Large amounts of dark matter must lie between the galaxies, supplying the extra gravity',
        'The galaxies’ speeds are illusions caused by gravitational lensing'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'No cluster has enough observable mass to account for its galaxies’ motions, yet clusters are old, stable structures (full of old ellipticals and bound hot gas). So a large amount of unseen dark matter must lie between the galaxies.\n• "flying apart" — Clusters are long-lived; they would have dispersed long ago if unbound.\n• "Hubble’s law speeds up galaxies inside clusters" — The Hubble flow describes separation between clusters, not motions within a bound cluster.\n• "illusions caused by lensing" — Galaxy speeds come from Doppler shifts in their spectra, which lensing doesn’t change.',
      takeaway: 'Moving too fast for the visible mass to hold — stars in galaxies, galaxies in clusters, hot gas in clusters — always means dark matter.'
    },
    {
      source: 'New · Dark matter in galaxies & clusters',
      type: 'mcq',
      q: 'In the colliding cluster of Fig 17-30d (the “Bullet Cluster”), the hot gas (red, seen in X-rays) is in a different place from most of the mass (blue, mapped by gravitational lensing). What does this show?',
      choices: [
        'Dark matter is just hot gas that has cooled off',
        'Most of the mass is dark matter that passed through the collision along with the galaxies, while the colliding gas was slowed — so dark matter is not ordinary gas',
        'Gravitational lensing does not work in clusters of galaxies',
        'X-rays are bent more strongly by gravity than visible light'
      ],
      correct: 1,
      difficulty: 'H',
      explanation: 'When the two clusters collided, their hot gas clouds slammed into each other and slowed down (like gas in colliding galaxies). The dark matter interacts almost only through gravity, so it sailed through with the galaxies. Lensing therefore finds most of the mass away from most of the ordinary matter — strong evidence that dark matter is real and is something other than gas.\n• "hot gas that has cooled" — Then it would still sit with the gas and would glow at other wavelengths.\n• "lensing does not work in clusters" — Lensing is exactly what mapped the blue mass.\n• "X-rays bent more strongly" — Gravity bends all wavelengths of light equally.',
      takeaway: 'Dark matter barely interacts except by gravity: it passes through collisions that stop ordinary gas. Separating the two is a direct dark-matter detection.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'To find the distance to a nearby galaxy using a Cepheid variable star in it, which two quantities must an astronomer measure?',
      choices: [
        'The Cepheid’s surface temperature and its radius',
        'The galaxy’s redshift and its rotation speed',
        'The Cepheid’s mass and its spectral type',
        'The Cepheid’s pulsation period and its apparent brightness'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'The period, through the period–luminosity relation, gives the Cepheid’s true luminosity. Comparing that luminosity with the measured apparent brightness (inverse-square law) gives the distance. This works out to about 50 Mpc.\n• "temperature and radius" — In principle these give luminosity, but they aren’t what the Cepheid method uses, and a star’s radius can’t be measured directly in another galaxy.\n• "redshift and rotation speed" — Redshift → Hubble’s law; rotation speed → Tully–Fisher. Different methods.\n• "mass and spectral type" — Not part of the Cepheid method.',
      takeaway: 'Cepheid method = period (→ luminosity) + apparent brightness (→ distance). Every standard candle needs a known luminosity plus a measured brightness.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'Using Hubble’s law with H₀ ≈ 70 km/s/Mpc, about how far away is a galaxy that is receding at 14,000 km/s?',
      choices: [
        '200 Mpc',
        '20 Mpc',
        '980,000 Mpc',
        '0.005 Mpc'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'Rearrange v = H₀ × d to d = v ÷ H₀ = 14,000 km/s ÷ 70 km/s/Mpc = 200 Mpc (≈ 650 million ly). With the textbook fit H₀ = 73.5 you get ≈ 190 Mpc — still closest to 200.\n• "20 Mpc" — Off by a factor of ten (would recede at only ≈ 1400 km/s).\n• "980,000 Mpc" — Multiplied v × H₀ instead of dividing.\n• "0.005 Mpc" — Divided H₀ by v (upside down).',
      takeaway: 'd = v ÷ H₀. Check units: (km/s) ÷ (km/s per Mpc) leaves Mpc. Bigger velocity → proportionally bigger distance.'
    },
    {
      source: 'New · Measuring distances & Hubble’s law',
      type: 'mcq',
      q: 'Which distance indicator can measure the distances to the most remote galaxies, out to more than 1000 Mpc?',
      choices: [
        'Parallax',
        'Cepheid variables',
        'Type Ia supernovae',
        'RR Lyrae variables'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'Fig 17-33: Type Ia supernovae work from about 1 Mpc to over 1000 Mpc. They all reach nearly the same peak luminosity (a white dwarf pushed past 1.4 M⊙), billions of times the Sun’s, briefly outshining their whole galaxy.\n• "Parallax" — Geometry that works only to about 150 pc, even with Gaia.\n• "Cepheid variables" — 1 kpc to about 50 Mpc.\n• "RR Lyrae variables" — Only ≈ 100 L⊙; 5 to 800 kpc.',
      takeaway: 'The brighter the standard candle, the farther it reaches: parallax < RR Lyrae < Cepheids < Tully–Fisher < Type Ia supernovae (then Hubble’s law).'
    },
    {
      source: 'New · Measuring distances & Hubble’s law',
      type: 'mcq',
      q: 'The Tully–Fisher relation is used to find distances to spiral galaxies. What does it relate?',
      choices: [
        'A galaxy’s redshift to its distance',
        'A spiral galaxy’s rotation speed (measured from the width of its 21-cm line) to its luminosity',
        'A Cepheid’s pulsation period to its luminosity',
        'A galaxy’s color to its age'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'A spiral that rotates faster must be more massive, so it has more stars and is more luminous. Measuring the rotation speed (the broadening of its 21-cm line) gives its luminosity; comparing with the apparent brightness gives the distance (≈ 0.7–150 Mpc).\n• "redshift to distance" — That is the Hubble law.\n• "Cepheid period to luminosity" — That is the period–luminosity relation.\n• "color to age" — Color hints at stellar populations but isn’t the Tully–Fisher relation.',
      takeaway: 'All standard-candle methods share one structure: something measurable at any distance (period, rotation speed, peak brightness) → luminosity → distance.'
    },
    {
      source: 'New · Measuring distances & Hubble’s law',
      type: 'mcq',
      q: 'In the expanding chocolate-chip cake analogy for Hubble’s law, what would an observer sitting on any one chip see?',
      choices: [
        'Only the chips near the center of the cake moving away',
        'All other chips moving toward it',
        'Nearby chips moving away faster than distant chips',
        'All other chips moving away, with more distant chips receding faster'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'As the dough rises, every gap between chips grows by the same factor, so a chip twice as far away separates twice as fast — v ∝ d, Hubble’s law — and every chip sees the same thing. The chips stand for superclusters; no chip is at the center.\n• "Only the chips near the center" — No chip is special; the pattern looks the same from everywhere.\n• "moving toward it" — The cake is expanding, so everything separates.\n• "Nearby faster than distant" — Backwards; distance and speed rise together.',
      takeaway: 'Hubble’s law looks the same from every galaxy: it means the whole universe is expanding, not that we are at its center.'
    }
  ],
  finalExam: [
    {
      source: 'New · final',
      type: 'mcq',
      q: 'A galaxy has a bar of stars through its center, a small central bulge, and loosely wound spiral arms that begin at the ends of the bar. What is its Hubble type?',
      choices: [
        'SBa',
        'Sc',
        'SBc',
        'S0'
      ],
      correct: 2,
      difficulty: 'E',
      explanation: 'Bar with arms from its ends → SB. Small bulge + loose arms → c. Together: SBc.\n• "SBa" — Barred, but “a” means a LARGE bulge and TIGHT arms.\n• "Sc" — Right bulge and winding, but ignores the bar.\n• "S0" — Lenticulars have no spiral arms at all.',
      takeaway: 'Classify spirals in two steps: bar? (SB vs S), then bulge/winding (a big/tight → c small/loose).'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'Galaxy A is three times as far from us as galaxy B. According to Hubble’s law, how does A’s recessional velocity compare with B’s?',
      choices: [
        'A recedes 3 times as fast as B',
        'A and B recede at the same speed',
        'A recedes one-third as fast as B',
        'A recedes 9 times as fast as B'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'Hubble’s law v = H₀ × d is a straight-line proportion: triple the distance, triple the speed.\n• "the same speed" — That would contradict the Hubble flow, where speed grows with distance.\n• "one-third as fast" — Backwards — speed increases with distance.\n• "9 times as fast" — Squares the ratio; Hubble’s law is linear, not an inverse-square law.',
      takeaway: 'v ∝ d: any distance ratio is the same velocity ratio. Don’t square it — that’s only for brightness.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'When astronomers use gravitational lensing to measure the mass of a rich cluster of galaxies, what do they typically find?',
      choices: [
        'The mass exactly equals the mass of the cluster’s visible stars',
        'The total mass is far greater than the mass of all its visible galaxies and hot gas, revealing dark matter',
        'There is no mass at all in the space between the galaxies',
        'Lensing can measure only the mass of the single brightest galaxy'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'Lensing responds to all mass. The bending produced by rich clusters requires far more mass than their galaxies and hot gas contain, and lensing maps show this extra (dark) mass spread through the cluster and even along filaments between clusters.\n• "equals the visible stars" — Even the hot gas outweighs the stars, and dark matter outweighs both.\n• "no mass between the galaxies" — Lensing and galaxy speeds both show mass between the galaxies.\n• "only the brightest galaxy" — Lensing measures the total mass inside the light paths, whether or not it shines.',
      takeaway: 'Lensing weighs everything — visible or not — and always finds that clusters are mostly dark matter.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'The Milky Way belongs to which kind of cluster?',
      choices: [
        'A poor, irregular cluster of about 50 galaxies called the Local Group',
        'A rich, regular cluster of thousands of galaxies called the Coma cluster',
        'The Virgo cluster, as its central giant elliptical galaxy',
        'No cluster at all; the Milky Way is an isolated galaxy'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'The Milky Way is one of the two dominant galaxies in the Local Group — a poor (fewer than 1000 members, ≈ 50) and irregular (lopsided) cluster that also contains Andromeda and many dwarfs.\n• "Coma cluster" — A rich, regular cluster 300 million ly away.\n• "Virgo’s central giant elliptical" — The Milky Way is a barred spiral, and Virgo (54 Mly away) is a separate rich cluster; its central giants are M84/M86-type ellipticals.\n• "isolated" — The Milky Way has a dozen satellites and is bound to Andromeda.',
      takeaway: 'Local Group = poor + irregular + ≈ 50 galaxies, led by the Milky Way and Andromeda. Rich regular clusters (Coma) are a different breed.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'Why do astronomers need a “ladder” of several different methods to measure distances to galaxies?',
      choices: [
        'Because every method gives the same answer, so using many saves time',
        'Because galaxies are too faint to have measurable spectra',
        'Because each method works only over a limited range of distances, and each farther method is calibrated using the closer ones',
        'Because Hubble’s law works only for nearby galaxies'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'Parallax reaches only ≈ 150 pc, RR Lyrae to ≈ 800 kpc, Cepheids to ≈ 50 Mpc, Tully–Fisher to ≈ 150 Mpc, Type Ia supernovae beyond 1000 Mpc. Each rung must be calibrated with distances from the rung below (e.g. Cepheids in galaxies that also host Type Ia supernovae), so the methods form a ladder.\n• "same answer, saves time" — The point is that no single method covers all distances.\n• "too faint to have spectra" — Galaxy spectra are routinely measured (that’s how redshifts are found).\n• "Hubble’s law works only nearby" — It’s the opposite: Hubble’s law is most useful for the MOST distant galaxies, where local motions are small compared with the Hubble flow.',
      takeaway: 'Distance ladder: short-range methods calibrate long-range ones. Brighter candles reach farther; Hubble’s law caps the ladder.'
    }
  ]
};
