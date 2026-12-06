import React from 'react';
import { Callout, Table, Eq, Worked, Figure, ExamTip, Mnemonic } from '../components/Visual.jsx';

// ---------------------------------------------------------------------------
// Small inline diagrams for this chapter
// ---------------------------------------------------------------------------

const AX = '#334155';
const GRID = '#e2e8f0';

/** Nebula → shrinking, faster-spinning cloud → flat disk with protosun. */
function NebulaToDisk({ maxWidth = 620 }) {
  const W = 620, H = 215;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth }} role="img" aria-label="Collapse of the solar nebula into a flat spinning disk">
      <defs>
        <marker id="nd-arrow" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill={AX} />
        </marker>
        <radialGradient id="nd-cloud">
          <stop offset="0%" stopColor="#fdba74" />
          <stop offset="100%" stopColor="#fed7aa" stopOpacity="0.35" />
        </radialGradient>
        <radialGradient id="nd-sun">
          <stop offset="0%" stopColor="#fffbeb" />
          <stop offset="55%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* stage 1: big, slowly rotating cloud */}
      <circle cx="95" cy="100" r="66" fill="url(#nd-cloud)" stroke="#fb923c" strokeDasharray="4 3" />
      <path d="M58,26 A 75 75 0 0 1 132,26" fill="none" stroke={AX} strokeWidth="1.5" markerEnd="url(#nd-arrow)" />
      <text x="95" y="16" fontSize="10" textAnchor="middle" fill={AX}>slow spin</text>
      <text x="95" y="186" fontSize="11" fontWeight="700" textAnchor="middle" fill={AX}>1. Cold, slowly spinning cloud</text>
      <text x="95" y="201" fontSize="10" textAnchor="middle" fill="#64748b">≥ 1000 au across, ~98% H + He</text>
      {/* arrow 1 */}
      <line x1="170" y1="100" x2="228" y2="100" stroke={AX} strokeWidth="2" markerEnd="url(#nd-arrow)" />
      <text x="199" y="90" fontSize="10" textAnchor="middle" fill={AX}>gravity</text>
      {/* stage 2: smaller, faster, flattening, hot center */}
      <ellipse cx="310" cy="100" rx="66" ry="38" fill="url(#nd-cloud)" stroke="#fb923c" />
      <circle cx="310" cy="100" r="13" fill="url(#nd-sun)" />
      <path d="M268,56 A 60 42 0 0 1 352,56" fill="none" stroke={AX} strokeWidth="2" markerEnd="url(#nd-arrow)" />
      <path d="M276,48 A 52 36 0 0 1 344,48" fill="none" stroke={AX} strokeWidth="1.2" markerEnd="url(#nd-arrow)" />
      <text x="310" y="30" fontSize="10" textAnchor="middle" fill={AX}>spins faster</text>
      <text x="310" y="186" fontSize="11" fontWeight="700" textAnchor="middle" fill={AX}>2. Shrinks → spins faster</text>
      <text x="310" y="201" fontSize="10" textAnchor="middle" fill="#64748b">infall heats the center (protosun)</text>
      {/* arrow 2 */}
      <line x1="386" y1="100" x2="432" y2="100" stroke={AX} strokeWidth="2" markerEnd="url(#nd-arrow)" />
      <text x="409" y="84" fontSize="9" textAnchor="middle" fill={AX}>angular</text>
      <text x="409" y="94" fontSize="9" textAnchor="middle" fill={AX}>momentum</text>
      {/* stage 3: flat disk */}
      <ellipse cx="525" cy="100" rx="86" ry="14" fill="url(#nd-cloud)" stroke="#fb923c" />
      <circle cx="525" cy="100" r="15" fill="url(#nd-sun)" />
      <text x="525" y="186" fontSize="11" fontWeight="700" textAnchor="middle" fill={AX}>3. Flat spinning disk</text>
      <text x="525" y="201" fontSize="10" textAnchor="middle" fill="#64748b">protosun + orbiting gas, ice and dust</text>
    </svg>
  );
}

/** Snow line: hot inner disk (rock + metal only) vs cold outer disk (ices + gas). */
function SnowLine({ maxWidth = 640 }) {
  const W = 640, H = 250;
  const X = (au) => 80 + ((Math.log10(au) + 0.52) / 2.12) * 540;
  const sx = X(3);
  const py = 120;
  const planets = [
    ['Mercury', 0.39, 3, '#94a3b8'],
    ['Venus', 0.72, 5, '#fcd34d'],
    ['Earth', 1.0, 5, '#38bdf8'],
    ['Mars', 1.52, 4, '#f87171'],
    ['Jupiter', 5.2, 16, '#d97706'],
    ['Saturn', 9.54, 14, '#eab308'],
    ['Uranus', 19.19, 9, '#67e8f9'],
    ['Neptune', 30.06, 9, '#3b82f6']
  ];
  const ticks = [0.5, 1, 3, 5, 10, 30];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth }} role="img" aria-label="The snow line divides the hot inner disk from the cold outer disk">
      <rect x={60} y={30} width={sx - 60} height={150} fill="#fee2e2" />
      <rect x={sx} y={30} width={620 - sx} height={150} fill="#e0f2fe" />
      <circle cx={36} cy={py} r={22} fill="#fbbf24" />
      <text x={36} y={py + 38} fontSize="10" textAnchor="middle" fill={AX}>protosun</text>
      <line x1={sx} x2={sx} y1={22} y2={188} stroke="#0f172a" strokeDasharray="6 4" strokeWidth="2" />
      <text x={sx} y={16} fontSize="12" fontWeight="700" textAnchor="middle" fill="#0f172a">snow line ≈ 3 au</text>
      <text x={(60 + sx) / 2} y={48} fontSize="11" fontWeight="700" textAnchor="middle" fill="#b91c1c">HOT: ices vaporized,</text>
      <text x={(60 + sx) / 2} y={62} fontSize="11" textAnchor="middle" fill="#b91c1c">H and He gas blown away</text>
      <text x={(60 + sx) / 2} y={76} fontSize="11" textAnchor="middle" fill="#b91c1c">→ only rock + metal dust left</text>
      <text x={(sx + 620) / 2} y={48} fontSize="11" fontWeight="700" textAnchor="middle" fill="#0369a1">COLD: rock + metal + ices</text>
      <text x={(sx + 620) / 2} y={62} fontSize="11" textAnchor="middle" fill="#0369a1">+ hydrogen and helium gas</text>
      <text x={(sx + 620) / 2} y={76} fontSize="11" textAnchor="middle" fill="#0369a1">→ big cores grab gas → giants</text>
      {planets.map(([n, au, r, c]) => (
        <g key={n}>
          <circle cx={X(au)} cy={py} r={r} fill={c} stroke="#475569" strokeWidth="0.8" />
          <text x={X(au)} y={py + 30} fontSize="9" textAnchor="middle" fill={AX}>{n}</text>
        </g>
      ))}
      <text x={(60 + sx) / 2} y={172} fontSize="10" fontWeight="600" textAnchor="middle" fill={AX}>terrestrial: small, dense, rocky</text>
      <text x={(sx + 620) / 2} y={172} fontSize="10" fontWeight="600" textAnchor="middle" fill={AX}>giants: huge, low density, gassy/icy</text>
      <line x1={60} x2={620} y1={200} y2={200} stroke={AX} strokeWidth="1.5" />
      {ticks.map((t) => (
        <g key={t}>
          <line x1={X(t)} x2={X(t)} y1={196} y2={204} stroke={AX} />
          <text x={X(t)} y={216} fontSize="10" textAnchor="middle" fill={AX}>{t}</text>
        </g>
      ))}
      <text x={340} y={238} fontSize="11" textAnchor="middle" fill={AX}>distance from the Sun (au, logarithmic scale; planet sizes not to scale)</text>
    </svg>
  );
}

/** Average densities of the eight planets vs water (Table 6-2 values). */
function DensityBars({ maxWidth = 600 }) {
  const data = [['Mercury', 5430], ['Venus', 5250], ['Earth', 5520], ['Mars', 3950], ['Jupiter', 1330], ['Saturn', 690], ['Uranus', 1290], ['Neptune', 1640]];
  const W = 640, H = 285, x0 = 62, y0 = 240, y1 = 24;
  const Y = (d) => y0 - (d / 6000) * (y0 - y1);
  const bw = 40, gap = 18;
  const bx = (i) => x0 + 18 + i * (bw + gap);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth }} role="img" aria-label="Bar chart of planetary average densities compared with water">
      {[2000, 4000, 6000].map((d) => <line key={d} x1={x0} x2={W - 10} y1={Y(d)} y2={Y(d)} stroke={GRID} />)}
      <line x1={x0} x2={x0} y1={y0} y2={y1} stroke={AX} strokeWidth="1.5" />
      <line x1={x0} x2={W - 10} y1={y0} y2={y0} stroke={AX} strokeWidth="1.5" />
      {[0, 2000, 4000, 6000].map((d) => <text key={d} x={x0 - 6} y={Y(d) + 4} fontSize="10" textAnchor="end" fill={AX}>{d}</text>)}
      <text x={16} y={(y0 + y1) / 2} fontSize="11" textAnchor="middle" fill={AX} transform={`rotate(-90 16 ${(y0 + y1) / 2})`}>average density (kg/m³)</text>
      {data.map(([n, d], i) => (
        <g key={n}>
          <rect x={bx(i)} y={Y(d)} width={bw} height={y0 - Y(d)} fill={i < 4 ? '#a16207' : '#38bdf8'} />
          <text x={bx(i) + bw / 2} y={y0 - 6} fontSize="10" fontWeight="700" textAnchor="middle" fill="white">{d}</text>
          <text x={bx(i) + bw / 2} y={y0 + 14} fontSize="10" textAnchor="middle" fill={AX}>{n}</text>
        </g>
      ))}
      <line x1={x0} x2={W - 10} y1={Y(1000)} y2={Y(1000)} stroke="#1d4ed8" strokeDasharray="6 4" strokeWidth="2" />
      <text x={bx(8) - 6} y={Y(1000) - 7} fontSize="10" fontWeight="700" fill="#1d4ed8">water = 1000</text>
      <text x={bx(8) - 6} y={Y(1000) + 15} fontSize="10" fill="#1d4ed8">(Saturn floats)</text>
      <text x={bx(1) + bw / 2} y={Y(5520) - 10} fontSize="10" fontWeight="600" textAnchor="middle" fill="#a16207">terrestrial: rock + metal</text>
      <text x={bx(5) + bw / 2} y={Y(2400)} fontSize="10" fontWeight="600" textAnchor="middle" fill="#0284c7">giants: mostly H, He, ices</text>
      <text x={W / 2} y={y0 + 34} fontSize="10" textAnchor="middle" fill="#64748b">Earth is the densest planet; Saturn is the least dense.</text>
    </svg>
  );
}

