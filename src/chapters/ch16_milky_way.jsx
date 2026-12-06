import React from 'react';
import { Callout, Table, Eq, Worked, Figure, ExamTip, Mnemonic, AnchorImage } from '../components/Visual.jsx';

// ---------------------------------------------------------------------------
// Local diagrams for Chapter 16
// ---------------------------------------------------------------------------
const AX = '#334155';
const GRID = '#e2e8f0';
const BLUE = '#2563eb';
const ROSE = '#e11d48';
const AMBER = '#d97706';
const INDIGO = '#6366f1';

/** Edge-on schematic of the Milky Way with the key numbers. */
function EdgeOnMilkyWay({ maxWidth = 640 }) {
  const cx = 230, cy = 140;
  const globs = [[140, 60], [300, 55], [350, 90], [120, 210], [280, 215], [380, 190], [90, 110], [230, 45], [330, 235], [170, 235], [60, 160], [400, 120]];
  const sunX = cx - 0.52 * 200;
  return (
    <svg viewBox="0 0 640 300" width="100%" style={{ maxWidth }} role="img" aria-label="Edge-on diagram of the Milky Way: disk, bulge, halo, globular clusters and the Sun">
      <defs>
        <marker id="c16-arr" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto-start-reverse">
          <path d="M0,0 L8,4 L0,8 z" fill={AX} />
        </marker>
      </defs>
      <ellipse cx={cx} cy={cy} rx="210" ry="115" fill="#eef2ff" stroke="#a5b4fc" strokeDasharray="5 4" />
      {globs.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3.2" fill={ROSE} />)}
      <ellipse cx={cx} cy={cy} rx="200" ry="6" fill="#93c5fd" stroke={BLUE} />
      <ellipse cx={cx} cy={cy} rx="38" ry="20" fill="#fde68a" stroke={AMBER} />
      <circle cx={cx} cy={cy} r="3" fill="#111827" />
      <circle cx={sunX} cy={cy} r="4.5" fill="#facc15" stroke="#92400e" strokeWidth="1.5" />
      <text x={sunX} y={cy - 12} fontSize="11" textAnchor="middle" fill={AX} fontWeight="700">Sun</text>
      <line x1={sunX} y1={cy + 22} x2={cx} y2={cy + 22} stroke={AX} markerStart="url(#c16-arr)" markerEnd="url(#c16-arr)" />
      <text x={(sunX + cx) / 2} y={cy + 36} fontSize="10.5" textAnchor="middle" fill={AX}>26,000 ly ≈ 8 kpc</text>
      <line x1={cx - 200} y1="272" x2={cx + 200} y2="272" stroke={AX} markerStart="url(#c16-arr)" markerEnd="url(#c16-arr)" />
      <text x={cx} y="290" fontSize="10.5" textAnchor="middle" fill={AX}>disk ≈ 100,000 ly (≈ 31 kpc) across, only ≈ 2000 ly thick</text>
      <rect x="450" y="30" width="12" height="8" fill="#93c5fd" stroke={BLUE} />
      <text x="468" y="38" fontSize="11" fill={AX} fontWeight="700">DISK</text>
      <text x="450" y="53" fontSize="10.5" fill={AX}>young Pop I stars, gas &amp; dust,</text>
      <text x="450" y="66" fontSize="10.5" fill={AX}>spiral arms, star formation</text>
      <rect x="450" y="86" width="12" height="8" fill="#fde68a" stroke={AMBER} />
      <text x="468" y="94" fontSize="11" fill={AX} fontWeight="700">CENTRAL BULGE + BAR</text>
      <text x="450" y="109" fontSize="10.5" fill={AX}>X-shaped star swarm; nucleus</text>
      <text x="450" y="122" fontSize="10.5" fill={AX}>holds black hole Sgr A*</text>
      <circle cx="456" cy="146" r="4" fill={ROSE} />
      <text x="468" y="150" fontSize="11" fill={AX} fontWeight="700">GLOBULAR CLUSTERS</text>
      <text x="450" y="165" fontSize="10.5" fill={AX}>old Pop II, spread through halo</text>
      <rect x="450" y="186" width="12" height="8" fill="#eef2ff" stroke={INDIGO} />
      <text x="468" y="194" fontSize="11" fill={AX} fontWeight="700">HALO (sphere)</text>
      <text x="450" y="209" fontSize="10.5" fill={AX}>old, metal-poor Pop II stars</text>
      <text x="450" y="222" fontSize="10.5" fill={AX}>+ dark matter (most of mass)</text>
    </svg>
  );
}

/** The Galaxy's rotation curve vs the Keplerian expectation. */
function RotationCurve({ maxWidth = 480 }) {
  const x0 = 60, y0 = 250, x1 = 460, y1 = 30;
  const X = (d) => x0 + (d / 65000) * (x1 - x0);
  const Y = (v) => y0 - (v / 300) * (y0 - y1);
  const obs = [[0, 0], [2000, 150], [5000, 222], [8000, 200], [11000, 190], [16000, 225], [22000, 238], [30000, 228], [38000, 222], [46000, 245], [52000, 268], [60000, 270], [64000, 272]];
  const kep = [];
  for (let r = 37000; r <= 64000; r += 1000) kep.push([r, 222 * Math.sqrt(37000 / r)]);
  const pts = (a) => a.map(([d, v]) => `${X(d).toFixed(1)},${Y(v).toFixed(1)}`).join(' ');
  return (
    <svg viewBox="0 0 480 300" width="100%" style={{ maxWidth }} role="img" aria-label="Rotation curve: observed speeds stay flat while the expected Keplerian speeds fall">
      <defs>
        <marker id="c16-rc" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto-start-reverse">
          <path d="M0,0 L8,4 L0,8 z" fill={AX} />
        </marker>
      </defs>
      {[100, 200, 300].map((v) => <line key={v} x1={x0} x2={x1} y1={Y(v)} y2={Y(v)} stroke={GRID} />)}
      <line x1={x0} y1={y0} x2={x1} y2={y0} stroke={AX} strokeWidth="1.5" />
      <line x1={x0} y1={y0} x2={x0} y2={y1} stroke={AX} strokeWidth="1.5" />
      {[0, 20000, 40000, 60000].map((d) => <text key={d} x={X(d)} y={y0 + 15} fontSize="10" textAnchor="middle" fill={AX}>{d.toLocaleString('en-US')}</text>)}
      {[0, 100, 200, 300].map((v) => <text key={v} x={x0 - 6} y={Y(v) + 4} fontSize="10" textAnchor="end" fill={AX}>{v}</text>)}
      <text x={(x0 + x1) / 2} y={y0 + 34} fontSize="12" textAnchor="middle" fill={AX}>distance from galactic center (ly)</text>
      <text x="18" y={(y0 + y1) / 2} fontSize="12" textAnchor="middle" fill={AX} transform={`rotate(-90 18 ${(y0 + y1) / 2})`}>orbital speed (km/s)</text>
      <polyline points={pts(obs)} fill="none" stroke={BLUE} strokeWidth="3" />
      <polyline points={pts(kep)} fill="none" stroke={ROSE} strokeWidth="2.5" strokeDasharray="7 5" />
      <text x={X(20000)} y={Y(262)} fontSize="11" fill={BLUE} fontWeight="700">observed: stays flat / high</text>
      <text x={X(40000)} y={Y(140)} fontSize="11" fill={ROSE} fontWeight="700">expected if only the</text>
      <text x={X(40000)} y={Y(140) + 13} fontSize="11" fill={ROSE} fontWeight="700">visible matter existed</text>
      <line x1={X(61500)} y1={Y(266)} x2={X(61500)} y2={Y(176)} stroke={AX} markerStart="url(#c16-rc)" markerEnd="url(#c16-rc)" />
      <text x={X(60500)} y={Y(232)} fontSize="10.5" textAnchor="end" fill={AX} fontWeight="700">gap = pull of</text>
      <text x={X(60500)} y={Y(232) + 13} fontSize="10.5" textAnchor="end" fill={AX} fontWeight="700">dark matter</text>
      <line x1={X(26000)} y1={y0 - 2} x2={X(26000)} y2={Y(236) + 8} stroke="#a16207" strokeDasharray="3 3" />
      <text x={X(26000) + 6} y={Y(40)} fontSize="10.5" textAnchor="start" fill="#a16207" fontWeight="700">Sun: 26,000 ly, ≈ 240 km/s</text>
    </svg>
  );
}

/** Hydrogen spin flip that makes 21-cm radiation. */
function SpinFlip({ maxWidth = 460 }) {
  const Atom = ({ px, ex, eUp, label1, label2 }) => (
    <g>
      <text x={px + 25} y="18" fontSize="11" textAnchor="middle" fill={AX} fontWeight="700">{label1}</text>
      <circle cx={px} cy="90" r="18" fill="#fecaca" stroke={ROSE} strokeWidth="2" />
      <text x={px} y="95" fontSize="12" textAnchor="middle" fill={ROSE} fontWeight="700">p⁺</text>
      <line x1={px} y1="122" x2={px} y2="58" stroke={ROSE} strokeWidth="2.5" markerEnd="url(#c16-sf)" />
      <circle cx={ex} cy="72" r="10" fill="#bfdbfe" stroke={BLUE} strokeWidth="2" />
      <text x={ex} y="76" fontSize="10" textAnchor="middle" fill={BLUE} fontWeight="700">e⁻</text>
      {eUp
        ? <line x1={ex} y1="96" x2={ex} y2="48" stroke={BLUE} strokeWidth="2.5" markerEnd="url(#c16-sf)" />
        : <line x1={ex} y1="48" x2={ex} y2="96" stroke={BLUE} strokeWidth="2.5" markerEnd="url(#c16-sf)" />}
      <text x={px + 25} y="152" fontSize="11" textAnchor="middle" fill={AX}>{label2}</text>
    </g>
  );
  return (
    <svg viewBox="0 0 460 165" width="100%" style={{ maxWidth }} role="img" aria-label="Hydrogen spin flip: parallel spins (higher energy) flip to opposite spins (lower energy), emitting a 21-centimeter radio photon">
      <defs>
        <marker id="c16-sf" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 z" fill={AX} />
        </marker>
      </defs>
      <Atom px={70} ex={120} eUp label1="spins parallel (same way)" label2="HIGHER energy" />
      <line x1="170" y1="90" x2="275" y2="90" stroke={AX} strokeWidth="2" markerEnd="url(#c16-sf)" />
      <text x="222" y="80" fontSize="11" textAnchor="middle" fill={AX} fontWeight="700">spin flip</text>
      <path d="M180,112 q6,-8 12,0 t12,0 t12,0 t12,0 t12,0 t12,0 t12,0" fill="none" stroke={INDIGO} strokeWidth="2" />
      <text x="222" y="134" fontSize="10.5" textAnchor="middle" fill={INDIGO} fontWeight="700">emits a 21-cm radio photon</text>
      <Atom px={320} ex={370} eUp={false} label1="spins opposite" label2="LOWER energy" />
    </svg>
  );
}

export default {
  id: 16,
  label: 'Ch 16',
  longLabel: 'Chapter 16',
  title: 'The Milky Way Galaxy',
  subtitle: 'Discovering galaxies, Cepheid distances, interstellar dust, 21-cm mapping, disk/bulge/bar/halo, Population I vs II, Sgr A*, rotation and dark matter',
  objective:
    'Chapter 16 tours our own Galaxy from the inside: how astronomers learned that the Milky Way is one galaxy among billions, how Cepheid variables measure distance, why interstellar dust hides most of the Galaxy and how radio (21-cm) and infrared views see through it, the Galaxy’s anatomy (disk, central bulge, bar, halo, spiral arms) and its two populations of stars, the supermassive black hole Sgr A* at the center, and how the flat rotation curve reveals dark matter. The final asks for the key numbers (disk 100,000 ly × 2000 ly; Sun 26,000 ly ≈ 8 kpc from the center; a 230-million-year orbit; a 4.3-million-M⊙ black hole) and the reasoning behind them.',
  blocks: [
    // -----------------------------------------------------------------------
    {
      id: 'discovering-galaxies',
      title: 'The Milky Way and the discovery of galaxies',
      subtitle: 'What a galaxy is, Herschel’s mistake, Shapley’s globular clusters, the Shapley–Curtis debate, Hubble’s proof',
      images: [
        { src: 'ch16_milky_way/ch16_s004_1.jpg', alt: 'Left: edge-on drawing of the Milky Way showing the thin disk, the Sun in the disk, and a halo dotted with star clusters. Right: face-on artist view of a barred spiral with the solar system marked partway out', caption: 'Slides 4–5 — Fig 16-1: the Milky Way edge-on (disk + halo) and face-on (two major arms spiraling from the ends of a central bar).' },
        { src: 'ch16_milky_way/ch16_s006_1.jpg', alt: 'Lord Rosse’s giant 1845 telescope tube between stone walls, his hand sketch of the spiral M51, and a modern photo of M51 and its companion NGC 5195', caption: 'Slides 6–8 — Fig 16-2: Lord Rosse’s 1.8-m telescope (1845), his sketch of the spiral M51, and a modern photo of the Whirlpool Galaxy (≈ 20 million ly away).' }
      ],
      content: (
        <>
          <p>
            A <strong>galaxy</strong> is an enormous collection of stars, stellar remnants, gas, dust and dark matter, all held together by
            their mutual gravity. Ours is the <strong>Milky Way Galaxy</strong>: roughly 200 billion stars in a flattened, rotating disk about
            100,000 light-years across. The faint band of light called “the Milky Way” that crosses a dark night sky is simply our view of
            that disk from the inside: when you look along the plane of the disk you look through billions of distant stars that blur
            together. Galileo first saw with a telescope that the band is made of individual stars.
          </p>
          <p>
            Figuring out what we live in was hard precisely because we are inside it. Three steps in the story show up on the final:
          </p>
          <Table
            headers={['Who / when', 'What they did', 'What they concluded (and why it was right or wrong)']}
            rows={[
              ['William Herschel (1780s)', 'Counted how many stars he could see in hundreds of directions.', 'Counts were about equal all around the band, so he put the Sun near the center of a flattened star system. WRONG: interstellar dust blocks visible light beyond a few thousand ly in every direction, so everyone sees a “bubble” that looks centered on them.'],
              ['Harlow Shapley (1917–1918)', 'Measured distances to about 100 globular clusters using variable stars in them.', 'The globular clusters form a huge sphere centered on a point far away in Sagittarius, so the Sun is NOT at the center. RIGHT about our off-center position (his size estimate was too big because he did not correct for dust).'],
              ['Shapley–Curtis debate (1920)', 'Public debate over whether the Milky Way is the whole universe.', 'Shapley: spiral “nebulae” are clouds inside the Milky Way. Curtis: they are separate galaxies (“island universes”). The debate itself was inconclusive.'],
              ['Edwin Hubble (1923–1924)', 'Found Cepheid variable stars in the Andromeda “nebula” with the 2.5-m telescope at Mount Wilson.', 'Their distances placed Andromeda far outside the Milky Way: spiral nebulae are other galaxies. The Milky Way is one galaxy among billions.']
            ]}
          />
          <p>
            Before the 1920s, any fuzzy patch of light in a telescope was called a <strong>nebula</strong> (plural nebulae, Latin for “cloud”).
            Some really are gas clouds (the Orion Nebula), but others turned out to be whole galaxies. The first hint came in 1845, when Lord
            Rosse built a 1.8-m telescope (the biggest of its day, a jump in resolution comparable to launching the Hubble Space Telescope)
            and saw that some nebulae, such as M51, have <em>spiral</em> structure. Nobody could tell how far away they were until Hubble used
            Cepheids (next block) as distance markers.
          </p>
          <p>
            Why globular clusters worked for Shapley: globular clusters are dense balls of hundreds of thousands of old stars that orbit the
            center of the Galaxy in a spherical swarm (the halo). Most of them lie above or below the dusty disk, so dust does not hide them,
            and they swarm around the true center rather than around us. Find the center of the swarm and you have found the center of the
            Galaxy: toward the constellation <strong>Sagittarius</strong>.
          </p>
          <Callout kind="warn" title="Two meanings of “Milky Way”">
            “The Milky Way” is both the band of light in the night sky and the whole Galaxy we live in. The band is just the disk seen edge-on
            from inside. And the Milky Way is NOT the universe: it is an ordinary barred spiral galaxy, one of many billions.
          </Callout>
          <Mnemonic title="Herschel in the smoky bar" means="Dust fooled Herschel into putting the Sun at the center; Shapley used globular clusters (which swarm around the true center) to show we are off to the side, toward Sagittarius at the center.">
            Herschel is the drunk guy in a smoke-filled bar who can only see about ten feet in any direction and decides he must be the
            center of the party. Shapley ignores the smoke and watches where the old-timers (globular clusters) are all crowding around —
            the real action is way over by the Sagittarius booth, and we’re stuck in the corner by the toilets.
          </Mnemonic>
          <ExamTip>
            Quiz 15–17 #1 asked what the Milky Way Galaxy is (one of many billions of galaxies — not unique, not the whole universe), and #5
            asked what misled Herschel (interstellar dust). Likely variants: who proved other galaxies exist (Hubble, using Cepheids in
            Andromeda), what Shapley used to find the center (globular clusters), and what the Shapley–Curtis debate was about.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'cepheids',
      title: 'Cepheid variables: the cosmic yardstick',
      subtitle: 'The period–luminosity relation, RR Lyrae stars, and how a pulsation period becomes a distance',
      images: [
        { src: 'ch16_milky_way/ch16_s011_1.jpg', alt: 'Graph of luminosity in solar units versus pulsation period in days: Type I Cepheids rise from a few hundred solar luminosities at 1–2 days to about 30,000 at 50 days; RR Lyrae stars cluster near 100 solar luminosities at periods under a day', caption: 'Slide 11 — Fig 16-4: the period–luminosity relation. Longer-period Cepheids are more luminous; RR Lyrae stars all have about the same luminosity.' },
        { src: 'ch16_milky_way/ch16_s009_1.jpg', alt: 'Hubble image of spiral galaxy M100 with insets showing one Cepheid variable at different brightness stages', caption: 'Slides 9–10 — Fig 16-3: a Cepheid in galaxy M100. Its brightness cycle (several weeks) gave M100’s distance: 50 million ly (15.2 Mpc).' }
      ],
      content: (
        <>
          <p>
            A <strong>Cepheid variable</strong> is a pulsating yellow supergiant (Ch 13): it swells and shrinks, and its brightness rises and
            falls on a very regular cycle — its <strong>pulsation period</strong>. In 1912 Henrietta Leavitt noticed that, among Cepheids in the
            Small Magellanic Cloud (all at about the same distance from us), the ones with longer periods were brighter. That is the{' '}
            <strong>period–luminosity relation</strong>: the longer a Cepheid takes to pulse, the more luminous it really is.
          </p>
          <Table
            headers={['Variable star', 'Period', 'Luminosity', 'Where found', 'Use']}
            rows={[
              ['Type I (classical) Cepheid', '1 to 50 days', 'A few hundred up to ≈ 30,000 L⊙ — longer period = brighter', 'Throughout the Galaxy (disk) and in other galaxies', 'Distances to star clusters and nearby galaxies (out to tens of millions of ly)'],
              ['RR Lyrae', 'Less than 1 day', 'All about the same, ≈ 100 L⊙', 'Globular clusters (halo)', 'Distances to globular clusters (Shapley’s method)']
            ]}
          />
          <p>
            Why this matters: the hardest thing in astronomy is distance. If you know how much light a star truly emits (its{' '}
            <strong>luminosity</strong>) and you measure how bright it <em>looks</em> (its apparent brightness), the inverse-square law tells
            you how far away it must be. A Cepheid hands you its luminosity for free — you just time its pulses. An object of known luminosity
            used this way is called a <strong>standard candle</strong>.
          </p>
          <Eq label="inverse-square law" note="Same luminosity, 2× farther → looks ¼ as bright; 3× farther → 1/9 as bright">apparent brightness ∝ luminosity ÷ (distance)²</Eq>
          <Worked
            title="The Cepheid distance recipe"
            steps={[
              'Find a Cepheid in a star cluster or galaxy and record its light curve.',
              'Measure the pulsation period (e.g. 30 days).',
              'Read its luminosity (absolute magnitude) off the period–luminosity graph (≈ 10,000 L⊙ for 30 days).',
              'Measure its apparent brightness (apparent magnitude).',
              'Compare: the dimmer it looks for its known luminosity, the farther away it is. The difference m − M, called the distance modulus, converts directly to distance.'
            ]}
            answer="Period → luminosity → (compare to apparent brightness) → distance"
          />
          <Worked
            title="Worked example — two Cepheids with the same period"
            given="Cepheid A (galaxy 1) and Cepheid B (galaxy 2) both pulse every 20 days, but B looks 1/16 as bright as A."
            steps={[
              'Same period → same luminosity (P–L relation).',
              'So the brightness difference is entirely due to distance: brightness ∝ 1/d².',
              '1/16 as bright → d² is 16× bigger → d is √16 = 4× bigger.'
            ]}
            answer="Galaxy 2 is 4 times farther away than galaxy 1"
          />
          <p>
            The <strong>distance modulus</strong> (a key term) is just the difference between apparent magnitude m and absolute magnitude M:
            m − M = 5 log₁₀(d / 10 pc). You don’t need to calculate with it — only know that a larger m − M means a more distant object.
            Because Cepheids are supergiants thousands of times brighter than the Sun, the Hubble Space Telescope can pick them out in galaxies
            as far away as M100 (50 million ly), where about 20 Cepheids have been found.
          </p>
          <Callout kind="warn" title="Classic trap: luminosity, not apparent brightness">
            The relation is between the period and the star’s TRUE luminosity (absolute magnitude). Apparent magnitude depends on distance
            too, so a far-away long-period Cepheid can look fainter than a nearby short-period one. Any answer pairing the period with
            apparent magnitude, temperature or redshift is wrong.
          </Callout>
          <Mnemonic title="Cepheid stamina" means="Longer pulsation period = higher luminosity; period gives luminosity, comparing with apparent brightness gives distance.">
            Cepheids are like guys bragging at a bar: the longer he can keep the throbbing going (the period), the bigger the real wattage
            (luminosity). Time the throbbing, look up his true wattage on the chart, then notice how dim he looks from across the room — the
            dimmer he looks for a guy that big, the farther away he is.
          </Mnemonic>
          <ExamTip>
            Quiz 15–17 #2 asked what Cepheids measure (distance) and #4 asked which two properties are linked (luminosity/absolute magnitude
            and pulsation period). Ch 17’s #3 asks the same thing again. Variants: two Cepheids with the same apparent brightness but
            different periods (the longer-period one is farther), or with the same period but different brightness (use the inverse-square
            law).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'dust',
      title: 'Interstellar dust hides the Galaxy',
      subtitle: 'The band of the Milky Way, dark rifts, clear windows, and the Galaxy’s magnetic field',
      images: [
        { src: 'ch16_milky_way/ch16_s012_1.jpg', alt: 'Gaia all-sky map of 1.7 billion stars: a bright band of the Milky Way across the middle with dark dust lanes, the galactic center in the middle, and the two Magellanic Clouds below the plane', caption: 'Slides 12–13 — Fig 16-5: Gaia’s map of ≈ 1.7 billion stars. The center (Sagittarius) is in the middle; the dark lanes are dust clouds, not gaps in the stars.' },
        { src: 'ch16_milky_way/ch16_s014_1.jpg', alt: 'Dense field of more than a million stars toward the galactic center, with two globular clusters visible', caption: 'Slide 14 — Fig 16-6: a rare clear window 4° from the galactic nucleus, packed with disk stars and two globular clusters.' }
      ],
      content: (
        <>
          <p>
            Space between the stars is not empty. The disk is laced with <strong>interstellar gas</strong> (mostly hydrogen) and{' '}
            <strong>interstellar dust</strong> — microscopic grains of silicates, carbon compounds and ices, roughly the size of the particles in
            cigarette smoke. The gas is almost transparent to visible light, but dust grains absorb and scatter it. Look along the disk and the
            dust adds up: in visible light we can see only a few thousand light-years before the view goes dark, while the galactic center is
            26,000 ly away. That is why we cannot photograph the center of our own Galaxy at optical wavelengths.
          </p>
          <p>
            The Gaia map shows the result. The bright band is the disk; the <strong>center is toward Sagittarius</strong>. The dark lines and
            blotches are hundreds of dust clouds blocking the stars behind them — not empty regions. The two smudges below the plane are the
            Large and Small Magellanic Clouds, small galaxies orbiting ours. Only in a few lucky directions, like the window in Fig 16-6, is
            the dust thin enough to see deep toward the center.
          </p>
          <Table
            headers={['Wavelength', 'Gets through dust?', 'What it shows in the Milky Way']}
            rows={[
              ['Visible light', 'No — absorbed/scattered within a few thousand ly', 'Nearby stars; dark dust lanes'],
              ['Infrared', 'Yes (long waves slip past small grains)', 'Stars of the bulge and center; dust itself glows because starlight warms it'],
              ['Radio (incl. 21-cm)', 'Yes, easily', 'Hydrogen gas everywhere in the disk → spiral-arm maps; Sgr A at the center'],
              ['X-rays & gamma rays', 'Yes (high-energy photons)', 'Hot gas, flares and jets near the central black hole']
            ]}
          />
          <p>
            <strong>Why long wavelengths win:</strong> a dust grain blocks light whose wavelength is about its own size or smaller. Visible
            light (≈ 0.5 μm) is comparable to a grain, so it is stopped; infrared and radio waves are much longer and pass around the grains.
            This is why the slides keep saying the nucleus is studied “at gamma-ray, X-ray, infrared and radio wavelengths.”
          </p>
          <AnchorImage src={'ch16_milky_way/ch16_s027_1.jpg'} alt="All-sky map of the Milky Way’s magnetic field drawn as swirling texture lines over colors showing amounts of polarizing dust" caption="Slides 27–29 — Fig 16-13: the Galaxy’s magnetic field. Aligned dust grains polarize the light they scatter; brown/orange = most dust, blue = least; the curves trace the field direction." />
          <p>
            Dust also reveals something invisible: the Galaxy’s <strong>magnetic field</strong>. The field lines up elongated dust grains, and
            light scattered by lined-up grains becomes polarized (its vibrations favor one direction). Mapping that polarization across the
            sky (Fig 16-13) traces the field running along the plane of the Galaxy.
          </p>
          <Callout kind="warn" title="Dark ≠ empty">
            The dark rifts in the Milky Way are dust clouds in front of the stars, not holes with no stars. In infrared the same regions are
            full of stars (and the dust glows).
          </Callout>
          <Mnemonic title="Dust is the steamed-up shower door" means="Dust blocks visible light; infrared and radio (and X-/gamma rays) see through it.">
            Interstellar dust is the fogged-up glass shower door: in visible light you can’t see a damn thing going on in the middle of the
            Galaxy. Infrared and radio are the peeping-Tom wavelengths — they look straight through the steam and see everything.
          </Mnemonic>
          <ExamTip>
            Quiz 15–17 #6 asked what prevents us from photographing the galactic center at optical wavelengths (interstellar dust — not gas,
            not glare). Expect variants like “which wavelength would be LEAST useful for studying the galactic center?” (visible) or “what
            are the dark rifts in the Milky Way?” (dust clouds).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'radio-21cm',
      title: '21-cm radio waves map the spiral arms',
      subtitle: 'Hydrogen’s spin flip, Doppler mapping, spiral-arm tracers, and the Sun’s place in the Orion arm',
      images: [
        { src: 'ch16_milky_way/ch16_s015_1.jpg', alt: 'Diagram of a hydrogen atom: proton and electron spinning the same way (higher energy) then opposite ways (lower energy), emitting a 21-cm photon', caption: 'Slide 15 — Fig 16-7: the electron spin flip in hydrogen emits a 21-cm radio photon.' },
        { src: 'ch16_milky_way/ch16_s016_1.jpg', alt: 'Face-on view of the Galaxy with a line of sight from the Sun crossing several hydrogen clouds moving at different speeds', caption: 'Slide 16 — Fig 16-8: clouds along one line of sight orbit at different speeds, so their 21-cm emission has different Doppler shifts.' },
        { src: 'ch16_milky_way/ch16_s017_1.jpg', alt: 'Radio map of hydrogen gas around the Galaxy with a blank wedge, an inset showing the Sun between the Sagittarius and Perseus arms, and a labeled drawing of the Milky Way’s arms and bar', caption: 'Slides 17–18 — Fig 16-9: 21-cm map of hydrogen (with the blank wedge), the Sun in the Local/Orion arm between the Sagittarius and Perseus arms, and a labeled map of the arms.' }
      ],
      content: (
        <>
          <p>
            Most of the Galaxy’s gas is cold, neutral hydrogen (H I) — invisible in visible light. It reveals itself through{' '}
            <strong>21-cm radio radiation</strong>. Both the proton and the electron in a hydrogen atom have <strong>spin</strong>, which makes
            each a tiny magnet. When the two spin the <em>same</em> direction (parallel), the atom has slightly more energy than when they spin
            in <em>opposite</em> directions. Every so often the electron flips from the higher- to the lower-energy arrangement and the atom
            gives off that tiny energy difference as a radio photon with a wavelength of 21 cm.
          </p>
          <Figure caption="Spin flip: parallel spins (higher energy) → opposite spins (lower energy) + one 21-cm radio photon.">
            <SpinFlip />
          </Figure>
          <p>
            Any single atom flips only once in millions of years, but there is so much hydrogen in the disk that the combined signal is
            strong. And because 21-cm waves are radio waves, they pass straight through the dust that blocks visible light — so radio
            telescopes can “see” hydrogen across the entire Galaxy.
          </p>
          <p>
            <strong>Turning a signal into a map.</strong> Gas clouds at different distances along one line of sight orbit the galactic center at
            different speeds and directions, so the part of their motion toward or away from us differs. Each cloud’s 21-cm line is therefore
            Doppler-shifted by a different amount, letting astronomers sort the clouds by distance and build a face-on map (Fig 16-9a). The big
            blank wedge on that map is where the gas moves perpendicular to our line of sight: no motion toward or away from us means no
            Doppler shift, so those clouds can’t be placed.
          </p>
          <p>
            The hydrogen map only hints at spirals. Spiral arms stand out best in the objects that live only a short time and therefore never
            stray far from where they were born — the tracers of current star formation:
          </p>
          <Table
            headers={['Spiral-arm tracer', 'What it is', 'Why it marks the arms']}
            rows={[
              ['OB associations', 'Groups of young, hot, blue O and B stars', 'They live only a few million years, so they die before drifting out of the arm'],
              ['H II regions', 'Hydrogen gas ionized and glowing red from nearby O/B stars', 'Exist only around very young massive stars'],
              ['Giant molecular clouds', 'Cold, dense clouds where new stars form', 'Gas is compressed in the arms, so star formation happens there'],
              ['21-cm neutral hydrogen', 'Cold atomic hydrogen gas', 'Shows where the raw material is (radio passes through dust)']
            ]}
          />
          <AnchorImage src={'ch16_milky_way/ch16_s019_1.jpg'} alt="Galaxy M83 shown in 21-cm radio emission and in visible light, where the spiral arms are crisper" caption="Slides 19–20 — Fig 16-10: barred spiral M83 (≈ 12 million ly) in 21-cm radio (left) and visible light (right). The arms are sharper in young stars and H II regions than in hydrogen gas." />
          <p>
            <strong>Our address.</strong> Combining these data (and Spitzer infrared surveys), the Milky Way has two major arms and several
            shorter arm segments spiraling out from the ends of a central bar. The solar system lies in a minor arm called the{' '}
            <strong>Local arm</strong> (also called the <strong>Orion arm</strong> or Orion–Cygnus arm), between two major arms: the{' '}
            <strong>Sagittarius arm</strong> (toward the center) and the <strong>Perseus arm</strong> (farther out).
          </p>
          <Mnemonic title="Hydrogen’s 21-cm toot" means="21-cm radiation = spin flip of the electron in neutral hydrogen (parallel → opposite); radio passes through dust, so it maps the whole disk.">
            The 21-cm line is hydrogen’s silent fart: the electron flips from “same way as the proton” to “opposite way” and lets out one
            teeny radio toot. 21 cm is about 8¼ inches — the length every guy claims. One atom’s toot is nothing, but trillions of hydrogen
            farts together blow straight through the dust and map the whole Galaxy.
          </Mnemonic>
          <ExamTip>
            Quiz 15–17 #7 asked what mapped the spiral arms best (21-cm radiation from interstellar hydrogen plus the distribution of young
            stars). Expect variants on what produces 21-cm radiation (the spin flip), why it works through dust (radio), and which arm the Sun
            is in (the Local/Orion arm, between Sagittarius and Perseus).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'structure',
      title: 'Anatomy of the Galaxy & its two star populations',
      subtitle: 'Disk, central bulge, bar, halo, globular clusters; the key sizes; Population I vs Population II',
      images: [
        { src: 'ch16_milky_way/ch16_s021_1.jpg', alt: 'Side view of the Milky Way labeled with the disk, central bulge, galactic nucleus, halo, globular clusters, the Sun 26,000 ly from the center, 100,000 ly diameter and 2,000 ly thickness, plus an inset sphere of dark matter much larger than the visible galaxy', caption: 'Slides 21–23 — Fig 16-11: disk (≈ 100,000 ly × 2000 ly), central bulge, halo with globular clusters; the Sun 26,000 ly from the center. Inset: the dark-matter halo dwarfs the visible Galaxy.' },
        { src: 'ch16_milky_way/ch16_s024_1.jpg', alt: 'Infrared COBE image of the Milky Way showing a thin disk and a central bulge, plus an all-sky view and a WISE image of the X-shaped bulge', caption: 'Slides 24–26 — Fig 16-12: infrared views. Dust glows instead of blocking; the bulge shows an X-shaped distribution of stars.' }
      ],
      content: (
        <>
          <p>
            Seen from the side, the Milky Way has three major visible parts — a <strong>disk</strong>, a <strong>central bulge</strong> and a
            two-part <strong>halo</strong> — plus a <strong>bar</strong> of stars and gas through the middle. At the very center is the{' '}
            <strong>galactic nucleus</strong>. Wrapped around all of it is an even larger, roughly spherical halo of dark matter.
          </p>
          <Figure caption="Edge-on Milky Way (not to scale vertically). The disk is about 50 times wider than it is thick.">
            <EdgeOnMilkyWay />
          </Figure>
          <Table
            headers={['Component', 'Shape & size', 'What’s in it', 'Stars']}
            rows={[
              ['Disk', 'Thin, flat; ≈ 100,000 ly across, ≈ 2000 ly thick', 'Most of the stars, nearly all the gas and dust, the spiral arms, all current star formation, the Sun', 'Population I (young, metal-rich) + older disk stars'],
              ['Central bulge', 'Flattened sphere around the nucleus, with an X-shaped distribution of stars', 'Densely packed stars; the bar runs through it', 'Mix of old and younger stars'],
              ['Bar', 'Elongated bar of stars and gas through the center', 'The two major spiral arms start at its ends', 'Bulge/disk stars'],
              ['Galactic nucleus', 'The very center', 'Supermassive black hole Sgr A* (4.3 × 10⁶ M⊙)', 'Dense cluster of stars'],
              ['Halo (inner + outer)', 'Huge sphere around everything', 'Globular clusters, scattered old “field” stars, very little gas or dust, lots of dark matter', 'Population II (old, metal-poor)'],
              ['Dark-matter halo', 'Sphere far larger than the visible Galaxy', 'Unknown dark matter, detected only by gravity', '—']
            ]}
          />
          <p>
            <strong>Numbers to know.</strong> The disk is about <strong>100,000 ly</strong> in diameter and about <strong>2000 ly</strong> thick
            and contains around <strong>200 billion stars</strong>. The Sun sits in the disk about <strong>26,000 ly</strong> from the galactic
            center — a bit more than halfway from the center to the edge. Quizzes often give these in kiloparsecs (1 pc = 3.26 ly, so
            1 kpc = 3260 ly):
          </p>
          <Worked
            title="Converting the slide numbers to kpc"
            steps={[
              'Diameter: 100,000 ly ÷ 3260 ly/kpc ≈ 30.7 kpc ≈ 31 kpc.',
              'Sun’s distance from center: 26,000 ly ÷ 3260 ly/kpc ≈ 8.0 kpc.',
              'Thickness: 2000 ly ÷ 3260 ≈ 0.6 kpc (600 pc).'
            ]}
            answer="Disk ≈ 31 kpc across; Sun ≈ 8 kpc from the center"
          />
          <p>
            <strong>The halo comes in two parts.</strong> The inner halo holds a spherical distribution of globular clusters and field stars
            plus large amounts of dark matter, and it orbits in the same general direction as the disk. The outer halo is made of dark matter
            and very old stars that orbit <em>backwards</em> (retrograde). Infrared images (COBE, WISE) let us see the disk and bulge as they
            would look from outside — dust glows orange instead of blocking — and they reveal the bulge’s X-shaped pattern of stars.
          </p>
          <h4 className="font-semibold mt-3">Population I vs Population II stars</h4>
          <p>
            Astronomers call every element heavier than helium a “metal.” The amount of metal in a star tells you when it formed. The first
            stars formed from gas that was almost pure hydrogen and helium left over from the Big Bang. As generations of stars lived and
            died, supernovae and stellar winds enriched the gas with heavier elements, so later stars were born metal-rich.
          </p>
          <Table
            headers={['', 'Population I', 'Population II']}
            rows={[
              ['Age', 'Young (includes newborn stars; the Sun at 4.6 billion yr)', 'Old — among the first stars in the Galaxy'],
              ['Metals', 'Metal-rich (≈ 2% heavy elements)', 'Metal-poor (as little as ≈ 0.1% or less)'],
              ['Where', 'Disk and spiral arms, open clusters, OB associations', 'Halo and globular clusters'],
              ['Gas & dust nearby', 'Plenty — star formation still going on', 'Almost none — no new stars forming'],
              ['Orbits', 'Nearly circular, in the plane of the disk', 'Elongated, steeply tilted orbits through the halo']
            ]}
          />
          <Callout kind="warn" title="The numbers are backwards">
            Population II formed FIRST (old). Population I formed later (young). The labels reflect the order they were recognized, not their
            age. The Sun is Population I.
          </Callout>
          <Mnemonic title="Milky Way anatomy" means="Thin disk (with spiral arms), central bulge, a bar through the bulge, arms starting at the bar’s ends, a halo of globular clusters, and dark matter around it all.">
            Picture the Galaxy as a guy lying flat on his back: a long flat DISK of a body, a BULGE right in the middle (yes, that bulge), a
            stiff BAR running through the bulge, two main ARMS sweeping off the ends of the bar, and a creepy HALO of old-timers (globular
            clusters) hovering all around, watching. The invisible gut that actually holds the most weight is dark matter.
          </Mnemonic>
          <Mnemonic title="Population I vs II" means="Pop I = young, metal-rich, disk/arms; Pop II = old, metal-poor, halo/globular clusters.">
            Population I are the hot young things in the disk, dripping in metal (bling) and still hooking up in the spiral arms where all the
            star formation happens. Population II are the broke old geezers — no metal, no gas, no action — who showed up to the party FIRST
            and now just orbit the club on weird looping paths in the halo and globular clusters.
          </Mnemonic>
          <Mnemonic title="The Galaxy’s measurements" means="Disk 100,000 ly wide × 2000 ly thick; Sun 26,000 ly (≈ 8 kpc) from the center.">
            The Milky Way is a 100,000-ly pancake only 2000 ly thick — 50 times wider than it is thick, flatter than a cheap pizza. We live
            26,000 ly (8 kpc — “eight klicks from the strip club”) out from downtown, in the boring suburbs, not the black-hole sex dungeon in
            the middle.
          </Mnemonic>
          <ExamTip>
            This block is the quiz’s favorite: Quiz 15–17 #8 (disk 100,000 ly by 2000 ly), #9 (diameter ≈ 31 kpc), #10 (the Milky Way is a
            spiral — more precisely a barred spiral), #11 (the solar system is in the disk), #12 (Sun ≈ 8 kpc from the center). The quiz uses
            kpc while the slides use ly — they agree once converted. Expect Population I vs II questions on the final too.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'galactic-center',
      title: 'The galactic center & the supermassive black hole Sgr A*',
      subtitle: 'Seeing the nucleus in radio, infrared and X-rays; stars orbiting an unseen 4.3-million-M⊙ mass; gamma-ray bubbles',
      images: [
        { src: 'ch16_milky_way/ch16_s030_1.jpg', alt: 'Three infrared images zooming in on the galactic center, the last showing hundreds of bright stars within a light-year of Sagittarius A*', caption: 'Slides 30–32 — Fig 16-14: infrared zoom into the galactic center; the last panel shows ≈ 300 bright stars within 1 ly of Sagittarius A*.' },
        { src: 'ch16_milky_way/ch16_s036_1.jpg', alt: 'Infrared image of the galactic center with colored dots tracing the elliptical orbits of ten stars around an unseen central object', caption: 'Slides 36–37 — Fig 16-15b: positions of 10 stars measured over 21 years. The fastest orbit takes 11.5 years; the orbits require a 4.3 × 10⁶ M⊙ black hole.' },
        { src: 'ch16_milky_way/ch16_s040_1.jpg', alt: 'Artist view of two violet gamma-ray bubbles extending above and below the plane of the Milky Way, plus an X-ray image of a jet leaving the nucleus', caption: 'Slides 40–41 — Fig 16-16: two gamma-ray bubbles reaching 23,000 ly above and below the plane, and a jet of gas leaving the nucleus.' }
      ],
      content: (
        <>
          <p>
            The <strong>galactic nucleus</strong> lies 26,000 ly away in Sagittarius, behind so much dust that essentially none of its visible
            light reaches us. Everything we know about it comes from wavelengths that pass through dust — radio, infrared, X-rays and gamma
            rays. These views reveal a crowded, violent place.
          </p>
          <AnchorImage src={'ch16_milky_way/ch16_s034_1.jpg'} alt="VLA radio image of the galactic center region showing Sgr A, supernova remnants and thin radio filaments" caption="Slides 34–35 — Fig 16-15a: VLA radio view of the nucleus and surroundings (8 times wider than the Moon). SNR = supernova remnant; the Sgr features are radio-bright objects." />
          <p>
            <strong>Radio.</strong> The bright radio source at the center is <strong>Sagittarius A</strong> (Sgr A); its compact core,{' '}
            <strong>Sgr A*</strong> (“A-star”), marks the exact center. Much of the radio emission is <strong>synchrotron radiation</strong>:
            light given off by electrons moving at nearly the speed of light as they spiral around magnetic field lines. Synchrotron radiation
            is a sign of strong magnetic fields and very energetic particles — it is also what supernova remnants (Ch 14) emit.
          </p>
          <p>
            <strong>Infrared.</strong> Within 1 ly of Sgr A* there are hundreds of bright stars, and their motions imply a star density of
            about a million solar masses per cubic light-year (near the Sun there is roughly one star per few hundred cubic light-years). Tracking
            individual stars for 21 years (Fig 16-15b) showed them whipping around an unseen object on tight elliptical orbits; the fastest
            goes around in just <strong>11.5 years</strong>.
          </p>
          <AnchorImage src={'ch16_milky_way/ch16_s038_1.jpg'} alt="3-D rendering of the elliptical orbits of many stars around the central black hole" caption="Slides 38–39 — Fig 16-15c: 3-D map of stellar orbits around the supermassive black hole." />
          <Worked
            title="How the stars ‘weigh’ the black hole"
            steps={[
              'Measure a star’s orbit: its period (as short as 11.5 years) and its size.',
              'Apply Kepler’s third law in Newton’s form (Ch 2): the faster and tighter the orbit, the more mass inside it.',
              'Result: about 4.3 million solar masses packed inside a region smaller than our solar system — and that region gives off almost no light of its own.',
              'Nothing but a black hole can be that massive, that small and that dark.'
            ]}
            answer="Sgr A* is a supermassive black hole of ≈ 4.3 × 10⁶ M⊙"
          />
          <AnchorImage src={'ch16_milky_way/ch16_s033_1.jpg'} alt="NuSTAR X-ray image of a bright flare at Sagittarius A*" caption="Slide 33 — Fig 16-14d: an X-ray flare from Sgr A* seen by NuSTAR in 2012 — gas heated as it falls toward the black hole." />
          <p>
            <strong>X-rays and gamma rays.</strong> Gas falling toward the black hole heats to millions of degrees and occasionally flares in
            X-rays (above). Chandra’s view (the chapter-opening image) shows hot gas around black holes, neutron stars and white dwarfs in the
            central few hundred light-years. On the grandest scale, two <strong>gamma-ray bubbles</strong> of hot gas extend about 23,000 ly
            above and below the plane, centered on the nucleus, each holding about 2 million M⊙ of gas and dust — evidence that the nucleus
            had a powerful outburst in the past. A jet of gas leaving the nucleus creates “shock fronts” where it rams into surrounding gas.
          </p>
          <AnchorImage src={'ch16_milky_way/ch16_s001_1.jpg'} alt="Chandra false-color X-ray image of the galactic center: hot gas around a bright central cloud" caption="Slide 1 — chapter opener: Chandra X-ray view of the central ≈ 300 × 800 ly; hot gas surrounds black holes, neutron stars and white dwarfs, and the supermassive black hole sits in the bright central cloud." />
          <Callout kind="info" title="Not on this final: black-hole physics">
            Chapter 15 (black holes) is not on the final. For Ch 16 you only need: the center hosts a supermassive black hole called Sgr A*,
            about 4.3 million M⊙, found by watching stars orbit it. (Some older test-bank keys say 3.7 million or “about 4 million” — pick the
            option closest to 4 million.)
          </Callout>
          <Mnemonic title="Sgr A*, the cosmic toilet" means="The galactic center hosts a 4.3-million-M⊙ supermassive black hole, Sgr A*, weighed from stars orbiting it (fastest orbit 11.5 yr).">
            Sagittarius A-star is the Galaxy’s toilet: 4.3 million Suns’ worth of mass flushed into a hole smaller than our solar system,
            with the closest stars circling the bowl in as little as 11.5 years. You can’t see the hole itself — you only know how big a dump
            it took by how fast things swirl around it.
          </Mnemonic>
          <ExamTip>
            Quiz 15–17 #13 asked what explains the activity at the galactic center (a supermassive black hole). Test-bank variants ask how its
            mass was measured (orbits of nearby stars), roughly how massive it is (≈ 4 million M⊙), and why we observe the center in radio/IR
            instead of visible light (dust).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'orbits-rotation',
      title: 'Orbits, differential rotation & galactic cannibalism',
      subtitle: 'How disk, bulge and halo stars move; the Sun’s 230-million-year lap; the Canis Major Dwarf being torn apart',
      images: [
        { src: 'ch16_milky_way/ch16_s042_1.jpg', alt: 'Disk galaxy M58 with colored arrows: circular orbits in the disk, elongated orbits in the bulge and steeply tilted orbits through the halo', caption: 'Slides 42–43 — Fig 16-17: typical orbits in the bulge (blue), disk (red) and halo (yellow), drawn on M58, a galaxy that looks much like ours.' },
        { src: 'ch16_milky_way/ch16_s046_1.jpg', alt: 'Two diagrams of stars around a galactic center: in one they move in lockstep, in the other inner stars move ahead and outer stars lag behind', caption: 'Slides 46–47 — Fig 16-19: differential rotation. Inner stars overtake the Sun; outer stars lag behind.' },
        { src: 'ch16_milky_way/ch16_s044_1.jpg', alt: 'Infrared map of the Milky Way’s arms with a stream of stars being stripped from the Canis Major Dwarf Galaxy, and a sky view of the debris path', caption: 'Slides 44–45 — Fig 16-18: the Canis Major Dwarf Galaxy, ≈ 25,000 ly from us, being pulled apart by the Milky Way’s tidal force.' }
      ],
      content: (
        <>
          <p>
            Everything in the Galaxy orbits the galactic center, but the different components move in very different ways:
          </p>
          <Table
            headers={['Component', 'Typical orbit']}
            rows={[
              ['Disk (stars, gas, clouds, the Sun)', 'Nearly circular orbits, all in the plane of the disk and all in the same direction — like cars on a racetrack'],
              ['Central bulge', 'Elongated orbits around the center at many different tilts'],
              ['Inner halo (globular clusters, field stars)', 'Long, elongated orbits steeply tilted to the disk, plunging through it; same general direction as the disk'],
              ['Outer halo (very old stars)', 'Retrograde orbits — going around backwards']
            ]}
          />
          <p>
            <strong>The Sun’s orbit.</strong> The Sun moves at about <strong>860,000 km/h</strong> (≈ 240 km/s) and takes about{' '}
            <strong>230 million years</strong> to complete one lap around the Galaxy (a “galactic year”). Since it formed 4.6 billion years ago
            the Sun has gone around only about 20 times. Applying Kepler’s third law to this orbit (the same trick used on Sgr A*) shows
            roughly 100 billion solar masses of material inside the Sun’s orbit.
          </p>
          <p>
            <strong>Differential rotation.</strong> A spinning CD rotates as a solid object: every point takes the same time to go around. A
            galaxy doesn’t. Stars at different distances from the center have different angular speeds — the inner ones complete their smaller
            circles faster. So stars closer to the center than the Sun are <em>overtaking</em> us, while stars farther out are{' '}
            <em>lagging behind</em>. This <strong>differential rotation</strong> is why the 21-cm Doppler mapping in the earlier block works,
            and it creates the “winding dilemma” for spiral arms in Ch 17.
          </p>
          <Mnemonic title="Differential rotation = racetrack lanes" means="Inner stars have shorter, faster laps and overtake the Sun; outer stars take longer and fall behind.">
            The Galaxy is a racetrack, not a merry-go-round: the horny kid in the inside lane finishes in a quickie and laps us, while the
            guy in the outside lane takes forever to finish. Nobody moves in lockstep.
          </Mnemonic>
          <p>
            <strong>Galactic cannibalism.</strong> The Milky Way is still eating. The <strong>Canis Major Dwarf Galaxy</strong>, a dwarf
            elliptical only about 25,000 ly from us, is the nearest known galaxy. It contains only about 1 billion stars, and the Milky Way’s{' '}
            <strong>tidal force</strong> — the difference in our Galaxy’s pull on the near and far sides of the dwarf — is stretching it into a
            long stream of stars wrapped around the disk. Within roughly 100 million years it will be completely pulled apart and absorbed.
            A large galaxy pulling apart and absorbing a smaller one is called <strong>galactic cannibalism</strong> (much more in Ch 17).
          </p>
          <Callout kind="info" title="Connecting to Ch 17">
            The Canis Major Dwarf is the Milky Way’s nearest neighbor in the Local Group (Ch 17). Galactic cannibalism and mergers are how big
            galaxies grow, and our own halo stars on retrograde orbits are likely leftovers of galaxies swallowed long ago.
          </Callout>
          <Mnemonic title="The Sun’s galactic year" means="One orbit of the Sun around the Galaxy ≈ 230 million years at ≈ 860,000 km/h.">
            One lap around the Galaxy takes 230 million years. The last time the Sun was at this spot in its orbit, the very first dinosaurs
            were just figuring out how to hump. Go around once more and something new will be screwing on Earth.
          </Mnemonic>
          <ExamTip>
            The test bank asks for the Sun’s orbital period (≈ 230 million years; older sets say 220–250 million), what differential rotation
            means (inner stars move ahead, outer ones lag), how halo orbits differ from disk orbits, and what galactic cannibalism is.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'dark-matter',
      title: 'Rotation curve, dark matter & microlensing',
      subtitle: 'Why flat orbital speeds mean about 90% of the Galaxy is invisible',
      images: [
        { src: 'ch16_milky_way/ch16_s048_1.jpg', alt: 'Graph of orbital speed versus distance from the galactic center: the observed blue curve stays around 200–270 km/s out to 60,000 ly while a dashed red Keplerian curve falls off', caption: 'Slides 48–49 — Fig 16-20: the Galaxy’s rotation curve. Observed speeds (blue) stay high; the Keplerian prediction from visible matter (dashed red) falls.' },
        { src: 'ch16_milky_way/ch16_s050_1.jpg', alt: 'Diagram of a compact object in the halo bending a distant star’s light toward Earth, and a light curve showing the star brightening and then fading', caption: 'Slides 50–51 — Fig 16-21: microlensing. A dim halo object passing in front of a distant star focuses its light, briefly brightening it.' }
      ],
      content: (
        <>
          <p>
            A <strong>rotation curve</strong> is a graph of the <strong>orbital speed</strong> of stars and gas versus their{' '}
            <strong>distance from the galactic center</strong>. It is one of the most powerful tools in the course, because orbital speed
            reveals how much mass is pulling on an object: the more mass inside an orbit, the faster something must move to stay in it.
          </p>
          <p>
            <strong>What we expected.</strong> Most of the Galaxy’s visible stars and gas are concentrated toward the center. Far outside that
            visible mass, the solar-system rule should apply: in our solar system, Mercury orbits at 48 km/s but Neptune at only 5 km/s,
            because almost all the mass (the Sun) is at the center. These declining speeds are called <strong>Keplerian orbits</strong>. So
            stars and gas beyond the bright part of the Galaxy should orbit more and more slowly (the dashed curve).
          </p>
          <p>
            <strong>What we see.</strong> The real curve (blue) never drops. Speeds stay at roughly 220–270 km/s all the way out past
            60,000 ly. The only way outer material can keep moving that fast is if there is much more mass than we can see, spread out to great
            distances. This unseen mass is <strong>dark matter</strong> (also called missing mass). It neither emits nor absorbs light; we detect
            it only by its gravity. In the Milky Way, only about <strong>10%</strong> of the mass is in forms we can see — about{' '}
            <strong>90%</strong> is dark, filling a spherical halo far larger than the visible disk (inset of Fig 16-11).
          </p>
          <Figure caption="Flat (observed) vs falling (expected) rotation curve. The gap is the extra gravity of dark matter.">
            <RotationCurve />
          </Figure>
          <p>
            <strong>What is dark matter?</strong> Nobody knows yet. Some of it could be ordinary but dim objects — white dwarfs, brown dwarfs,
            black holes, sometimes called MACHOs (massive compact halo objects). Astronomers search for them with{' '}
            <strong>microlensing</strong>: when such an object in the halo passes between Earth and a more distant star, its gravity bends and
            focuses the star’s light toward us, so the star brightens for days to weeks and then fades back (Fig 16-21b). Microlensing events
            are seen, but not nearly enough to account for most of the dark matter, so most of it is probably something more exotic. Its
            composition is presently unknown.
          </p>
          <Table
            headers={['If the rotation curve…', 'It means…']}
            rows={[
              ['falls with distance (Keplerian)', 'Most of the mass is concentrated near the center, inside the orbits being measured'],
              ['stays flat or rises', 'Mass keeps increasing with distance → an extended halo of dark matter'],
              ['rises steeply near the center', 'Lots of mass packed into the middle (bulge, nucleus)']
            ]}
          />
          <Callout kind="warn" title="Dark matter is not dust or dark nebulae">
            Dust clouds are “dark” because they block light, but they are ordinary matter that glows in infrared and is far too little to
            matter. Dark matter emits and blocks no light at all and outweighs all the stars, gas and dust about 9 to 1.
          </Callout>
          <Mnemonic title="The rotation curve that won’t go down" means="Expected (Keplerian) speeds should drop far from the center; the observed curve stays flat → invisible dark matter, ≈ 90% of the mass.">
            The Galaxy’s rotation curve is a boner that won’t go down: Kepler says it should droop once you get past all the visible mass,
            but it stays up, flat, all the way out. Something invisible is keeping it up — dark matter, the Galaxy’s little blue pill, and
            it’s about 90% of the whole package. What you can actually see is only about 10%.
          </Mnemonic>
          <Mnemonic title="Microlensing flash" means="A dim compact halo object passing in front of a background star briefly brightens it by bending its light.">
            Microlensing is a streaker: some dim, compact halo creep (white dwarf, brown dwarf, black hole) runs across in front of a distant
            star, and for a few days the star looks brighter — the gravity is magnifying the view. Then he’s gone and it fades back to normal.
          </Mnemonic>
          <ExamTip>
            Quiz 15–17 #14 asked what a rotation curve plots (orbital speed vs distance from the center) and #15 asked what fraction of the
            Galaxy’s mass we can see (≈ 10%). The test bank also asks what the FLAT rotation curve implies (dark matter in an extended halo)
            and what speeds would do with no dark matter (decrease with distance).
          </ExamTip>
        </>
      )
    }
  ],
  keyReview: {
    highYield: [
      <>The Milky Way is a <strong>barred spiral galaxy</strong>, one of many billions of galaxies — not unique and not the whole universe.</>,
      <>Disk ≈ <strong>100,000 ly (≈ 31 kpc) across</strong> and ≈ <strong>2000 ly thick</strong>, with ≈ 200 billion stars.</>,
      <>The Sun is in the <strong>disk</strong>, in the Local (<strong>Orion</strong>) arm between the Sagittarius and Perseus arms, ≈ <strong>26,000 ly ≈ 8 kpc</strong> from the center.</>,
      <>The Sun orbits at ≈ 860,000 km/h and takes ≈ <strong>230 million years</strong> per lap.</>,
      <><strong>Interstellar dust</strong> blocks visible light (misled Herschel; hides the galactic center); <strong>infrared and radio</strong> pass through it.</>,
      <><strong>Shapley</strong> used the distribution of <strong>globular clusters</strong> to show the center is far away, toward <strong>Sagittarius</strong>.</>,
      <><strong>Hubble</strong> found Cepheids in Andromeda (1920s), proving spiral nebulae are separate galaxies and settling the Shapley–Curtis debate.</>,
      <><strong>Cepheid period–luminosity relation</strong>: longer period = more luminous; period → luminosity → compare with apparent brightness → distance.</>,
      <><strong>21-cm radiation</strong> comes from the spin flip of the electron in neutral hydrogen; with young stars (OB associations, H II regions) it maps the spiral arms.</>,
      <>Parts: disk, central bulge (X-shaped), bar, nucleus, halo with <strong>globular clusters</strong>, and a much larger dark-matter halo.</>,
      <><strong>Population I</strong> = young, metal-rich, disk/arms. <strong>Population II</strong> = old, metal-poor, halo/globular clusters.</>,
      <>The center hosts <strong>Sgr A*</strong>, a supermassive black hole of ≈ <strong>4.3 million M⊙</strong>, weighed from stars orbiting it (fastest orbit 11.5 yr).</>,
      <>A <strong>rotation curve</strong> = orbital speed vs distance from the center; the Milky Way’s is <strong>flat</strong>, not Keplerian → <strong>dark matter</strong>.</>,
      <>Only ≈ <strong>10%</strong> of the Galaxy’s mass is visible; ≈ 90% is dark matter of unknown composition, detected only by gravity.</>,
      <>The Milky Way is eating the <strong>Canis Major Dwarf</strong> (nearest galaxy) — <strong>galactic cannibalism</strong>.</>
    ],
    vocab: [
      { term: 'Galaxy', def: 'Huge collection of stars, remnants, gas, dust and dark matter bound by mutual gravity.', tag: 'core', tagColor: 'sky' },
      { term: 'Milky Way Galaxy', def: 'Our galaxy: a barred spiral ≈ 100,000 ly across with ≈ 200 billion stars; also the band of light it makes in our sky.', tag: 'core', tagColor: 'sky' },
      { term: 'Nebula (pl. nebulae)', def: 'Historically any fuzzy patch in a telescope; now a cloud of gas and dust. Many “spiral nebulae” turned out to be galaxies.' },
      { term: 'Shapley–Curtis debate', def: '1920 debate: is the Milky Way the whole universe (Shapley) or are spiral nebulae separate galaxies (Curtis)? Inconclusive; Hubble settled it.', tag: 'history', tagColor: 'amber' },
      { term: 'Cepheid variable', def: 'Pulsating supergiant whose period (1–50 days) reveals its luminosity → a standard candle for distance.', tag: 'distance', tagColor: 'violet' },
      { term: 'Period–luminosity relation', def: 'Longer pulsation period ↔ greater luminosity for Cepheids (Leavitt, 1912).', tag: 'distance', tagColor: 'violet' },
      { term: 'RR Lyrae variable', def: 'Pulsating star in globular clusters with period under a day and luminosity ≈ 100 L⊙ (all about the same).', tag: 'distance', tagColor: 'violet' },
      { term: 'Distance modulus', def: 'm − M, the difference between apparent and absolute magnitude; larger value = more distant.', tag: 'distance', tagColor: 'violet' },
      { term: 'Interstellar dust', def: 'Tiny solid grains in the disk that absorb and scatter visible light; transparent to IR and radio.' },
      { term: 'Spin (of an electron or proton)', def: 'Intrinsic rotation-like property that makes the particle a tiny magnet.' },
      { term: '21-cm radio radiation', def: 'Radio emission from neutral hydrogen when the electron flips from spin parallel to opposite the proton’s; maps gas through dust.', tag: 'core', tagColor: 'sky' },
      { term: 'Disk (of a galaxy)', def: 'Thin flat component (≈ 100,000 × 2000 ly) with most stars, gas, dust, spiral arms and the Sun.', tag: 'structure', tagColor: 'blue' },
      { term: 'Central bulge', def: 'Flattened sphere of stars around the nucleus; X-shaped star distribution with a bar through it.', tag: 'structure', tagColor: 'blue' },
      { term: 'Bar', def: 'Elongated bar of stars and gas through the center; the two major arms spiral from its ends.', tag: 'structure', tagColor: 'blue' },
      { term: 'Galactic nucleus', def: 'The very center of the Galaxy, home of Sgr A*.', tag: 'structure', tagColor: 'blue' },
      { term: 'Halo (of a galaxy)', def: 'Spherical region around the disk with globular clusters, old Pop II stars and dark matter; inner halo prograde, outer halo retrograde.', tag: 'structure', tagColor: 'blue' },
      { term: 'Spiral arm', def: 'Curved region of the disk rich in gas, dust and young stars (OB associations, H II regions).', tag: 'structure', tagColor: 'blue' },
      { term: 'Local (Orion) arm', def: 'Minor arm containing the Sun, between the Sagittarius and Perseus arms.' },
      { term: 'Globular cluster', def: 'Dense spherical cluster of ~10⁵–10⁶ old, metal-poor stars orbiting in the halo.' },
      { term: 'Population I stars', def: 'Young, metal-rich stars of the disk and arms (the Sun).', tag: 'stars', tagColor: 'green' },
      { term: 'Population II stars', def: 'Old, metal-poor stars of the halo and globular clusters.', tag: 'stars', tagColor: 'green' },
      { term: 'Sagittarius A / Sgr A*', def: 'Radio source at the galactic center; Sgr A* is the 4.3-million-M⊙ supermassive black hole.', tag: 'core', tagColor: 'sky' },
      { term: 'Synchrotron radiation', def: 'Radiation from near-light-speed electrons spiraling around magnetic field lines (galactic center, supernova remnants).' },
      { term: 'Differential rotation', def: 'Stars at different distances from the center orbit with different angular speeds; inner ones overtake, outer ones lag.' },
      { term: 'Rotation curve (of a galaxy)', def: 'Graph of orbital speed vs distance from the galaxy’s center.', tag: 'dark matter', tagColor: 'slate' },
      { term: 'Dark matter (missing mass)', def: 'Matter that emits no light, detected only by gravity; ≈ 90% of the Galaxy’s mass; composition unknown.', tag: 'dark matter', tagColor: 'slate' },
      { term: 'Microlensing', def: 'Brief brightening of a distant star when a compact object’s gravity focuses its light toward us.', tag: 'dark matter', tagColor: 'slate' },
      { term: 'Galactic cannibalism', def: 'A large galaxy tidally pulling apart and absorbing a smaller one (Milky Way + Canis Major Dwarf).' },
      { term: 'Tidal force', def: 'Difference in gravitational pull across an object; stretches and tears small galaxies.' }
    ],
    laws: [
      { name: 'Disk size', desc: '≈ 100,000 ly (≈ 31 kpc) diameter × ≈ 2000 ly thick; ≈ 200 billion stars' },
      { name: 'Sun’s position', desc: '≈ 26,000 ly ≈ 8 kpc from the center, in the disk (Local/Orion arm)' },
      { name: 'Sun’s orbit', desc: '≈ 860,000 km/h (≈ 240 km/s); one orbit ≈ 230 million years (≈ 20 orbits so far)' },
      { name: 'Unit conversion', desc: '1 pc = 3.26 ly; 1 kpc = 3260 ly; 1 Mpc = 3.26 million ly' },
      { name: 'Galactic center', desc: 'Toward Sagittarius; Sgr A* black hole ≈ 4.3 × 10⁶ M⊙; fastest star orbit 11.5 yr' },
      { name: 'Period–luminosity relation', desc: 'Type I Cepheids: periods 1–50 days, longer period = more luminous (hundreds to ≈ 30,000 L⊙); RR Lyrae: < 1 day, ≈ 100 L⊙' },
      { name: 'Inverse-square law', desc: 'apparent brightness ∝ L / d² → same L, 2× farther = ¼ as bright' },
      { name: '21-cm line', desc: 'Neutral-hydrogen spin flip (parallel → opposite) emits λ = 21 cm radio' },
      { name: 'Dark matter fraction', desc: '≈ 90% of the Galaxy’s mass is dark; ≈ 10% is visible' },
      { name: 'Gamma-ray bubbles', desc: 'Extend ≈ 23,000 ly above/below the plane, ≈ 2 × 10⁶ M⊙ each, centered on the nucleus' },
      { name: 'Canis Major Dwarf', desc: 'Nearest galaxy, ≈ 25,000 ly away, ≈ 1 billion stars, torn apart within ≈ 100 million yr' }
    ],
    methods: [
      { name: 'Cepheid distance recipe', expand: 'period → luminosity → vs apparent brightness → distance', desc: 'Time the pulsation period, read the luminosity off the P–L relation, measure apparent brightness, and use the inverse-square law (or distance modulus m − M) to get distance.' },
      { name: 'Population I vs Population II', expand: 'young/metal-rich/disk vs old/metal-poor/halo', desc: 'Pop I: young, ≈ 2% metals, disk and arms, circular orbits, near gas and dust. Pop II: old, very few metals, halo and globular clusters, elongated tilted orbits, no gas.' },
      { name: 'Disk vs bulge vs halo', expand: 'flat & young vs central & dense vs spherical & old', desc: 'Disk: thin, gas-rich, star-forming, circular orbits. Bulge: central flattened sphere (X-shaped) with bar. Halo: sphere of globular clusters and old stars on elongated orbits, plus dark matter.' },
      { name: 'Choosing a wavelength to see through the Galaxy', expand: 'long waves pass dust', desc: 'Visible and UV are blocked by dust. Infrared and radio (21-cm) pass through; X-rays and gamma rays also reach us from the center. Galactic center questions → IR/radio, never visible.' },
      { name: 'Mapping the Galaxy with 21-cm Doppler shifts', expand: 'differential rotation → different Doppler shifts → distances', desc: 'Clouds at different distances along a line of sight move at different speeds toward/away from us, so their 21-cm lines shift by different amounts; sort by shift to place each cloud. Gas moving perpendicular to the line of sight shows no shift (blank wedge).' },
      { name: 'Reading a rotation curve', expand: 'flat = dark matter; falling = central mass', desc: 'x = distance from center, y = orbital speed. Falling (Keplerian) → mass concentrated in the center. Flat or rising far out → mass keeps growing with distance → dark-matter halo.' },
      { name: 'Weighing with orbits', expand: 'Kepler’s 3rd law', desc: 'Measure an orbit’s period and size; the faster/tighter it is, the more mass inside. Gives Sgr A* (4.3 × 10⁶ M⊙ from star orbits) and the Galaxy inside the Sun’s orbit (≈ 10¹¹ M⊙).' },
      { name: 'Herschel vs Shapley', expand: 'star counts (fooled by dust) vs globular clusters (found the center)', desc: 'Herschel counted visible stars and saw equal numbers all around → Sun at center (wrong, dust). Shapley mapped globular clusters, which surround the true center → center far away in Sagittarius.' }
    ],
    mnemonics: [
      { name: 'Milky Way anatomy', mnemonic: 'A guy flat on his back: long flat DISK of a body, a BULGE in the middle, a stiff BAR through the bulge, two ARMS off the bar’s ends, a creepy HALO of old-timers (globular clusters) hovering around; the invisible gut holding most of the weight is dark matter.', means: 'Disk, central bulge, bar, arms from the bar ends, halo with globular clusters, dark-matter halo.' },
      { name: 'Population I vs II', mnemonic: 'Pop I = hot young things in the disk, dripping in metal and still hooking up in the arms. Pop II = broke old geezers with no metal and no action who showed up to the party FIRST and now loop around the halo.', means: 'Pop I young, metal-rich, disk; Pop II old, metal-poor, halo/globular clusters.' },
      { name: 'Galaxy measurements', mnemonic: 'A 100,000-ly pancake only 2000 ly thick — flatter than a cheap pizza. We live 26,000 ly (8 kpc, “eight klicks from the strip club”) out in the boring suburbs.', means: 'Disk 100,000 × 2000 ly; Sun 26,000 ly ≈ 8 kpc from the center.' },
      { name: '21-cm radiation', mnemonic: 'Hydrogen’s silent fart: the electron flips from same-way to opposite-way spin and lets out a 21-cm (≈ 8¼-inch, the length every guy claims) radio toot. Trillions together blow straight through the dust.', means: 'Spin flip in neutral H emits 21-cm radio that passes through dust and maps the arms.' },
      { name: 'Rotation curve → dark matter', mnemonic: 'The rotation curve is a boner that won’t go down: Kepler says it should droop past the visible mass, but it stays flat all the way out. Dark matter is the little blue pill — 90% of the package.', means: 'Flat rotation curve instead of a Keplerian decline → dark matter, ≈ 90% of the mass.' },
      { name: 'Sgr A*', mnemonic: 'Sagittarius A-star is the Galaxy’s toilet: 4.3 million Suns flushed into a hole smaller than the solar system, with the nearest stars circling the bowl every 11.5 years.', means: 'Supermassive black hole ≈ 4.3 × 10⁶ M⊙ at the center, weighed by orbiting stars.' },
      { name: 'Cepheid P–L relation', mnemonic: 'The longer he can keep the throbbing going (period), the bigger his real wattage (luminosity). Look up the wattage, see how dim he looks across the bar, and you know how far away he is.', means: 'Longer period = more luminous; period → luminosity → distance.' },
      { name: 'Dust vs wavelength', mnemonic: 'Dust is the steamed-up shower door: in visible light you see nothing in the middle. Infrared and radio are the peeping-Tom wavelengths that see straight through.', means: 'Dust blocks visible light; IR and radio penetrate it.' },
      { name: 'Herschel vs Shapley', mnemonic: 'Herschel = drunk in a smoky bar who can only see ten feet and decides he’s the center of the party. Shapley watches where the old-timers (globular clusters) crowd — the real action is at the Sagittarius booth.', means: 'Dust fooled Herschel; Shapley used globular clusters to find the center in Sagittarius.' },
      { name: 'Differential rotation', mnemonic: 'Racetrack, not merry-go-round: the horny kid in the inside lane finishes his quickie and laps us; the outside-lane guy takes forever.', means: 'Inner stars orbit faster (in angle) and overtake the Sun; outer stars lag.' },
      { name: 'Galactic year', mnemonic: 'One lap = 230 million years: last time the Sun was here, the first dinosaurs were just learning to hump.', means: 'Sun’s orbital period ≈ 230 Myr.' }
    ],
    diagrams: [
      { title: 'The Milky Way edge-on', visual: <EdgeOnMilkyWay maxWidth={560} />, caption: 'Disk 100,000 × 2000 ly; Sun 26,000 ly (≈ 8 kpc) out; globular clusters and old Pop II stars in the halo.' },
      { title: 'Rotation curve vs Keplerian expectation', visual: <RotationCurve maxWidth={420} />, caption: 'Flat observed curve → extra unseen mass (dark matter).' },
      { title: 'The 21-cm spin flip', visual: <SpinFlip maxWidth={420} />, caption: 'Parallel spins (higher energy) → opposite spins (lower energy) + a 21-cm radio photon.' }
    ]
  },
  questions: [
    // ===================== Past quiz questions (Quiz 15–17) =====================
    {
      source: 'Quiz 15–17 #1',
      type: 'mcq',
      q: 'The Milky Way Galaxy',
      choices: [
        'is one of many billions of galaxies in the universe.',
        'is unique in the universe in showing definite spiral structure.',
        'contains the whole universe; everything observable is within its volume.',
        'is one of only a few spiral galaxies; most other galaxies in the universe are amorphous collections of stars shaped like ellipsoids.'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'Since Edwin Hubble measured Cepheid variables in the Andromeda “nebula” in the 1920s, we have known that the Milky Way is just one galaxy among many billions. It is a fairly large barred spiral, but nothing special.\n• "is unique in … showing definite spiral structure" — Spirals are common: spirals and barred spirals make up about 77% of observed galaxies (M51, M83, Andromeda…).\n• "contains the whole universe" — That was Shapley’s side of the 1920 debate; Hubble’s Cepheid distances to Andromeda disproved it.\n• "one of only a few spiral galaxies; most … are ellipsoids" — Backwards: ellipticals are only about 20% of observed galaxies; spirals are the majority.',
      takeaway: 'The modern answer to “where does the Milky Way stand?” is always: an ordinary barred spiral among billions of galaxies — never unique and never the whole universe.'
    },
    {
      source: 'Quiz 15–17 #2',
      type: 'mcq',
      q: 'Variable stars such as Cepheid variables are used in what important measurement in astronomy?',
      choices: [
        'measurement of the distances to stars',
        'measurement of the rotation speeds of galaxies',
        'measurement of the surface temperatures of stars',
        'keeping of accurate time'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'A Cepheid’s pulsation period reveals its true luminosity (the period–luminosity relation). Comparing that luminosity with how bright the star appears gives its distance — and the distance to the cluster or galaxy it lives in. (The test bank words it as “distances to stars”; in practice Cepheids are used for star clusters and nearby galaxies.)\n• "rotation speeds of galaxies" — Rotation speeds come from Doppler shifts of spectral lines (e.g. 21-cm), plotted as rotation curves.\n• "surface temperatures of stars" — Temperatures come from color or spectra (Wien’s law, Ch 4).\n• "keeping of accurate time" — Cepheid periods are regular, but they are distance tools, not clocks; precise cosmic “clocks” are pulsars, and timekeeping uses atomic clocks.',
      takeaway: 'Whenever a question names Cepheids (or RR Lyrae stars), think DISTANCE: pulsation period → luminosity → distance.'
    },
    {
      source: 'Quiz 15–17 #4',
      type: 'mcq',
      q: 'Cepheid variable stars are invaluable in astronomy because of the close relationship between',
      choices: [
        'the peak wavelength of their spectra and their surface temperatures.',
        'their luminosity, or absolute magnitude, and their pulsation period.',
        'the redshift of their spectra and their distance from the Sun.',
        'their apparent magnitude and their pulsation period.'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'The period–luminosity relation links two intrinsic properties: the longer a Cepheid’s pulsation period, the greater its luminosity (absolute magnitude). Because the period is easy to measure at any distance, it hands you the luminosity, and the distance follows.\n• "peak wavelength … and surface temperatures" — That is Wien’s law; it applies to every star and has nothing special to do with Cepheids.\n• "redshift … and their distance" — That is Hubble’s law for distant galaxies (Ch 17), not a property of Cepheids within our Galaxy.\n• "apparent magnitude and their pulsation period" — Apparent magnitude also depends on distance, so it has no fixed relation to the period. (Leavitt could use apparent brightness only because all her Cepheids were in the same galaxy, at the same distance.)',
      takeaway: 'The P–L relation pairs the period with TRUE luminosity (absolute magnitude). Any option pairing the period with something that depends on distance, like apparent magnitude, is the trap.'
    },
    {
      source: 'Quiz 15–17 #5',
      type: 'mcq',
      q: 'The factor that misled Herschel into concluding that the stars of the Milky Way were distributed with the Sun at the center of the Milky Way Galaxy was',
      choices: [
        'hot hydrogen gas in the Galaxy, its emission hiding the more distant stars.',
        'interstellar dust that obscured the more distant stars and thereby localized his observations.',
        'gravitational bending of light by the mass of the Galaxy, distorting the relative positions of the stars.',
        'that most of the "stars" he measured were in fact distant galaxies that are distributed uniformly around the Sun.'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'Herschel counted stars in many directions along the Milky Way and found roughly equal numbers all around, so he placed the Sun near the center. But interstellar dust blocks visible light beyond a few thousand light-years in every direction along the disk, so every observer sees a local “bubble” that looks centered on them. He never saw the distant parts of the Galaxy.\n• "hot hydrogen gas … hiding the more distant stars" — Hot gas (H II regions) glows; it does not block the light from behind it the way dust does.\n• "gravitational bending of light" — Real (microlensing) but tiny and only along rare alignments; it can’t hide whole regions, and it was unknown in the 1780s.\n• "most of the ‘stars’ … were distant galaxies" — Herschel counted individual stars; only a handful of galaxies are visible at all, and they are fuzzy patches, not points.',
      takeaway: 'In any “why were early astronomers fooled about the Milky Way” or “why can’t we see X in the disk” question, blame interstellar dust — it limits visible-light views and makes everyone look central.'
    },
    {
      source: 'Quiz 15–17 #6',
      type: 'mcq',
      q: 'The one component of the material of the Milky Way Galaxy that prevents us from seeing and photographing the galactic center at optical wavelengths is',
      choices: [
        'very cold hydrogen gas.',
        'interstellar dust.',
        'the glare of light from nearby stars.',
        'hot hydrogen gas.'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'Dust grains absorb and scatter visible light; over the 26,000 ly to the center the dust adds up until essentially no visible light gets through. Longer wavelengths (infrared, radio) slip past the tiny grains, which is why the center is studied in IR and radio (plus X-rays and gamma rays).\n• "very cold hydrogen gas" — Neutral hydrogen is nearly transparent to visible light; it emits 21-cm radio but doesn’t block the view.\n• "the glare of light from nearby stars" — Glare doesn’t stop a camera pointed at the center; the light from the center simply never arrives.\n• "hot hydrogen gas" — Hot (ionized) hydrogen glows as H II regions; it is a light source, not a light blocker.',
      takeaway: 'Gas is mostly transparent; dust is opaque to visible light but not to infrared or radio. “What hides it?” → dust; “how do we see it anyway?” → infrared/radio.'
    },
    {
      source: 'Quiz 15–17 #7',
      type: 'mcq',
      q: 'The spiral-arm structure of the Milky Way Galaxy has been measured and evaluated most effectively by observations of',
      choices: [
        'globular clusters in the halo of the Galaxy.',
        'Balmer emission lines of visible radiation from hydrogen.',
        '21-cm radiation from interstellar hydrogen and the distribution of young stars.',
        'Lyman UV radiation from hot hydrogen gas.'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: '21-cm radio waves from neutral hydrogen pass through the dust, and their Doppler shifts let astronomers place gas clouds across the whole disk. Young objects — OB associations, H II regions, molecular clouds — live so briefly that they stay in the arms where they formed, so they outline the arms too.\n• "globular clusters in the halo" — Globular clusters are spread through the spherical halo, not the arms; Shapley used them to find the center, not the arms.\n• "Balmer emission lines of visible radiation" — Visible light is blocked by dust beyond a few thousand ly, so it can only show nearby arm segments.\n• "Lyman UV radiation" — Ultraviolet is absorbed by dust even more strongly than visible light.',
      takeaway: 'To map anything through the dusty disk, choose long wavelengths (21-cm radio, infrared); to mark spiral arms specifically, choose young, short-lived objects (OB stars, H II regions).'
    },
    {
      source: 'Quiz 15–17 #8',
      type: 'mcq',
      q: 'The dimensions of the disk of the Milky Way Galaxy are diameter _____, thickness _____.',
      choices: [
        '100,000 ly; 2000 ly',
        '10,000 ly; 28,000 ly',
        '2000 ly; 100,000 ly',
        '28,000 ly; 2000 ly'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'The visible disk is about 100,000 ly across but only about 2000 ly thick — 50 times wider than it is thick, which is why it looks like a thin band in our sky.\n• "10,000 ly; 28,000 ly" — Thicker than it is wide would be a fat cigar, not a disk; both numbers are wrong.\n• "2000 ly; 100,000 ly" — The right numbers swapped.\n• "28,000 ly; 2000 ly" — 28,000 ly is an older value for the Sun’s distance from the center (the 11th edition says 26,000 ly), not the diameter.',
      takeaway: 'Disk = 100,000 ly × 2000 ly (≈ 50 : 1). Distractors love to recycle the Sun’s distance from the center (26,000–28,000 ly) as a fake diameter.'
    },
    {
      source: 'Quiz 15–17 #9',
      type: 'mcq',
      q: 'The diameter of the Milky Way Galaxy is about',
      choices: [
        '100 kpc.',
        '31 kpc.',
        '3.1 kpc.',
        '2 kpc.'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'The slides give the diameter as 100,000 ly. One parsec = 3.26 ly, so 1 kpc = 3260 ly, and 100,000 ly ÷ 3260 ly/kpc ≈ 30.7 kpc ≈ 31 kpc.\n• "100 kpc" — Confuses light-years with parsecs (100,000 ly is 100 thousand LIGHT-YEARS, not kiloparsecs); 100 kpc would be over 300,000 ly.\n• "3.1 kpc" — Off by a factor of ten (≈ 10,000 ly).\n• "2 kpc" — Far too small (≈ 6500 ly); perhaps a mix-up with the 2000-ly thickness, which is actually ≈ 0.6 kpc.',
      takeaway: 'To convert, divide light-years by 3.26 to get parsecs: 100,000 ly ≈ 31 kpc and 26,000 ly ≈ 8 kpc. Check the units before picking a number.',
      keyNote: 'Not a conflict — just units. The 11th-edition slides give 100,000 ly; the quiz asks in kiloparsecs. 100,000 ly ÷ 3260 ≈ 31 kpc, so the Quizlet key (31 kpc) is right. On the final, recognize both forms: 100,000 ly = 31 kpc.'
    },
    {
      source: 'Quiz 15–17 #10',
      type: 'mcq',
      q: 'The Milky Way is an example of which type of galaxy?',
      choices: [
        'spiral',
        'irregular',
        'lenticular, S0 type',
        'elliptical'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'The Milky Way has a disk with spiral arms of gas, dust and young stars around a central bulge — a spiral. More precisely it is a barred spiral (its arms start at the ends of a central bar, confirmed by Spitzer), but “spiral” is the best choice offered.\n• "irregular" — Irregulars (like the Magellanic Clouds) have no definite shape; ours has a clear disk and arms.\n• "lenticular, S0 type" — S0 galaxies have a disk and bulge but NO spiral arms; ours has arms.\n• "elliptical" — Ellipticals have no disk, little gas and dust and little star formation; our disk is full of gas and new stars.',
      takeaway: 'The Milky Way is a (barred) spiral. If “barred spiral” is an option, choose it; otherwise “spiral.”'
    },
    {
      source: 'Quiz 15–17 #11',
      type: 'mcq',
      q: 'Where is the solar system located in the Milky Way Galaxy?',
      choices: [
        'in the galactic disk',
        'The solar system is not in a galaxy but in the intergalactic space between galaxies.',
        'in the galactic halo',
        'in the galactic nucleus'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'The Sun is a young, metal-rich Population I star orbiting on a nearly circular path in the plane of the disk, in the Local (Orion) arm, about 26,000 ly from the center. That is why the Milky Way looks like a band across our sky — we see the disk from inside it.\n• "in the intergalactic space between galaxies" — The Sun orbits the Milky Way’s center once every 230 million years; it is bound to the Galaxy.\n• "in the galactic halo" — The halo holds old, metal-poor Population II stars on tilted orbits; the Sun is neither old Pop II nor on a halo orbit.\n• "in the galactic nucleus" — The nucleus is 26,000 ly away, toward Sagittarius, and hosts the black hole Sgr A*.',
      takeaway: 'The Sun’s address: disk → Local/Orion arm → about 26,000 ly (8 kpc) from the center, roughly halfway out. It is a Population I star.'
    },
    {
      source: 'Quiz 15–17 #12',
      type: 'mcq',
      q: 'Approximately how far is the Sun from the center of the Milky Way Galaxy?',
      choices: [
        '2 kpc',
        '8 kpc',
        '49 kpc',
        '160 kpc'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'The 11th-edition slides put the Sun about 26,000 ly from the galactic center: 26,000 ÷ 3260 ly/kpc ≈ 8.0 kpc. That is a bit more than halfway from the center to the edge of the disk (radius ≈ 50,000 ly ≈ 15 kpc).\n• "2 kpc" — About 6500 ly — that would put us deep in the crowded inner Galaxy near the bulge.\n• "49 kpc" — About 160,000 ly — beyond the edge of the visible disk, out where the Magellanic Clouds orbit.\n• "160 kpc" — About half a million ly — well outside the Milky Way.',
      takeaway: 'Sun–center distance ≈ 26,000 ly ≈ 8 kpc. If the units are kpc, divide light-years by 3260 to check.',
      keyNote: 'Not a conflict — just units. The slides say 26,000 ly; the quiz uses kpc, and 26,000 ly ≈ 8 kpc, so the Quizlet key is right. Other test-bank sets quote 25,000–30,000 ly (older editions said 28,000 ly ≈ 8.6 kpc); all of them round to about 8 kpc. On the final, follow the slides: 26,000 ly ≈ 8 kpc.'
    },
    {
      source: 'Quiz 15–17 #13',
      type: 'mcq',
      q: 'What type of object has been proposed to explain the tremendous activity detected at the center of the Milky Way Galaxy?',
      choices: [
        'giant molecular cloud',
        'supermassive black hole',
        'supernova explosion',
        'rapidly rotating neutron star'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'Stars near Sgr A* orbit an unseen object so fast (one goes around in 11.5 years) that Kepler’s third law requires about 4.3 million solar masses in a region smaller than our solar system. Only a supermassive black hole is that massive, that compact and that dark. Gas falling toward it produces the flares, X-rays and radio emission.\n• "giant molecular cloud" — Clouds are spread out over many light-years; they could not hold stars in 11.5-year orbits or concentrate millions of solar masses in a tiny region.\n• "supernova explosion" — A one-time blast; it can’t explain a permanent 4.3-million-M⊙ central mass or ongoing activity.\n• "rapidly rotating neutron star" — A neutron star has at most about 2–3 solar masses — a million times too small.',
      takeaway: 'Huge mass + tiny volume + almost no light = supermassive black hole. The same answer applies to the centers of most large galaxies and to quasars (Ch 18).'
    },
    {
      source: 'Quiz 15–17 #14',
      type: 'mcq',
      q: 'Which two parameters of star motion in the Milky Way are represented by its rotation curve?',
      choices: [
        'orbital speed as a function of star distance from the galactic center',
        'orbital period of the stars as a function of their distance from the galactic center',
        'orbital speed of the stars as a function of their individual masses',
        'star position above or below the galactic plane as a function of distance from the galactic center'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'A rotation curve plots orbital speed (vertical axis) against distance from the galactic center (horizontal axis). The Milky Way’s curve stays flat far from the center instead of falling, which reveals dark matter.\n• "orbital period … vs distance" — Periods can be calculated from the curve, but the curve itself plots speed.\n• "orbital speed … vs their individual masses" — A star’s orbital speed doesn’t depend on its own mass, only on the mass inside its orbit (just as a feather and a hammer orbit together).\n• "position above or below the galactic plane" — That describes the thickness of the disk, not its rotation.',
      takeaway: 'Rotation curve = orbital SPEED vs DISTANCE from the center. Flat → extra unseen mass (dark matter); falling (Keplerian) → mass concentrated in the middle.'
    },
    {
      source: 'Quiz 15–17 #15',
      type: 'mcq',
      q: 'What fraction of the mass of the Milky Way Galaxy is in a form that we have been able to see?',
      choices: [
        'about 50%',
        '100% (who ever heard of matter that can\'t be seen?)',
        'about 10%',
        'about 90%'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'The flat rotation curve shows the Galaxy contains far more mass than all its stars, gas and dust. Only about 10% of the mass is visible; about 90% is dark matter spread through a huge halo, detected only by its gravity.\n• "about 50%" — Far too much visible mass; the rotation curve demands many times more mass than we see.\n• "100% …" — Dark matter exists: without it, outer stars would orbit much more slowly than they do.\n• "about 90%" — That is the DARK fraction — the right number for the wrong question.',
      takeaway: 'Remember “10% seen, 90% dark” for the Milky Way (and galaxies and clusters in Ch 17). Read whether the question asks for the visible or the dark fraction.'
    },
    // ===================== New questions (block order) =====================
    {
      source: 'New · The Milky Way and the discovery of galaxies',
      type: 'mcq',
      q: 'Who first proved that spiral “nebulae” such as Andromeda are separate galaxies far outside the Milky Way, and how?',
      choices: [
        'Harlow Shapley, by mapping the globular clusters around the Galaxy',
        'William Herschel, by counting stars in hundreds of directions',
        'Edwin Hubble, by finding Cepheid variable stars in Andromeda and using them to measure its distance',
        'Lord Rosse, by sketching the spiral arms of M51 with his 1.8-m telescope'
      ],
      correct: 2,
      difficulty: 'E',
      explanation: 'In 1923–1924 Hubble found Cepheid variables in the Andromeda “nebula.” Their periods gave their luminosities, and their faintness then showed Andromeda is far beyond the edge of the Milky Way — so spiral nebulae are other galaxies. This settled the Shapley–Curtis debate.\n• "Harlow Shapley … globular clusters" — Shapley located the center of OUR Galaxy; he actually argued spiral nebulae were inside the Milky Way.\n• "William Herschel … counting stars" — Herschel mapped the local star system (wrongly centered on the Sun) and could not measure distances to nebulae.\n• "Lord Rosse … M51" — Rosse showed some nebulae are spirals, but he had no way to measure how far away they were.',
      takeaway: 'Seeing a shape doesn’t settle what something is; measuring its DISTANCE does. Hubble + Cepheids + Andromeda = other galaxies exist.'
    },
    {
      source: 'New · The Milky Way and the discovery of galaxies',
      type: 'mcq',
      q: 'What was the central question of the 1920 Shapley–Curtis debate?',
      choices: [
        'Whether the Milky Way contains all the stars in the universe, or whether spiral nebulae are separate galaxies',
        'Whether the Sun or Earth is at the center of the solar system',
        'Whether the universe is expanding or static',
        'Whether the Milky Way’s spiral arms are made of stars or of gas'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'The debate asked whether the Milky Way is the entire universe. Shapley argued that it is, with spiral nebulae being nearby clouds inside it; Curtis argued spiral nebulae are separate “island universes” (galaxies). The debate was inconclusive until Hubble measured Cepheid distances.\n• "Sun or Earth at the center of the solar system" — That was settled centuries earlier (Copernicus, Kepler, Galileo — Ch 2).\n• "expanding or static" — Hubble’s law (Ch 17) came later, in 1929.\n• "arms made of stars or gas" — Not the issue; nobody yet knew the nebulae were galaxies at all.',
      takeaway: 'Shapley–Curtis = “Is the Milky Way the whole universe?” Curtis was right about galaxies; Shapley was right that the Sun is far from the galactic center.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'Harlow Shapley concluded that the Sun is far from the center of the Milky Way. What did he observe?',
      choices: [
        'That star counts are equal in all directions along the band of the Milky Way',
        'That 21-cm radio emission is strongest in the direction away from Sagittarius',
        'That Cepheid variables in Andromeda are extremely faint',
        'That globular clusters form a spherical swarm centered on a point far away in the direction of Sagittarius'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'Shapley measured distances to globular clusters (using variable stars in them). Globular clusters orbit the galactic center in a spherical halo and mostly lie above and below the dusty disk, so dust doesn’t hide them. Their swarm is centered on a point tens of thousands of light-years away toward Sagittarius — so that point, not the Sun, is the center.\n• "star counts are equal in all directions" — That was Herschel’s observation, which (because of dust) wrongly put the Sun at the center.\n• "21-cm emission … away from Sagittarius" — 21-cm mapping came decades later (1950s) and isn’t what Shapley used.\n• "Cepheids in Andromeda are faint" — That was Hubble’s evidence that Andromeda is a separate galaxy, not about the Sun’s position.',
      takeaway: 'Objects that swarm around the true center and are not hidden by dust (globular clusters) reveal where the center is — the Galaxy’s center is toward Sagittarius.'
    },
    {
      source: 'New · Cepheid variables: the cosmic yardstick',
      type: 'mcq',
      q: 'Two Cepheid variables have the same pulsation period, but Cepheid B appears 4 times dimmer than Cepheid A. What can you conclude?',
      choices: [
        'B is 4 times farther away than A',
        'B is 2 times farther away than A',
        'B is 4 times less luminous than A',
        'B is closer than A but surrounded by more dust'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'Same period means same luminosity (period–luminosity relation). So the brightness difference comes only from distance, and apparent brightness ∝ 1/d². Four times dimmer means d² is 4× bigger, so d is √4 = 2× bigger.\n• "4 times farther" — Forgets the square in the inverse-square law; 4× farther would make it 16× dimmer.\n• "4 times less luminous" — Equal periods guarantee equal luminosities; the stars only LOOK different.\n• "closer … but surrounded by more dust" — Being closer would make it brighter, and nothing in the question points to extra dust; the simplest explanation is distance.',
      takeaway: 'Same period = same luminosity. Then brightness ratio → distance ratio by the square root: ¼ as bright = 2× as far; 1/9 as bright = 3× as far.'
    },
    {
      source: 'New · Cepheid variables: the cosmic yardstick',
      type: 'mcq',
      q: 'Two Cepheids appear equally bright in the sky. One pulses every 3 days and the other every 30 days. Which is farther away?',
      choices: [
        'The 3-day Cepheid, because faster pulsation means a bigger star',
        'They are at the same distance because they look equally bright',
        'The 30-day Cepheid, because it is more luminous yet looks no brighter',
        'It cannot be determined without their temperatures'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'Longer period means greater luminosity, so the 30-day Cepheid emits far more light (thousands vs hundreds of L⊙). If it nevertheless looks only as bright as the 3-day one, it must be much farther away.\n• "The 3-day Cepheid … bigger star" — Backwards: shorter-period Cepheids are LESS luminous.\n• "same distance because equally bright" — Equal apparent brightness only means equal distance if luminosities are equal, and these differ.\n• "needs their temperatures" — The period alone gives luminosity; temperature isn’t needed.',
      takeaway: 'Equal apparent brightness + more luminous ⇒ farther away. Always separate how bright something IS (luminosity) from how bright it LOOKS.'
    },
    {
      source: 'New · Cepheid variables: the cosmic yardstick',
      type: 'mcq',
      q: 'How do RR Lyrae variables differ from classical (Type I) Cepheids?',
      choices: [
        'RR Lyrae pulse in less than a day, all have about the same luminosity (≈ 100 L⊙), and are found in globular clusters',
        'RR Lyrae pulse for 1 to 50 days and are the most luminous variable stars known',
        'RR Lyrae do not pulsate at all; they are eclipsing binaries',
        'RR Lyrae are found only in the spiral arms of other galaxies'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'Fig 16-4 shows RR Lyrae stars clustered at periods under one day and luminosities near 100 L⊙, and they live in globular clusters. Because they all have about the same luminosity, they are good standard candles for globular-cluster distances (Shapley’s method). Classical Cepheids pulse for 1–50 days and are far more luminous.\n• "1 to 50 days … most luminous" — That describes classical Cepheids, not RR Lyrae.\n• "eclipsing binaries" — RR Lyrae are genuine pulsating stars.\n• "only in spiral arms of other galaxies" — They are old stars found in the globular clusters of our own halo.',
      takeaway: 'Standard candles work when you know the luminosity: Cepheids via the P–L relation, RR Lyrae because they all have about the same luminosity.'
    },
    {
      source: 'New · Interstellar dust hides the Galaxy',
      type: 'mcq',
      q: 'What are the dark lanes and patches that run through the band of the Milky Way in our night sky?',
      choices: [
        'Gaps in the disk where there are no stars',
        'Shadows cast by the central black hole',
        'Regions of cold hydrogen gas that emit no light',
        'Clouds of interstellar dust blocking the light from stars behind them'
      ],
      correct: 3,
      difficulty: 'E',
      explanation: 'The Gaia map caption is explicit: the dark lines and blotches are caused by hundreds of interstellar clouds of gas and dust that obscure background stars, not by a lack of stars. In infrared images the same regions are full of stars, and the dust glows.\n• "Gaps … where there are no stars" — The stars are there; their light is just blocked.\n• "Shadows cast by the central black hole" — A black hole doesn’t cast shadows across the sky; the rifts are spread all along the band.\n• "cold hydrogen gas that emits no light" — Gas alone is almost transparent; it is the dust mixed with it that blocks light (and cold hydrogen does emit 21-cm radio).',
      takeaway: 'In astronomy, “dark” usually means “blocked,” not “empty.” Dark rifts and dark nebulae are dust in front of stars.'
    },
    {
      source: 'New · Interstellar dust hides the Galaxy',
      type: 'mcq',
      q: 'An astronomer wants to study stars near the center of the Milky Way. Which type of telescope would be LEAST useful?',
      choices: [
        'An infrared telescope',
        'A visible-light telescope',
        'A radio telescope',
        'An X-ray telescope in orbit'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'Visible light from the center is absorbed and scattered by dust along the 26,000-ly path, so a visible-light telescope sees almost nothing there. Infrared and radio waves pass through the dust, and X-rays from hot gas near Sgr A* also reach orbiting telescopes.\n• "infrared telescope" — Infrared is how the star orbits around Sgr A* were tracked.\n• "radio telescope" — Radio reveals Sgr A, Sgr A* and synchrotron filaments.\n• "X-ray telescope in orbit" — Chandra and NuSTAR imaged hot gas and flares at the center.',
      takeaway: 'Galactic-center questions: visible light fails (dust); infrared, radio, X-rays and gamma rays work.'
    },
    {
      source: 'New · Interstellar dust hides the Galaxy',
      type: 'mcq',
      q: 'How have astronomers mapped the Milky Way’s magnetic field (Fig 16-13)?',
      choices: [
        'By measuring the 21-cm Doppler shifts of hydrogen clouds',
        'By timing the pulsations of Cepheid variables',
        'By measuring the polarization of light scattered by dust grains that the field lines up',
        'By tracking the orbits of stars around Sgr A*'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'The Galaxy’s magnetic field orients elongated dust grains in particular directions. Light scattering off aligned grains becomes polarized, so mapping the polarization across the sky traces the field’s direction (the curves in Fig 16-13).\n• "21-cm Doppler shifts" — These map hydrogen’s motion and location, not magnetic fields.\n• "Cepheid pulsations" — These give distances.\n• "orbits of stars around Sgr A*" — These give the black hole’s mass.',
      takeaway: 'Match the tool to the quantity: polarization → magnetic fields; Doppler shifts → motion; Cepheids → distance; orbits → mass.'
    },
    {
      source: 'New · 21-cm radio waves map the spiral arms',
      type: 'mcq',
      q: 'What produces 21-cm radiation in interstellar space?',
      choices: [
        'The electron in a neutral hydrogen atom flipping from spinning in the same direction as the proton to the opposite direction',
        'Electrons dropping from the third to the second energy level of hydrogen',
        'Electrons spiraling around magnetic field lines at nearly the speed of light',
        'Hot dust grains glowing in the infrared'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'When the electron and proton in a hydrogen atom spin the same way (parallel), the atom has slightly more energy than when they spin oppositely. The flip to the lower-energy arrangement releases a tiny amount of energy as a 21-cm radio photon.\n• "third to the second energy level" — That makes the red Hα Balmer line (656 nm, visible light), Ch 4.\n• "spiraling around magnetic field lines" — That is synchrotron radiation.\n• "Hot dust grains glowing" — That is infrared thermal emission, not a 21-cm line.',
      takeaway: '21-cm = spin flip in NEUTRAL hydrogen (tiny energy → long radio wavelength). Bigger energy changes (electron jumping levels) give visible or UV lines.'
    },
    {
      source: 'New · 21-cm radio waves map the spiral arms',
      type: 'mcq',
      q: 'Why is 21-cm radiation especially valuable for mapping our Galaxy?',
      choices: [
        'It is emitted only by young O and B stars in the spiral arms',
        'It travels faster than visible light and so arrives from greater distances',
        'It comes only from the galactic center, so it marks the nucleus',
        'Hydrogen is abundant everywhere in the disk, the radio waves pass through dust, and their Doppler shifts reveal each cloud’s motion and location'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'Three things combine: hydrogen is the most abundant gas, so it is everywhere; 21-cm radio waves are long enough to pass through interstellar dust; and differential rotation gives clouds at different distances different Doppler shifts, so their positions can be sorted out into a map.\n• "emitted only by young O and B stars" — 21-cm comes from cold neutral hydrogen gas, not stars.\n• "travels faster than visible light" — All electromagnetic waves travel at the speed of light.\n• "comes only from the galactic center" — It comes from hydrogen throughout the disk.',
      takeaway: 'Good mapping tools are abundant, penetrating, and carry motion information — 21-cm radio has all three.'
    },
    {
      source: 'New · 21-cm radio waves map the spiral arms',
      type: 'mcq',
      q: 'The 21-cm map of the Galaxy (Fig 16-9a) has a large blank wedge. Why can’t astronomers map the hydrogen there?',
      choices: [
        'Dust in that direction blocks the 21-cm radio waves',
        'Gas there moves perpendicular to our line of sight, so it shows no Doppler shift to tell its distance',
        'There is no hydrogen gas in that part of the Galaxy',
        'The central black hole swallows the radio waves'
      ],
      correct: 1,
      difficulty: 'H',
      explanation: 'The map works by turning each cloud’s Doppler shift into a distance. Doppler shifts only measure motion toward or away from us. In the wedge, the gas moves across (perpendicular to) our line of sight, so there is no measurable shift and no way to tell where along the line each cloud sits.\n• "Dust … blocks the 21-cm radio waves" — Radio waves pass through dust; that is the whole advantage of 21-cm.\n• "no hydrogen gas" — The gas is there; it just can’t be placed.\n• "black hole swallows the radio waves" — Sgr A* only affects light passing extremely close to it.',
      takeaway: 'Doppler shifts detect only the component of motion along the line of sight; motion straight across the sky gives zero shift.'
    },
    {
      source: 'New · 21-cm radio waves map the spiral arms',
      type: 'mcq',
      q: 'In which part of the Milky Way does the solar system lie?',
      choices: [
        'In the Sagittarius arm, close to the galactic bar',
        'In the Perseus arm, at the outer edge of the disk',
        'In the Local (Orion) arm, a minor arm between the Sagittarius and Perseus arms',
        'In the central bulge, just outside the nucleus'
      ],
      correct: 2,
      difficulty: 'E',
      explanation: 'The inset of Fig 16-9 places the solar system in a minor arm called the Local arm (also the Orion or Orion–Cygnus arm), between two major arms — the Sagittarius arm on the inside and the Perseus arm on the outside — about 26,000 ly from the center.\n• "In the Sagittarius arm" — That arm is inward from us, toward the center.\n• "In the Perseus arm, at the outer edge" — Perseus is outward from us, and the Sun is only about halfway out, not at the edge.\n• "In the central bulge" — The bulge is 26,000 ly away toward Sagittarius.',
      takeaway: 'Sun’s address: Local/Orion arm (minor), between Sagittarius (inside) and Perseus (outside), ≈ 26,000 ly from the center.'
    },
    {
      source: 'New · Anatomy of the Galaxy & its two star populations',
      type: 'mcq',
      q: 'Which description fits Population II stars?',
      choices: [
        'Young, metal-rich stars found in the spiral arms',
        'Stars still forming inside giant molecular clouds',
        'Young, metal-poor stars found in the galactic disk',
        'Old, metal-poor stars found in the halo and globular clusters'
      ],
      correct: 3,
      difficulty: 'E',
      explanation: 'Population II stars are among the oldest in the Galaxy. They formed when the gas was still nearly pure hydrogen and helium, so they contain very few “metals” (elements heavier than helium). They live in the halo and in globular clusters, where there is no gas left to make new stars.\n• "Young, metal-rich … spiral arms" — That is Population I (like the Sun).\n• "still forming inside molecular clouds" — Newborn stars form from today’s enriched gas, so they are Population I.\n• "Young, metal-poor … disk" — Young stars are metal-rich because the gas they formed from has been enriched by earlier generations.',
      takeaway: 'Pop II = old + metal-poor + halo/globular clusters. Pop I = young + metal-rich + disk/arms. Age and metal content always go together.'
    },
    {
      source: 'New · Anatomy of the Galaxy & its two star populations',
      type: 'mcq',
      q: 'Why do stars in the galactic halo contain so few heavy elements compared with the Sun?',
      choices: [
        'They formed early, before generations of stars had enriched the Galaxy’s gas with heavy elements',
        'Their heavy elements have all sunk into their cores where we can’t see them',
        'Radiation from the central black hole destroyed their heavy elements',
        'They are too cool to show heavy-element lines in their spectra'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'Heavy elements are made inside stars and spread by supernovae and stellar winds. The halo stars formed very early, from gas that was still almost pure hydrogen and helium. Stars that formed later (like the Sun, in the disk) were made from gas that had been recycled and enriched many times.\n• "sunk into their cores" — A star’s surface composition reflects the gas it formed from; sinking doesn’t explain halo vs disk differences.\n• "black hole destroyed their heavy elements" — Halo stars are tens of thousands of ly from Sgr A*, and radiation doesn’t destroy elements.\n• "too cool to show heavy-element lines" — Many halo stars have Sun-like temperatures; their metal lines are weak because the metals really are scarce.',
      takeaway: 'Metal content is a clock: low metals = born early; high metals = born later from recycled, enriched gas.'
    },
    {
      source: 'New · Anatomy of the Galaxy & its two star populations',
      type: 'mcq',
      q: 'Which statement best describes the overall shape of the Milky Way as revealed by infrared surveys such as Spitzer?',
      choices: [
        'A round elliptical galaxy with no disk',
        'A barred spiral: a bar of stars and gas through the center, with two major arms spiraling out from its ends',
        'A lenticular (S0) galaxy with a disk but no spiral arms',
        'An irregular galaxy with no definite center'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'Fig 16-1b and the key ideas say the Galaxy has two major arms and several shorter arm segments spiraling out from the ends of a bar of stars and gas through the center; Spitzer confirmed the bar and the two major arms. That makes it a barred spiral.\n• "round elliptical … no disk" — We see a thin disk (the Milky Way band) full of gas, dust and young stars.\n• "lenticular (S0) … no spiral arms" — 21-cm and young-star tracers show spiral arms.\n• "irregular … no definite center" — The Galaxy has a clear center (Sgr A*) and an organized disk.',
      takeaway: 'Milky Way = barred spiral: bar through the bulge, arms from the bar’s ends, Sun in a minor arm.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'How did astronomers determine that the object at Sagittarius A* has a mass of about 4 million solar masses?',
      choices: [
        'By measuring how much X-ray light it gives off',
        'By counting the number of stars within 1 ly of it',
        'By tracking the orbits of individual stars around it and applying Kepler’s third law',
        'By timing how long its radio signal takes to reach Earth'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'Infrared observations over 21 years tracked stars whipping around Sgr A* on tight elliptical orbits — the fastest in just 11.5 years. The orbit size and period, plugged into Kepler’s third law (Newton’s version), give the mass inside: about 4.3 million M⊙ in a region smaller than our solar system.\n• "how much X-ray light it gives off" — X-ray brightness depends on how much gas happens to be falling in; it doesn’t measure mass.\n• "counting the number of stars within 1 ly" — Star counts give the mass in stars, not the mass of the unseen central object.\n• "timing … radio signal" — Travel time gives distance (26,000 years for light), not mass.',
      takeaway: 'To weigh anything in astronomy, watch something orbit it: orbital period + orbit size → mass (Kepler’s third law). Test-bank answers may say ≈ 3.7 or ≈ 4 million M⊙; the slides say 4.3 million.'
    },
    {
      source: 'New · The galactic center & Sgr A*',
      type: 'mcq',
      q: 'Much of the radio emission near the galactic center is synchrotron radiation. What produces synchrotron radiation?',
      choices: [
        'Hydrogen atoms flipping the spin of their electrons',
        'Warm dust grains heated by starlight',
        'Hot, dense gas glowing as a blackbody',
        'Electrons moving at nearly the speed of light spiraling around magnetic field lines'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'Synchrotron radiation is emitted when very fast (relativistic) electrons spiral around magnetic field lines. It signals strong magnetic fields and energetic particles — found at the galactic center and in supernova remnants.\n• "Hydrogen … spin" — That is 21-cm radiation.\n• "Warm dust grains" — Dust emits infrared thermal radiation.\n• "glowing as a blackbody" — Blackbody (thermal) emission depends on temperature; synchrotron is non-thermal, powered by fast electrons in magnetic fields.',
      takeaway: 'Synchrotron = fast electrons + magnetic fields. When a question mentions spiraling electrons or magnetic fields producing radio waves, the answer is synchrotron radiation.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'About how long does it take the Sun to complete one orbit around the center of the Milky Way?',
      choices: [
        'About 230 million years',
        'About 230,000 years',
        'About 4.6 billion years',
        'About 26,000 years'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'The Sun travels at about 860,000 km/h (≈ 240 km/s) around a circle about 26,000 ly in radius; one lap takes about 230 million years. Over its 4.6-billion-year life it has gone around only about 20 times.\n• "230,000 years" — A thousand times too short; that would need a speed far greater than observed.\n• "4.6 billion years" — That is the Sun’s age, not its orbital period.\n• "26,000 years" — That is the Sun’s distance in light-years (and, coincidentally, the period of Earth’s precession), not the galactic orbit.',
      takeaway: 'Galactic year ≈ 230 million years (older sources: 220–250 Myr). Don’t confuse it with the Sun’s age (4.6 Gyr) or distance (26,000 ly).'
    },
    {
      source: 'New · Orbits, differential rotation & galactic cannibalism',
      type: 'mcq',
      q: 'Because the Milky Way rotates differentially, how do stars closer to the galactic center than the Sun move relative to us?',
      choices: [
        'They move in lockstep with the Sun, like points on a spinning wheel',
        'They complete their orbits faster and are overtaking the solar system',
        'They orbit in the opposite direction from the Sun',
        'They are falling directly into the galactic center'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'Differential rotation means stars at different distances have different angular speeds. Inner stars travel smaller circles and complete them in less time, so they pull ahead of the Sun; stars farther out take longer and lag behind.\n• "lockstep … like a spinning wheel" — That is solid-body rotation (Fig 16-19a), which the Galaxy does NOT have.\n• "opposite direction" — Disk stars all orbit in the same direction; only some old outer-halo stars are retrograde.\n• "falling directly into the center" — Disk stars are in stable, nearly circular orbits.',
      takeaway: 'Galaxies rotate like a racetrack, not a wheel: inner lanes lap the outer lanes. This is what lets 21-cm Doppler mapping work and what causes the spiral-arm winding dilemma (Ch 17).'
    },
    {
      source: 'New · Orbits, differential rotation & galactic cannibalism',
      type: 'mcq',
      q: 'The Canis Major Dwarf Galaxy is being stretched into a stream of stars around the Milky Way. This is an example of',
      choices: [
        'differential rotation',
        'gravitational microlensing',
        'a spiral density wave',
        'galactic cannibalism'
      ],
      correct: 3,
      difficulty: 'E',
      explanation: 'The Milky Way’s tidal force — the difference in its pull on the near and far sides of the dwarf — is tearing the Canis Major Dwarf (≈ 1 billion stars, ≈ 25,000 ly away) apart. Within about 100 million years its stars will be absorbed into our Galaxy. A large galaxy devouring a smaller one is galactic cannibalism.\n• "differential rotation" — That describes how the Milky Way’s own disk rotates.\n• "gravitational microlensing" — The brief brightening of a background star by a foreground object.\n• "a spiral density wave" — A theory of how spiral arms form (Ch 17).',
      takeaway: 'Big galaxy + small galaxy + tidal stripping = galactic cannibalism. Large galaxies grow by eating their satellites.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'The Milky Way’s rotation curve stays roughly flat far beyond the visible disk. What does this imply?',
      choices: [
        'The Galaxy rotates like a solid wheel',
        'Most of the Galaxy’s mass is concentrated in the central black hole',
        'A large amount of unseen (dark) matter extends far beyond the visible stars',
        'The outer stars are about to escape from the Galaxy'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'Orbital speed depends on the mass inside the orbit. If the visible stars and gas were all there is, speeds would drop with distance (Keplerian). Instead they stay high, so the enclosed mass keeps growing far beyond the visible disk — an extended halo of dark matter, about 90% of the total mass.\n• "rotates like a solid wheel" — A solid wheel’s speed would rise in proportion to distance; flat speed means DIFFERENTIAL rotation.\n• "mass concentrated in the central black hole" — Sgr A* is only ≈ 4 million M⊙, and a central mass would make speeds DROP with distance.\n• "about to escape" — They are on stable orbits; the extra mass is exactly what keeps such fast stars bound.',
      takeaway: 'Flat rotation curve ⇒ dark matter halo. Falling (Keplerian) curve ⇒ mass concentrated at the center. This logic applies to every spiral galaxy (Ch 17).'
    },
    {
      source: 'New · Rotation curve, dark matter & microlensing',
      type: 'mcq',
      q: 'If the Milky Way contained only the matter we can see, how would the orbital speeds of stars far from the center compare with those of stars closer in?',
      choices: [
        'They would be slower, decreasing with distance like the planets around the Sun',
        'They would be faster, increasing steadily with distance',
        'They would be exactly the same at every distance',
        'They would be zero, because outer stars would not orbit'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'Most visible mass is concentrated toward the center. Beyond it, gravity weakens with distance, so orbits should get slower — just as Neptune (5 km/s) orbits far more slowly than Mercury (48 km/s). This expected decline is the dashed “Keplerian” curve in Fig 16-20; the observed curve does not follow it.\n• "faster, increasing steadily" — Speed rising with distance would need ever more mass farther out (that is roughly what dark matter does — not visible matter alone).\n• "exactly the same at every distance" — Flat speeds are what we OBSERVE; they are the surprise that requires dark matter.\n• "zero" — Any star with sideways motion around a mass will orbit; it just goes slower farther out.',
      takeaway: 'Keplerian expectation = speeds fall with distance outside the main mass. A rotation curve that refuses to fall is the fingerprint of dark matter.'
    },
    {
      source: 'New · Rotation curve, dark matter & microlensing',
      type: 'mcq',
      q: 'During a microlensing event, what do astronomers observe?',
      choices: [
        'A star’s spectral lines split into two',
        'A distant star temporarily brightens, then fades back, as an unseen compact object passes in front of it',
        'A distant star permanently disappears behind a dust cloud',
        'A star’s position shifts back and forth once a year'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'When a compact, dim object (white dwarf, brown dwarf or black hole) in the halo passes between Earth and a more distant star, its gravity bends and focuses the starlight toward us. The star brightens for days to weeks and then returns to normal (Fig 16-21b). This is how astronomers search for compact dark objects in the halo.\n• "spectral lines split into two" — Line splitting comes from magnetic fields (Zeeman effect) or binary motion, not lensing.\n• "permanently disappears behind a dust cloud" — That is extinction by dust, not lensing; lensing brightens.\n• "position shifts back and forth once a year" — That is parallax, caused by Earth’s orbit.',
      takeaway: 'Gravitational lensing = mass bending light. On small scales (microlensing) it makes a background star briefly brighter; on big scales (Ch 17) it makes arcs and multiple images.'
    }
  ],
  finalExam: [
    {
      source: 'New · final',
      type: 'mcq',
      q: 'Astronomers tracked stars orbiting the black hole at the very center of the Milky Way. Which kind of observation made this possible?',
      choices: [
        'Visible-light photographs from large ground-based telescopes',
        'Ultraviolet images from space',
        'Infrared images, because infrared light passes through the intervening dust',
        'Naked-eye observations during a total solar eclipse'
      ],
      correct: 2,
      difficulty: 'E',
      explanation: 'Between us and the galactic center lie 26,000 ly of dusty disk that block visible and ultraviolet light. Infrared waves are long enough to slip past dust grains, so infrared cameras (Keck, VLT) could follow individual stars around Sgr A* for decades.\n• "Visible-light photographs" — Visible light from the center is absorbed and scattered by dust.\n• "Ultraviolet images" — UV is blocked by dust even more strongly than visible light.\n• "Naked-eye … eclipse" — An eclipse darkens the sky near the Sun; it does nothing about dust between us and the galactic center.',
      takeaway: 'To see through the dusty disk, use long wavelengths (infrared, radio) — or very high-energy ones (X-ray, gamma). Never visible or UV.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'Which observation provides the strongest evidence that most of the Milky Way’s mass is dark matter?',
      choices: [
        'Dark lanes of dust cut across the band of the Milky Way',
        'The center of the Galaxy contains a 4.3-million-M⊙ black hole',
        'Globular clusters contain old, metal-poor stars',
        'Stars and gas far from the center orbit as fast as, or faster than, those closer in'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'A flat rotation curve means the mass inside each orbit keeps growing far beyond the visible disk; the visible stars and gas can’t supply that gravity, so about 90% of the mass must be unseen dark matter.\n• "Dark lanes of dust" — Dust is ordinary matter that blocks light; it is a tiny fraction of the mass and is not “dark matter.”\n• "4.3-million-M⊙ black hole" — Tiny compared with the Galaxy’s total mass (≈ 10¹² M⊙), and it would make speeds fall, not stay flat.\n• "old, metal-poor stars" — That tells us about the Galaxy’s history, not about missing mass.',
      takeaway: 'Dark matter is inferred from MOTION: things moving too fast for the visible mass to hold them. Flat rotation curves are the classic example.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'An astronomer measures the pulsation period of a Cepheid variable in a distant galaxy. What does the period tell her directly?',
      choices: [
        'The Cepheid’s luminosity, which she can compare with its apparent brightness to find the distance',
        'The Cepheid’s distance, with no other measurement needed',
        'The galaxy’s recession speed',
        'The Cepheid’s surface temperature'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'The period–luminosity relation converts the period into the star’s true luminosity. Distance then requires one more measurement — the apparent brightness — and the inverse-square law.\n• "distance, with no other measurement" — The period alone gives luminosity; without apparent brightness you can’t get distance.\n• "recession speed" — That comes from the redshift of the galaxy’s spectrum (Hubble’s law, Ch 17).\n• "surface temperature" — That comes from color or the spectrum (Wien’s law).',
      takeaway: 'Period → luminosity (P–L relation); luminosity + apparent brightness → distance. Two measurements, one relation.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'A globular cluster orbiting in the Milky Way’s halo would most likely contain',
      choices: [
        'young, hot O and B stars surrounded by glowing H II regions',
        'old, metal-poor Population II stars and almost no gas or dust',
        'mostly newborn stars still embedded in molecular clouds',
        'young, metal-rich Population I stars like the Sun'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'Globular clusters are among the oldest objects in the Galaxy. They formed early from metal-poor gas, used up or lost their gas long ago, and contain old Population II stars on elongated halo orbits.\n• "O and B stars … H II regions" — Those are young objects that trace the spiral arms of the disk.\n• "newborn stars in molecular clouds" — Star formation needs gas and dust, which the halo lacks.\n• "Population I stars like the Sun" — Population I lives in the disk; the Sun is a disk star.',
      takeaway: 'Location predicts population: disk/arms → young Pop I with gas and dust; halo/globular clusters → old Pop II with no gas.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'Which is the best description of the Sun’s location and motion in the Galaxy?',
      choices: [
        'At the galactic center, with the Galaxy rotating around it',
        'In the halo, about 100,000 ly from the center, on a highly tilted orbit',
        'In the central bulge, about 2000 ly from Sgr A*, orbiting every 11.5 years',
        'In the disk, about 26,000 ly (≈ 8 kpc) from the center, orbiting once every ≈ 230 million years'
      ],
      correct: 3,
      difficulty: 'E',
      explanation: 'The Sun is a Population I disk star in the Local (Orion) arm, about 26,000 ly (≈ 8 kpc) from the center, moving at ≈ 860,000 km/h on a nearly circular orbit that takes ≈ 230 million years.\n• "At the galactic center" — Herschel’s old error, caused by dust; Shapley showed the center is far away in Sagittarius.\n• "In the halo, about 100,000 ly" — 100,000 ly is the disk’s diameter; the Sun is in the disk, not the halo.\n• "central bulge … 11.5 years" — 11.5 years is the period of the fastest star orbiting Sgr A*, not the Sun.',
      takeaway: 'Sun’s galactic facts in one line: disk, Orion arm, 26,000 ly ≈ 8 kpc out, ≈ 230 Myr per orbit.'
    }
  ]
};