export default {
  id: 6,
  label: 'Ch 6',
  longLabel: 'Chapter 6',
  title: 'Formation of the Solar System',
  subtitle: 'The solar nebula and its ingredients, collapse and the spinning disk, the snow line, planetesimals and the Nice model, the Moon’s origin, classifying planets, dwarf planets and debris, and comparative planetology',
  objective:
    'Chapter 6 tells how a cold, slowly spinning cloud of mostly hydrogen and helium collapsed 4.6 billion years ago into the Sun and a flat disk that built the planets, and why that history left four small rocky planets inside the snow line and four giants outside it. It then sorts everything else (dwarf planets, asteroids, meteoroids, comets, Kuiper belt and Oort cloud objects) and compares the planets by orbit, size, mass, density, albedo and moons. The final asks why the nebula flattened (angular momentum), what drove and heated the collapse (gravity), where the elements came from, the snow line, how asteroids, meteoroids and comets differ, what makes a planet versus a dwarf planet, and terrestrial-versus-giant comparisons.',
  blocks: [
    // -----------------------------------------------------------------------
    {
      id: 'nebula-ingredients',
      title: 'Ingredients: the solar nebula and where its atoms came from',
      subtitle: 'Hydrogen and helium from the Big Bang, “metals” from dead stars, and the supernova shove that started the collapse',
      images: [
        {
          src: 'ch06_solar_system_formation/ch06_s005_1.jpg',
          alt: 'Fig 6-1 sequence: a rotating gas and dust cloud collapses, a protosun forms, a disk with a snow line forms, Jupiter forms, the other planets form, and finally the Kuiper belt and Oort cloud',
          caption: 'Slide 5 — Fig 6-1: The formation of the solar system, from the collapsing solar nebula (top left) to today’s planets, asteroid belt, Kuiper belt and Oort cloud (bottom). This is the roadmap for the whole chapter.'
        }
      ],
      content: (
        <>
          <p>
            The whole chapter in one sentence: about <strong>4.6 billion years ago</strong> a cold, slowly rotating cloud of gas and
            dust called the <strong>solar nebula</strong> collapsed under its own gravity. Most of it became the Sun, and a thin,
            spinning disk of leftovers built the planets, moons, asteroids and comets. Figure 6-1 shows the whole sequence. The
            textbook’s best version of this story is the <strong>Nice model</strong> (named after the city of Nice, France, and said
            “neece”). Its successor, <strong>Nice 2</strong>, is more accurate because it includes more of the gravitational tugs
            between the pieces of debris that built the planets and moons.
          </p>
          <p>
            <strong>What was the nebula made of?</strong> The same thing the whole universe is made of: overwhelmingly hydrogen and
            helium. Everything else, all the carbon, oxygen, silicon and iron that make rocks, oceans and people, adds up to only about
            2% of the mass. Astronomers lump every element heavier than helium together and call them <strong>“metals”</strong>, even
            oxygen and carbon.
          </p>
          <Table
            headers={['Ingredient', 'Share of the mass (roughly)', 'Where it was made']}
            rows={[
              ['Hydrogen', '≈ 74%', 'The Big Bang, in the first few minutes of the universe. Stars do not make hydrogen; they use it up.'],
              ['Helium', '≈ 24%', 'Mostly the Big Bang; stars add a little more by fusing hydrogen.'],
              ['“Metals” (C, O, Si, Fe … everything heavier than He)', '≈ 2%', 'Fusion inside earlier generations of stars, then blown into space by stellar winds and supernova explosions.']
            ]}
          />
          <p>
            <strong>Fusion</strong> is the nuclear process in which light nuclei slam together and become a heavier nucleus,
            releasing energy (the Sun fuses hydrogen into helium in its core). Stars are element factories. When earlier stars died,
            they enriched the interstellar gas with heavier elements, and our nebula was built from that recycled gas. That is why a
            Key Ideas slide is titled “The solar system contains heavy elements, formed from an earlier generation of stars.” The iron
            in your blood was made in a star that died before the Sun was born.
          </p>
          <Callout kind="warn" title="Two classic mix-ups">
            <strong>1.</strong> “Metal” in astronomy means <em>any</em> element heavier than helium, not just shiny iron or copper.
            <br />
            <strong>2.</strong> Hydrogen was made in the Big Bang, not in stars or supernovae. Stars destroy hydrogen (by fusing it)
            and create the heavier elements.
          </Callout>
          <p>
            <strong>The nebula before collapse.</strong> The solar nebula was at least <strong>1000 au</strong> across and very cold,
            well below the freezing point of water. It was mostly hydrogen and helium gas, with ice and ice-coated dust grains of
            heavier elements scattered through it. A cloud like this sits in a tug-of-war: <strong>gravity</strong> pulls every part
            toward every other part, while <strong>gas pressure</strong> (the outward push from its moving particles) resists. When
            the two balance, nothing happens. A cloud that becomes <strong>Jeans unstable</strong> is one where gravity has beaten
            the pressure, so it starts to collapse. For our nebula the trigger was probably the <strong>shock wave from a nearby
            supernova</strong>, which squeezed the gas until gravity took over. Cold clouds are where stars form precisely because
            cold gas has low pressure and is easy for gravity to win over.
          </p>
          <Callout kind="info" title="Why astronomers accept the nebular model">
            It explains the big patterns all at once: every planet orbits in the same direction in nearly the same plane, the planets
            and the Sun are the same age (4.6 billion years), rocky planets sit close to the Sun and giants sit far away, and leftover
            debris (asteroids, comets) is still around. Older ideas (the Sun capturing passing planets, or the planets being flung out
            of the Sun) cannot explain these patterns.
          </Callout>
          <Mnemonic title="The cosmic recipe: 98 / 2" means="≈98% of the mass of ordinary matter is hydrogen + helium (H from the Big Bang); ≈2% is “metals” (all heavier elements) made in stars.">
            The universe is a cheap hot dog: 98% hydrogen-and-helium filler, 2% real meat. That 2% of “metal” was cooked inside dead
            stars, and it’s the only reason planets, people and your ass exist at all.
          </Mnemonic>
          <ExamTip>
            Quiz 5 hammered this block: the most abundant material (#1, hydrogen), the most common elements (#2, H and He with a
            little of everything else), where hydrogen was made (#3, the Big Bang), what fusion is (#4, making heavier elements by
            nuclear reactions), the nebular model (#5), where stars and planets are born (#6, cool gas and dust clouds), what
            balances gas pressure (#7, gravity) and the 98% figure (#20, hydrogen and helium). Expect variants such as “What does
            ‘metals’ mean to an astronomer?”, “What triggered the collapse?” or “What does Jeans unstable mean?”.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'collapse-disk',
      title: 'Collapse, heating and the spinning disk',
      subtitle: 'Gravity pulls inward, falling gas heats the protosun, and conservation of angular momentum flattens the cloud into a disk',
      images: [
        {
          src: 'ch06_solar_system_formation/ch06_s028_1.jpg',
          alt: 'Scale drawing of the planetary orbits viewed from above Earth’s North Pole; all orbits are counterclockwise and nearly circular, with the four inner orbits crowded near the Sun',
          caption: 'Slide 28 — Fig 6-8: The planets’ orbits to scale, seen from above Earth’s North Pole. All go counterclockwise in nearly circular paths in nearly the same plane: a fossil of the spinning disk.'
        }
      ],
      content: (
        <>
          <p>
            <strong>Gravity drives the collapse.</strong> Once gravity wins, it keeps winning. Deep inside the nebula, gas and dust
            fall rapidly toward the center. As matter piles up there, the center pulls even harder, so the infall runs away. Gravity
            is the right answer whenever a question asks what <em>made</em> the cloud collapse or kept it collapsing: it is the only
            force that always attracts, acts on all matter, and reaches across huge distances.
          </p>
          <p>
            <strong>Falling makes heat.</strong> As particles fall inward, the cloud’s <strong>gravitational potential energy</strong>{' '}
            is converted into <strong>kinetic energy</strong> (energy of motion). The faster particles crash into each other
            constantly, and faster-moving particles are what temperature <em>is</em>. So the density, pressure and temperature at the
            center climb, producing a hot, dense concentration of matter called the <strong>protosun</strong>. As the protosun gains
            mass, its atoms collide faster and more often, its internal pressure builds and slows the contraction dramatically, and
            its temperature soars. None of this heating is fusion. Hydrogen fusion only switched on after about{' '}
            <strong>100 million years</strong>, when the core finally got hot enough.
          </p>
          <Eq label="why the center heated" note="Contraction alone heats a protostar; fusion comes much later.">
            gas falls inward → gravitational potential energy → kinetic energy (faster atoms) → more collisions → higher temperature
          </Eq>
          <p>
            <strong>Spin flattens it into a disk.</strong> The nebula formed from an eddy in a bigger cloud, so it was rotating very
            slowly and had <strong>angular momentum</strong>. Angular momentum is conserved: if spinning matter moves closer to the
            axis, it must spin faster, exactly like a figure skater who pulls in her arms. So as the nebula shrank, it whirled faster
            and faster. Matter can still fall freely along the spin axis (from “above” and “below”), but fast rotation resists
            falling inward toward the axis. The result is a flattened, rotating <strong>disk</strong>. Eventually the gas and dust in
            the disk were orbiting fast enough that they stopped spiraling inward, and that disk is where the planets formed.
          </p>
          <Figure caption="The collapse in three steps: gravity shrinks the cloud, conservation of angular momentum makes it spin faster and flatten, and infall heats the protosun at the center.">
            <NebulaToDisk />
          </Figure>
          <p>
            <strong>The fossil evidence is still visible.</strong> Look at Fig 6-8: viewed from above Earth’s North Pole, every planet
            orbits counterclockwise, and most of the orbits are nearly circular and lie close to the same plane (the tilt of an orbit
            relative to Earth’s orbital plane is its <strong>orbital inclination</strong>, and the planets’ inclinations are all
            small). The Sun spins in that same direction too. A random capture of planets would not line everything up like this; a
            single spinning disk does.
          </p>
          <Callout kind="warn" title="Gravity vs angular momentum: different jobs">
            Gravity <em>drives</em> the collapse. Angular momentum does not pull anything inward; it <em>shapes</em> the collapse,
            speeding up the spin and flattening the cloud into a disk. If a question asks “what force kept it collapsing?”, answer
            gravity. If it asks “why did it become a fast-spinning flat disk?”, answer conservation of angular momentum.
          </Callout>
          <Mnemonic title="Pole-dance physics" means="Shrinking spinning matter spins faster (conservation of angular momentum) and flattens into a disk; gravity is what pulled it in.">
            Gravity is what drags her to the pole; angular momentum is the show. A stripper pulls her arms and legs in and spins
            faster. The nebula did the same routine: shrank, spun faster, and got flattened into a pancake.
          </Mnemonic>
          <ExamTip>
            Quiz 5 #8 asked why the center heated (the contracting nebula sped up its atoms, NOT fusion), #9 asked why a slowly
            rotating sphere became a fast, flat disk (conservation of angular momentum), and #10 asked what force kept the collapse
            going (gravity). Variants: “What evidence supports the disk origin?” (same-direction, same-plane orbits) or “What would
            happen if the nebula had not been rotating?” (it would fall straight into the star; no disk, no planets).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'snow-line-giants',
      title: 'The snow line, planetesimals and the giant planets',
      subtitle: 'Why only rock and metal survived inside ~3 au, how dust grew into planetesimals, and how Jupiter, Saturn, Neptune and Uranus formed (Nice model)',
      images: [
        {
          src: 'ch06_solar_system_formation/ch06_s001_1.jpg',
          alt: 'Montage of the planets and Pluto in correct relative sizes, with their orbits drawn to scale behind them',
          caption: 'Slide 1 — The planets (plus dwarf planet Pluto) in correct relative sizes: four small rocky worlds close to the Sun, four giants far away. The snow line is why.'
        }
      ],
      content: (
        <>
          <p>
            <strong>The protosun cooks the inner disk.</strong> As the protosun grew denser it grew hotter, and its heat vaporized
            all the common icy substances in the inner part of the disk. Those gases blew away, along with the abundant hydrogen and
            helium gas that had been there. Metal-rich dust particles are hard to vaporize and hard to blow away, so they stayed
            everywhere, including close to the Sun. Within roughly <strong>a hundred thousand years</strong> after the disk formed,
            no gases or ices orbited closer than about <strong>3 au</strong>. Farther out it was cold enough for gases (mostly
            hydrogen and helium) and ices to stay in orbit along with the dust. The boundary beyond which ices of water, carbon
            dioxide, methane and ammonia survived is the <strong>snow line</strong>.
          </p>
          <Figure caption="The snow line splits the solar system’s building materials. Inside about 3 au only rock and metal were available, so the planets there are small and dense. Outside, ices were added to the rock and metal, the cores grew big enough to capture hydrogen and helium gas, and giants formed.">
            <SnowLine />
          </Figure>
          <Table
            headers={['', 'Inside the snow line (≲ 3 au)', 'Outside the snow line (≳ 3 au)']}
            rows={[
              ['Temperature', 'Hot (heated by the protosun)', 'Cold'],
              ['Solids available', 'Only metal-rich dust (rock and metal)', 'Rock and metal dust PLUS ices of water, CO₂, methane, ammonia'],
              ['Gas', 'Ices vaporized; H and He blown away', 'Hydrogen and helium stayed'],
              ['Result', 'Small, dense, rocky terrestrial planets (Mercury, Venus, Earth, Mars)', 'Large, low-density giant planets (Jupiter, Saturn, Uranus, Neptune)']
            ]}
          />
          <p>
            <strong>Dust to planetesimals.</strong> Dust grains kept colliding and sticking as they spiraled inward. This coming
            together of small pieces into larger ones is <strong>accretion</strong>. Eventually a few billion boulders reached about a
            kilometer across, big enough that their own gravity pulled in neighbors and sped up the collisions. These kilometer-sized
            bodies are <strong>planetesimals</strong>, and they are the building blocks of the planets.
          </p>
          <p>
            <strong>Jupiter came first.</strong> One planetesimal about 0.5 au beyond the snow line swept up enough companions to
            reach perhaps <strong>15 Earth masses</strong> of rock and metal. Then it pulled in ice and huge amounts of hydrogen and
            helium. The impacts heated it, but Jupiter never became a star: its total mass is too low to squeeze and heat its core
            enough for hydrogen fusion. Plowing through the surrounding gas and dust, the growing Jupiter lost energy and spiraled
            inward, until it “cleared its neighborhood” and stopped growing. From the inside out it was a rocky core, a layer of
            water, and a much thicker outer layer of mostly hydrogen and helium.
          </p>
          <p>
            <strong>Saturn second.</strong> A few million years later, a second rocky core of about <strong>10 Earth masses</strong>{' '}
            formed a few au beyond Jupiter and grabbed hydrogen, helium and ice the same way. But Jupiter had already stirred up and
            dissipated much of the gas nearby, so Saturn had less to eat and ended up smaller. Saturn also started closer to the
            protosun than it is now and spiraled inward like Jupiter. Then a gravitational tug-of-war between the two traded energy
            back and forth, stopped both inward spirals, and sent them back outward until Jupiter reached its present orbit with
            Saturn farther out.
          </p>
          <p>
            <strong>Neptune and Uranus last.</strong> Jupiter’s and Saturn’s gravity herded many planetesimals into a crowd beyond
            Saturn, and those built Neptune and Uranus. Simulations suggest that Neptune formed <em>closer</em> to the protosun than
            Uranus. Their planetesimals were water-rich, but they formed so late that Jupiter and Saturn had already dissipated most
            of the hydrogen and helium nearby. So Uranus and Neptune have lots of “ices” (water, carbon dioxide, methane, ammonia) but
            only a couple of Earth masses of hydrogen and helium each. Saturn’s gravity then forced them to spiral out much farther
            from the Sun than where they started (and the two swapped order). Debris scattered during these migrations was thrown
            inward and far outward, creating the Kuiper belt and the Oort cloud (bottom of Fig 6-1).
          </p>
          <Table
            headers={['Planet (in order of formation)', 'Seed core', 'What it captured', 'Where it ended up']}
            rows={[
              ['1. Jupiter', '≈ 15 Earth masses of rock and metal, 0.5 au beyond the snow line', 'Ice + lots of H and He (most gas available)', 'Spiraled in, then back out to 5.2 au'],
              ['2. Saturn', '≈ 10 Earth masses, a few au beyond Jupiter', 'Less H and He (Jupiter had stirred up the gas)', 'Pulled back out with Jupiter, to 9.5 au'],
              ['3–4. Neptune and Uranus', 'Water-rich planetesimals herded beyond Saturn', 'Mostly ices; only a couple Earth masses of H and He', 'Flung far outward by Saturn; Neptune started closer than Uranus and ended farther out']
            ]}
          />
          <Callout kind="warn" title="The inner planets are rocky because of TEMPERATURE, not gravity sorting">
            A tempting wrong answer says “the Sun’s gravity pulled the heavy elements inward.” No: the heat of the protosun destroyed
            the ices and drove away the light gases near the Sun, so only rock and metal were left to build planets there. Also,
            Jupiter is not a “failed star” because it was too far from the Sun; it simply does not have enough mass to ignite fusion.
          </Callout>
          <Mnemonic title="The snow line at 3 au" means="Inside ≈3 au: ices vaporized and H/He blown away → only rock + metal → small terrestrial planets. Beyond: ices + gas survived → giants.">
            Inside 3 au the protosun was a sweaty sauna: every ice cube melted and the gassy farts (hydrogen and helium) got blown out
            the door, so only rock and metal were left to hump together into small rocky planets. Past 3 au the ice stayed hard and
            the gas stayed put, so the planets out there got huge and gassy.
          </Mnemonic>
          <Mnemonic title="Who formed first: J, S, then N and U swap" means="Nice model: Jupiter formed first, then Saturn, then Neptune and Uranus (Neptune originally closer), which Saturn flung outward and which swapped places.">
            Jupiter got laid first, Saturn second, and then Neptune and Uranus did a 69: Neptune started on the inside, they flipped
            positions, and Saturn kicked both of them way out of bed.
          </Mnemonic>
          <ExamTip>
            No past quiz question hit this block directly, which makes it a prime target for new final questions. Expect: “What is
            the snow line?” (≈3 au; ices and gas survive beyond it), “Why are the inner planets rocky?” (the protosun’s heat removed
            ices and gases), “Why didn’t Jupiter become a star?” (mass too low), “In the Nice model, which giant formed first?”
            (Jupiter) and “Why do Uranus and Neptune have so little H and He?” (they formed late, after Jupiter and Saturn had used
            up or dispersed the gas).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'inner-planets-moon',
      title: 'The rocky planets, the Moon’s violent birth and the age of impacts',
      subtitle: 'Terrestrial planets from colliding planetesimals, lost first atmospheres, water delivery, the Theia impact and 700–800 million years of bombardment',
      images: [
        {
          src: 'ch06_solar_system_formation/ch06_s016_1.jpg',
          alt: 'Three panels of a computer simulation: 100 planetesimals orbiting the Sun coalesce into 22 planetesimals and finally into 4 planets',
          caption: 'Slide 16 — Fig 6-2: A computer simulation of accretion: 100 planetesimals collide and merge into 22, and eventually into 4 planets like our inner planets.'
        },
        {
          src: 'ch06_solar_system_formation/ch06_s020_1.jpg',
          alt: 'Photograph of the Moon taken by astronauts showing part of the near side with dark maria and the heavily cratered far side',
          caption: 'Slide 20 — Fig 6-6: The Moon from Apollo in 1972. The heavily cratered far side and the dark maria record ~4.5 billion years of history; most craters formed in its first 700 million years.'
        }
      ],
      content: (
        <>
          <p>
            <strong>Building the terrestrial planets.</strong> Mercury, Venus, Earth and Mars formed from collisions between
            planetesimals that were mostly made of heavier elements (metals), because rock and metal were the only solids available
            inside the snow line. In the final stage, <strong>Moon-sized bodies</strong> smashed together, probably after the four
            outer planets had already formed. Fig 6-2 shows a simulation: 100 planetesimals become 22, then 4 planets.
          </p>
          <p>
            <strong>First atmospheres: easy come, easy go.</strong> Because they formed inside the snow line, the inner planets never
            got the thick hydrogen-and-helium envelopes the giants have. Some hydrogen and helium did come along in the debris and
            formed their <strong>first atmospheres</strong>, but these gases are so light (their atoms move so fast) that the small
            inner planets could not hold them, and they quickly drifted off into space. Earth’s later air came from inside the planet
            through volcanoes (that story continues in Chapter 7).
          </p>
          <Callout kind="info" title="Where did Earth’s water come from?">
            Earth formed inside the snow line, where water ice could not survive, so it started out fairly dry. Its oceans came from
            water vapor vented by volcanoes and from impacts of <strong>water-rich debris from beyond the snow line, such as comet
            nuclei and some asteroids</strong>, within about 300 million years of Earth’s formation (Ch 7, slide 6). On the quiz the
            answer is “water-rich comets.” Earth never migrated outside the snow line, and green plants came billions of years later.
          </Callout>
          <p>
            <strong>The Moon came from a giant impact.</strong> When the young Earth had 80–90% of its present mass, it was struck
            by a planetesimal named <strong>Theia</strong>, roughly the mass of Mars. Debris blasted into orbit formed a short-lived
            ring around Earth, and the ring clumped together to form our Moon. (Chapter 7 gives the evidence for this giant-impact
            model.)
          </p>
          <p>
            <strong>A violent youth.</strong> For about <strong>800 million years</strong> after the Sun formed, impacts of
            asteroid-like leftovers dominated the history of the solar system. The Moon, with no air, water or plate tectonics to
            erase scars, preserves that record. Age-dating of rocks the Apollo astronauts brought back shows the Moon is about{' '}
            <strong>4.5 billion years old</strong>, and most of its craters formed during its first <strong>700 million years</strong>,
            when the bombardment rate was far higher than today. The large dark regions in Fig 6-6 are the <strong>maria</strong>.
            The far side is even more heavily cratered than the near side.
          </p>
          <Table
            headers={['Approximate time after collapse began', 'What happened']}
            rows={[
              ['0 (4.6 billion years ago)', 'Supernova shock makes the solar nebula collapse; it spins up into a disk around the protosun'],
              ['~100,000 years', 'No gas or ice left inside ~3 au (the snow line)'],
              ['Few million years', 'Jupiter forms, then Saturn; later Neptune and Uranus (Nice model)'],
              ['Later', 'Inner planets assemble from collisions of Moon-sized bodies; first H/He atmospheres escape'],
              ['Earth at 80–90% of its mass', 'Theia (≈ Mars mass) hits Earth; debris ring forms the Moon'],
              ['~100 million years', 'Hydrogen fusion ignites in the Sun’s core'],
              ['First ~700–800 million years', 'Heavy bombardment; most lunar craters form']
            ]}
          />
          <Mnemonic title="Theia: the cosmic hit-and-run" means="A Mars-sized body (Theia) hit the young Earth (80–90% grown); the debris ring clumped into the Moon.">
            Young Earth got rear-ended by Theia, a Mars-sized side piece. The splatter ring pulled itself together and became the Moon:
            Earth’s love child from a cosmic hit-and-run.
          </Mnemonic>
          <ExamTip>
            Quiz 5 #11 asked where Earth’s water came from (water-rich comets) and #13 asked what shaped the Moon in its first
            billion years (impacts from space). Variants: “What happened to the inner planets’ first H/He atmospheres?” (they escaped
            into space), “How did the Moon form?” (giant impact with a Mars-sized body) and “When did most lunar craters form?”
            (in the first ~700 million years).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'categories',
      title: 'What counts as a planet? Classifying solar system objects',
      subtitle: 'Planet vs dwarf planet vs small solar system body; asteroids, meteoroids, comets, moons and rings',
      images: [
        {
          src: 'ch06_solar_system_formation/ch06_s022_1.jpg',
          alt: 'Overlapping boxes showing categories of solar system objects ordered by size: planets, dwarf planets, asteroids, satellites, TNOs, comets, meteoroids and ring debris, with small solar system bodies bracketed',
          caption: 'Slide 22 — Fig 6-7: The categories overlap. Larger objects are at the top; the bracket marks the small solar system bodies.'
        },
        {
          src: 'ch06_solar_system_formation/ch06_s018_1.jpg',
          alt: 'Spacecraft image of the irregular, cratered asteroid Gaspra',
          caption: 'Slide 18 — Fig 6-4: Asteroid Gaspra (12 × 20 × 11 km), photographed by the Galileo spacecraft in 1991 on its way to Jupiter. Millions of chunks like it orbit between Mars and Jupiter.'
        }
      ],
      content: (
        <>
          <p>
            In 2006 astronomers adopted a formal definition of a planet, and it is the reason Pluto lost its planet status. A{' '}
            <strong>planet</strong> is a body that passes all three tests below. A <strong>dwarf planet</strong> passes the first two
            but fails the third. Five dwarf planets are recognized: <strong>Pluto, Ceres, Haumea, Makemake and Eris</strong>. Ceres
            lives in the asteroid belt; the other four orbit beyond Neptune.
          </p>
          <Table
            headers={['Test', 'Planet', 'Dwarf planet', 'Small solar system body']}
            rows={[
              ['(1) Orbits the Sun (or another star)', '✔', '✔', '✔ (if not a moon or ring particle)'],
              ['(2) Massive enough for its own gravity to pull it into a sphere', '✔', '✔', '✘ (usually irregular)'],
              ['(3) Has cleared its orbital neighborhood of other debris', '✔', '✘', '✘'],
              ['Examples', 'Mercury … Neptune (8)', 'Pluto, Ceres, Haumea, Makemake, Eris', 'Most asteroids, all meteoroids, all comets']
            ]}
          />
          <p>
            <strong>Pluto</strong> orbits the Sun and is round, but it shares its region with thousands of other Kuiper belt
            objects, so it fails test 3. Its size, density and composition match other large Kuiper belt objects. A{' '}
            <strong>moon</strong> (natural satellite) is an object orbiting a larger body that in turn orbits the Sun or another star.
            The <strong>rings</strong> around Jupiter, Saturn, Uranus and Neptune (billions of dust grains up to mountain-sized
            chunks) are their own category. Everything else, anything that is not a planet, dwarf planet, moon or ring particle, is a{' '}
            <strong>small solar system body (SSSB)</strong>.
          </p>
          <Table
            headers={['Debris type', 'Made of', 'Size', 'Typical home']}
            rows={[
              ['Asteroid', 'Mostly rock and metal', 'Larger than about 10 m (Ceres ≈ 900 km is the largest)', 'Asteroid belt between Mars and Jupiter'],
              ['Meteoroid', 'Rock and metal (same stuff as asteroids)', 'Smaller than about 10 m', 'Throughout the solar system'],
              ['Comet', 'A roughly equal mix of ice and rock', 'The solid comet nucleus is typically a few km; the glowing head and tail appear only near the Sun', 'Kuiper belt and Oort cloud (beyond the snow line)']
            ]}
          />
          <p>
            The <strong>comet nucleus</strong> is the solid body of ice and rock that exists even when the comet has no tail; the tail
            forms only when sunlight warms the ice. The difference between asteroids and comets is really about <em>where they formed</em>:
            asteroids are rock-and-metal leftovers from inside the snow line, comets are icy leftovers from beyond it.
          </p>
          <p>
            <strong>The categories overlap</strong> (Fig 6-7). The largest asteroid, Ceres, is also a dwarf planet. Trans-Neptunian
            objects can be asteroids or comets. Some comets are captured satellites of Jupiter, and some Kuiper belt objects orbit
            other Kuiper belt objects as moons. Some moons are as big as dwarf planets, and two (Jupiter’s Ganymede and Saturn’s
            Titan) are even larger than the <em>planet</em> Mercury. (The figure caption calls Mercury a “dwarf planet”; that is a
            typo. Mercury is a planet.)
          </p>
          <Callout kind="warn" title="Meteoroid, meteor, meteorite (a classic trap)">
            A <strong>meteoroid</strong> is a small rock in space. If it plunges into our atmosphere and glows, the streak of light is
            a meteor; if a piece survives to the ground, that piece is a meteorite. So “a meteoroid has, by definition, reached the
            ground” is wrong. And asteroids vs meteoroids differ by <strong>size</strong>, not composition.
          </Callout>
          <Mnemonic title="Planet test: Orbit, Round, Cleared" means="A planet orbits the Sun, is round (self-gravity), and has cleared its neighborhood; a dwarf planet fails only the last test.">
            A real planet Orbits the boss, is Round as a ball, and has Cleared out every other dude from its orbit: the ultimate
            cock-block. Pluto orbits and is round, but it still shares its bed with thousands of Kuiper belt hookups, so it’s a dwarf.
          </Mnemonic>
          <Mnemonic title="The five dwarf planets" means="Pluto, Ceres, Eris, Haumea, Makemake.">
            “Please Cup Eric’s Hairy Meatballs”: Pluto, Ceres, Eris, Haumea, Makemake. (Ceres is the only one hiding in the asteroid
            belt; the rest are out past Neptune.)
          </Mnemonic>
          <Mnemonic title="Asteroid vs meteoroid vs comet" means="Asteroid = rock + metal, over ~10 m; meteoroid = rock + metal, under ~10 m; comet = ice + rock.">
            Asteroids are big rocky turds (over 10 m), meteoroids are the little rocky nuggets (under 10 m), and comets are dirty
            snowballs (ice + rock) that grow a tail when they get hot and bothered near the Sun.
          </Mnemonic>
          <ExamTip>
            Quiz 5 #12 (an asteroid is rock and metal), #14 (asteroid vs meteoroid = size) and #15 (comets are icy, asteroids rocky)
            all come from here. Watch the distractor “comets always move in open orbits”: most comets are on closed, very elongated
            elliptical orbits and come back. New questions likely: why Pluto was demoted, which object is NOT a dwarf planet (Sedna is
            a popular trap), and what an SSSB is.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'debris-reservoirs',
      title: 'Where the leftovers live: asteroid belt, Kuiper belt and Oort cloud',
      subtitle: 'Kuiper belt objects and plutinos, the spherical Oort cloud, trans-Neptunian objects, Sedna and the interstellar visitor ʻOumuamua',
      images: [
        {
          src: 'ch06_solar_system_formation/ch06_s017_1.jpg',
          alt: 'Illustration of the flat Kuiper belt just beyond Neptune’s orbit inside a much larger spherical Oort cloud, plus a plot of known bodies in the Kuiper belt',
          caption: 'Slide 17 — Fig 6-3: (a) The classical Kuiper belt (from Neptune out to ~50 au, near the plane of the planets) and the far larger spherical Oort cloud (radius ~50,000 au). (b) Positions of known Kuiper belt and Oort cloud bodies.'
        },
        {
          src: 'ch06_solar_system_formation/ch06_s019_1.jpg',
          alt: 'Diagram of the hyperbolic path of ʻOumuamua passing through the inner solar system and leaving',
          caption: 'Slide 19 — Fig 6-5: The path of ʻOumuamua, the first observed asteroid from another star system, on a hyperbolic orbit at ~92,000 km/h, leaving the solar system.'
        }
      ],
      content: (
        <>
          <p>
            The planets did not use up all the planetesimals. The leftovers sit in three main reservoirs, and their locations make
            sense once you remember the snow line and the giant planets’ migrations (Fig 6-1, bottom panel).
          </p>
          <Table
            headers={['Reservoir', 'Distance from Sun', 'Shape', 'What is in it', 'Key facts']}
            rows={[
              ['Asteroid belt', 'Between the orbits of Mars (1.5 au) and Jupiter (5.2 au)', 'Roughly flat, near the plane of the planets', 'Millions of rock-and-metal chunks', 'Main reservoir of rocky debris in the inner solar system. Total mass only ≈ 5% of our Moon’s. Largest: Ceres, ≈ 900 km (also a dwarf planet).'],
              ['Kuiper belt', '≈ 30 to 55 au (starting near Neptune’s orbit)', 'A thick, flattened band near the plane of the planets (ecliptic)', 'Icy bodies: an estimated 200 million comets; at least 1500 KBOs observed', 'Pluto and the plutinos live here.'],
              ['Oort cloud', 'Out to perhaps 50,000 au', 'Spherical shell surrounding the whole solar system', 'Billions of comets', 'Sedna, on an extremely elliptical orbit, is a candidate Oort cloud object.']
            ]}
          />
          <p>
            <strong>Kuiper belt objects (KBOs)</strong> are distributed from about 30 to about 55 au. <strong>Pluto</strong> is a KBO
            locked in a <strong>2:3 resonance</strong> with Neptune: Pluto goes around the Sun twice for every three orbits of
            Neptune. That rhythm keeps Pluto from ever getting close to Neptune, even though their orbits cross on a diagram.
            Other KBOs in the same 2:3 resonance are called <strong>plutinos</strong>. Every object that orbits the Sun farther out
            than Neptune is a <strong>trans-Neptunian object (TNO)</strong>, so all Kuiper belt and Oort cloud bodies are TNOs.
          </p>
          <p>
            <strong>How the debris got there.</strong> Rock and metal leftovers inside the snow line that never became planets
            remain in the asteroid belt (Jupiter’s strong gravity next door kept stirring them up). Icy planetesimals in the outer
            disk were scattered by the migrating giants: some were thrown inward (delivering water to the young Earth), and many
            were flung outward to form the Kuiper belt and, much farther, the spherical Oort cloud. The Oort cloud is spherical
            rather than flat because those comets were kicked out in all directions.
          </p>
          <p>
            <strong>A visitor from another star.</strong> In 2017 astronomers spotted <strong>ʻOumuamua</strong>, the first asteroid
            created in another star system ever observed in our solar system. It moves at about 92,000 km/h (57,000 mi/h) on a{' '}
            <strong>hyperbolic</strong> (open, unbound) orbit, so it is passing through once and leaving forever. Compare that with
            the solar system’s own comets, which are bound to the Sun on closed elliptical orbits.
          </p>
          <Callout kind="warn" title="Don’t swap the Kuiper belt and the Oort cloud">
            Kuiper belt = <strong>flat</strong>, relatively close (30–55 au, just past Neptune), holds Pluto. Oort cloud ={' '}
            <strong>spherical</strong>, enormously far (to ~50,000 au), billions of comets, never seen directly. The asteroid belt is
            neither; it is the rocky belt between Mars and Jupiter.
          </Callout>
          <Mnemonic title="Kuiper belt vs Oort cloud" means="Kuiper belt: flat band, ~30–55 au, near the plane of the planets. Oort cloud: spherical, out to ~50,000 au, billions of comets.">
            The Kuiper belt is the belt holding your pants up: flat, around your waist, 30–55 inches. The Oort cloud is the giant
            spherical fart cloud that surrounds you in every direction out to 50,000, and it’s where the long-haul comets come wafting
            in from.
          </Mnemonic>
          <ExamTip>
            No past quiz question came from this block, so expect fresh ones: Kuiper belt vs Oort cloud (shape and distance), what a
            TNO is, Pluto’s 2:3 resonance with Neptune, the asteroid belt’s location and tiny total mass (≈ 5% of the Moon), and why
            ʻOumuamua was special (first interstellar object, hyperbolic orbit).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'orbits-size-mass',
      title: 'Comparative planetology I: orbits, size and mass',
      subtitle: 'Inner planets crowded close, giants widely spaced; terrestrial planets vs gas giants vs ice giants (Tables 6-1 and 6-2)',
      images: [
        {
          src: 'ch06_solar_system_formation/ch06_s033_1.jpg',
          alt: 'The Sun and the eight planets drawn to the same size scale in order from the Sun; Jupiter and Saturn dwarf the four small inner planets',
          caption: 'Slide 33 — Fig 6-9: The Sun and the eight planets to size scale (distances not to scale): four small rock-and-metal planets, two huge hydrogen-helium giants, two intermediate ice giants.'
        }
      ],
      content: (
        <>
          <p>
            <strong>Comparative planetology</strong> means comparing the planets side by side to find patterns that reveal how they
            formed. The first pattern is in their <strong>orbits</strong>: the four inner planets are crowded close to the Sun
            (within about 1.5 au), while the four large outer planets are widely spaced at 5 to 30 au. Most orbits are nearly
            circular. The exception is <strong>Mercury</strong>, whose orbit is noticeably oval (the most elliptical of any planet).
          </p>
          <Table
            headers={['Planet', 'Average distance (au)', 'Average distance (10⁶ km)', 'Orbital period (Earth years)']}
            rows={[
              ['Mercury', '0.39', '58', '0.24'],
              ['Venus', '0.72', '108', '0.62'],
              ['Earth', '1.00', '150', '1.00'],
              ['Mars', '1.52', '228', '1.88'],
              ['Jupiter', '5.20', '778', '11.86'],
              ['Saturn', '9.54', '1427', '29.46'],
              ['Uranus', '19.19', '2871', '84.01'],
              ['Neptune', '30.06', '4497', '164.79']
            ]}
          />
          <Worked
            title="Check Table 6-1 with Kepler’s third law (from Chapter 2)"
            given="P² = a³, with P in years and a in au. Jupiter: a = 5.20 au."
            steps={['a³ = 5.20 × 5.20 × 5.20 ≈ 140.6', 'P = √140.6 ≈ 11.86 years, exactly the table value', 'Same idea for Saturn: 9.54³ ≈ 868 → P ≈ 29.5 years. Farther planets have much longer years.']}
            answer="Jupiter’s year ≈ 11.9 Earth years"
          />
          <p>
            <strong>Size</strong> sorts the planets into three groups: the four inner <strong>terrestrial planets</strong> (Mercury,
            Venus, Earth, Mars); the <strong>gas giants</strong> Jupiter and Saturn; and an intermediate-size group, the{' '}
            <strong>ice giants</strong> Uranus and Neptune. <strong>Mass</strong> is the total amount of matter in an object. Planetary
            masses are found with <strong>Kepler’s third law</strong> in Newton’s form: time how long a moon (or spacecraft) takes to
            orbit at a measured distance, and the planet’s gravity, and therefore its mass, follows. The same trick weighs exoplanets
            from how hard they tug on their stars. The four inner planets have small masses; Uranus and Neptune are in between; Jupiter
            alone is about 318 Earth masses, more than twice all the other planets combined.
          </p>
          <Table
            headers={['Planet', 'Diameter (km)', 'Diameter (Earth = 1)', 'Mass (kg)', 'Mass (Earth = 1)', 'Average density (kg/m³)']}
            rows={[
              ['Mercury', '4878', '0.38', '3.3 × 10²³', '0.06', '5430'],
              ['Venus', '12,100', '0.95', '4.9 × 10²⁴', '0.81', '5250'],
              ['Earth', '12,756', '1.00', '6.0 × 10²⁴', '1.00', '5520'],
              ['Mars', '6786', '0.53', '6.4 × 10²³', '0.11', '3950'],
              ['Jupiter', '142,984', '11.21', '1.9 × 10²⁷', '317.94', '1330'],
              ['Saturn', '120,536', '9.45', '5.7 × 10²⁶', '95.18', '690'],
              ['Uranus', '51,118', '4.01', '8.7 × 10²⁵', '14.53', '1290'],
              ['Neptune', '49,528', '3.88', '1.0 × 10²⁶', '17.14', '1640']
            ]}
          />
          <Table
            headers={['', 'Terrestrial planets', 'Gas giants', 'Ice giants']}
            rows={[
              ['Members', 'Mercury, Venus, Earth, Mars', 'Jupiter, Saturn', 'Uranus, Neptune'],
              ['Location', 'Inner, 0.4–1.5 au, close together', 'Outer, 5–10 au', 'Farthest, 19–30 au'],
              ['Size', 'Small (Earth is the biggest)', 'Huge (9–11 Earth diameters)', 'Intermediate (~4 Earth diameters)'],
              ['Mass', '0.06–1 Earth mass', '95–318 Earth masses', '15–17 Earth masses'],
              ['Density', 'High: 3950–5520 kg/m³', 'Low: 690–1330 kg/m³', 'Low: 1290–1640 kg/m³'],
              ['Composition', 'Rock and metal', 'Mostly hydrogen and helium (rocky core)', 'Roughly equal ices, H/He and rock (rocky core)'],
              ['Moons and rings', 'Few or no moons (0–2), no rings', 'Dozens of moons, rings', 'Many moons, rings']
            ]}
          />
          <Callout kind="warn" title="Bigger is not always heavier">
            Uranus is slightly <em>larger</em> in diameter than Neptune (51,118 vs 49,528 km), but Neptune is <em>more massive</em>{' '}
            (17.1 vs 14.5 Earth masses) and denser. Ranking by size and ranking by mass do not always agree.
          </Callout>
          <Mnemonic title="Planet order from the Sun" means="Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.">
            “My Very Erect Member Just Spunked Uncontrollably Nightly”: Mercury, Venus, Earth, Mars | Jupiter, Saturn, Uranus,
            Neptune. The first four words are the small hard rocky ones; after “Just” it all gets big and gassy.
          </Mnemonic>
          <Mnemonic title="Terrestrial vs Jovian" means="Terrestrial: small, dense, rocky, close, few moons. Giants: big, massive, low density, H/He/ices, far, many moons and rings.">
            Terrestrials are small, dense, rocky little hard-ons huddled near the heat. The Jovians are big, fat, gassy, low-density
            blobs living out in the cold with a harem of moons and some bling (rings).
          </Mnemonic>
          <ExamTip>
            Quiz 5 #16 (four small planets close in, four large ones far out), #17 (Jupiter is not terrestrial), #18 (exoplanet mass
            comes from Newton’s gravity and the planet’s pull on its star) and #19 (Jupiter is the most massive) come from here.
            Variants: which planet has the most elliptical orbit (Mercury), which planets are ice giants (Uranus, Neptune), how
            planetary masses are measured (Kepler’s third law), and Uranus-is-bigger-but-Neptune-is-heavier.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'density-spectra-albedo',
      title: 'Comparative planetology II: density, spectra, albedo, moons and exoplanets',
      subtitle: 'What density and reflected light reveal about composition, who has moons, and how our system compares with exoplanet systems',
      images: [
        {
          src: 'ch06_solar_system_formation/ch06_s038_1.jpg',
          alt: 'Photograph of several objects of equal mass but different materials taking up very different volumes',
          caption: 'Slide 38 — Fig 6-10: All of these objects have the same mass, but because their materials have different densities they take up very different volumes.'
        }
      ],
      content: (
        <>
          <p>
            <strong>Average density</strong> is mass divided by volume: how much matter is packed into each cubic meter. Heavy
            elements pack more mass into a given space than light ones, so an object’s chemical composition sets its average
            density (Fig 6-10). That makes density the single best clue to what a planet is made of, even when we can’t see inside
            it.
          </p>
          <Eq label="average density" note="Water = 1000 kg/m³ is the handy reference point.">
            average density = mass ÷ volume
          </Eq>
          <Figure caption="Table 6-2 densities. The four inner planets are 4–5.5 times denser than water (rock + metal). The giants are barely denser than water, and Saturn is less dense than water.">
            <DensityBars />
          </Figure>
          <p>
            The four inner planets have high densities compared with water (Earth is the densest planet at 5520 kg/m³). Jupiter,
            Saturn, Uranus and Neptune have low densities, and <strong>Saturn’s (690 kg/m³) is less than water’s</strong>. Such low
            densities mean the giants must contain large amounts of the lightest elements, hydrogen and helium. All four giants still
            have terrestrial (rocky) cores deep inside.
          </p>
          <p>
            <strong>Spectra.</strong> Sunlight scattered off a planet’s surface or clouds picks up the fingerprints (absorption
            features) of the chemicals it touched, the same spectroscopy from Chapter 4. From these spectra we can confirm that the
            outer layers of the giant planets are mostly hydrogen and helium and that the surface of Mars is rich in iron oxides
            (rust, which is why it looks red).
          </p>
          <p>
            <strong>Albedo</strong> is the fraction of incoming light that a body reflects straight back into space. An object that
            scatters no light has an albedo of 0.0 (perfectly black); one that scatters all the light hitting it has an albedo of
            1.0. Clouds are very reflective, so the cloud-covered planets are the shiny ones.
          </p>
          <Table
            headers={['Albedo group', 'Planets', 'Why']}
            rows={[
              ['0.37 or less (darker)', 'Mercury, Earth, Mars', 'Dark, dry surfaces, or a mix of light (water, clouds) and dark surfaces'],
              ['0.47 or more (brighter)', 'Venus, Jupiter, Saturn, Uranus, Neptune', 'Completely wrapped in clouds']
            ]}
          />
          <p>
            <strong>Moons.</strong> At least 175 planetary moons were known when the book was written, and 9 more orbit dwarf
            planets. Every planet except Mercury and Venus has at least one. Unlike our round Moon, most moons are irregularly shaped,
            more like potatoes than spheres.
          </p>
          <Table
            headers={['Planet', 'Mercury', 'Venus', 'Earth', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune']}
            rows={[['Moons (Table 6-3)', '0', '0', '1', '2', '69', '62', '27', '14']]}
          />
          <Callout kind="info" title="Moon counts keep changing">
            The outer-planet numbers in Table 6-3 are out of date: new small moons keep being discovered (Saturn has since passed 270
            and Jupiter 90). Test-bank answers depend on the edition, so on the final rely on the safe facts: Mercury and Venus have
            none, Earth has 1, Mars has 2, and the giants have dozens or more.
          </Callout>
          <p>
            <strong>Our solar system vs exoplanet systems.</strong> Thousands of planets have been found around other stars. Most are
            detected indirectly: by the star’s <strong>wobble</strong> (its spectral lines Doppler-shift back and forth as an orbiting
            planet tugs it toward and away from us) or by the slight, repeating <strong>dimming</strong> when a planet passes in front
            of its star (a transit). The size of the wobble plus Newton’s law of gravity gives the planet’s mass. Comparing what we
            have found:
          </p>
          <Table
            headers={['Property', 'How our solar system compares']}
            rows={[
              ['Giant planets’ masses and densities', 'Typical of the known giant exoplanets'],
              ['Terrestrial planets’ masses', 'Lower than typical terrestrial exoplanets found so far (most are “super-Earths”), partly because small planets are harder to detect'],
              ['Orbit shapes (eccentricity)', 'Our planets’ orbits are more circular than those of typical exoplanets'],
              ['Age', 'Middle of the pack: roughly half of stars (and their planets) are older, half younger']
            ]}
          />
          <Mnemonic title="Albedo = how much a planet flashes you" means="Albedo 0 = reflects nothing (black), 1 = reflects everything. Cloud-covered Venus and the giants ≥ 0.47; Mercury, Earth, Mars ≤ 0.37.">
            Albedo is how much a planet flashes you: 0 = never flashes (pitch black), 1 = flashes everything. The ones wearing
            sparkly cloud lingerie (Venus and all four giants) flash 0.47 or more; the bare rocky ones (Mercury, Earth, Mars) keep it
            under 0.37.
          </Mnemonic>
          <Mnemonic title="Saturn floats, Earth sinks" means="Saturn (690 kg/m³) is the only planet less dense than water (1000); Earth (5520) is the densest.">
            Saturn is so full of gas it would float in your bathtub like a bloated fart bubble. Earth is the densest planet: a solid
            ball of rock and iron that sinks straight to the bottom.
          </Mnemonic>
          <Mnemonic title="Who sleeps alone" means="Mercury and Venus have no moons; Earth 1, Mars 2; the giants have dozens.">
            Mercury and Venus go to bed alone: zero moons. Earth has one steady partner, Mars has two, and the giants run full-on
            orgies with dozens.
          </Mnemonic>
          <ExamTip>
            No past quiz question came straight from this block, but density and albedo are classic test-bank material: “Which planet
            is less dense than water?” (Saturn), “What do the giants’ low densities tell us?” (mostly H and He), “What does an albedo
            near 1 mean?” (reflects most light; probably clouds), “Which planets have no moons?” (Mercury, Venus), and exoplanet
            detection (Doppler wobble and transits).
          </ExamTip>
        </>
      )
    }
  ],
  keyReview: {
    highYield: [
      <>The solar system formed about <strong>4.6 billion years ago</strong> from the <strong>solar nebula</strong>, a cold, slowly rotating cloud of gas, ice and dust at least 1000 au across.</>,
      <>Composition of the nebula (and the universe): about <strong>98% hydrogen + helium</strong>, ≈2% “metals” (everything heavier). <strong>Hydrogen was made in the Big Bang</strong>; heavier elements were made by <strong>fusion</strong> in earlier generations of stars.</>,
      <>A cloud is held up by <strong>gas pressure against gravity</strong>. A supernova shock made the nebula <strong>Jeans unstable</strong> (gravity won), and <strong>gravity</strong> then drove the collapse.</>,
      <>The center heated because infalling matter turned <strong>gravitational potential energy into kinetic energy</strong> (faster atoms, more collisions), forming the <strong>protosun</strong>. Fusion only ignited after ~100 million years.</>,
      <><strong>Conservation of angular momentum</strong> made the shrinking nebula spin faster and flatten into a <strong>disk</strong>; that is why all planets orbit the same way in nearly the same plane.</>,
      <>The <strong>snow line (≈ 3 au)</strong>: inside it the protosun’s heat vaporized ices and drove off H and He, leaving only rock and metal → small, dense <strong>terrestrial planets</strong>. Beyond it ices and gas survived → <strong>giant planets</strong>.</>,
      <>Dust grew by <strong>accretion</strong> into km-sized <strong>planetesimals</strong>, which collided to build planets.</>,
      <><strong>Nice model</strong>: Jupiter formed first, then Saturn, then Neptune and Uranus, which were flung outward (and swapped places). Jupiter is not a star because its mass is too low for fusion.</>,
      <>The inner planets formed later from collisions of Moon-sized bodies; their <strong>first H/He atmospheres escaped</strong> into space. Earth’s water came partly from <strong>water-rich comets</strong> (and some asteroids) plus volcanic gases.</>,
      <>The <strong>Moon</strong> formed when a Mars-sized body, <strong>Theia</strong>, hit the young Earth. Impacts dominated the first ~800 million years; the Moon is ~4.5 billion years old and most lunar craters formed in its first 700 million years.</>,
      <>A <strong>planet</strong> orbits the Sun, is round, and has <strong>cleared its neighborhood</strong>. A <strong>dwarf planet</strong> fails the last test. The five: <strong>Pluto, Ceres, Haumea, Makemake, Eris</strong>.</>,
      <><strong>Asteroid</strong> = rock and metal, larger than ~10 m; <strong>meteoroid</strong> = rock and metal, smaller than ~10 m; <strong>comet</strong> = ice + rock. Asteroid vs meteoroid differ by size; asteroid vs comet differ by composition.</>,
      <><strong>Asteroid belt</strong>: between Mars and Jupiter, total mass ≈ 5% of the Moon. <strong>Kuiper belt</strong>: flat, ≈ 30–55 au. <strong>Oort cloud</strong>: spherical, to ≈ 50,000 au. Everything beyond Neptune is a TNO.</>,
      <>Terrestrial planets are small, dense and rocky (<strong>Earth densest, 5520 kg/m³</strong>); giants are large, low-density and mostly H/He (<strong>Saturn 690 kg/m³, less than water</strong>). <strong>Jupiter is the most massive</strong> (~318 Earths).</>,
      <><strong>Albedo</strong> runs from 0 (black) to 1 (reflects everything); cloud-covered Venus and the giants are ≥ 0.47. <strong>Mercury and Venus have no moons</strong>.</>
    ],
    vocab: [
      { term: 'Solar nebula', def: 'The cold, slowly rotating cloud of gas, ice and dust (≥1000 au) from which the Sun and planets formed 4.6 billion years ago.', tag: 'formation', tagColor: 'amber' },
      { term: 'Solar system', def: 'The Sun plus everything bound to it by gravity: planets, dwarf planets, moons, rings and small bodies.' },
      { term: 'Nice model (Nice 2)', def: 'The leading model of solar-system formation: Jupiter, then Saturn, then Neptune and Uranus form and migrate; Nice 2 adds more gravitational interactions among the debris.', tag: 'formation', tagColor: 'amber' },
      { term: 'Metals (astronomy)', def: 'All elements heavier than hydrogen and helium, made by fusion in stars.' },
      { term: 'Fusion', def: 'Nuclear reactions that join light nuclei into heavier ones, releasing energy.' },
      { term: 'Jeans unstable', def: 'A cloud whose gravity has overcome its internal gas pressure, so it collapses (ours was triggered by a supernova shock).', tag: 'formation', tagColor: 'amber' },
      { term: 'Protosun', def: 'The hot, dense concentration of matter at the center of the collapsing nebula, heated by infall before fusion began.' },
      { term: 'Angular momentum', def: 'The “amount of spin” of rotating matter; it is conserved, so contracting matter spins faster and flattens into a disk.', tag: 'formation', tagColor: 'amber' },
      { term: 'Snow line', def: 'Distance (≈ 3 au) beyond which ices of water, CO₂, methane and ammonia (plus H and He gas) survived in the early disk.', tag: 'core', tagColor: 'sky' },
      { term: 'Accretion', def: 'Small pieces of matter colliding and sticking together to build larger ones.' },
      { term: 'Planetesimal', def: 'A km-sized body big enough that its own gravity speeds up collisions; building block of the planets.' },
      { term: 'Planet', def: 'Orbits the Sun (or a star), is round from its own gravity, and has cleared its orbital neighborhood.', tag: 'core', tagColor: 'sky' },
      { term: 'Dwarf planet', def: 'Orbits the Sun and is round, but has NOT cleared its neighborhood: Pluto, Ceres, Haumea, Makemake, Eris.', tag: 'core', tagColor: 'sky' },
      { term: 'Moon (natural satellite)', def: 'An object orbiting a larger body that itself orbits the Sun or another star.' },
      { term: 'Small solar system body (SSSB)', def: 'Anything that is not a planet, dwarf planet, moon or ring particle: most asteroids, all meteoroids and comets.' },
      { term: 'Asteroid', def: 'Rock-and-metal debris larger than about 10 m; most orbit in the asteroid belt.', tag: 'debris', tagColor: 'slate' },
      { term: 'Meteoroid', def: 'Rock-and-metal debris smaller than about 10 m.', tag: 'debris', tagColor: 'slate' },
      { term: 'Comet / comet nucleus', def: 'Debris that is a roughly equal mix of ice and rock; the nucleus is the solid ice-and-rock body that exists even without a tail.', tag: 'debris', tagColor: 'slate' },
      { term: 'Asteroid belt', def: 'Main reservoir of rocky debris, between Mars and Jupiter; total mass ≈ 5% of the Moon’s.' },
      { term: 'Kuiper belt / KBO', def: 'Flattened band of icy bodies about 30–55 au from the Sun, near the plane of the planets; its members are Kuiper belt objects.' },
      { term: 'Plutino', def: 'A KBO in the same 2:3 resonance with Neptune as Pluto (2 orbits per 3 of Neptune).' },
      { term: 'Oort cloud', def: 'Spherical swarm of billions of comets extending to perhaps 50,000 au.' },
      { term: 'Trans-Neptunian object (TNO)', def: 'Any object orbiting the Sun farther out than Neptune; includes all KBOs and Oort cloud bodies.' },
      { term: 'Crater', def: 'Bowl-shaped scar left by an impact; heavily cratered surfaces are old surfaces.' },
      { term: 'Terrestrial planet', def: 'Small, dense, rock-and-metal planet: Mercury, Venus, Earth, Mars.', tag: 'core', tagColor: 'sky' },
      { term: 'Gas giants / ice giants', def: 'Jupiter and Saturn (mostly H and He) / Uranus and Neptune (intermediate size; lots of water and other ices).' },
      { term: 'Average density', def: 'Mass ÷ volume (kg/m³); reveals composition. Water = 1000 kg/m³.' },
      { term: 'Albedo', def: 'Fraction of incoming light reflected straight back into space: 0 = black, 1 = perfect reflector.' },
      { term: 'Orbital inclination', def: 'The tilt of an orbit relative to the plane of Earth’s orbit; small for all the planets.' },
      { term: 'Super-Earth', def: 'A terrestrial exoplanet more massive than Earth; the typical kind found so far.' }
    ],
    laws: [
      { name: 'Age of the solar system', desc: '≈ 4.6 billion years; Moon rocks ≈ 4.5 billion years' },
      { name: 'Cosmic composition', desc: 'H ≈ 74% + He ≈ 24% = ~98% of the mass; “metals” ≈ 2%' },
      { name: 'Solar nebula size and temperature', desc: '≥ 1000 au across, colder than water’s freezing point' },
      { name: 'Snow line', desc: '≈ 3 au; inner disk cleared of gas and ice within ~100,000 years' },
      { name: 'Fusion ignition in the Sun', desc: 'After ≈ 100 million years of contraction' },
      { name: 'Giant-planet seeds', desc: 'Jupiter ≈ 15 Earth masses of rock + metal (0.5 au beyond the snow line); Saturn ≈ 10 Earth masses' },
      { name: 'Moon-forming impact', desc: 'Theia ≈ Mars mass; Earth at 80–90% of its present mass' },
      { name: 'Heavy bombardment', desc: 'Impacts dominated for ≈ 800 million years; most lunar craters formed in the Moon’s first ≈ 700 million years' },
      { name: 'Asteroid size cutoff', desc: 'Asteroid > ~10 m > meteoroid; Ceres ≈ 900 km; Gaspra 12 × 20 × 11 km; belt mass ≈ 5% of the Moon' },
      { name: 'Distant reservoirs', desc: 'KBOs ≈ 30–55 au (≥ 1500 observed, ~200 million comets); Oort cloud to ≈ 50,000 au (billions of comets)' },
      { name: 'Pluto’s resonance', desc: '2:3 with Neptune (2 Pluto orbits per 3 Neptune orbits); plutinos share it' },
      { name: 'Kepler’s third law', desc: 'P² = a³ (P in years, a in au); in Newton’s form it gives planet masses from moon orbits' },
      { name: 'Densities', desc: 'Water 1000; Earth 5520 (highest); Mercury 5430; Mars 3950; Saturn 690 (lowest, < water) kg/m³' },
      { name: 'Albedo groups', desc: 'Mercury, Earth, Mars ≤ 0.37; Venus, Jupiter, Saturn, Uranus, Neptune ≥ 0.47 (clouds)' },
      { name: 'Moons (Table 6-3)', desc: 'Mercury 0, Venus 0, Earth 1, Mars 2, Jupiter 69, Saturn 62, Uranus 27, Neptune 14 (≥175 total; outer counts now higher)' },
      { name: 'ʻOumuamua', desc: 'First interstellar asteroid observed; ≈ 92,000 km/h on a hyperbolic (unbound) orbit' }
    ],
    methods: [
      { name: 'Terrestrial vs giant planets', expand: 'size · density · composition · location · moons', desc: 'Terrestrial (Mercury–Mars): small, high density (3950–5520 kg/m³), rock and metal, close together near the Sun, 0–2 moons. Giants (Jupiter–Neptune): large, low density (690–1640), mostly H/He (gas giants) or ices + H/He (ice giants), widely spaced, many moons and rings.' },
      { name: 'Inside vs outside the snow line', expand: 'temperature decides what solids exist', desc: 'Inside ≈ 3 au: hot → ices vaporized, H/He blown away → only rock and metal → small rocky planets, asteroids. Outside: cold → rock + ices + gas → big cores capture gas → giants, comets.' },
      { name: 'Gravity vs pressure vs angular momentum', expand: 'what each one does in the collapse', desc: 'Gas pressure resists collapse; gravity drives it (once the cloud is Jeans unstable); angular momentum makes the shrinking cloud spin faster and flatten into a disk.' },
      { name: 'Asteroid vs meteoroid vs comet', expand: 'size vs composition', desc: 'Asteroid and meteoroid: same material (rock and metal), different size (cutoff ≈ 10 m). Comet: ice + rock, formed beyond the snow line, grows a tail near the Sun.' },
      { name: 'Planet vs dwarf planet vs SSSB', expand: 'Orbit? Round? Cleared?', desc: 'Ask three questions. Orbits the Sun + round + cleared → planet. Orbits + round but not cleared → dwarf planet. Not round and not a moon or ring particle → small solar system body.' },
      { name: 'Kuiper belt vs Oort cloud vs asteroid belt', expand: 'shape and distance', desc: 'Asteroid belt: rocky, Mars–Jupiter. Kuiper belt: icy, flat, 30–55 au, Pluto. Oort cloud: icy comets, spherical, to ~50,000 au, Sedna candidate.' },
      { name: 'Reading composition from density', expand: 'compare with water (1000) and rock (~3000–5500)', desc: 'Density ≳ 4000 kg/m³ → rock plus a lot of metal; ~3000 → rock; ~1000–1700 → ices and/or H/He with a rocky core; below 1000 → mostly H/He (Saturn).' },
      { name: 'Weighing a planet or exoplanet', expand: 'mass always comes from gravity', desc: 'Measure an orbit (a moon around a planet, or the star’s wobble caused by an exoplanet) and apply Kepler’s third law / Newton’s gravity. Brightness, color or size alone cannot give mass.' },
      { name: 'Evidence for the nebular (disk) model', expand: 'four patterns', desc: 'Planets orbit in the same direction, in nearly one plane, mostly on near-circular orbits; rocky planets inside, giants outside; Sun and planets have the same age; leftover debris (asteroids, comets) still exists.' }
    ],
    mnemonics: [
      { name: 'Planet order', mnemonic: 'My Very Erect Member Just Spunked Uncontrollably Nightly.', means: 'Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune; the first four are the small rocky ones.' },
      { name: 'Formation sequence', mnemonic: 'Never Cum Prematurely During Sex, Please Partner.', means: 'Nebula (cold cloud) → Collapse (gravity, supernova trigger) → Protosun (heats by infall) → Disk (angular momentum) → Snow line (≈3 au) → Planetesimals (accretion) → Planets (giants first, then rocky).' },
      { name: 'The cosmic recipe', mnemonic: 'The universe is a cheap hot dog: 98% hydrogen-and-helium filler, 2% real “metal” meat cooked inside dead stars.', means: '≈98% H + He (H from the Big Bang); ≈2% heavier elements, made by fusion in earlier stars.' },
      { name: 'Angular momentum', mnemonic: 'Gravity drags the stripper to the pole; pulling her limbs in makes her spin faster and the nebula ends up a flat pancake.', means: 'Gravity drives the collapse; conservation of angular momentum spins it up and flattens it into a disk.' },
      { name: 'Snow line', mnemonic: 'Inside 3 au the protosun was a sauna: ice melted and the gassy farts got blown out the door, so only rock and metal were left to hump into small rocky planets.', means: 'Snow line ≈ 3 au; terrestrial planets inside, giants (ices + H/He) outside.' },
      { name: 'Giant formation order', mnemonic: 'Jupiter got laid first, Saturn second, then Neptune and Uranus 69’d (swapped places) and Saturn kicked them out of bed.', means: 'Nice model: Jupiter → Saturn → Neptune and Uranus (Neptune formed closer, they swapped, both flung outward).' },
      { name: 'Planet test', mnemonic: 'Orbit, Round, Cleared: a real planet cock-blocks everyone else out of its orbit; Pluto still shares its bed with the Kuiper belt.', means: 'Planet: orbits Sun + round + cleared neighborhood. Dwarf planet fails “cleared.”' },
      { name: 'Five dwarf planets', mnemonic: 'Please Cup Eric’s Hairy Meatballs.', means: 'Pluto, Ceres, Eris, Haumea, Makemake (Ceres in the asteroid belt; the rest beyond Neptune).' },
      { name: 'Asteroid / meteoroid / comet', mnemonic: 'Big rocky turd (asteroid, over 10 m), little rocky nugget (meteoroid, under 10 m), dirty snowball that gets a tail when hot and bothered (comet).', means: 'Asteroid vs meteoroid = size; asteroid vs comet = rock/metal vs ice/rock.' },
      { name: 'Kuiper vs Oort', mnemonic: 'Kuiper is the flat belt around your waist (30–55); Oort is the spherical fart cloud surrounding you out to 50,000.', means: 'Kuiper belt: flat, 30–55 au. Oort cloud: spherical, to ~50,000 au.' },
      { name: 'Densities', mnemonic: 'Saturn would float in your bathtub like a bloated fart bubble; Earth is the rock-and-iron ball that sinks straight to the bottom.', means: 'Saturn 690 kg/m³ (< water 1000) is least dense; Earth 5520 kg/m³ is densest.' },
      { name: 'Albedo and moons', mnemonic: 'Albedo is how much a planet flashes you; the cloud-lingerie ones (Venus + giants) flash ≥ 0.47. Mercury and Venus sleep alone: zero moons.', means: 'Albedo 0–1, cloud-covered planets ≥ 0.47; Mercury and Venus have no moons.' }
    ],
    diagrams: [
      { title: 'Nebula → disk', visual: <NebulaToDisk maxWidth={560} />, caption: 'Gravity shrinks the cloud; angular momentum spins it up and flattens it; infall heats the protosun.' },
      { title: 'The snow line', visual: <SnowLine maxWidth={580} />, caption: 'Rock and metal only inside ≈ 3 au → terrestrial planets; ices + gas beyond → giants.' },
      { title: 'Planet densities vs water', visual: <DensityBars maxWidth={520} />, caption: 'Inner planets 4–5.5× water; giants near water; Saturn below it.' }
    ]
  },
  questions: [
    // ===================== Past quiz questions (Quiz 5 = this chapter in the older edition) =====================
    {
      source: 'Quiz 5 #1',
      type: 'mcq',
      q: 'The most abundant material in the universe is',
      choices: ['nitrogen.', 'carbon dioxide.', 'water.', 'hydrogen.'],
      correct: 3,
      difficulty: 'E',
      explanation: 'Hydrogen is the simplest atom (one proton, one electron) and was made in enormous amounts in the Big Bang. About three-quarters of the mass of all ordinary matter is hydrogen and most of the rest is helium; everything else together is only about 2%. The solar nebula had the same recipe.\n• "nitrogen." — Nitrogen dominates Earth’s air (≈78%), but Earth is a small, unusual sample; cosmically, nitrogen is a trace element.\n• "carbon dioxide." — CO₂ dominates the atmospheres of Venus and Mars, but it is a compound of rare heavy elements (C and O), not a major ingredient of the universe.\n• "water." — Water ice is common in the outer solar system, but its oxygen was made in stars and is far rarer than hydrogen.',
      takeaway: 'When a question asks what the universe, the Sun, the solar nebula or a giant planet is mostly made of, the answer is hydrogen (then helium). Earth-centric answers such as nitrogen, oxygen, water or iron describe our small rocky planet, not the cosmos.'
    },
    {
      source: 'Quiz 5 #2',
      type: 'mcq',
      q: 'The most common elements in the universe are',
      choices: [
        'about equal amounts of all elements up to iron but very little of any heavier elements.',
        'hydrogen and helium, with small amounts of heavier elements.',
        'nitrogen and oxygen, with smaller quantities of hydrogen, helium, and heavier elements.',
        'heavy elements, with smaller quantities of hydrogen and helium.'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'The Big Bang produced hydrogen and helium; heavier elements are made only gradually inside stars. So H (≈74%) and He (≈24%) make up about 98% of the mass of ordinary matter, and all heavier elements (“metals”) share the last ≈2%.\n• "about equal amounts of all elements up to iron…" — Abundances drop steeply with atomic mass; carbon, oxygen and iron are each far rarer than hydrogen.\n• "nitrogen and oxygen…" — That is the recipe for Earth’s air, not the universe.\n• "heavy elements, with smaller quantities of hydrogen and helium." — Exactly backwards: heavy elements are the 2% minority.',
      takeaway: 'Remember the 98/2 split: hydrogen + helium ≈ 98% of the universe’s ordinary matter, everything heavier ≈ 2%. Any answer that puts heavy elements or Earth’s air gases on top is wrong.'
    },
    {
      source: 'Quiz 5 #3',
      type: 'mcq',
      q: 'Where was all the hydrogen in the universe formed?',
      choices: [
        'in nuclear reactions in the cores of stars',
        'in supernovae (exploding stars)',
        'in the dark clouds of dust and gas',
        'in the Big Bang, at the very beginning of the universe'
      ],
      correct: 3,
      difficulty: 'E',
      explanation: 'Hydrogen nuclei (single protons) formed in the first minutes after the Big Bang, along with most of the helium. Nothing since then has made new hydrogen in any meaningful amount; stars only use it up.\n• "in nuclear reactions in the cores of stars" — Stars DESTROY hydrogen by fusing it into helium (and later heavier elements). They are where heavier elements come from.\n• "in supernovae" — Supernovae forge and scatter heavy elements; they do not create hydrogen.\n• "in the dark clouds of dust and gas" — Clouds collect existing hydrogen and are where new stars form, but they do not create it.',
      takeaway: 'Origin of the elements: H (and most He) → Big Bang; carbon through iron → fusion in stars; much of the heaviest elements → supernovae and other stellar explosions. Stars consume hydrogen; they never make it.'
    },
    {
      source: 'Quiz 5 #4',
      type: 'mcq',
      q: 'Fusion is the process by which',
      choices: [
        'dust grains and ice crystals coalesce to form planetesimals.',
        'massive protoplanetary cores pull gas onto themselves to create giant planets.',
        'clouds of interstellar gas and dust contract to form protostars.',
        'elements are transformed into heavier elements by nuclear reactions.'
      ],
      correct: 3,
      difficulty: 'E',
      explanation: 'Fusion is a nuclear process: light nuclei are forced together so fast that they merge into a heavier nucleus, releasing energy. It powers the Sun (hydrogen → helium) and made the “metals” in the solar nebula.\n• "dust grains and ice crystals coalesce…" — That is accretion: particles sticking together through collisions, with no change to their nuclei.\n• "massive protoplanetary cores pull gas onto themselves…" — That is gas capture by gravity, how Jupiter and Saturn grew.\n• "clouds… contract to form protostars." — That is gravitational collapse, which heats a protostar before fusion starts.',
      takeaway: 'Fusion always means nuclei merging into a heavier element (a nuclear change). Pieces sticking together through collisions is accretion; a cloud shrinking under its own weight is gravitational collapse.'
    },
    {
      source: 'Quiz 5 #5',
      type: 'mcq',
      q: 'The most likely mechanism for the solar system is that the',
      choices: [
        'Sun and planets slowly condensed to their present form from a gas and dust cloud.',
        'Sun captured the planets as they drifted through space.',
        'solar system was once a galaxy from which the Sun and planets are the remnants, after evolution.',
        'planets were spun out of the Sun as smaller gas clouds and subsequently condensed.'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'The nebular model says the Sun and planets formed together from one collapsing, rotating cloud of gas and dust. It explains why the planets all orbit the same way in nearly one plane, why rocky planets are inside and giants outside, and why the Sun and planets are the same age.\n• "Sun captured the planets…" — Captures would give random directions and tilts and different ages, not the neat, same-direction, same-age system we see.\n• "solar system was once a galaxy…" — A galaxy contains billions of stars; our system is one star with its planets. The scales are completely wrong.\n• "planets were spun out of the Sun…" — The planets’ compositions (e.g., Earth’s rock and metal) differ from the Sun’s, and they formed in the disk around the protosun, not out of the Sun itself.',
      takeaway: 'The accepted model is always “condensed together from a rotating cloud of gas and dust (the solar nebula)”. Capture, ejection-from-the-Sun and other catastrophe ideas fail to explain the system’s orderly orbits and common age.'
    },
    {
      source: 'Quiz 5 #6',
      type: 'mcq',
      q: 'The birthplace of the Sun and planets (and of other stars and maybe their planets) is thought to have been in',
      choices: ['cool gas and dust clouds.', 'the centers of supernova explosions.', 'black holes dotted about the universe.', 'the centers of galaxies.'],
      correct: 0,
      difficulty: 'E',
      explanation: 'Stars and planets form in cold, dense clouds of gas and dust. Cold gas has low pressure, so gravity can overcome it and start a collapse; the solar nebula was colder than water’s freezing point.\n• "the centers of supernova explosions." — A supernova’s shock wave can TRIGGER a nearby cloud to collapse and supplies heavy elements, but the explosion itself is far too hot and violent to be a nursery.\n• "black holes…" — Black holes swallow matter; nothing forms inside them.\n• "the centers of galaxies." — Stars form throughout a galaxy’s disk wherever there are cold clouds; the Sun is nowhere near the Milky Way’s center.',
      takeaway: 'Star (and planet) formation needs cold, dense gas: cold means low pressure, so gravity wins. Hot or violent places (supernovae, black holes) can trigger or destroy, but they are not where stars are born.'
    },
    {
      source: 'Quiz 5 #7',
      type: 'mcq',
      q: 'A gas and dust cloud will not necessarily collapse because it normally experiences a balance between its internal gas pressure and',
      choices: ['kinetic energy.', 'friction.', 'gravity.', 'electrostatic repulsion.'],
      correct: 2,
      difficulty: 'E',
      explanation: 'A cloud is a tug-of-war: gas pressure (from its particles’ random motion) pushes outward while gravity pulls everything inward. When the two balance, the cloud just sits there. Only when gravity wins, for example after a supernova shock squeezes the cloud (making it “Jeans unstable”), does collapse begin.\n• "kinetic energy." — The particles’ kinetic energy is what CREATES the gas pressure, so it is on the same side as pressure, not the opposing force.\n• "friction." — Friction is not a significant large-scale force in a thin interstellar cloud.\n• "electrostatic repulsion." — The cloud is electrically neutral overall, so electric forces cancel on large scales.',
      takeaway: 'Pressure out vs gravity in is the balance that holds up clouds, stars and planets. Whenever something astronomical collapses, gravity has overpowered pressure; whenever it is stable, the two are balanced.'
    },
    {
      source: 'Quiz 5 #8',
      type: 'mcq',
      q: 'Why did the temperature start to rise at the center of the solar nebula?',
      choices: [
        'Supernova explosions were stirring up the material there and causing turbulence.',
        'The nebula was contracting, which increased the speed of the atoms moving in it.',
        'Fusion reactions were beginning in the core, releasing tremendous amounts of heat.',
        'Massive stars nearby were heating the nebula with their ultraviolet radiation.'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'As gas fell inward, its gravitational potential energy became kinetic energy: the atoms moved faster and collided more often, and faster atoms ARE higher temperature. That heating built the protosun long before fusion.\n• "Supernova explosions were stirring up the material…" — A supernova shock probably triggered the collapse, but it did not keep heating the center.\n• "Fusion reactions were beginning in the core…" — Fusion only ignited after about 100 million years, once contraction had already made the core hot enough. Heating came first.\n• "Massive stars nearby were heating the nebula…" — Outside radiation would warm the cloud’s outer layers, not specifically its center, and it is not what the textbook describes.',
      takeaway: 'Contraction heats: whenever gas falls inward under gravity, potential energy turns into kinetic energy and the temperature rises. Protostars glow from contraction first; fusion comes later.'
    },
    {
      source: 'Quiz 5 #9',
      type: 'mcq',
      q: 'The nebular hypothesis of the formation of the solar system assumes that the material that became the solar system began as a large spherical cloud of gas and dust, rotating slowly. As the solar system formed, most of this material was transformed into a compact, flattened disk, rotating more rapidly. What is the explanation for this change in shape and rate of rotation?',
      choices: [
        'conservation of angular momentum',
        'influence of nearby stars',
        'differentiation of materials easily vaporized and not easily vaporized',
        'alignment with the plane of the Milky Way Galaxy'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'Angular momentum is conserved, so as the rotating cloud shrank it had to spin faster (like a skater pulling in her arms). Fast spin resists collapse toward the rotation axis but not along it, so the cloud flattened into a rapidly rotating disk.\n• "influence of nearby stars" — Other stars are far too distant to shape or spin up the nebula.\n• "differentiation of materials easily vaporized and not easily vaporized" — That explains the composition difference at the snow line (rock inside, ices outside), not the shape or spin.\n• "alignment with the plane of the Milky Way" — The solar system’s plane is actually tilted about 60° to the Milky Way’s plane, so there is no such alignment.',
      takeaway: 'Shrinking + spinning → spins faster and flattens into a disk: that is conservation of angular momentum. The same answer explains disks around young stars, accretion disks and the flattened shape of spiral galaxies.'
    },
    {
      source: 'Quiz 5 #10',
      type: 'mcq',
      q: 'What force ensured that once the solar system began collapsing it continued to do so?',
      choices: ['angular momentum', 'magnetic interactions', 'electric attractions between charges', 'gravity'],
      correct: 3,
      difficulty: 'E',
      explanation: 'Gravity is always attractive and acts on all matter. As material fell inward, the center grew denser and its pull grew stronger, so the collapse fed itself.\n• "angular momentum" — Not a force, and it actually RESISTS collapse toward the spin axis; it shaped the cloud into a disk rather than driving it inward.\n• "magnetic interactions" — Magnetic fields affect charged gas but are not what drives the collapse.\n• "electric attractions between charges" — Matter is neutral overall, so electric forces cancel over large distances.',
      takeaway: 'Gravity is the force that builds big structures (stars, planets, galaxies) because it only attracts and never cancels out. Angular momentum shapes a collapse; gravity powers it.'
    },
    {
      source: 'Quiz 5 #11',
      type: 'mcq',
      q: 'The relatively large amount of water found on Earth is believed to have come from',
      choices: [
        'the impact which produced the Moon.',
        'water-rich comets.',
        'Earth\'s brief migration outside the snow line.',
        'the combination of primordial hydrogen with oxygen produced by green plants.'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'Earth formed inside the snow line, where water ice could not survive, so much of its water had to be delivered later by icy bodies that formed beyond the snow line. The Ch 7 slides say the oceans formed from water vapor vented by volcanoes plus impacts of water-rich debris such as comet nuclei (and some asteroids) within about 300 million years of Earth’s formation. Of these choices, comets is the one that fits.\n• "the impact which produced the Moon." — A giant impact heats and blasts material away; Moon rocks are depleted in water and other volatile substances, so this impact removed volatiles rather than adding water.\n• "Earth’s brief migration outside the snow line." — Earth never left the inner solar system; the snow line was at about 3 au.\n• "…oxygen produced by green plants." — Plants appeared billions of years later, after the oceans already existed (and photosynthesis splits water rather than making it).',
      takeaway: 'Anything icy in the inner solar system had to come from beyond the snow line. For Earth’s water, answer “water-rich comets / icy debris” (plus volcanic outgassing), never the Moon-forming impact or plants.'
    },
    {
      source: 'Quiz 5 #12',
      type: 'mcq',
      q: 'The composition of a typical asteroid is',
      choices: ['rock and metal.', 'ice with a liquid water core.', 'rock and ice.', 'pure ice, or perhaps ice with dust-sized grains of rock mixed in.'],
      correct: 0,
      difficulty: 'E',
      explanation: 'Asteroids are leftover planetesimals from inside the snow line, where only rock and metal could stay solid, so they are rock-and-metal bodies (like Gaspra). Most orbit in the asteroid belt between Mars and Jupiter.\n• "ice with a liquid water core." — No; that does not describe asteroids (some icy MOONS have subsurface oceans, a different topic).\n• "rock and ice." — That is a comet: a roughly equal mix of ice and rock from beyond the snow line.\n• "pure ice…" — Even comets contain plenty of rock; nothing in the asteroid belt is pure ice.',
      takeaway: 'Composition tells you where something formed: rock + metal → inside the snow line (asteroids, meteoroids, terrestrial planets); ice + rock → beyond it (comets, many outer moons).'
    },
    {
      source: 'Quiz 5 #13',
      type: 'mcq',
      q: 'What process had the greatest influence on the features of the Moon during the first billion years of its existence?',
      choices: ['erosion by an early, short-lived atmosphere', 'volcanoes', 'impacts from space', 'mountain-building from geological activity'],
      correct: 2,
      difficulty: 'E',
      explanation: 'The early solar system was full of leftover planetesimals; impacts dominated for about 800 million years after the Sun formed, and most of the Moon’s craters formed in its first 700 million years. With no air, water or plate tectonics, the Moon kept every scar.\n• "erosion by an early, short-lived atmosphere" — The Moon’s weak gravity cannot hold a substantial atmosphere, so there was no significant erosion.\n• "volcanoes" — Lava later flooded some big impact basins to make the dark maria, but that modified a surface already shaped by impacts and covers only part of it.\n• "mountain-building from geological activity" — The Moon has no plate tectonics; its mountains are mostly crater rims and impact debris.',
      takeaway: 'On small, airless worlds, craters dominate and survive, so heavy cratering means an old surface. The first ~700–800 million years of solar-system history were a period of intense bombardment.'
    },
    {
      source: 'Quiz 5 #14',
      type: 'mcq',
      q: 'What is the difference between an asteroid and a meteoroid?',
      choices: [
        'Composition: asteroids contain a good deal of ice while meteoroids are rock and metal.',
        'Size: asteroids are larger and meteoroids are smaller.',
        'Location: asteroids are found throughout the solar system while meteoroids exist only in the inner solar system.',
        'Endpoint: asteroids circle the Sun but meteoroids, by definition, have sailed through Earth\'s atmosphere and have reached the ground without burning up.'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'Asteroids and meteoroids are made of the same thing, rock and metal. The only difference is size: asteroids are larger than about 10 m, meteoroids are smaller.\n• "Composition: asteroids contain a good deal of ice…" — Asteroids are rock and metal; ice-rich debris is a comet.\n• "Location…" — Location does not define either; both are found in many parts of the solar system.\n• "Endpoint…" — A meteoroid is still in space. A piece that survives to the ground is a meteorite; the streak in the sky is a meteor.',
      takeaway: 'Asteroid vs meteoroid = SIZE (same rock and metal; cutoff ≈ 10 m). Asteroid vs comet = COMPOSITION (rock/metal vs ice/rock). Meteoroid (in space) → meteor (streak) → meteorite (on the ground).'
    },
    {
      source: 'Quiz 5 #15',
      type: 'mcq',
      q: 'What is the basic difference between comets and asteroids?',
      choices: [
        'Comets always move in open orbits around the Sun and hence visit the Sun only once in their lifetime, whereas asteroids move in closed orbits.',
        'Comets always emit their own light, whereas asteroids only reflect sunlight.',
        'Comets are spherical, whereas asteroids are mostly irregular in shape.',
        'Comets are mostly composed of ices, whereas asteroids are mainly composed of rocks.'
      ],
      correct: 3,
      difficulty: 'E',
      explanation: 'Comets formed beyond the snow line, so they contain lots of ice (the textbook says a roughly equal mix of ice and rock); asteroids formed inside it, so they are rock and metal. Composition is the basic difference.\n• "Comets always move in open orbits…" — Most comets are bound to the Sun on closed, very elongated elliptical orbits and return again and again (Halley’s comet every ~76 years). An open (hyperbolic) path like ʻOumuamua’s is the rare exception.\n• "Comets always emit their own light…" — Neither makes its own energy; a comet shines because sunlight reflects off its dust and makes its gas glow.\n• "Comets are spherical…" — Comet nuclei are small and irregular, like potatoes.',
      takeaway: 'The comet–asteroid difference is ice vs rock, which traces back to forming outside vs inside the snow line. Distrust answers built on “always”, especially “comets always have open orbits”.'
    },
    {
      source: 'Quiz 5 #16',
      type: 'mcq',
      q: 'What are the main characteristics of our solar system?',
      choices: [
        'four small planets close to the Sun and four large planets far from the Sun',
        'three small planets close to the Sun and five large planets far from the Sun',
        'two large planets close to the Sun, three small planets next out, and four large planets farthest from the Sun',
        'three small planets close to the Sun, four large planets far from the Sun, and one small planet farthest from the Sun'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'Four small, dense, rocky terrestrial planets (Mercury, Venus, Earth, Mars) orbit close together near the Sun; four large, low-density giants (Jupiter, Saturn, Uranus, Neptune) orbit far out and widely spaced. The dividing line traces back to the snow line.\n• "three small… five large…" — Miscounts: Mars is a small terrestrial planet, so there are four small ones and only four giants.\n• "two large planets close to the Sun…" — No large planets are close to the Sun; the inner four are all small.\n• "…and one small planet farthest from the Sun" — That is the old nine-planet picture with Pluto; Pluto is now a dwarf planet (and the small inner count is four, not three).',
      takeaway: 'The solar system’s architecture is 4 + 4: four small rocky planets inside ~1.5 au, then (past the asteroid belt) four giants from 5 to 30 au. Pluto is no longer counted as a planet.'
    },
    {
      source: 'Quiz 5 #17',
      type: 'mcq',
      q: 'In our solar system, which of the following planets is not a member of the terrestrial group?',
      choices: ['Venus', 'Jupiter', 'Mercury', 'Mars'],
      correct: 1,
      difficulty: 'E',
      explanation: 'The terrestrial (Earth-like) planets are the four small, dense, rocky inner planets: Mercury, Venus, Earth and Mars. Jupiter is a gas giant, mostly hydrogen and helium, 318 times Earth’s mass.\n• "Venus" — Terrestrial: nearly Earth’s size, rocky.\n• "Mercury" — Terrestrial: the smallest planet, rock and metal.\n• "Mars" — Terrestrial: rocky, about half Earth’s diameter.',
      takeaway: 'Terrestrial = Mercury, Venus, Earth, Mars (inside the asteroid belt). Giants = Jupiter and Saturn (gas giants) and Uranus and Neptune (ice giants).'
    },
    {
      source: 'Quiz 5 #18',
      type: 'mcq',
      q: 'How do we measure the mass of an extrasolar planet?',
      choices: [
        'We use Newton\'s law of gravity, using the measured distance of the planet from its star and the planet\'s gravitational pull on the star.',
        'We cannot make any firm estimate of the mass of an extrasolar planet with present technology.',
        'We use spectra to measure the planet\'s temperature and photometry to measure its brightness.',
        'We measure the planet\'s angular diameter and hence its size and then use spectra to find its composition and hence density.'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'A planet and its star orbit their common center of mass, so the planet tugs the star in a small circle (the “wobble”), seen as Doppler shifts in the star’s spectrum. How hard the star is tugged, combined with the planet’s orbital distance and period, gives the planet’s mass through Newton’s law of gravity (Kepler’s third law). It is the same principle used to weigh our own planets from their moons’ orbits.\n• "We cannot make any firm estimate…" — Masses have been measured for many hundreds of exoplanets.\n• "…temperature and… brightness." — Temperature and brightness tell you about heat and size or reflectivity, not how much matter the planet holds.\n• "…angular diameter…" — Exoplanets are far too small and distant to measure their angular size directly, and guessing composition would not be a measurement of mass anyway.',
      takeaway: 'Mass is always measured through gravity: watch how something orbits or how hard it tugs on a neighbor, then apply Newton’s law (Kepler’s third law). Brightness, color or size never give mass directly.'
    },
    {
      source: 'Quiz 5 #19',
      type: 'mcq',
      q: 'Which planet in our solar system has the largest mass?',
      choices: ['Saturn', 'Earth', 'Uranus', 'Jupiter'],
      correct: 3,
      difficulty: 'E',
      explanation: 'Jupiter is about 318 Earth masses (1.9 × 10²⁷ kg), more than twice the mass of all the other planets combined. It formed first, beyond the snow line, and captured the most hydrogen and helium.\n• "Saturn" — Second place, about 95 Earth masses; it formed later and had less gas left to capture.\n• "Earth" — The most massive terrestrial planet, but tiny next to the giants.\n• "Uranus" — About 14.5 Earth masses, actually the least massive giant (Neptune is about 17).',
      takeaway: 'Jupiter is the biggest in every sense: largest diameter and largest mass (~318 Earths). Watch the trap that Uranus is larger in diameter than Neptune while Neptune is more massive.'
    },
    {
      source: 'Quiz 5 #20',
      type: 'mcq',
      q: 'Most of the mass of the universe (98%) is in the form of',
      choices: ['hydrogen and helium.', 'nitrogen and oxygen.', 'iron and silicon.', 'hydrogen.'],
      correct: 0,
      difficulty: 'E',
      explanation: 'Hydrogen (≈74%) plus helium (≈24%) make up about 98% of the mass of ordinary matter; all heavier elements together are only about 2%. (This counts ordinary atoms; the invisible dark matter of later chapters is a separate issue the question ignores.)\n• "nitrogen and oxygen." — Earth’s air, not the universe.\n• "iron and silicon." — Major ingredients of Earth’s rocks and core, but cosmically they are part of the 2%.\n• "hydrogen." — Hydrogen alone is only about three-quarters of the mass; you need helium too to reach 98%.',
      takeaway: 'Match the number to the answer: about three-quarters → hydrogen; about 98% → hydrogen AND helium; about 2% → all heavier elements (“metals”) combined.'
    },
    // ===================== New questions (block order) =====================
    {
      source: 'New · Ingredients: the solar nebula and where its atoms came from',
      type: 'mcq',
      q: 'When an astronomer talks about the “metals” in the solar nebula, she means',
      choices: [
        'only iron, nickel and other elements that conduct electricity.',
        'every element heavier than hydrogen and helium.',
        'the elements that were made in the Big Bang.',
        'the rocky material found only inside the snow line.'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'In astronomy “metals” is shorthand for all elements heavier than hydrogen and helium: carbon, oxygen, silicon and iron all count. Together they are only about 2% of the nebula’s mass, and all of them were made in stars.\n• "only iron, nickel…" — That is the chemist’s or everyday meaning; astronomers include non-metals such as oxygen and carbon.\n• "the elements that were made in the Big Bang." — The Big Bang made hydrogen and helium, the very elements that are NOT metals.\n• "the rocky material found only inside the snow line." — Metals existed throughout the disk (as dust and inside ices), not just in the inner region.',
      takeaway: 'Astronomer’s periodic table has three entries: hydrogen, helium and “metals” (everything else). If a question uses “metals” in a cosmic context, read it as “heavy elements made in stars”.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'The textbook says the solar nebula became “Jeans unstable.” What does that mean, and what probably caused it?',
      choices: [
        'Its gas pressure became stronger than its gravity, so it expanded; caused by the first fusion reactions in the protosun.',
        'Its rotation stopped completely; caused by the Milky Way’s magnetic field.',
        'Its gravity overwhelmed its internal gas pressure, so it began to collapse; triggered by the shock wave from a nearby supernova.',
        'It became hot enough to vaporize its ices; caused by radiation from the young protosun.'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'A cloud is stable while gas pressure balances gravity. “Jeans unstable” means the balance has tipped in gravity’s favor, so the cloud collapses. For our nebula, the shock wave from a nearby supernova compressed the gas enough to tip it.\n• "gas pressure became stronger… so it expanded" — Backwards: instability toward collapse means gravity wins; also fusion did not begin until ~100 million years after the collapse.\n• "Its rotation stopped completely…" — The nebula kept rotating (that is why it became a disk); instability is about gravity vs pressure.\n• "hot enough to vaporize its ices…" — That describes what later happened inside the snow line, not the start of the collapse.',
      takeaway: 'Jeans instability = gravity beats pressure, so collapse begins. Things that compress a cloud or cool it (a supernova shock, extra density) make it more likely to collapse and form stars.'
    },
    {
      source: 'New · Ingredients: the solar nebula and where its atoms came from',
      type: 'mcq',
      q: 'Most of the oxygen, silicon and iron atoms that make up Earth (and you) were produced',
      choices: [
        'in the Big Bang.',
        'inside the Sun during the last 4.6 billion years.',
        'by chemical reactions in the cold solar nebula.',
        'inside earlier generations of stars, which scattered them into space when they died.'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'Elements heavier than helium are built by fusion inside stars. Stars that lived and died before the Sun was born released those elements through winds and supernova explosions, enriching the gas that became the solar nebula. That is why the slides say the solar system contains heavy elements formed from an earlier generation of stars.\n• "in the Big Bang." — The Big Bang made essentially only hydrogen and helium (plus a trace of lithium).\n• "inside the Sun…" — The Sun is fusing hydrogen into helium in its core; those products stay inside the Sun and never reached Earth.\n• "by chemical reactions…" — Chemical reactions only rearrange atoms into molecules; they cannot create new elements.',
      takeaway: 'Heavy elements in a planet must be older than its star: they were forged in earlier stars and recycled into the nebula. Chemistry can combine elements but only nuclear fusion (in stars) can make them.'
    },
    {
      source: 'New · Collapse, heating and the spinning disk',
      type: 'mcq',
      q: 'Which feature of today’s solar system is the strongest “fossil” evidence that the planets formed from a single spinning disk?',
      choices: [
        'All the planets orbit the Sun in the same direction and in nearly the same plane.',
        'Jupiter is more massive than all the other planets combined.',
        'Mercury has the most elliptical orbit of any planet.',
        'The outer planets have many more moons than the inner planets.'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'A disk rotates one way in one plane, so planets built from it inherit that motion: all orbit counterclockwise (seen from above Earth’s North Pole), with small orbital inclinations and mostly near-circular paths (Fig 6-8). Random capture could not produce such orderly orbits.\n• "Jupiter is more massive…" — True, but it reflects where Jupiter formed (beyond the snow line, first), not the disk’s rotation.\n• "Mercury has the most elliptical orbit…" — True, but it is an exception to the pattern, not evidence for it.\n• "The outer planets have many more moons…" — True, but it reflects the giants’ size and gravity, not the disk origin.',
      takeaway: 'Same direction + same plane + nearly circular orbits = the signature of formation in one rotating disk. Questions about “evidence for the nebular model” point to this orbital pattern (and the common age of Sun and planets).'
    },
    {
      source: 'New · Collapse, heating and the spinning disk',
      type: 'mcq',
      q: 'What would most likely have happened if the solar nebula had not been rotating at all when it began to collapse?',
      choices: [
        'It would have flattened into a disk even faster.',
        'It would have fallen more or less straight inward into the central star, leaving no disk to build planets.',
        'It could never have collapsed, because angular momentum is what drives a collapse.',
        'Its planets would orbit in random directions inside a large sphere.'
      ],
      correct: 1,
      difficulty: 'H',
      explanation: 'The disk exists only because the cloud had angular momentum: as it shrank it spun faster, and the spin stopped material from falling straight in toward the axis. With zero rotation there is nothing to resist gravity, so material would fall straight onto the center, making a star with no disk and therefore no planets.\n• "flattened into a disk even faster." — Rotation is what causes the flattening; no rotation, no disk.\n• "could never have collapsed, because angular momentum drives a collapse." — Gravity drives collapse; angular momentum only shapes it.\n• "planets would orbit in random directions…" — Planets form in a disk; without one there would be nothing to build them, let alone orbit randomly.',
      takeaway: 'Gravity alone gives a ball; gravity plus spin gives a disk. Whenever you see a disk (protoplanetary, accretion, galactic), angular momentum is the reason.'
    },
    {
      source: 'New · The snow line, planetesimals and the giant planets',
      type: 'mcq',
      q: 'Why are the four inner planets small and made of rock and metal, while the outer planets are giants rich in hydrogen, helium and ices?',
      choices: [
        'The Sun’s gravity pulled the heavy elements inward and pushed the light ones outward.',
        'The giant planets were captured from other star systems after the inner planets formed.',
        'Inside the snow line the protosun’s heat vaporized the ices and drove off the hydrogen and helium, leaving only metal-rich dust to build planets.',
        'The inner planets were once giants but lost their gas in collisions with comets.'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'Temperature is the key. Close to the hot protosun, ices could not survive and the light gases were blown away, so only rock and metal (a small fraction of the nebula) were available: small rocky planets. Beyond the snow line (~3 au) ices added much more solid material, cores grew big enough to capture hydrogen and helium, and giants formed.\n• "The Sun’s gravity pulled the heavy elements inward…" — Gravity pulls all matter the same way regardless of composition; the sorting was done by heat.\n• "captured from other star systems…" — The giants share the disk’s orbital direction and plane and the Sun’s age; they formed here.\n• "once giants but lost their gas in collisions with comets" — The inner planets never had giant envelopes; comets mostly ADDED material (such as water).',
      takeaway: 'Composition differences across the solar system come from the temperature gradient in the disk (the snow line), not from gravity sorting by weight. Hot inside → rock and metal only; cold outside → rock + ices + gas.'
    },
    {
      source: 'New · The snow line, planetesimals and the giant planets',
      type: 'mcq',
      q: 'Why did Jupiter not become a star?',
      choices: [
        'It formed too far from the protosun to be heated.',
        'It contains almost no hydrogen.',
        'It spins too fast for fusion to occur.',
        'Its total mass is too low to compress and heat its core enough to start hydrogen fusion.'
      ],
      correct: 3,
      difficulty: 'E',
      explanation: 'Fusion needs an extremely hot, dense core, and only enough mass (its own weight) can squeeze a core that hard. Jupiter, at about 318 Earth masses (roughly a thousandth of the Sun’s mass), is far too light, even though impacts heated it while it formed.\n• "too far from the protosun to be heated" — A star’s heat comes from its own core, not from a neighbor; distance from the Sun is irrelevant.\n• "almost no hydrogen" — Jupiter is mostly hydrogen and helium; it has the fuel but not the squeeze.\n• "spins too fast" — Rotation does not prevent fusion; mass is the deciding factor.',
      takeaway: 'Whether a ball of gas becomes a star depends on its MASS: enough mass means enough gravity to heat the core to fusion temperatures. Jupiter has star-like ingredients but not star-like mass.'
    },
    {
      source: 'New · The snow line, planetesimals and the giant planets',
      type: 'mcq',
      q: 'According to the Nice model, in what order did the giant planets form?',
      choices: [
        'Neptune and Uranus first, then Saturn, then Jupiter',
        'All four at the same time, at their present distances',
        'Saturn first, then Jupiter, then Uranus and Neptune',
        'Jupiter first, then Saturn, then Neptune and Uranus, which were later flung outward'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'Jupiter’s seed formed first, about 0.5 au beyond the snow line, and grabbed the most gas. A few million years later Saturn formed beyond it with less gas left. Jupiter and Saturn then herded planetesimals that built Neptune (originally closer) and Uranus, and Saturn’s gravity flung both far outward, where they swapped order.\n• "Neptune and Uranus first…" — Backwards: they formed last, which is why they have so little hydrogen and helium.\n• "All four at the same time, at their present distances" — The planets formed at different times and migrated a lot (Saturn, Uranus and Neptune all started closer in).\n• "Saturn first, then Jupiter…" — Jupiter came first; Saturn was smaller partly because Jupiter had already dispersed the nearby gas.',
      takeaway: 'Formation order explains size and gas content: Jupiter (first, most gas, biggest) → Saturn (less gas) → Neptune and Uranus (last, mostly ices, little H/He). The planets also migrated after forming.'
    },
    {
      source: 'New · The snow line, planetesimals and the giant planets',
      type: 'mcq',
      q: 'Uranus and Neptune are made mostly of “ices” (water, methane, ammonia) and contain only a couple of Earth masses of hydrogen and helium each. Why so little hydrogen and helium compared with Jupiter and Saturn?',
      choices: [
        'They formed late, after Jupiter and Saturn had already stirred up and dissipated most of the gas in their region.',
        'They formed inside the snow line, where hydrogen and helium could not survive.',
        'Their gravity is too weak to hold any light gases at all.',
        'Comets later stripped the hydrogen and helium from their atmospheres.'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'The planetesimals that built Uranus and Neptune were water-rich, but they assembled after Jupiter and Saturn had already used up or dispersed most of the hydrogen and helium nearby. So their cores were left with lots of ice and only a little gas to capture.\n• "formed inside the snow line…" — They formed far beyond the snow line (that is why they are rich in ices).\n• "gravity is too weak to hold any light gases" — At 14–17 Earth masses they do hold hydrogen and helium; there just wasn’t much left to grab.\n• "Comets later stripped the gas…" — Impacts by small comets cannot remove a giant planet’s atmosphere, and the textbook gives timing, not stripping, as the reason.',
      takeaway: 'Late formation = less gas available. In the Nice model, when a giant formed decides how much hydrogen and helium it captured: Jupiter most, Saturn less, Uranus and Neptune least.'
    },
    {
      source: 'New · The rocky planets, the Moon’s violent birth and the age of impacts',
      type: 'mcq',
      q: 'According to your textbook, how did Earth’s Moon form?',
      choices: [
        'Earth’s gravity captured a body that was passing by.',
        'The young Earth was struck by a Mars-sized body, and debris from the collision formed a ring that clumped together into the Moon.',
        'Earth was spinning so fast that it flung off a blob of its own crust.',
        'The Moon formed next to Earth at the same time, from the same small cloud of debris.'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'When Earth had 80–90% of its present mass it was hit by Theia, a planetesimal with roughly the mass of Mars. Debris thrown into orbit formed a short-lived ring around Earth that quickly clumped into the Moon (the giant-impact model; Chapter 7 gives the evidence).\n• "captured a body that was passing by" — Capturing a large body into a near-circular orbit is extremely unlikely, and the Moon’s composition is too similar to Earth’s mantle.\n• "flung off a blob of its own crust" — Earth never spun fast enough for this “fission” idea to work.\n• "formed next to Earth at the same time…" — This “co-formation” idea cannot explain why the Moon has so little iron and so few volatiles compared with Earth.',
      takeaway: 'Moon origin on any exam = giant impact: a Mars-sized body (Theia) hit the young Earth and the debris ring formed the Moon. Capture, fission and co-formation are the classic wrong alternatives.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'The inner planets’ very first atmospheres were made mostly of hydrogen and helium. What happened to those first atmospheres?',
      choices: [
        'They froze onto the surfaces as polar ice caps.',
        'They were converted into oxygen by early plant life.',
        'They sank into the cores when the planets melted.',
        'Being so light, the gases quickly escaped into space.'
      ],
      correct: 3,
      difficulty: 'E',
      explanation: 'Some hydrogen and helium came along with the debris that built the inner planets and formed their first atmospheres. These are the lightest gases; at the warm temperatures near the Sun their atoms move fast enough to escape the small inner planets’ gravity, so they quickly drifted off into space. Later atmospheres came from gases released from the planets’ interiors (Ch 7).\n• "froze onto the surfaces…" — Hydrogen and helium only freeze at a few kelvins above absolute zero, impossible in the inner solar system.\n• "converted into oxygen by early plant life" — Plants cannot turn hydrogen or helium into oxygen, and life appeared long after these atmospheres were gone.\n• "sank into the cores…" — Light gases rise; it is dense iron that sinks to form cores.',
      takeaway: 'Small, warm planets cannot keep the lightest gases (H, He): those atoms move fast enough to escape. That is why the terrestrial planets lost their first atmospheres and why only massive, cold giants kept huge H/He envelopes.'
    },
    {
      source: 'New · What counts as a planet? Classifying solar system objects',
      type: 'mcq',
      q: 'Why was Pluto reclassified from a planet to a dwarf planet?',
      choices: [
        'It does not orbit the Sun directly.',
        'It is not massive enough to pull itself into a round shape.',
        'It has not cleared its orbital neighborhood of other debris.',
        'It has no moons.'
      ],
      correct: 2,
      difficulty: 'E',
      explanation: 'A planet must (1) orbit the Sun, (2) be round from its own gravity, and (3) have cleared its neighborhood. Pluto passes 1 and 2 but shares its region of the Kuiper belt with many other bodies, so it fails 3. That makes it a dwarf planet (and a Kuiper belt object).\n• "does not orbit the Sun directly" — Pluto orbits the Sun; it is not anyone’s moon.\n• "not massive enough to… round shape" — Pluto IS round; failing roundness would make it a small solar system body, not a dwarf planet.\n• "It has no moons." — Pluto has several moons (the largest is Charon), and moons have nothing to do with the definition.',
      takeaway: 'Dwarf planet = passes “orbits the Sun” and “is round” but fails “cleared its neighborhood”. If an object fails roundness too, it is a small solar system body.'
    },
    {
      source: 'New · What counts as a planet? Classifying solar system objects',
      type: 'mcq',
      q: 'Which of the following is NOT one of the five dwarf planets recognized in your textbook?',
      choices: ['Sedna', 'Ceres', 'Eris', 'Makemake'],
      correct: 0,
      difficulty: 'M',
      explanation: 'The five recognized dwarf planets are Pluto, Ceres, Haumea, Makemake and Eris. Sedna is a distant body on an extremely elliptical orbit that the textbook describes as a candidate Oort cloud object, not as a dwarf planet.\n• "Ceres" — A dwarf planet AND the largest asteroid (≈ 900 km), in the asteroid belt.\n• "Eris" — A dwarf planet beyond Neptune, about Pluto’s size.\n• "Makemake" — A dwarf planet in the Kuiper belt.',
      takeaway: 'Memorize the textbook’s five dwarf planets (Pluto, Ceres, Haumea, Makemake, Eris: “Please Cup Eric’s Hairy Meatballs”). Sedna and Charon are common traps.'
    },
    {
      source: 'New · Where the leftovers live: asteroid belt, Kuiper belt and Oort cloud',
      type: 'mcq',
      q: 'How do the Kuiper belt and the Oort cloud differ?',
      choices: [
        'The Kuiper belt is a spherical shell out to about 50,000 au; the Oort cloud is a flat belt between Mars and Jupiter.',
        'The Kuiper belt is a flattened band of icy bodies about 30–55 au from the Sun near the plane of the planets; the Oort cloud is a vast spherical swarm of comets reaching perhaps 50,000 au.',
        'The Kuiper belt holds rocky asteroids; the Oort cloud holds the five dwarf planets.',
        'They are two names for the same region of comets.'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'Both hold icy leftovers, but the Kuiper belt is a relatively nearby, flattened band (≈ 30–55 au, just past Neptune, near the ecliptic) containing Pluto and the plutinos, while the Oort cloud is a huge spherical cloud of billions of comets out to roughly 50,000 au.\n• "Kuiper belt is a spherical shell…" — This swaps the two, and the belt between Mars and Jupiter is the asteroid belt.\n• "Kuiper belt holds rocky asteroids; the Oort cloud holds the five dwarf planets" — The Kuiper belt is icy, and Ceres (a dwarf planet) is in the asteroid belt.\n• "two names for the same region" — They differ in distance (≈ 50 au vs ≈ 50,000 au) and in shape (flat vs spherical).',
      takeaway: 'Kuiper belt = flat, tens of au, Pluto’s home. Oort cloud = spherical, tens of thousands of au, source of comets from every direction. Asteroid belt = rocky, between Mars and Jupiter.'
    },
    {
      source: 'New · Where the leftovers live: asteroid belt, Kuiper belt and Oort cloud',
      type: 'mcq',
      q: 'Why is the object ʻOumuamua scientifically important?',
      choices: [
        'It is the largest asteroid in the asteroid belt.',
        'It is the most distant Oort cloud object ever observed.',
        'It is the Mars-sized planetesimal that struck the young Earth.',
        'It is the first object from another star system observed passing through our solar system, on a hyperbolic (unbound) orbit.'
      ],
      correct: 3,
      difficulty: 'E',
      explanation: 'ʻOumuamua is the first asteroid created in another star system ever observed in our solar system. Moving at about 92,000 km/h on a hyperbolic orbit, it is not bound to the Sun and is on its way out.\n• "largest asteroid in the asteroid belt" — That is Ceres (≈ 900 km).\n• "most distant Oort cloud object" — ʻOumuamua came from outside the solar system entirely; Sedna is the textbook’s Oort cloud candidate.\n• "the Mars-sized planetesimal that struck the young Earth" — That was Theia, which was destroyed in the Moon-forming impact.',
      takeaway: 'Bound objects (planets, asteroids, nearly all comets) travel on closed elliptical orbits; a hyperbolic (open) orbit means the object is just passing through, like the interstellar visitor ʻOumuamua.'
    },
    {
      source: 'New · Comparative planetology I: orbits, size and mass',
      type: 'mcq',
      q: 'Which planet has the most elliptical (least circular) orbit?',
      choices: ['Mercury', 'Earth', 'Jupiter', 'Neptune'],
      correct: 0,
      difficulty: 'E',
      explanation: 'Most planetary orbits are nearly circular, a leftover of forming in a smooth, rotating disk. The exception is Mercury, whose orbit is noticeably oval, the most elliptical of any planet.\n• "Earth" — Earth’s orbit is very close to circular (its distance from the Sun varies only about 3%).\n• "Jupiter" — Nearly circular.\n• "Neptune" — Nearly circular; it is Pluto, not Neptune, that has a strongly elongated orbit.',
      takeaway: 'Rule: planetary orbits are nearly circular; Mercury is the exception among planets. Strongly elongated orbits belong to dwarf planets, comets and distant TNOs (Pluto, Sedna).'
    },
    {
      source: 'New · Comparative planetology I: orbits, size and mass',
      type: 'mcq',
      q: 'Uranus and Neptune are grouped together as “ice giants” because they',
      choices: [
        'have frozen icy surfaces that a spacecraft could land on.',
        'are intermediate in size and mass and contain large amounts of water and other ices along with some hydrogen and helium.',
        'are the coldest objects in the solar system, colder than any Kuiper belt object.',
        'are made almost entirely of hydrogen and helium, exactly like Jupiter.'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'Uranus and Neptune are about 4 Earth diameters and 15–17 Earth masses, between the terrestrial planets and the gas giants. They contain roughly equal amounts of ices (water, methane, ammonia, CO₂), hydrogen and helium, and rocky material, because they formed late from water-rich planetesimals after most of the gas was gone.\n• "have frozen icy surfaces…" — “Ice” here means the chemical compounds, not a solid crust; they have deep, thick atmospheres and no surface to land on.\n• "the coldest objects…" — Kuiper belt and Oort cloud objects are farther out and colder; “ice giant” is about composition, not temperature.\n• "almost entirely hydrogen and helium, exactly like Jupiter" — That describes the gas giants; Uranus and Neptune have only a couple of Earth masses of H and He each.',
      takeaway: 'Three planet families: terrestrial (rock + metal), gas giants Jupiter and Saturn (mostly H/He), ice giants Uranus and Neptune (mostly “ices” such as water, methane and ammonia, intermediate size).'
    },
    {
      source: 'New · Comparative planetology II: density, spectra, albedo, moons and exoplanets',
      type: 'mcq',
      q: 'Which planet has an average density lower than that of water?',
      choices: ['Jupiter', 'Uranus', 'Saturn', 'Mars'],
      correct: 2,
      difficulty: 'E',
      explanation: 'Saturn’s average density is about 690 kg/m³, less than water’s 1000 kg/m³, because it is mostly hydrogen and helium (and it is less compressed than more massive Jupiter). In an impossibly large bathtub, it would float.\n• "Jupiter" — Low density (1330 kg/m³) but still above water; its greater mass squeezes its gas more.\n• "Uranus" — 1290 kg/m³, above water.\n• "Mars" — 3950 kg/m³, a rocky terrestrial planet.',
      takeaway: 'Low density → light elements (H, He, ices); high density → rock and metal. Saturn is the only planet less dense than water, and Earth is the densest.'
    },
    {
      source: 'New · Comparative planetology II: density, spectra, albedo, moons and exoplanets',
      type: 'mcq',
      q: 'A planet is measured to have an albedo of 0.65. What does this tell you?',
      choices: [
        'It reflects about 65% of the sunlight that strikes it, which suggests a planet wrapped in clouds.',
        'It absorbs about 65% of the sunlight that strikes it, which suggests a dark, rocky surface.',
        'It produces 65% of its own light, which suggests a giant planet generating internal heat.',
        'Its surface is about 65% covered by water, which suggests an Earth-like planet.'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'Albedo is the fraction of incoming light reflected straight back into space (0 = black, 1 = perfect mirror). An albedo of 0.65 means it reflects about 65%, which is bright. In our solar system the planets with albedos of 0.47 or more (Venus, Jupiter, Saturn, Uranus, Neptune) are all completely covered in clouds.\n• "absorbs about 65%…" — That would be an albedo of about 0.35, typical of the darker Mercury, Earth or Mars group.\n• "produces 65% of its own light" — Albedo measures reflected light, not emitted light.\n• "65% covered by water" — Albedo is not a surface-area measurement; Earth’s albedo is actually below 0.37.',
      takeaway: 'Albedo = fraction reflected. High albedo (≥ ~0.5) usually means clouds or ice; low albedo means dark rock or soil. Reflected light is not the same as light the object produces.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'Which of the following techniques do astronomers use to discover planets orbiting other stars?',
      choices: [
        'Measuring the star’s wobble from the back-and-forth Doppler shifts of its spectral lines',
        'Watching for a slight, repeating dip in the star’s brightness as a planet passes in front of it',
        'Both of the above',
        'Neither of the above, since no planet outside our solar system has been detected yet'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'Exoplanets are usually too faint to photograph next to their bright stars, so most are found indirectly. In the Doppler (radial-velocity) method, the planet’s gravity makes the star wobble, shifting its spectral lines back and forth; the size of the wobble gives the planet’s mass. In the transit method, the star dims slightly and periodically whenever the planet crosses in front of it; the depth of the dip gives the planet’s size.\n• "Measuring the star’s wobble…" — Correct, but incomplete on its own.\n• "Watching for a slight, repeating dip…" — Also correct, but incomplete on its own.\n• "Neither… no planet… detected yet" — Thousands of exoplanets are known; the textbook compares our system with them (most known terrestrial exoplanets are super-Earths).',
      takeaway: 'Exoplanets are found mostly through their effects on the star: the wobble (Doppler shifts → mass) and transits (dimming → size). Combining mass and size gives density, which tells you whether the planet is rocky or gassy.'
    }
  ],
  finalExam: [
    {
      source: 'New · final',
      type: 'mcq',
      q: 'The “snow line” in the early solar system was about how far from the protosun, and what did it mark?',
      choices: [
        'About 0.4 au; the distance beyond which rock and metal could first become solid',
        'About 1 au; the distance at which liquid water could exist on a planet’s surface',
        'About 30 au; the inner edge of the Oort cloud',
        'About 3 au; the distance beyond which ices of water, carbon dioxide, methane and ammonia (and hydrogen and helium gas) could survive'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'The protosun’s heat vaporized ices and drove off the light gases in the inner disk. Within about 100,000 years nothing but rock and metal dust remained inside roughly 3 au. Beyond that snow line, ices and hydrogen and helium survived, which is why the giant planets formed out there.\n• "About 0.4 au; rock and metal could first become solid" — Rock and metal dust survived everywhere in the disk, even close to the Sun; 0.4 au is just Mercury’s distance.\n• "About 1 au; liquid water…" — That describes a habitable zone (a Ch 20 idea), not the snow line.\n• "About 30 au; the inner edge of the Oort cloud" — 30 au is Neptune’s distance and the start of the Kuiper belt; the Oort cloud is thousands of au away.',
      takeaway: 'Snow line ≈ 3 au: inside, only rock and metal (terrestrial planets, asteroids); outside, ices + gas (giant planets, comets). Use it to explain any inner-vs-outer composition difference.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'Which sequence puts the formation of the solar system in the correct order?',
      choices: [
        'Planetesimals form → nebula collapses → disk flattens → protosun forms',
        'Protosun begins fusion → nebula collapses → snow line forms → planetesimals form',
        'Nebula collapses and spins faster → disk flattens around the protosun → ices vaporize inside the snow line → dust accretes into planetesimals → planets form',
        'Disk flattens → planets form → nebula collapses → protosun forms'
      ],
      correct: 2,
      difficulty: 'H',
      explanation: 'First gravity collapses the nebula, which spins faster (angular momentum) and flattens into a disk around the hot protosun. The protosun’s heat clears ices and gas inside the snow line. Dust everywhere accretes into km-sized planetesimals, which build planets (giants first, then the rocky planets). Fusion in the Sun starts only after ~100 million years.\n• "Planetesimals form → nebula collapses…" — Planetesimals cannot form before there is a disk to form in.\n• "Protosun begins fusion → nebula collapses…" — Fusion is the LAST step for the Sun; contraction heated it first.\n• "Disk flattens → planets form → nebula collapses…" — The collapse comes first; it is what produces the disk.',
      takeaway: 'Order of events: collapse → spin-up and flattening → protosun heating and snow line → accretion into planetesimals → planets; hydrogen fusion in the Sun ignites late (~100 million years).'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'Ceres, about 900 km across and orbiting between Mars and Jupiter, is classified as',
      choices: [
        'both the largest asteroid and a dwarf planet.',
        'a planet, because it is round and orbits the Sun.',
        'a Kuiper belt object and a plutino.',
        'a moon of Mars that escaped into its own orbit.'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'Ceres is the largest asteroid in the asteroid belt and, because it is round but has not cleared its neighborhood, it is also one of the five dwarf planets. It is a good example of how the categories overlap (Fig 6-7).\n• "a planet, because it is round and orbits the Sun" — It fails the third test: it shares its orbit with millions of asteroids.\n• "a Kuiper belt object and a plutino" — Those live beyond Neptune (≈ 30–55 au); Ceres is in the asteroid belt at less than 3 au.\n• "a moon of Mars that escaped" — Mars’ two moons are tiny; nothing suggests Ceres was ever one of them.',
      takeaway: 'Categories overlap: a body can be an asteroid AND a dwarf planet (Ceres), a KBO AND a dwarf planet (Pluto), or a comet AND a TNO. Check each definition separately.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'Astronomers find an exoplanet with about 15 times Earth’s mass and an average density of about 1300 kg/m³. Based on our own solar system, this planet is most likely',
      choices: [
        'a rocky terrestrial planet like Earth.',
        'a planet made mostly of iron.',
        'a dwarf planet like Pluto.',
        'a giant planet with a thick envelope of hydrogen, helium and/or ices.'
      ],
      correct: 3,
      difficulty: 'H',
      explanation: 'A density of about 1300 kg/m³ is barely above water’s 1000, far below rock and metal (Earth 5520). That means most of its volume must be light material: hydrogen, helium and ices. Its mass and density closely match Uranus (14.5 Earth masses, 1290 kg/m³), an ice giant.\n• "a rocky terrestrial planet" — Rocky planets have densities of about 4000–5500 kg/m³.\n• "mostly iron" — Iron-rich bodies would be denser still (Mercury, with its huge iron core, is 5430 kg/m³).\n• "a dwarf planet like Pluto" — Dwarf planets have a tiny fraction of Earth’s mass, not 15 Earth masses.',
      takeaway: 'Use density to read composition: ≈ 4000–5500 kg/m³ → rock and metal; ≈ 700–1700 kg/m³ → giant planet made largely of H, He and ices. Mass and density together classify a planet you cannot see.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'About how old is the solar system?',
      choices: ['About 6000 years', 'About 4.6 billion years', 'About 13.8 billion years', 'About 100 million years'],
      correct: 1,
      difficulty: 'E',
      explanation: 'The solar nebula collapsed about 4.6 billion years ago. Moon rocks brought back by the Apollo astronauts date to about 4.5 billion years, which fits.\n• "About 6000 years" — Far too young; radioactive dating of rocks and meteorites gives billions of years.\n• "About 13.8 billion years" — That is the age of the universe (Ch 19); the Sun formed much later, from gas enriched by earlier stars.\n• "About 100 million years" — That is roughly how long the protosun contracted before hydrogen fusion ignited, not the system’s age.',
      takeaway: 'Key ages: universe ≈ 13.8 billion years; solar system ≈ 4.6 billion years; oldest Moon rocks ≈ 4.5 billion years. The solar system must be younger than the universe because it contains elements made by earlier stars.'
    }
  ]
};
