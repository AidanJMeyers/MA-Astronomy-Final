import React from 'react';
import { Callout, Table, Eq, Worked, Figure, ExamTip, Mnemonic, AnchorImage } from '../components/Visual.jsx';

// ---------------------------------------------------------------------------
// Small inline diagrams for this chapter
// ---------------------------------------------------------------------------

const INK = '#334155';
const LIT = '#fde68a';
const DARK = '#1e293b';
const SUN = '#f59e0b';
const SKY = '#0284c7';
const RED = '#e11d48';

/** SVG path for the sunlit part of a Moon disk. k = lit fraction (0–1); waxing = lit on the right (N. hemisphere view). */
function litPath(cx, cy, r, k, waxing) {
  const rx = Math.abs(1 - 2 * k) * r;
  const top = `${cx},${cy - r}`;
  const bot = `${cx},${cy + r}`;
  if (waxing) return `M ${top} A ${r} ${r} 0 0 1 ${bot} A ${rx} ${r} 0 0 ${k < 0.5 ? 0 : 1} ${top} Z`;
  return `M ${top} A ${r} ${r} 0 0 0 ${bot} A ${rx} ${r} 0 0 ${k < 0.5 ? 1 : 0} ${top} Z`;
}

function MoonIcon({ cx, cy, r, k, waxing }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={DARK} stroke="#64748b" strokeWidth="1.2" />
      {k >= 0.999 ? <circle cx={cx} cy={cy} r={r} fill={LIT} /> : k > 0.001 ? <path d={litPath(cx, cy, r, k, waxing)} fill={LIT} /> : null}
    </g>
  );
}

const PHASES = [
  { a: 'New', b: '', k: 0, wax: true, rise: '~6 AM' },
  { a: 'Waxing', b: 'crescent', k: 0.25, wax: true, rise: '~9 AM' },
  { a: 'First', b: 'quarter', k: 0.5, wax: true, rise: '~noon' },
  { a: 'Waxing', b: 'gibbous', k: 0.75, wax: true, rise: '~3 PM' },
  { a: 'Full', b: '', k: 1, wax: true, rise: '~6 PM' },
  { a: 'Waning', b: 'gibbous', k: 0.75, wax: false, rise: '~9 PM' },
  { a: 'Third', b: 'quarter', k: 0.5, wax: false, rise: '~midnight' },
  { a: 'Waning', b: 'crescent', k: 0.25, wax: false, rise: '~3 AM' }
];

/** The eight phases in order, as seen from the northern hemisphere, with approximate rising times. */
function MoonPhaseStrip({ maxWidth = 720 }) {
  const W = 720, H = 150;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth }} role="img" aria-label="The eight phases of the Moon in order with their rising times">
      <rect x="0" y="0" width={W} height={H} rx="10" fill="#0f172a" />
      {PHASES.map((p, i) => {
        const cx = 45 + i * 90;
        return (
          <g key={i}>
            <MoonIcon cx={cx} cy={44} r={24} k={p.k} waxing={p.wax} />
            <text x={cx} y={88} fontSize="12" fill="#f8fafc" textAnchor="middle" fontWeight="600">{p.a}</text>
            {p.b && <text x={cx} y={102} fontSize="12" fill="#f8fafc" textAnchor="middle" fontWeight="600">{p.b}</text>}
            <text x={cx} y={124} fontSize="11" fill="#fcd34d" textAnchor="middle">rises {p.rise}</text>
          </g>
        );
      })}
      <text x={180} y={143} fontSize="10" fill="#94a3b8" textAnchor="middle">WAXING: lit side on the RIGHT, growing →</text>
      <text x={540} y={143} fontSize="10" fill="#94a3b8" textAnchor="middle">WANING: lit side on the LEFT, shrinking →</text>
    </svg>
  );
}

function EarthTilt({ ex, ey, R, litRight }) {
  const s = Math.sin((23.5 * Math.PI) / 180);
  const c = Math.cos((23.5 * Math.PI) / 180);
  const L = R + 16;
  const half = litRight
    ? `M ${ex},${ey - R} A ${R} ${R} 0 0 1 ${ex},${ey + R} Z`
    : `M ${ex},${ey - R} A ${R} ${R} 0 0 0 ${ex},${ey + R} Z`;
  return (
    <g>
      <circle cx={ex} cy={ey} r={R} fill="#1e3a8a" />
      <path d={half} fill="#7dd3fc" />
      <line x1={ex - R * c} y1={ey - R * s} x2={ex + R * c} y2={ey + R * s} stroke="#f8fafc" strokeWidth="1.5" strokeDasharray="3 2" />
      <line x1={ex - L * s} y1={ey + L * c} x2={ex + L * s} y2={ey - L * c} stroke={RED} strokeWidth="2.5" />
      <text x={ex + L * s + 4} y={ey - L * c} fontSize="11" fill={RED} fontWeight="700">N</text>
    </g>
  );
}

/** Earth at the two solstices: the axis keeps pointing the same way, so each hemisphere takes turns leaning toward the Sun. */
function SeasonsDiagram({ maxWidth = 600 }) {
  const W = 600, H = 250;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth }} role="img" aria-label="Earth at the June and December solstices with its tilted axis">
      <text x={W / 2} y={18} fontSize="12" fill={INK} textAnchor="middle" fontWeight="600">The axis always points the same way (toward Polaris), tilted 23½°</text>
      <ellipse cx={300} cy={120} rx={215} ry={48} fill="none" stroke="#94a3b8" strokeDasharray="5 4" />
      <circle cx={300} cy={120} r={34} fill={SUN} />
      <text x={300} y={124} fontSize="12" fill="#7c2d12" textAnchor="middle" fontWeight="700">Sun</text>
      <EarthTilt ex={85} ey={120} R={26} litRight />
      <EarthTilt ex={515} ey={120} R={26} litRight={false} />
      <text x={85} y={190} fontSize="12" fill={INK} textAnchor="middle" fontWeight="700">June solstice</text>
      <text x={85} y={205} fontSize="11" fill={INK} textAnchor="middle">N. half tilted TOWARD Sun</text>
      <text x={85} y={220} fontSize="11" fill={SKY} textAnchor="middle">→ northern summer</text>
      <text x={515} y={190} fontSize="12" fill={INK} textAnchor="middle" fontWeight="700">December solstice</text>
      <text x={515} y={205} fontSize="11" fill={INK} textAnchor="middle">N. half tilted AWAY</text>
      <text x={515} y={220} fontSize="11" fill={SKY} textAnchor="middle">→ northern winter</text>
      <text x={515} y={236} fontSize="10" fill={RED} textAnchor="middle">(yet Earth is closest to the Sun ~Jan 3!)</text>
    </svg>
  );
}

/** Sun–Moon–Earth (solar) vs Sun–Earth–Moon (lunar) line-ups with umbra and penumbra. Not to scale. */
function EclipseDiagram({ maxWidth = 600 }) {
  const W = 600, H = 280;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth }} role="img" aria-label="Geometry of solar and lunar eclipses">
      {/* Solar eclipse row */}
      <text x={10} y={18} fontSize="12" fill={INK} fontWeight="700">SOLAR eclipse — NEW Moon — Sun · Moon · Earth (Moon’s shadow falls on Earth)</text>
      <circle cx={60} cy={80} r={42} fill={SUN} />
      <polygon points="250,70 440,40 440,120 250,90" fill="#cbd5e1" opacity="0.8" />
      <polygon points="250,70 250,90 402,80" fill="#334155" />
      <circle cx={250} cy={80} r={10} fill="#94a3b8" stroke={INK} />
      <circle cx={430} cy={80} r={28} fill="#38bdf8" opacity="0.85" />
      <text x={250} y={110} fontSize="10" fill={INK} textAnchor="middle">Moon</text>
      <text x={500} y={70} fontSize="10" fill={INK}>umbra tip →</text>
      <text x={500} y={83} fontSize="10" fill={INK}>total, inside</text>
      <text x={500} y={96} fontSize="10" fill={INK}>the eclipse path</text>
      <text x={470} y={125} fontSize="10" fill="#64748b">penumbra → partial</text>
      {/* Lunar eclipse row */}
      <text x={10} y={160} fontSize="12" fill={INK} fontWeight="700">LUNAR eclipse — FULL Moon — Sun · Earth · Moon (Moon enters Earth’s shadow)</text>
      <circle cx={60} cy={220} r={42} fill={SUN} />
      <polygon points="250,194 570,166 570,274 250,246" fill="#cbd5e1" opacity="0.8" />
      <polygon points="250,194 250,246 570,220" fill="#334155" />
      <circle cx={250} cy={220} r={26} fill="#38bdf8" />
      <circle cx={440} cy={220} r={9} fill="#b91c1c" stroke="#7f1d1d" />
      <text x={250} y={262} fontSize="10" fill={INK} textAnchor="middle">Earth</text>
      <text x={440} y={248} fontSize="10" fill={INK} textAnchor="middle" fontWeight="600">Moon in umbra</text>
      <text x={440} y={260} fontSize="10" fill={INK} textAnchor="middle">(total, reddish)</text>
    </svg>
  );
}

// ---------------------------------------------------------------------------

export default {
  id: 1,
  label: 'Ch 1',
  longLabel: 'Chapter 1',
  title: 'Discovering the Night Sky',
  subtitle:
    'Scientific notation & angles, constellations, the celestial sphere and its coordinates, daily motion, sidereal vs solar time, the seasons, precession, Moon phases, eclipses',
  objective:
    'Chapter 1 is your map of the sky and of Earth’s motions. It covers how astronomers write huge numbers and measure angles, how the 88 constellations and the right ascension / declination grid let you find anything, why the sky turns once a day (Earth’s rotation) and why the solar day is 4 minutes longer than the sidereal day, why we have seasons (the 23½° tilt, not distance), precession, the Moon’s phases and the two kinds of month, and when and why eclipses happen. The final loves the classic misconceptions here: seasons from distance, phases from Earth’s shadow, constellations as star patterns, and which coordinate matches latitude vs longitude.',
  blocks: [
    // -----------------------------------------------------------------------
    {
      id: 'night-sky-inventory',
      title: 'The night sky & what’s in the universe',
      subtitle: 'Why the daytime sky hides the stars, light pollution, and the kinds of objects astronomers study',
      images: [
        {
          src: 'ch01_night_sky/ch01_s003_1.jpg',
          alt: 'The same night sky over Goodwood, Ontario photographed during a power outage (many stars, Milky Way) and with normal city lighting (few stars)',
          caption: 'Slide 3 — Fig 1-1: the same sky during a power outage (top) and with normal city lights (bottom).'
        },
        {
          src: 'ch01_night_sky/ch01_s007_1.jpg',
          alt: 'Nine-panel inventory of the universe: Jupiter, asteroid Eros, Comet West, the Sun, the Eagle Nebula, the Southern Pinwheel Galaxy, a black hole with in-spiraling gas, the Hercules cluster of galaxies, and intergalactic gas',
          caption: 'Slide 7 — Fig 1-3: the inventory of the universe, from planets and debris to clusters of galaxies and intergalactic gas.'
        }
      ],
      content: (
        <>
          <p>
            Astronomy begins with simply looking up, so the first question is why the sky looks the way it does. During the day the
            whole sky glows because the molecules of the air <strong>scatter sunlight</strong> in every direction, and they scatter blue
            light far more than red. That bright blue dome is a curtain hiding almost everything behind it. The textbook asks you to name
            two exceptions you can still see in daylight: the <strong>Sun</strong> and the <strong>Moon</strong> (very bright Venus can
            sometimes be spotted too). The stars have not gone anywhere: at every moment, day or night, half of the sky is above your
            horizon. Their faint light is simply drowned out.
          </p>
          <p>
            At night the same thing happens on a smaller scale with <strong>light pollution</strong>. Figure 1-1 shows one sky photographed
            twice: during a power outage you see thousands of stars and the band of the Milky Way; with ordinary street lighting, only a
            handful of the brightest stars survive. From a truly dark site, roughly 6000 stars across the entire sky are bright enough for
            the unaided eye, about half of them above the horizon at any one time.
          </p>
          <p>
            What is out there? Figure 1-3 is a preview of the whole course. Each category below gets its own chapter later, so treat this
            as a vocabulary list for now.
          </p>
          <Table
            headers={['Category', 'What it is', 'Example in Fig 1-3']}
            rows={[
              ['Planets', 'Large round bodies orbiting a star', 'Jupiter'],
              [<strong key="a">Asteroids</strong>, 'Rocky and metallic debris left over from the solar system’s formation', 'Asteroid Eros'],
              [<strong key="c">Comets</strong>, 'Rocky and icy debris; ices vaporize near the Sun to make a glowing head and tails', 'Comet West'],
              [<strong key="m">Meteoroids</strong>, 'Small chunks of rock or metal in space; when one burns up in our air we see a meteor', '—'],
              ['Stars', 'Huge balls of hot gas that make their own energy by fusion', 'the Sun'],
              ['Interstellar gas & dust', 'Clouds (nebulae) between the stars where new stars form', 'Eagle Nebula'],
              ['Galaxies', 'Huge systems of billions of stars, gas and dust', 'Southern Pinwheel Galaxy'],
              [<strong key="b">Black holes</strong>, 'Objects whose gravity is so strong that not even light escapes', 'center of a galaxy, with in-spiraling gas'],
              ['Clusters of galaxies', 'Groups of galaxies bound together by gravity', 'Hercules cluster'],
              ['Intergalactic gas', 'Hot thin gas between galaxies (seen here in radio waves)', 'radio image']
            ]}
          />
          <p>
            The force that organizes this whole inventory is <strong>gravitation (gravity)</strong>, the attraction between all objects
            that have mass. Gravity holds the Moon in orbit around Earth, the planets around the Sun, stars inside galaxies and galaxies
            inside clusters; Chapter 2 shows how Newton described it with one equation.
          </p>
          <p>
            Astronomy is also a field where big discoveries keep coming. Since the 1990s astronomers have found thousands of{' '}
            <strong>planets orbiting other stars</strong> (exoplanets); the Cassini spacecraft crossed Saturn’s ring plane and, in 2017,
            dove between the rings and the planet; and spacecraft have <strong>landed on asteroids</strong> (NEAR Shoemaker touched down on
            Eros in 2001, and later missions brought asteroid samples home). What has <em>not</em> happened is the discovery of life
            beyond Earth.
          </p>
          <Callout kind="warn" title="Not a discovery (yet)">
            No life of any kind has been found anywhere except Earth. Astronomers are searching (Mars, icy moons such as Europa, exoplanet
            atmospheres; see Ch 20), but any answer choice claiming we have found it is false.
          </Callout>
          <ExamTip>
            Quiz 1 #1 asked which item is <em>not</em> a recent discovery: the answer is “life on other planets.” Exoplanets, a spacecraft
            through Saturn’s rings, and landing on an asteroid are all real. Also be ready to say why stars are invisible by day: scattered
            sunlight, not stars “turning off” or setting.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'notation-angles',
      title: 'Scientific notation, SI units & angles',
      subtitle: 'Powers of ten from protons to the observable universe; degrees, arc minutes and arc seconds',
      images: [
        {
          src: 'ch01_night_sky/ch01_s005_1.jpg',
          alt: 'A curved scale of sizes in meters from subatomic particles at 10^-15 m up through atoms, people, Earth, the Sun, the Milky Way, to the observable universe near 10^26 m',
          caption: 'Slide 5 — Fig 1-2: the scales of the universe. Each step along the arc is a factor of 10.'
        }
      ],
      content: (
        <>
          <p>
            Astronomy covers an absurd range of sizes: from the parts of an atom (about <strong>10⁻¹⁵ m</strong>) to the observable
            universe (about <strong>10²⁶ m</strong>), more than 40 factors of ten. Writing those as ordinary numbers would mean dozens of
            zeros, so astronomers use <strong>scientific notation</strong> together with the metric <strong>International System (SI)</strong>{' '}
            of units (meters, kilograms, seconds). A number in scientific notation is a value between 1 and 10 multiplied by a power of ten:
          </p>
          <Eq label="scientific notation">149,600,000 km = 1.496 × 10⁸ km &nbsp;&nbsp;|&nbsp;&nbsp; 0.000001 m = 1 × 10⁻⁶ m</Eq>
          <p>
            The exponent tells you how many places the decimal point moved. Big numbers get positive exponents (the decimal moved left);
            numbers smaller than 1 get negative exponents (the decimal moved right). 10⁰ = 1, and 10⁻¹ = 0.1.
          </p>
          <Table
            headers={['Operation', 'Rule', 'Example']}
            rows={[
              ['Multiply', 'ADD the exponents', '10² × 10⁵ = 10⁷ = 10,000,000'],
              ['Divide', 'SUBTRACT (top − bottom)', '10⁸ / 10⁹ = 10⁻¹ = 0.1'],
              ['Power of a power', 'MULTIPLY the exponents', '(10³)² = 10⁶'],
              ['Mixed numbers', 'multiply the front numbers, add the exponents', '(2 × 10³) × (3 × 10⁴) = 6 × 10⁷']
            ]}
          />
          <Worked
            title="Worked example — the Earth–Sun distance (Quiz 1 #2)"
            given="149,600,000 km"
            steps={[
              'Put the decimal after the first digit: 1.49600000',
              'Count how many places it moved to the left: 8.',
              'So the exponent is +8. (Shortcut: count the digits after the leading “1” — there are 8.)'
            ]}
            answer="1.496 × 10⁸ km (= 1 astronomical unit, au)"
          />
          <Worked
            title="Worked example — dividing powers of ten (Quiz 1 #4)"
            steps={[
              '10⁸ / 10⁹ → subtract exponents: 8 − 9 = −1.',
              'Sanity check: 100 million ÷ 1 billion is less than 1, so the exponent must be negative.',
              'Traps: 10¹ (subtracted backwards), 10¹⁷ (added — that is multiplying), 10⁷² (multiplied — that is a power of a power).'
            ]}
            answer="10⁸ / 10⁹ = 10⁻¹ = 0.1"
          />
          <p>
            <strong>Angles.</strong> We can’t easily tell how far away things in the sky are, but we can measure the{' '}
            <strong>angle</strong> between them or the angle they span. A full circle is 360°, a semicircle 180°, a right angle 90° (the
            distance from the horizon straight up to the overhead point). Each degree is split like an hour on a clock:
          </p>
          <Eq label="angle ladder">1° = 60 arc minutes (60′) &nbsp;&nbsp;·&nbsp;&nbsp; 1′ = 60 arc seconds (60″) &nbsp;&nbsp;·&nbsp;&nbsp; 1° = 3600″</Eq>
          <p>
            An <strong>arc angle</strong> (arc minute or arc second) is an angle, not a time and not a length, even though the names sound
            like clock units. The <strong>angular diameter</strong> (angular size) of an object is the angle it covers on the sky. The Sun
            and the full Moon both span about ½° (30′) — a coincidence that makes total solar eclipses possible. A finger held at arm’s
            length covers about 1°, a fist about 10°. Tiny things like planet disks or double stars are measured in arc seconds.
          </p>
          <Mnemonic title="Exponents in bed" means="Multiply → add exponents; divide → subtract (top minus bottom); power of a power → multiply exponents.">
            When two powers of ten get it on (multiply), their exponents ADD up: a 2 and a 5 make a 7-way. When they break up (divide), you
            SUBTRACT, and whoever’s on the bottom takes from whoever’s on top: 10⁸ / 10⁹ leaves the top owing one, 10⁻¹. Only a power of a
            power gets to MULTIPLY — that’s the kinky one, (10³)² = 10⁶.
          </Mnemonic>
          <Mnemonic title="A degree is an hour-long session" means="1° = 60′ (arc minutes) = 3600″ (arc seconds); semicircle 180° = 2 right angles.">
            A degree lasts exactly like an hour in bed: 60 minutes, 3600 seconds. Arc minutes and arc seconds are angles, not time — you
            don’t measure how long it lasted, you measure the angle.
          </Mnemonic>
          <ExamTip>
            Quiz 1 had seven of these: Earth–Sun distance in scientific notation (#2), 10² × 10⁵ (#3), 10⁸ / 10⁹ (#4), semicircle = 2 right
            angles (#13), an arc second is an angle (#14), 1″ = 1/3600° (#15), 1′ = 1/60° (#16). Expect new numbers with the same rules.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'constellations',
      title: 'Constellations & asterisms',
      subtitle: '88 regions tiling the sky, star patterns, and star-hopping with the Big Dipper and the seasonal triangles',
      images: [
        {
          src: 'ch01_night_sky/ch01_s009_1.jpg',
          alt: 'Photograph of Orion showing its bright stars of different colors, and a second view with Orion’s official constellation boundary and neighboring constellations',
          caption: 'Slide 9 — Fig 1-4: Orion as a star pattern (asterism, a) and as an official region with straight-line boundaries (b).'
        },
        {
          src: 'ch01_night_sky/ch01_s010_1.jpg',
          alt: 'Star chart: the Big Dipper’s pointer stars lead to Polaris at the end of the Little Dipper; the handle arcs to Arcturus in Boötes and on to Spica in Virgo; other stars point to Regulus in Leo',
          caption: 'Slide 10 — Fig 1-5: using the Big Dipper to find Polaris, Arcturus, Spica and Regulus.'
        }
      ],
      content: (
        <>
          <p>
            Ancient cultures connected bright stars into figures — a hunter, a bull, a scorpion. Those <em>patterns</em> are technically
            called <strong>asterisms</strong>. In modern astronomy a <strong>constellation</strong> is something different: an entire{' '}
            <em>region</em> of the sky, including every star, galaxy and nebula inside its borders. The whole celestial sphere is divided
            into <strong>88 constellations</strong> of different sizes and shapes that fit together like a quilt, with no gaps and no
            overlaps. Their boundaries are straight lines running along lines of constant right ascension or declination (the sky
            coordinates in the next block), so they meet at right angles.
          </p>
          <Table
            headers={['', 'Asterism', 'Constellation']}
            rows={[
              ['What it is', 'A recognizable pattern of bright stars', 'A whole region of the sky and everything in it'],
              ['How many', 'Any number (informal)', 'Exactly 88, covering the entire sky'],
              ['Example', 'The Big Dipper; the belt of Orion; the Winter Triangle', 'Ursa Major (contains the Big Dipper); Orion'],
              ['Does every star belong?', 'No', 'Yes — every star lies inside exactly one constellation']
            ]}
          />
          <p>
            Two facts trip students up. First, the stars in a constellation are usually <strong>not</strong> related to one another and
            are <strong>not</strong> at the same distance; some are a few dozen light-years away, others thousands. They only line up
            from our point of view. Second, constellations are not just history: astronomers still use them every day to name and locate
            things (the Orion Nebula, Alpha Centauri, the Perseid meteor shower), and the list of 88 is fixed — newly catalogued stars are
            simply assigned to whichever region they fall in.
          </p>
          <p>
            <strong>Orion</strong> (Fig 1-4) is the showpiece of the winter sky: from the northern hemisphere it rides high above the
            southern horizon from December through March. Look closely and you will notice star colors — reddish Betelgeuse at one
            shoulder, blue-white Rigel at the opposite knee. Color is a clue to temperature (Ch 4 and 12).
          </p>
          <p>
            <strong>Star-hopping.</strong> Well-known patterns make it easy to find fainter stars. In the northern sky the{' '}
            <strong>Big Dipper</strong> (an asterism of seven bright stars inside Ursa Major, the Great Bear) is the master key:
          </p>
          <ul className="list-disc ml-6 space-y-1">
            <li>
              The two <strong>pointer stars</strong> at the end of the Dipper’s bowl point to <strong>Polaris</strong>, the North Star, at
              the end of the Little Dipper’s handle (Ursa Minor).
            </li>
            <li>
              Follow the curve of the handle: “arc to <strong>Arcturus</strong>” (in Boötes), then “speed on to <strong>Spica</strong>” (in
              Virgo).
            </li>
            <li>The other side of the bowl points down toward <strong>Regulus</strong> in Leo.</li>
            <li>
              Because the sky turns around Polaris, the Dipper is right side up at some hours of the night and upside down at others, but
              the pointers always point to Polaris.
            </li>
          </ul>
          <Callout kind="warn" title="Polaris is NOT the brightest star in the sky">
            Polaris is only moderately bright — roughly the 50th brightest star. The brightest night-time star is Sirius (in Canis Major).
            Polaris matters because it sits almost exactly at the north celestial pole, so it barely moves while everything else circles
            around it, and it marks true north.
          </Callout>
          <AnchorImage
            src="ch01_night_sky/ch01_s011_1.jpg"
            alt="Star chart of the December evening southern sky showing the Winter Triangle of Betelgeuse in Orion, Procyon in Canis Minor and Sirius in Canis Major, plus Gemini, Auriga and Taurus"
            caption="Slide 11 — Fig 1-6: the Winter Triangle (Betelgeuse, Procyon, Sirius) in the December evening sky."
          />
          <AnchorImage
            src="ch01_night_sky/ch01_s012_1.jpg"
            alt="Star chart of the June evening eastern sky showing the Summer Triangle of Vega in Lyra, Deneb in Cygnus and Altair in Aquila, with Sagitta and Delphinus"
            caption="Slide 12 — Fig 1-7: the Summer Triangle (Vega, Deneb, Altair) in the June evening sky."
          />
          <Table
            headers={['Asterism', 'Stars (constellation)', 'When / where (N. hemisphere)']}
            rows={[
              ['Winter Triangle', 'Betelgeuse (Orion), Procyon (Canis Minor), Sirius (Canis Major)', 'December evenings, southern sky'],
              ['Summer Triangle', 'Vega (Lyra), Deneb (Cygnus), Altair (Aquila)', 'June evenings, eastern sky'],
              ['Big Dipper', 'Seven stars of Ursa Major', 'All year in the northern sky; points to Polaris']
            ]}
          />
          <Mnemonic title="88 constellations, no gaps" means="Exactly 88 constellations; they cover the entire sky like a quilt; every star is in one; star PATTERNS are asterisms.">
            Eighty-eight is two fat 8s — two pairs of boobs side by side — and like a good bra, they cover EVERYTHING: no gaps, no
            overlap, every single star is tucked into one of them. The stick-figure patterns (the Big Dipper, Orion’s belt) are just the
            asterisks… er, asterisms.
          </Mnemonic>
          <Mnemonic title="Seasonal triangles" means="Winter Triangle = Betelgeuse, Procyon, Sirius. Summer Triangle = Vega, Deneb, Altair.">
            Winter: <strong>B</strong>alls <strong>P</strong>ulled up, <strong>S</strong>hrinking (Betelgeuse, Procyon, Sirius — cold-weather
            shrinkage). Summer: <strong>V</strong>ery <strong>D</strong>amn <strong>A</strong>roused (Vega, Deneb, Altair — hot nights).
          </Mnemonic>
          <Mnemonic title="Big Dipper star-hop" means="Pointer stars → Polaris; handle: arc to Arcturus, speed on to Spica.">
            The Dipper’s two pointer stars are pointing at the North Star like a finger saying “that one, the boring one in the middle.”
            Then follow the handle’s curve: arc to Arcturus, then slam it into Spica.
          </Mnemonic>
          <ExamTip>
            Quiz 1 #6, #7 and #8 all hammered the modern definition: 88 non-overlapping regions covering the whole sky, and every star is in
            one. Wrong answers to watch for: “13 regions the planets move through” (that’s the zodiac), “patterns of stars” (asterisms),
            “stars at the same distance,” and “new constellations are still being added.” The test bank also asks how to find Polaris with
            the Big Dipper and whether Polaris is the brightest star (it isn’t).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'celestial-sphere',
      title: 'The celestial sphere & sky coordinates',
      subtitle: 'Celestial poles and equator, right ascension & declination, altitude & azimuth, the ecliptic and the zodiac',
      images: [
        {
          src: 'ch01_night_sky/ch01_s013_1.jpg',
          alt: 'Earth at the center of the celestial sphere, with the north and south celestial poles above Earth’s poles, the celestial equator above Earth’s equator, and right ascension and declination lines with a star’s coordinates marked',
          caption: 'Slide 13 — Fig 1-8a: the celestial sphere with its poles, equator, and the R.A./Dec. grid.'
        },
        {
          src: 'ch01_night_sky/ch01_s015_1.jpg',
          alt: 'Observer on a flat horizon: altitude measured up from the horizon toward the zenith, azimuth measured eastward from north along the horizon, locating the star Mizar at altitude 21 degrees, azimuth 57 degrees',
          caption: 'Slide 15 — Fig 1-8b: the local altitude–azimuth system (Mizar from Orono, Maine: altitude 21°, azimuth 57°).'
        }
      ],
      content: (
        <>
          <p>
            To map the sky, astronomers pretend that every star is stuck to the inside of a giant hollow ball, the{' '}
            <strong>celestial sphere</strong>, with Earth at its center. It isn’t real — stars are at wildly different distances — but
            since we can’t perceive those distances by eye, the sky really does <em>look</em> like a dome, and the model makes it easy to
            give every direction an address.
          </p>
          <ul className="list-disc ml-6 space-y-1">
            <li>
              The <strong>north celestial pole</strong> (NCP) is Earth’s rotation axis extended out into space, directly above Earth’s North
              Pole. Polaris sits very close to it. The <strong>south celestial pole</strong> is directly above the South Pole (no bright
              star marks it).
            </li>
            <li>
              The <strong>celestial equator</strong> is Earth’s equator projected onto the sky, halfway between the poles.
            </li>
            <li>
              Your <strong>horizon</strong> cuts the sphere in half. So at any instant you see <strong>half the celestial sphere</strong>:
              if about 6000 stars are visible to the eye over the whole sky, about 3000 are up at once.
            </li>
            <li>
              The <strong>zenith</strong> is the point directly over your head (altitude 90°). It is different for every observer.
            </li>
          </ul>
          <AnchorImage
            src="ch01_night_sky/ch01_s014_1.jpg"
            alt="Students gathered around a physical celestial sphere model with an instructor"
            caption="Slide 14 — a classroom celestial-sphere model: Earth sits at the center of a transparent globe of stars."
          />
          <p>
            <strong>Equatorial coordinates (R.A. and Dec.).</strong> These work exactly like latitude and longitude, painted onto the sky.
          </p>
          <Table
            headers={['Sky coordinate', 'Matches on Earth', 'Measures', 'Units / zero point']}
            rows={[
              [<strong key="d">Declination (Dec.)</strong>, 'Latitude', 'How far north or south of the celestial equator', 'Degrees: 0° at the celestial equator, +90° at the NCP, −90° at the SCP'],
              [<strong key="r">Right ascension (R.A.)</strong>, 'Longitude', 'Position east–west around the sky', 'Hours: 0h–24h measured eastward from the vernal equinox (24h = 360°, so 1h = 15°)']
            ]}
          />
          <p>
            The R.A./Dec. grid is fixed to the stars, not to the ground. As the sky turns overhead the whole grid turns with it, so a star
            keeps the same coordinates night after night (they drift only slowly because of precession, block 8). That is why catalogs
            list stars by R.A. and Dec., and why the grid can label <em>any</em> direction in the sky. Its zero point for right ascension is
            the <strong>vernal equinox</strong> among the stars — not the sky above Greenwich, England.
          </p>
          <p>
            <strong>Altitude and azimuth</strong> are a local, horizon-based system. <strong>Altitude</strong> is the angle up from the
            horizon (0° on the horizon, 90° at the zenith). <strong>Azimuth</strong> is the angle measured eastward from north along the
            horizon (north 0°, east 90°, south 180°, west 270°). These numbers are easy to use (“look 21° up, 57° around from north”) but
            they change minute by minute as Earth turns, and they are different for observers in different places.
          </p>
          <Table
            headers={['', 'R.A. & Dec.', 'Altitude & azimuth']}
            rows={[
              ['Attached to', 'The stars (celestial sphere)', 'Your horizon'],
              ['Changes during the night?', 'No (only slowly with precession)', 'Yes, constantly'],
              ['Same for everyone on Earth?', 'Yes', 'No — depends on where you stand'],
              ['Used for', 'Star catalogs, finding objects anywhere', 'Telling someone where to point right now']
            ]}
          />
          <AnchorImage
            src="ch01_night_sky/ch01_s016_1.jpg"
            alt="Two views of the ecliptic: the Sun’s apparent yearly path on the celestial sphere, and the plane of Earth’s orbit around the Sun with Earth’s axis tilted 23.5 degrees from perpendicular"
            caption="Slide 16 — Fig 1-9: the ecliptic as the Sun’s yearly path on the sky (a) and as the plane of Earth’s orbit (b)."
          />
          <p>
            <strong>The ecliptic</strong> is the Sun’s apparent annual path around the celestial sphere. As Earth orbits, we see the Sun
            in front of a slowly changing background of stars, moving about 1° per day eastward. The same circle is also the{' '}
            <strong>plane of Earth’s orbit</strong> — the two definitions describe the same plane. Because Earth’s axis is tilted 23½°, the
            ecliptic is tilted 23½° to the celestial equator. The Moon and planets always appear near the ecliptic too, because the solar
            system is flat.
          </p>
          <p>
            The constellations the Sun passes through along the ecliptic form the <strong>zodiac</strong>. Astronomically there are{' '}
            <strong>13</strong>, not 12 — the Sun spends late November to mid-December in Ophiuchus. The dates below (Table 1-1) don’t match
            horoscope dates because of precession (block 8).
          </p>
          <Table
            headers={['Constellation', 'Sun passes through']}
            rows={[
              ['Pisces', 'Mar 13 – Apr 20'], ['Aries', 'Apr 20 – May 13'], ['Taurus', 'May 13 – Jun 21'], ['Gemini', 'Jun 21 – Jul 20'],
              ['Cancer', 'Jul 20 – Aug 11'], ['Leo', 'Aug 11 – Sep 18'], ['Virgo', 'Sep 18 – Nov 1'], ['Libra', 'Nov 1 – Nov 22'],
              ['Scorpius', 'Nov 22 – Dec 1'], ['Ophiuchus', 'Dec 1 – Dec 19'], ['Sagittarius', 'Dec 19 – Jan 19'], ['Capricorn', 'Jan 19 – Feb 18'],
              ['Aquarius', 'Feb 18 – Mar 13']
            ]}
          />
          <Mnemonic title="Dec vs R.A." means="Declination ↔ latitude (north–south, degrees, 0° at celestial equator). Right ascension ↔ longitude (east–west, hours 0–24h, zero at the vernal equinox).">
            DEClination is the DICK-lination: it only cares how far UP (north) or DOWN (south) things are pointing — like LATitude, in
            degrees, maxing out at ±90°. Right Ascension is the reach-AROUND: it goes east–west all the way around, like LONGitude, timed in
            hours (0–24h), starting from the vernal equinox — not from some guy’s crotch in Greenwich.
          </Mnemonic>
          <Mnemonic title="Zenith" means="Zenith = directly overhead (altitude 90°), different for each observer; horizon = altitude 0°.">
            The zenith is straight up from YOUR head — like a boner, it points wherever you’re standing, so no two people share one.
          </Mnemonic>
          <ExamTip>
            Quiz 1 #9 (zenith = vertically above the observer), #10 (R.A. ↔ longitude), #11 (Dec. ↔ latitude) and #12 (the R.A./Dec. system
            can label any direction in the sky) all come from here. Watch for half-true choices like “zero R.A. is above Greenwich” and “the
            grid rotates with Earth.” The test bank also asks what the ecliptic is and what the zodiac is.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'sidereal-solar-day',
      title: 'Earthly cycles: sidereal vs solar day',
      subtitle: 'Rotation vs revolution, the 4-minute difference, and why the night sky changes through the year',
      images: [
        {
          src: 'ch01_night_sky/ch01_s020_1.jpg',
          alt: 'Earth shown on two successive days along its orbit: after one sidereal day it faces the same distant star, but it must turn about one more degree to face the Sun again, completing a solar day',
          caption: 'Slide 20 — Fig 1-10: the sidereal day (same star overhead) is about 4 minutes shorter than the solar day (Sun back overhead).'
        },
        {
          src: 'ch01_night_sky/ch01_s021_1.jpg',
          alt: 'Earth at two places on its orbit six months apart: at the autumnal equinox the Sun is in Virgo and Pisces is visible at night; six months later the Sun is in Pisces and Virgo is visible at night',
          caption: 'Slide 21 — Fig 1-11: why different constellations are visible at different times of the year.'
        }
      ],
      content: (
        <>
          <p>
            Three motions run Earth’s calendar, and each one explains a different set of sky phenomena (slide 18):
          </p>
          <Table
            headers={['Motion', 'Period', 'What it causes']}
            rows={[
              ['Earth spins on its axis (rotation)', '~1 day', 'Day and night; the apparent daily motion of the whole celestial sphere (Sun, Moon, stars rise and set)'],
              ['Earth orbits the Sun (revolution)', '1 year', 'The seasons, the year, shifting sunrise/sunset times and positions, and which constellations are up at night'],
              ['The Moon orbits Earth', '~1 month', 'Lunar phases, the tides, and eclipses']
            ]}
          />
          <p>
            <strong>Rotation</strong> is spinning around an axis through the object itself; <strong>revolution</strong> is moving around
            another object. Earth rotates about 365¼ times per revolution. Any cycle measured relative to the distant stars is a{' '}
            <strong>sidereal period</strong> (Latin <em>sidus</em> = star). Earth’s <strong>sidereal year</strong> is 365¼ days.
          </p>
          <p>
            <strong>Two kinds of day.</strong> Measured against the stars, Earth turns once every <strong>23 h 56 m 4 s</strong> — one{' '}
            <strong>sidereal day</strong>. Every star outside the solar system rises and sets on that cycle. But our clocks follow the Sun,
            and the <strong>solar day</strong> (noon to noon) is <strong>24 hours</strong>. Why the 4-minute difference? Earth orbits the Sun
            in the <em>same direction</em> that it spins. In one day it moves about 1° along its orbit (360° ÷ 365 days). So after one full
            360° turn, the Sun is not quite back overhead; Earth must rotate about 1° more. One degree of rotation takes 24 h ÷ 360 ={' '}
            <strong>4 minutes</strong>.
          </p>
          <Eq note="(on average; the exact solar day varies slightly during the year — see the equation of time, block 8)">
            solar day (24 h) = sidereal day (23 h 56 m) + ≈ 4 min
          </Eq>
          <p>
            <strong>Consequences.</strong> Because our clocks run on the Sun, each star rises about 4 minutes <em>earlier</em> every night.
            That adds up: 4 min × 30 days ≈ 2 hours earlier per month, and 24 hours (all the way around) in a year. So the constellations
            you see at, say, 9 p.m. slowly shift westward through the year. Figure 1-11 shows the big picture: whatever constellation the Sun
            is “in” is hidden in daylight, and you see the opposite side of the sky at night. At the autumnal equinox the Sun is in Virgo and
            Pisces is up at night; six months later it is the other way around. That’s why Orion is a winter constellation and the Summer
            Triangle a summer one.
          </p>
          <Worked
            title="Worked example — when will that star rise next month?"
            given="A star rises at 9:00 p.m. tonight."
            steps={[
              'Stars rise about 4 minutes earlier each day.',
              'In 30 days: 30 × 4 min = 120 min = 2 hours earlier.',
              'In 6 months it rises 12 hours earlier — in the morning, so it’s up in daylight and you can’t see it.'
            ]}
            answer="≈ 7:00 p.m. one month from now"
          />
          <Callout kind="warn" title="The solar day is ALWAYS the longer one">
            A sidereal day is shorter than a solar day all year long. The extra ~4 minutes come from Earth’s orbital motion, which never
            reverses. The same logic appears again with the Moon (synodic month longer than sidereal month) and with planets (Ch 2).
          </Callout>
          <Mnemonic title="Rotation vs revolution" means="Rotation = spin on your own axis (day). Revolution = orbit around another body (year).">
            ROTATION is a solo act — you spin yourself, no partner needed. REVOLUTION means going around somebody else; it takes two.
          </Mnemonic>
          <Mnemonic title="Sidereal vs solar day" means="Sidereal (stars) = 23 h 56 m 4 s; solar (Sun) = 24 h; the ~4-minute difference comes from Earth moving ~1° per day along its orbit.">
            The stars are a quickie — 23 hours 56 minutes and they’re done. The Sun is needy and demands 4 more minutes of foreplay (24 h),
            because Earth has slid about a degree along its orbit and has to turn a little farther to get back on target. Since the clock
            runs on the Sun, the stars show up 4 minutes earlier every night — 2 hours early by next month.
          </Mnemonic>
          <ExamTip>
            Quiz 1 #17 (rotation vs revolution), #19 (the Big Dipper returns to the same spot every 23 h 56 m) and #20 (the solar day is
            always longer) are this block. A favorite variant: “a star rises at 9 p.m. tonight — when will it rise in a month?” (about 7
            p.m.).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'diurnal-motion',
      title: 'Daily motion & circumpolar stars',
      subtitle: 'Why everything rises in the east and sets in the west, and how the view changes with latitude',
      images: [
        {
          src: 'ch01_night_sky/ch01_s022_1.jpg',
          alt: 'Long-exposure star trails: circular arcs around the south celestial pole from Australia, with no bright pole star, and arcs around bright Polaris in the northern hemisphere',
          caption: 'Slide 22 — Fig 1-12: circumpolar star trails around the south (a) and north (b) celestial poles.'
        },
        {
          src: 'ch01_night_sky/ch01_s024_1.jpg',
          alt: 'Observer at the North Pole sees stars moving in horizontal circles parallel to the horizon around the zenith',
          caption: 'Slide 24 — Fig 1-13: at the poles, stars move in horizontal circles and never rise or set.'
        }
      ],
      content: (
        <>
          <p>
            Each day the Sun, Moon, planets and stars seem to drift westward across the sky. This apparent daily motion is called{' '}
            <strong>diurnal motion</strong>, and it is caused entirely by <strong>Earth’s rotation</strong>. Earth spins from west to
            east, so everything fixed in space appears to slide the opposite way, from east to west — exactly the way trees seem to rush
            backward when you look out the window of a moving car. That is why we say “the Sun rises in the east and sets in the west” and why
            star-trail photos show arcs (Fig 1-12). The celestial sphere is not really spinning; we are.
          </p>
          <p>
            Some stars near a celestial pole never dip below the horizon; they trace full circles around the pole all night. Stars that never
            set as seen from a given place are called <strong>circumpolar</strong>. Which stars are circumpolar depends on your latitude: the
            higher your latitude, the higher the celestial pole sits in your sky and the bigger the circle of stars that never set. (Polaris’s
            altitude above your northern horizon is roughly equal to your latitude.)
          </p>
          <Table
            headers={['Where you stand', 'Where the celestial pole is', 'How the stars move', 'Circumpolar stars']}
            rows={[
              ['North or South Pole (90°)', 'At the zenith', 'Horizontal circles parallel to the horizon (left to right at the North Pole, right to left at the South Pole); nothing rises or sets', 'ALL visible stars — but you only ever see one half of the sky'],
              ['Equator (0°)', 'On the north and south horizons', 'Rise straight up in the east, set straight down in the west', 'None — but over a year you can see the entire sky'],
              ['Middle latitudes (e.g., Florida ~28° N)', 'Partway up the northern sky, at an altitude ≈ your latitude', 'Rise at a slant in the east, arc across the south, set at a slant in the west', 'Some, near the pole; the farther north you live, the more']
            ]}
          />
          <AnchorImage
            src="ch01_night_sky/ch01_s025_1.jpg"
            alt="Observer at the equator sees stars rise vertically from the eastern horizon and set vertically in the west"
            caption="Slide 25 — Fig 1-14: at the equator, stars rise straight up and set straight down."
          />
          <AnchorImage
            src="ch01_night_sky/ch01_s026_1.jpg"
            alt="Time-lapse photograph from a middle northern latitude showing star trails slanting down toward the horizon as stars set"
            caption="Slide 26 — Fig 1-15: at middle northern latitudes, stars rise and set at a slant set by your latitude."
          />
          <Callout kind="info" title="Why the south has no ‘Polaris’">
            In Fig 1-12a, aimed at the south celestial pole from Australia, the trails circle an empty spot: no bright star happens to lie
            near the south celestial pole. Southern navigators use the Southern Cross to find it instead.
          </Callout>
          <Mnemonic title="Which way the sky slides" means="Earth rotates west → east, so the sky appears to move east → west (rise east, set west).">
            Earth is grinding EASTWARD on its axis, so everything in the sky gets dragged the other way — the Sun, Moon and stars all come up
            in the East and go down in the West, like a ride where you’re the one doing all the moving.
          </Mnemonic>
          <ExamTip>
            The test bank asks why stars move across the sky each night (Earth’s rotation, not the stars moving) and what you would see from
            the equator or a pole (straight up-and-down vs horizontal circles). “Circumpolar” always means “never sets from this location.”
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'seasons',
      title: 'Tilt, solstices, equinoxes & the seasons',
      subtitle: 'The 23½° tilt, the four key dates, and why distance from the Sun barely matters',
      images: [
        {
          src: 'ch01_night_sky/ch01_s027_1.jpg',
          alt: 'Earth at four points around its orbit with its axis always tilted 23.5 degrees and pointing toward Polaris, so each hemisphere alternately leans toward and away from the Sun',
          caption: 'Slide 27 — Fig 1-16: the axis keeps the same 23½° tilt and direction all year.'
        },
        {
          src: 'ch01_night_sky/ch01_s028_1.jpg',
          alt: 'Celestial sphere showing the ecliptic tilted 23.5 degrees to the celestial equator, crossing it at the vernal and autumnal equinoxes, with the summer solstice at the northernmost point and the winter solstice at the southernmost',
          caption: 'Slide 28 — Fig 1-17: equinoxes are where the ecliptic crosses the celestial equator; solstices are its northernmost and southernmost points.'
        },
        {
          src: 'ch01_night_sky/ch01_s031_1.jpg',
          alt: 'Four panels showing the Sun’s daily path on the winter solstice, vernal equinox, summer solstice and autumnal equinox, with rising and setting points, noon height, and an oval of light that is most concentrated in summer',
          caption: 'Slide 31 — Fig 1-18: the Sun’s daily path and how concentrated its energy is on each key date (northern hemisphere).'
        }
      ],
      content: (
        <>
          <p>
            Earth’s rotation axis is tilted <strong>23½°</strong> from being perpendicular to the plane of its orbit (the ecliptic), and it
            keeps pointing the same direction in space — toward Polaris — all year long. So as Earth goes around the Sun, the northern
            hemisphere leans toward the Sun for half the year and away from it for the other half. That tilt, not distance, is the cause of
            the seasons.
          </p>
          <Figure caption="Same tilt, same direction, opposite sides of the orbit: each hemisphere takes its turn leaning sunward.">
            <SeasonsDiagram maxWidth={560} />
          </Figure>
          <p>
            <strong>Why leaning toward the Sun makes summer.</strong> Two effects work together (slide 35):
          </p>
          <ol className="list-decimal ml-6 space-y-1">
            <li>
              <strong>Height of the Sun.</strong> When the Sun is high in the sky, its rays hit the ground nearly straight on, so the same
              beam of energy is concentrated on a smaller area — more watts per square meter. A low winter Sun spreads the same beam over a
              larger area (the oval of light in Fig 1-18).
            </li>
            <li>
              <strong>Length of daylight.</strong> The higher the Sun climbs, the longer it stays up. More hours of sunlight means more total
              heating, and short nights mean less time to cool.
            </li>
          </ol>
          <p>
            <strong>The four key dates.</strong> Because of the tilt, the ecliptic is inclined 23½° to the celestial equator. The two
            crossing points are the <strong>equinoxes</strong>; the northernmost point of the ecliptic is the{' '}
            <strong>summer solstice</strong> and the southernmost is the <strong>winter solstice</strong>.
          </p>
          <Table
            headers={['Date (N. hemisphere)', 'Event', 'Sunrise / sunset', 'Noon Sun & daylight']}
            rows={[
              ['≈ March 20', <strong key="v">Vernal (spring) equinox</strong>, 'Due east / due west', 'Sun crosses the celestial equator heading NORTH; ~12 h day and 12 h night everywhere'],
              ['≈ June 21', <strong key="s">Summer solstice</strong>, 'Farthest NORTH of east / west', 'Highest noon Sun, longest day of the year'],
              ['≈ September 22', <strong key="a">Autumnal (fall) equinox</strong>, 'Due east / due west', 'Sun crosses the celestial equator heading SOUTH; ~12 h day and night'],
              ['≈ December 21–22', <strong key="w">Winter solstice</strong>, 'Farthest SOUTH of east / west', 'Lowest noon Sun, shortest day of the year']
            ]}
          />
          <p>
            These names are for the northern hemisphere. In the southern hemisphere, add six months: the June solstice is their{' '}
            <em>winter</em> solstice (shortest day), the December solstice their summer solstice, and March brings their autumn.
          </p>
          <Callout kind="warn" title="The #1 misconception: seasons are NOT caused by distance">
            Earth is <strong>closest</strong> to the Sun on about <strong>January 3</strong> — the dead of northern winter. The Earth–Sun
            distance changes by only about 5 million km (3 million miles), roughly 3%, which has only a minor effect. And if distance were the
            cause, both hemispheres would have summer at the same time; instead their seasons are opposite. (The small distance effect is
            softened further because the southern hemisphere, which faces the Sun at closest approach, is mostly ocean, and water heats up
            more slowly than land.)
          </Callout>
          <AnchorImage
            src="ch01_night_sky/ch01_s034_1.jpg"
            alt="Time-lapse of the Sun skimming along the horizon without setting, photographed at 69 degrees north latitude in Alaska"
            caption="Slide 34 — Fig 1-19: the midnight Sun at 69° N — the Sun stays up continuously from mid-May to the end of July."
          />
          <p>
            Near the solstices the tilt produces extremes at high latitude. North of the Arctic Circle (66½° N = 90° − 23½°) the summer Sun
            never sets for at least one day — the <strong>midnight Sun</strong> — and in winter it never rises. Only between the tropics
            (23½° N and S) can the noon Sun ever be directly overhead; from the continental U.S. it never reaches the zenith.
          </p>
          <Mnemonic title="It’s the TILT, dumbass" means="Seasons come from the 23½° tilt (Sun’s height + daylight hours), not from distance; Earth is closest to the Sun ~January 3.">
            Earth is closest to the Sun around January 3, when the North is freezing its balls off — so distance is NOT the reason. Summer
            is when your hemisphere leans in and the Sun goes high and stays up long: a long, hard day. Winter is the Sun staying low and
            finishing early — a sad, limp, eight-hour effort.
          </Mnemonic>
          <Mnemonic title="Solstice vs equinox" means="Solstice = Sun at its farthest north/south point (longest/shortest day, ~Jun 21 & Dec 21). Equinox = 'equal night', Sun on the celestial equator, rises due east (~Mar 20 & Sep 22).">
            SOL-STICE: the Sun sticks it out to the very extreme and holds it there (Latin: “sun stands still”) — longest or shortest day.
            EQUI-NOX: equal night — 12 hours each, everybody gets an equal turn, and the Sun comes up dead east like it’s supposed to. They
            all land around the 20th–22nd of March, June, September and December: a quarterly booty call.
          </Mnemonic>
          <ExamTip>
            Quiz 1 #18: seasons are caused by the tilt of the spin axis, NOT the changing distance. Variants: “When is Earth closest to the
            Sun?” (early January), “What would happen with zero tilt?” (no seasons), “On the summer solstice the Sun rises…” (farthest north
            of east), and southern-hemisphere date flips.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'time-precession',
      title: 'Timekeeping & precession',
      subtitle: 'The equation of time, time zones, and the slow 26,000-year wobble of Earth’s axis',
      images: [
        {
          src: 'ch01_night_sky/ch01_s041_1.jpg',
          alt: 'The Sun and Moon pull on Earth’s equatorial bulge, making the tilted axis sweep around in a cone; compared with a spinning gyroscope whose axis traces a circle',
          caption: 'Slide 41 — Fig 1-22a,b: the Sun’s and Moon’s pull on Earth’s equatorial bulge makes the axis precess like a gyroscope.'
        },
        {
          src: 'ch01_night_sky/ch01_s042_1.jpg',
          alt: 'Circle traced by the north celestial pole among the northern constellations over 26,000 years, passing near Polaris now, Vega around AD 14,000, and Thuban in ancient times',
          caption: 'Slide 42 — Fig 1-22c: the north celestial pole’s 26,000-year circle among the stars; Polaris is the pole star only for now.'
        }
      ],
      content: (
        <>
          <p>
            <strong>Clock time vs Sun time.</strong> The 24-hour solar day is an <em>average</em>. The real Sun reaches its highest point
            (“sundial noon”) up to about a quarter hour before or after clock noon, depending on the time of year. The graph of that
            difference is the <strong>equation of time</strong> (Fig 1-20). It happens because Earth moves faster along its orbit when it
            is closer to the Sun (January) and because of the 23½° tilt, so the extra turn Earth needs each day to catch up with the Sun is
            not exactly the same every day. Clocks smooth this out by using the average (mean) solar day.
          </p>
          <AnchorImage
            src="ch01_night_sky/ch01_s038_1.jpg"
            alt="Graph across the months of the year showing how many minutes the Sun is ahead of or behind clock time, swinging between about plus 16 and minus 14 minutes"
            caption="Slide 38 — Fig 1-20: the equation of time — sundial noon vs clock noon through the year."
          />
          <p>
            <strong>Time zones.</strong> If every town kept its own sundial time, clocks 50 km apart would disagree. Instead, Earth’s 360°
            is divided into <strong>24 time zones</strong>, ideally <strong>15° of longitude</strong> wide each (360° ÷ 24 h), with clocks
            in a zone set to the same time. Politics bends the borders, and a few zones are only a half hour wide.
          </p>
          <AnchorImage
            src="ch01_night_sky/ch01_s039_1.jpg"
            alt="World map divided into 24 time zones with irregular political boundaries and some half-hour zones"
            caption="Slide 39 — Fig 1-21: the world’s time zones."
          />
          <p>
            <strong>The year and the calendar.</strong> Earth’s sidereal year is about 365¼ days. A calendar must contain a whole number of
            days, so we use 365 and add a leap day every fourth year to soak up the extra quarter days.
          </p>
          <p>
            <strong>Precession.</strong> Earth is not a perfect sphere — its spin makes it bulge at the equator — and its axis is tilted. The
            gravitational pull of the <strong>Sun and the Moon</strong> on that <strong>equatorial bulge</strong> tries to “straighten”
            Earth up. A spinning object responds to such a twist not by tipping over but by having its axis swing slowly around in a circle,
            exactly like a spinning top or gyroscope whose axis traces a cone. This slow circular motion of Earth’s axis is{' '}
            <strong>precession</strong>. One full circle takes about <strong>26,000 years</strong>. The tilt stays about 23½°; only the
            direction it points changes.
          </p>
          <ul className="list-disc ml-6 space-y-1">
            <li>
              The north celestial pole slowly traces a circle among the northern constellations. Today it lies near Polaris, so Polaris is our
              pole star — but only temporarily. Around 5000 years ago the pole star was Thuban (in Draco); around AD 14,000 it will be bright
              Vega.
            </li>
            <li>
              The celestial equator wobbles along with the axis, so the points where it crosses the ecliptic — the equinoxes — slide slowly
              westward along the ecliptic. This is the <strong>precession of the equinoxes</strong>. It is why the Sun is now in Pisces (not
              Aries) at the vernal equinox, and why the zodiac dates in Table 1-1 are about a month off from horoscope dates set 2000 years
              ago.
            </li>
            <li>Because R.A. is measured from the vernal equinox, precession also slowly changes every star’s R.A. and Dec.</li>
          </ul>
          <Callout kind="warn" title="Slide typo: 2600 vs 26,000 years">
            Slide 40 says the pole points in different directions over “a 2600-year time period.” That is a typo: the full precession cycle is
            about <strong>26,000 years</strong>, as slide 42 and the textbook say. Pick 26,000 on the final.
          </Callout>
          <Mnemonic title="Precession" means="Precession: ~26,000-year circular wobble of Earth’s axis, caused by the Sun’s and Moon’s gravity on the equatorial bulge; Polaris is pole star only for now (Vega later).">
            Earth wobbles like a drunk spinning top because the Sun and Moon keep tugging on its beer gut (the equatorial bulge). One lap of
            the wobble takes 26,000 years — so Polaris is just the current hookup; in about 12,000 years Vega gets to be the North Star.
          </Mnemonic>
          <ExamTip>
            Expect “What causes precession?” (Sun and Moon pulling on the equatorial bulge), “How long is one cycle?” (~26,000 years), and
            “What is a consequence?” (the pole star changes; equinoxes drift along the zodiac). Time zones: 24 of them, 15° each.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'moon-phases',
      title: 'Phases of the Moon & the two months',
      subtitle: 'Why the Moon’s shape changes, when each phase rises, and sidereal vs synodic months',
      images: [
        {
          src: 'ch01_night_sky/ch01_s044_1.jpg',
          alt: 'View from above Earth’s North Pole: sunlight from the right always lights half of the Moon at eight positions around its orbit; insets show how each phase looks from Earth, from new through waxing crescent, first quarter, waxing gibbous, full, waning gibbous, third quarter and waning crescent, with times of day marked on Earth',
          caption: 'Slide 44 — Fig 1-23: the Sun always lights half the Moon; how much of that half faces us gives the phase.'
        },
        {
          src: 'ch01_night_sky/ch01_s049_1.jpg',
          alt: 'Earth and Moon at new Moon, then 27.3 days later with the Moon back at the same place among the stars but not yet new, then 29.5 days later at the next new Moon after Earth has moved along its orbit',
          caption: 'Slide 49 — Fig 1-25: sidereal month (27.3 d, relative to the stars) vs synodic month (29½ d, new Moon to new Moon).'
        }
      ],
      content: (
        <>
          <p>
            The Moon makes no light of its own; it shines by reflected sunlight. At every moment <strong>the Sun lights exactly half of
            the Moon</strong>. As the Moon orbits Earth (moving west to east — right to left — among the background stars, about 13° per
            day), its position relative to the Sun changes, and so does <strong>how much of its sunlit half faces Earth</strong>. That
            fraction is the <strong>lunar phase</strong>. The line dividing the Moon’s lit and dark parts is the <strong>terminator</strong>.
          </p>
          <Figure caption="The phase cycle as seen from the northern hemisphere, with approximate rising times. Each step is about 3¾ days and about 3 hours later rising.">
            <MoonPhaseStrip maxWidth={700} />
          </Figure>
          <p>
            <strong>Waxing</strong> means growing (lit part increasing, new → full); <strong>waning</strong> means shrinking (full → new).{' '}
            <strong>Crescent</strong> means less than half of the disk lit; <strong>gibbous</strong> means more than half. The{' '}
            <strong>quarter</strong> phases look like half-disks — they are called “quarters” because the Moon is a quarter (or three
            quarters) of the way through its cycle, and we see one quarter of the Moon’s whole surface lit.
          </p>
          <AnchorImage
            src="ch01_night_sky/ch01_s045_1.jpg"
            alt="Family Circus cartoon: a mother says “That’s a quarter moon” while her child offers to buy it with a quarter"
            caption="Slide 45 — “quarter Moon” is about the cycle, not a coin (and a quarter Moon looks HALF lit)."
          />
          <Table
            headers={['Phase', 'Moon’s position', 'Rises', 'Highest', 'Sets']}
            rows={[
              ['New', 'Between Earth and Sun (same direction as the Sun)', '~6 AM (sunrise)', '~noon', '~6 PM'],
              ['First quarter', '90° east of the Sun', '~noon', '~6 PM (sunset)', '~midnight'],
              ['Full', 'Opposite the Sun (Earth in between)', '~6 PM (sunset)', '~midnight', '~6 AM'],
              ['Third (last) quarter', '90° west of the Sun', '~midnight', '~6 AM (sunrise)', '~noon']
            ]}
          />
          <p>
            Because every phase except full Moon spends part of its time above the horizon in daylight, the Moon is visible in the daytime on
            most days (Fig 1-24). A full Moon is the only phase that is up all night long, rising at sunset and setting at sunrise. A new Moon
            is up only in the daytime, right next to the Sun, with its dark side toward us, so you can’t see it.
          </p>
          <AnchorImage
            src="ch01_night_sky/ch01_s046_1.jpg"
            alt="A gibbous Moon visible in a blue daytime sky above a building"
            caption="Slide 46 — Fig 1-24: the Moon is up during daylight hours almost every day; when depends on its phase."
          />
          <Callout kind="warn" title="Phases are NOT caused by Earth’s shadow">
            Earth’s shadow falls on the Moon only during a lunar eclipse, which can happen only at full Moon. Ordinary phases come from viewing
            angle. Also: the <strong>far side</strong> of the Moon (the side always facing away from Earth) is not the same as the{' '}
            <strong>dark side</strong> (whatever side the Sun isn’t lighting at the moment). At new Moon the far side is fully sunlit.
          </Callout>
          <p>
            <strong>Two kinds of month.</strong> The <strong>sidereal month</strong> is the time for the Moon to go once around Earth relative
            to the stars, a full 360°: about <strong>27.3 days</strong>. The <strong>synodic month</strong> (lunar month) is one full cycle of
            phases, new Moon to new Moon: about <strong>29½ days</strong>. It is about 2.2 days longer because during that month Earth has moved
            along its orbit around the Sun, so the Moon must travel <em>more</em> than 360° to get back into line with the Sun — the same
            catch-up idea as the solar day. Both months wobble a bit (the sidereal by up to 7 hours, the synodic by up to 12 hours) because the
            Sun’s gravity changes Earth’s and the Moon’s orbital speeds.
          </p>
          <Mnemonic title="D-O-C: watch the Moon get off" means="Northern hemisphere: waxing = lit on the RIGHT (D shape), full = O, waning = lit on the LEFT (C shape).">
            First it’s a D — lit on the right and getting bigger, like it’s getting excited (waxing). Then the big O: full Moon, the orgasm, up
            all night from sunset to sunrise. Then it goes C — Cold, Crashed, Cuddling — lit on the left and shrinking (waning). Crescent is a
            nip slip, less than half showing; gibbous is the big-boobed phase, more than half.
          </Mnemonic>
          <Mnemonic title="When the Moon is up" means="New rises ~6 AM; first quarter ~noon (high at sunset); full ~6 PM (up all night, high at midnight); third quarter ~midnight (high at dawn).">
            The new Moon is the clingy one glued to the Sun’s ass — rises and sets with it, invisible. First quarter rises at noon and is
            highest at happy hour (sunset). Full Moon is the all-nighter: shows up at sunset, peaks at midnight, does the walk of shame at
            sunrise. Third quarter rolls in at midnight and is still up at breakfast.
          </Mnemonic>
          <Mnemonic title="Sidereal vs synodic month" means="Sidereal month 27.3 d (stars); synodic month 29½ d (phases, relative to the Sun) — longer because Earth moves along its orbit.">
            SYnodic = Sun-odic: the phase cycle, about 29½ days — basically the length of a period (“menstrual” literally comes from the word
            for month). It’s longer than the 27.3-day sidereal (star) lap because the Moon has to chase the Sun’s moving ass an extra two days.
          </Mnemonic>
          <ExamTip>
            The past Ch 1 quiz didn’t include phase questions, but the test bank is full of them: the cause of phases (how much of the lit half
            faces us — not Earth’s shadow), phase order, what time a given phase rises, and why the synodic month (29½ d) is longer than the
            sidereal month (27.3 d).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'eclipses',
      title: 'Lunar & solar eclipses',
      subtitle: 'Umbra and penumbra, the 5° tilt, and the three types of each eclipse',
      images: [
        {
          src: 'ch01_night_sky/ch01_s051_1.jpg',
          alt: 'Moon’s orbit tilted to the ecliptic: eclipses occur only when new or full Moon falls near the line where the two planes cross; at other new and full Moons the shadows miss',
          caption: 'Slide 51 — Fig 1-26: eclipses happen only when new or full Moon falls near the ecliptic.'
        },
        {
          src: 'ch01_night_sky/ch01_s052_1.jpg',
          alt: 'Earth’s shadow with a dark central umbra and lighter penumbra; inset shows the Moon’s paths for penumbral, partial and total lunar eclipses',
          caption: 'Slide 52 — Fig 1-27a: lunar eclipses — the Moon’s path through Earth’s umbra and penumbra sets the type.'
        }
      ],
      content: (
        <>
          <p>
            Every object lit by the Sun casts a shadow with two parts. In the <strong>umbra</strong> the Sun is completely blocked; in the
            surrounding <strong>penumbra</strong> only part of the Sun is covered. An <strong>eclipse</strong> happens when one body passes
            into another’s shadow.
          </p>
          <Figure caption="Not to scale. Solar eclipse: the Moon is in the middle at new Moon. Lunar eclipse: Earth is in the middle at full Moon.">
            <EclipseDiagram maxWidth={580} />
          </Figure>
          <Table
            headers={['', 'Lunar eclipse', 'Solar eclipse']}
            rows={[
              ['What happens', 'The Moon moves through Earth’s shadow', 'The Moon’s shadow sweeps across Earth'],
              ['Line-up', 'Sun – Earth – Moon (Earth in the middle)', 'Sun – Moon – Earth (Moon in the middle)'],
              ['Moon phase', 'FULL Moon only', 'NEW Moon only'],
              ['Who can see it', 'Everyone on the night side of Earth', 'Only people in the shadow’s path (totality in a narrow strip)'],
              ['Types', 'Penumbral, partial, total', 'Partial, total, annular (and rare hybrid)'],
              ['Safe to watch?', 'Yes', 'Only with eye protection, except during totality']
            ]}
          />
          <p>
            <strong>Why not every month?</strong> The Moon’s orbit is tilted about <strong>5°</strong> to the ecliptic. At most new and full
            Moons the Moon passes a little above or below the Sun–Earth line, and the shadows miss. An eclipse happens only when a new or full
            Moon occurs while the Moon is crossing the plane of the ecliptic — near the <strong>line of nodes</strong>, where the two orbital
            planes intersect. This lines up twice a year in “eclipse seasons,” giving <strong>at least 4 and at most 7</strong> eclipses (solar
            plus lunar) per year.
          </p>
          <p>
            <strong>Lunar eclipses.</strong> If the Moon passes only through Earth’s penumbra, it dims so slightly that most people don’t
            notice — a <strong>penumbral eclipse</strong>. If part of it enters the umbra, a dark bite appears — a <strong>partial
            eclipse</strong>. If the whole Moon enters the umbra, it is a <strong>total eclipse</strong>, and the Moon typically turns a
            coppery red, because Earth’s atmosphere bends some sunlight into the shadow and mostly red light gets through (the same reason
            sunsets are red). Totality can last over an hour (Table 1-2).
          </p>
          <AnchorImage
            src="ch01_night_sky/ch01_s053_1.jpg"
            alt="Sequence of nine photos of the January 2000 total lunar eclipse, with the Moon turning reddish during totality"
            caption="Slide 53 — Fig 1-27b: a total lunar eclipse over about 3 hours — the totally eclipsed Moon looks reddish."
          />
          <p>
            <strong>Solar eclipses.</strong> The Moon’s shadow is much smaller than Earth’s, so a solar eclipse is local. Where the tip of the
            Moon’s umbra touches Earth, the Moon completely covers the Sun: a <strong>total solar eclipse</strong>. The umbra’s track across
            Earth is the <strong>eclipse path</strong>, typically only a hundred or so km wide and moving generally eastward. During totality
            (a few minutes at most) the sky darkens and the Sun’s faint outer atmosphere, the <strong>solar corona</strong>, becomes visible.
            Over the much wider region covered only by the penumbra, people see a <strong>partial eclipse</strong>.
          </p>
          <AnchorImage
            src="ch01_night_sky/ch01_s057_1.jpg"
            alt="Diagram of the Moon’s umbra touching Earth along a narrow eclipse path surrounded by the penumbra, with a photo from the Mir space station showing the Moon’s dark shadow on Earth in 1999"
            caption="Slide 57 — Fig 1-28: the tip of the umbra traces the eclipse path; the penumbra gives a partial eclipse."
          />
          <AnchorImage
            src="ch01_night_sky/ch01_s058_1.jpg"
            alt="The pearly white solar corona surrounding the black disk of the Moon during the August 21, 2017 total solar eclipse"
            caption="Slide 58 — Fig 1-29: totality on August 21, 2017 — the corona is visible only when the Sun’s disk is completely covered."
          />
          <p>
            The Moon’s orbit is an oval, so its distance and angular size change. If a solar eclipse happens when the Moon is relatively far
            from Earth, the Moon looks slightly too small to cover the Sun: the umbra doesn’t reach Earth, and a bright ring (annulus) of
            sunlight surrounds the Moon. That is an <strong>annular eclipse</strong> — no corona, and it is never safe to look.
          </p>
          <AnchorImage
            src="ch01_night_sky/ch01_s059_1.jpg"
            alt="Composite of five exposures at sunrise in Costa Rica in 1974 showing an annular eclipse, with a ring of sunlight around the Moon at mid-eclipse"
            caption="Slide 59 — Fig 1-30: an annular eclipse — the Moon is too far away (too small) to cover the whole Sun."
          />
          <AnchorImage
            src="ch01_night_sky/ch01_s061_1.jpg"
            alt="World map of the narrow paths of total and annular solar eclipses from 2001 to 2020"
            caption="Slide 61 — Fig 1-31: eclipse paths 2001–2020 — narrow tracks that move generally eastward."
          />
          <Table
            headers={['Eclipse type', 'What’s happening']}
            rows={[
              ['Penumbral lunar', 'Moon passes only through Earth’s penumbra; barely noticeable dimming'],
              ['Partial lunar', 'Part of the Moon enters Earth’s umbra'],
              ['Total lunar', 'Entire Moon inside Earth’s umbra; reddish Moon'],
              ['Partial solar', 'Observer is in the Moon’s penumbra; Sun partly covered'],
              ['Total solar', 'Moon’s umbra reaches Earth; Sun fully covered; corona visible along the narrow eclipse path'],
              ['Annular solar', 'Moon too far from Earth to cover the Sun; umbra falls short; ring of sunlight']
            ]}
          />
          <Mnemonic title="Who’s in the middle" means="Lunar = Sun–Earth–Moon at FULL Moon. Solar = Sun–Moon–Earth at NEW Moon.">
            LUNAR: Earth gets in the middle and cockblocks the Moon — only possible when the Moon is FULL (opposite the Sun). SOLAR: the Moon
            gets in the middle and photobombs the Sun — only at NEW Moon. And the Moon’s orbit is tilted 5°, so most months it misses —
            usually it’s too high or too low to block anything.
          </Mnemonic>
          <Mnemonic title="Umbra vs penumbra" means="Umbra = full shadow (total eclipse); penumbra = partial shadow (partial or penumbral eclipse).">
            The PENumbra only gets the tip in — partial. The umbra is balls-deep — total darkness, total eclipse.
          </Mnemonic>
          <Mnemonic title="Annular = ring" means="Annular eclipse: Moon near its farthest, looks too small, leaves a ring of sunlight; umbra doesn’t reach Earth.">
            Annular and anus come from the same Latin word for “ring” — no joke. The Moon is too far away to plug the Sun completely, so you’re
            left staring at a blazing ring of fire.
          </Mnemonic>
          <ExamTip>
            Test-bank favorites: why there isn’t an eclipse every month (the 5° tilt), which phase goes with which eclipse (lunar = full,
            solar = new), what causes an annular eclipse (Moon too far), and where you must be to see totality (inside the Moon’s umbra).
          </ExamTip>
        </>
      )
    }
  ],
  keyReview: {
    highYield: [
      <>A modern <strong>constellation</strong> is one of <strong>88 regions</strong> that together cover the entire sky; every star lies in exactly one. A star <em>pattern</em> (Big Dipper) is an <strong>asterism</strong>.</>,
      <><strong>Declination ↔ latitude</strong> (degrees N/S of the celestial equator); <strong>right ascension ↔ longitude</strong> (hours, eastward from the vernal equinox). The grid is fixed to the stars and labels any direction.</>,
      <>The <strong>zenith</strong> is straight overhead (altitude 90°). Altitude/azimuth are local and change through the night.</>,
      <>At any instant you see <strong>half the celestial sphere</strong> — about 3000 of the ~6000 naked-eye stars.</>,
      <>Powers of ten: multiply → <strong>add</strong> exponents; divide → <strong>subtract</strong>. 1° = 60′ = 3600″; arc minutes and arc seconds are <strong>angles</strong>.</>,
      <><strong>Rotation</strong> (spin on axis) causes day/night and diurnal motion; <strong>revolution</strong> (orbit) causes the year, the seasons and the changing night sky.</>,
      <><strong>Sidereal day 23 h 56 m</strong> &lt; <strong>solar day 24 h</strong>: Earth moves ~1° along its orbit each day and must turn ~4 min extra. Stars rise 4 min earlier each night.</>,
      <><strong>Seasons come from the 23½° tilt</strong> (Sun’s height + day length), NOT distance. Earth is closest to the Sun about <strong>January 3</strong>.</>,
      <>Equinoxes (~Mar 20, ~Sep 22): Sun on the celestial equator, rises due east. Solstices (~Jun 21, ~Dec 21): Sun farthest north/south; longest/shortest day. Southern hemisphere: add 6 months.</>,
      <>The <strong>ecliptic</strong> is the Sun’s yearly path on the sky (= the plane of Earth’s orbit); the 13 constellations along it form the <strong>zodiac</strong>.</>,
      <><strong>Precession</strong>: a ~26,000-year wobble of Earth’s axis caused by the Sun’s and Moon’s pull on the equatorial bulge; Polaris (not the brightest star) is the pole star only for now.</>,
      <><strong>Phases</strong> = how much of the Moon’s always-half-lit face points at us (not Earth’s shadow). Full Moon rises at sunset; first quarter at noon; third quarter at midnight.</>,
      <><strong>Synodic month 29½ d</strong> (phases) is longer than the <strong>sidereal month 27.3 d</strong> because Earth moves along its orbit.</>,
      <><strong>Lunar eclipse</strong> = full Moon, Earth in the middle; <strong>solar eclipse</strong> = new Moon, Moon in the middle. No eclipse every month because the Moon’s orbit is tilted <strong>5°</strong>.</>,
      <><strong>Annular eclipse</strong>: Moon too far to cover the Sun (ring of light). <strong>Total solar</strong>: umbra reaches Earth; corona visible.</>
    ],
    vocab: [
      { term: 'Scientific notation', def: 'A number written as (1 to 10) × a power of ten, e.g. 1.496 × 10⁸ km.', tag: 'math', tagColor: 'violet' },
      { term: 'Degree, arc minute, arc second', def: 'Angle units: circle = 360°, right angle = 90°; 1° = 60′, 1′ = 60″ (1″ = 1/3600°). Not units of time.', tag: 'math', tagColor: 'violet' },
      { term: 'Angular diameter (angular size)', def: 'The angle an object spans on the sky; Sun and Moon ≈ ½°.' },
      { term: 'Asteroid / comet / meteoroid', def: 'Rocky-metallic debris / rocky-icy debris that grows tails near the Sun / small rock or metal chunk in space.' },
      { term: 'Gravitation (gravity)', def: 'Attraction between all masses; holds moons, planets, stars and galaxies in their orbits.' },
      { term: 'Asterism', def: 'A recognizable pattern of bright stars (Big Dipper, Winter Triangle).', tag: 'core', tagColor: 'sky' },
      { term: 'Constellation', def: 'One of 88 official regions of the sky; together they cover the whole sky.', tag: 'core', tagColor: 'sky' },
      { term: 'Celestial sphere', def: 'Imaginary hollow sphere of the sky centered on Earth, used for mapping.' },
      { term: 'North / south celestial pole', def: 'Earth’s rotation axis extended onto the sky, directly above Earth’s North / South Pole.' },
      { term: 'Celestial equator', def: 'Earth’s equator projected onto the celestial sphere.' },
      { term: 'Declination (Dec.)', def: 'Sky coordinate like latitude: degrees north (+) or south (−) of the celestial equator.', tag: 'core', tagColor: 'sky' },
      { term: 'Right ascension (R.A.)', def: 'Sky coordinate like longitude: hours (0–24h) measured eastward from the vernal equinox.', tag: 'core', tagColor: 'sky' },
      { term: 'Zenith', def: 'The point directly overhead an observer (altitude 90°).' },
      { term: 'Altitude / azimuth', def: 'Local coordinates: angle up from the horizon / angle eastward from north along the horizon.' },
      { term: 'Ecliptic', def: 'The Sun’s apparent yearly path on the celestial sphere; also the plane of Earth’s orbit.' },
      { term: 'Zodiac', def: 'The 13 constellations along the ecliptic that the Sun passes through during the year.' },
      { term: 'Rotation / revolution', def: 'Spinning about an axis through the object / moving around another object.' },
      { term: 'Diurnal motion', def: 'Apparent daily east-to-west motion of the sky, caused by Earth’s rotation.' },
      { term: 'Circumpolar star', def: 'A star that never sets as seen from a given latitude.' },
      { term: 'Sidereal period', def: 'Length of a cycle measured relative to the stars (sidereal day 23 h 56 m 4 s; sidereal year 365¼ d).', tag: 'time', tagColor: 'amber' },
      { term: 'Solar day', def: 'Time from one noon to the next (24 h average); ~4 min longer than the sidereal day.', tag: 'time', tagColor: 'amber' },
      { term: 'Equinox (vernal / autumnal)', def: 'Where the ecliptic crosses the celestial equator; ~Mar 20 (Sun heading north) and ~Sep 22 (heading south).', tag: 'seasons', tagColor: 'green' },
      { term: 'Solstice (summer / winter)', def: 'Northernmost (~Jun 21) / southernmost (~Dec 21) point of the Sun on the ecliptic.', tag: 'seasons', tagColor: 'green' },
      { term: 'Time zone', def: 'One of 24 longitude bands (ideally 15° wide) sharing the same clock time.' },
      { term: 'Precession', def: 'Slow ~26,000-year circular motion of Earth’s rotation axis.' },
      { term: 'Precession of the equinoxes', def: 'Westward drift of the equinoxes along the ecliptic caused by precession.' },
      { term: 'Lunar phase', def: 'The amount of the Moon’s sunlit half that faces Earth.', tag: 'Moon', tagColor: 'blue' },
      { term: 'Terminator', def: 'The line between the lit and dark parts of the Moon (or a planet).', tag: 'Moon', tagColor: 'blue' },
      { term: 'Sidereal month', def: 'One lunar orbit relative to the stars: ~27.3 days.', tag: 'Moon', tagColor: 'blue' },
      { term: 'Synodic (lunar) month', def: 'One full cycle of phases (new to new): ~29½ days.', tag: 'Moon', tagColor: 'blue' },
      { term: 'Umbra / penumbra', def: 'Central part of a shadow where the light source is fully blocked / outer part where it is partly blocked.', tag: 'eclipse', tagColor: 'red' },
      { term: 'Lunar / solar eclipse', def: 'Moon passes through Earth’s shadow at full Moon (penumbral, partial, total) / Moon’s shadow falls on Earth at new Moon (partial, total, annular).', tag: 'eclipse', tagColor: 'red' },
      { term: 'Annular eclipse', def: 'Solar eclipse with the Moon too far away to cover the Sun; a ring of sunlight remains.', tag: 'eclipse', tagColor: 'red' },
      { term: 'Eclipse path / line of nodes', def: 'Track of the Moon’s umbra across Earth / line where the Moon’s orbital plane crosses the ecliptic.', tag: 'eclipse', tagColor: 'red' },
      { term: 'Solar corona', def: 'The Sun’s hot, faint outer atmosphere, visible during a total solar eclipse.' }
    ],
    laws: [
      { name: 'Range of sizes', desc: 'Parts of atoms ≈ 10⁻¹⁵ m → observable universe ≈ 10²⁶ m' },
      { name: 'Earth–Sun distance (1 au)', desc: '149,600,000 km = 1.496 × 10⁸ km' },
      { name: 'Angle ladder', desc: 'Circle 360°, semicircle 180°, right angle 90°; 1° = 60′ = 3600″; Sun & Moon ≈ ½° across' },
      { name: 'Constellations', desc: '88 total, covering the whole sky; 13 in the zodiac (incl. Ophiuchus)' },
      { name: 'Right ascension units', desc: '24h = 360°, so 1h of R.A. = 15°; zero at the vernal equinox' },
      { name: 'Earth’s tilt', desc: '23½° from perpendicular to the ecliptic; ecliptic tilted 23½° to the celestial equator' },
      { name: 'Day lengths', desc: 'Sidereal day = 23 h 56 m 4 s; solar day = 24 h; stars rise ~4 min earlier each night (~2 h per month)' },
      { name: 'Year', desc: 'Sidereal year ≈ 365¼ days → leap day every 4 years' },
      { name: 'Key dates (N. hemisphere)', desc: 'Vernal equinox ~Mar 20 · summer solstice ~Jun 21 · autumnal equinox ~Sep 22 · winter solstice ~Dec 21–22 (S. hemisphere: +6 months)' },
      { name: 'Perihelion', desc: 'Earth closest to the Sun ~January 3; distance varies only ~5 million km (~3%)' },
      { name: 'Time zones', desc: '24 zones, ideally 15° of longitude each; equation of time up to ~±15 min' },
      { name: 'Precession', desc: '~26,000-year cycle (slide 40’s “2600” is a typo); caused by Sun + Moon on the equatorial bulge' },
      { name: 'Months', desc: 'Sidereal month ≈ 27.3 d; synodic month ≈ 29½ d (≈ 2.2 d longer)' },
      { name: 'Eclipses', desc: 'Moon’s orbit tilted 5° to the ecliptic; 4 to 7 eclipses (solar + lunar) per year' }
    ],
    methods: [
      { name: 'R.A./Dec. vs altitude/azimuth', expand: 'fixed to the stars vs fixed to your horizon', desc: 'R.A./Dec. are the same for everyone and don’t change through the night (use for catalogs). Altitude/azimuth depend on where you are and change minute by minute (use for “point here now”).' },
      { name: 'Constellation vs asterism', expand: 'region vs pattern', desc: 'Constellation = one of 88 sky regions, everything inside belongs. Asterism = a star pattern (Big Dipper, Orion’s belt, Winter Triangle), often within one constellation.' },
      { name: 'Sidereal vs solar (days and months)', expand: 'stars vs Sun', desc: 'Sidereal is measured against the stars and is always SHORTER (23 h 56 m; 27.3 d). Solar/synodic is measured against the Sun and is longer (24 h; 29½ d) because Earth moves along its orbit in the same direction.' },
      { name: 'Scientific notation recipe', expand: 'count places, add or subtract exponents', desc: 'Writing: move the decimal after the first digit; exponent = places moved (positive for big numbers). Multiplying: add exponents. Dividing: top minus bottom. Check the size makes sense.' },
      { name: 'Star motion by latitude', expand: 'pole · equator · mid-latitude', desc: 'Pole: horizontal circles, all stars circumpolar, only half the sky ever. Equator: straight up/down, no circumpolar stars, whole sky over a year. Mid-latitude: slanted rising/setting, some circumpolar stars near the pole.' },
      { name: 'Why the seasons happen', expand: 'tilt → Sun height + day length', desc: 'Hemisphere tilted toward the Sun gets a higher Sun (concentrated energy) and longer days → summer. Distance is a minor effect (closest in January). Opposite hemispheres have opposite seasons.' },
      { name: 'Phase → rising time', expand: 'each phase step ≈ 3 h later', desc: 'New ~6 AM, waxing crescent ~9 AM, first quarter ~noon, waxing gibbous ~3 PM, full ~6 PM, waning gibbous ~9 PM, third quarter ~midnight, waning crescent ~3 AM. Highest point is ~6 h after rising.' },
      { name: 'Lunar vs solar eclipse', expand: 'who is in the middle', desc: 'Lunar: Sun–Earth–Moon, full Moon, seen from the whole night side, safe to watch, can be reddish. Solar: Sun–Moon–Earth, new Moon, only in the shadow path, total/partial/annular.' },
      { name: 'Far side vs dark side', expand: 'geometry vs lighting', desc: 'Far side = hemisphere that always faces away from Earth. Dark side = hemisphere not lit by the Sun right now. At new Moon, the far side is fully lit.' },
      { name: 'Finding Polaris', expand: 'Big Dipper pointers', desc: 'Follow the two stars at the end of the Big Dipper’s bowl about 5 times their separation to Polaris, at the end of the Little Dipper’s handle. Its altitude ≈ your latitude.' }
    ],
    mnemonics: [
      { name: 'Exponents in bed', mnemonic: 'When powers of ten get it on (multiply), exponents ADD; when they break up (divide), SUBTRACT, top minus bottom; only a power of a power gets to multiply.', means: '10² × 10⁵ = 10⁷; 10⁸ / 10⁹ = 10⁻¹; (10³)² = 10⁶.' },
      { name: '88 constellations', mnemonic: 'Two fat 8s — two pairs of boobs — and like a good bra they cover everything: no gaps, no overlap, every star tucked in one.', means: '88 regions tile the whole sky; every star is in a constellation; patterns are asterisms.' },
      { name: 'Seasonal triangles', mnemonic: 'Winter: Balls Pulled up, Shrinking. Summer: Very Damn Aroused.', means: 'Winter Triangle = Betelgeuse, Procyon, Sirius. Summer Triangle = Vega, Deneb, Altair.' },
      { name: 'Dec vs R.A.', mnemonic: 'DEClination is the DICK-lination — only cares how far up or down it points, like latitude. Right Ascension is the reach-around — east–west like longitude, in hours, starting at the vernal equinox.', means: 'Dec ↔ latitude (degrees); R.A. ↔ longitude (hours from the vernal equinox).' },
      { name: 'Sidereal vs solar day', mnemonic: 'The stars are a 23-h-56-m quickie; the Sun demands 4 more minutes of foreplay because Earth slid a degree along its orbit.', means: 'Sidereal day 23 h 56 m; solar day 24 h; stars rise 4 min earlier nightly.' },
      { name: 'Rotation vs revolution', mnemonic: 'Rotation is a solo act (spin on your own axis); revolution takes a partner (go around someone else).', means: 'Rotation → day; revolution → year.' },
      { name: 'It’s the TILT, dumbass', mnemonic: 'Earth is closest to the Sun ~Jan 3 while the North freezes its balls off. Summer = Sun high and staying up long; winter = low, short, limp.', means: 'Seasons from 23½° tilt (Sun height + day length), not distance.' },
      { name: 'Solstice vs equinox', mnemonic: 'Sol-STICE: the Sun sticks out to the extreme and holds it. Equi-NOX: equal night, everyone gets an equal 12-hour turn. Quarterly booty call around the 21st of Mar/Jun/Sep/Dec.', means: 'Solstices ~Jun 21 & Dec 21 (longest/shortest day); equinoxes ~Mar 20 & Sep 22 (Sun rises due east).' },
      { name: 'Precession', mnemonic: 'Earth wobbles like a drunk spinning top because the Sun and Moon keep tugging on its beer gut — 26,000 years per lap; Polaris is just the current hookup, Vega is next.', means: '~26,000-yr axis wobble from Sun + Moon pulling on the equatorial bulge; pole star changes.' },
      { name: 'D-O-C', mnemonic: 'D (lit right, getting excited, waxing) → O (full, the big O, up all night) → C (Cold, Crashed, Cuddling — lit left, waning). Crescent = nip slip (under half); gibbous = big-boobed (over half).', means: 'Waxing lit on the right, waning lit on the left (N. hemisphere); crescent < half, gibbous > half.' },
      { name: 'Who’s in the middle', mnemonic: 'Lunar: Earth cockblocks the Moon (full Moon). Solar: the Moon photobombs the Sun (new Moon). The 5° tilt means it usually misses.', means: 'Lunar = S–E–M at full; solar = S–M–E at new; eclipses need the Moon near the ecliptic.' },
      { name: 'Annular = ring', mnemonic: 'Annular and anus share the Latin word for “ring”: the Moon is too far away to plug the Sun, leaving a ring of fire.', means: 'Annular eclipse = Moon near its farthest, too small to cover the Sun.' }
    ],
    diagrams: [
      { title: 'Moon phases in order', visual: <MoonPhaseStrip maxWidth={640} />, caption: 'Waxing = lit on the right; full Moon rises at sunset; each step ≈ 3 h later rising.' },
      { title: 'Seasons from tilt', visual: <SeasonsDiagram maxWidth={520} />, caption: 'The axis points the same way all year; the hemisphere leaning sunward has summer.' },
      { title: 'Eclipse line-ups', visual: <EclipseDiagram maxWidth={540} />, caption: 'Solar = Moon in the middle (new); lunar = Earth in the middle (full).' }
    ]
  },
  questions: [
    // ===================== Past quiz questions (Quiz 1) =====================
    {
      source: 'Quiz 1 #1',
      type: 'mcq',
      q: 'Which one of these is not a recent astronomical discovery?',
      choices: [
        'the discovery of life on other planets',
        'the discovery of planets around other stars',
        "sending a spacecraft through Saturn's rings",
        'landing a spacecraft on an asteroid'
      ],
      correct: 0,
      difficulty: 'E',
      explanation:
        'No life has ever been found beyond Earth. Astronomers are searching (Mars, icy moons like Europa, the atmospheres of exoplanets — Ch 20), but there is no confirmed detection, so this is the one item that is NOT a discovery.\n• "the discovery of planets around other stars" — real: thousands of exoplanets have been found since the 1990s.\n• "sending a spacecraft through Saturn’s rings" — real: Cassini crossed Saturn’s ring plane and in 2017 dove between the rings and the planet.\n• "landing a spacecraft on an asteroid" — real: NEAR Shoemaker touched down on asteroid Eros in 2001, and later missions sampled other asteroids.',
      takeaway: 'Any answer choice claiming that life (or an alien signal) has been found beyond Earth is false — it remains an open question, not a discovery.'
    },
    {
      source: 'Quiz 1 #2',
      type: 'mcq',
      q: 'The average distance from Earth to the Sun, 149,600,000 km, can be written in shorthand notation as',
      choices: ['1.496 × 10⁸ km.', '1.496 × 10⁶ km.', '1.496 × 10⁹ km.', '1.496 × 10⁷ km.'],
      correct: 0,
      difficulty: 'E',
      explanation:
        'Move the decimal point until only one non-zero digit is in front of it: 149,600,000 → 1.49600000. It moved 8 places to the left, so the exponent is +8: 1.496 × 10⁸ km (this distance is 1 astronomical unit).\n• "1.496 × 10⁶ km" — only 6 places: 1,496,000 km, 100 times too small.\n• "1.496 × 10⁹ km" — 9 places: 1,496,000,000 km, 10 times too big.\n• "1.496 × 10⁷ km" — 7 places: 14,960,000 km, 10 times too small.',
      takeaway: 'The exponent equals the number of places the decimal point moves — left for big numbers (positive exponent), right for numbers smaller than 1 (negative). Shortcut: count the digits after the first one.'
    },
    {
      source: 'Quiz 1 #3',
      type: 'mcq',
      q: '10² × 10⁵ =',
      choices: ['1,000,000', '1,000,000,000', '10,000,000', '10,000'],
      correct: 2,
      difficulty: 'E',
      explanation:
        'Multiplying powers of ten means ADDING the exponents: 10² × 10⁵ = 10²⁺⁵ = 10⁷ = 10,000,000 (a 1 followed by seven zeros). Check: 100 × 100,000 = 10,000,000.\n• "1,000,000" — that is 10⁶, one zero short.\n• "1,000,000,000" — that is 10⁹, two zeros too many.\n• "10,000" — that is 10⁴; no correct rule gives it.',
      takeaway: 'Multiply powers of ten → add the exponents; divide → subtract them. Then 10ⁿ is a 1 followed by n zeros.'
    },
    {
      source: 'Quiz 1 #4',
      type: 'mcq',
      q: '10⁸ / 10⁹ =',
      choices: ['10¹', '10¹⁷', '10⁷²', '10⁻¹'],
      correct: 3,
      difficulty: 'E',
      explanation:
        'Dividing powers of ten means SUBTRACTING the exponents, top minus bottom: 10⁸ / 10⁹ = 10⁸⁻⁹ = 10⁻¹ = 0.1. Sanity check: 100 million ÷ 1 billion is less than 1, so the exponent has to be negative.\n• "10¹" — subtracted in the wrong order (9 − 8); that would be 10⁹ / 10⁸.\n• "10¹⁷" — added the exponents, which is the rule for multiplying.\n• "10⁷²" — multiplied the exponents (8 × 9), the rule for a power of a power such as (10⁸)⁹.',
      takeaway: '10ᵃ / 10ᵇ = 10ᵃ⁻ᵇ, always top minus bottom. If the bottom number is bigger, the answer is less than 1 and its exponent is negative.'
    },
    {
      source: 'Quiz 1 #5',
      type: 'mcq',
      q: 'If there are about 6000 stars in the entire sky that can be seen by the unaided human eye, about how many stars would be seen at a particular instant on a given dark night from a single location with an uninterrupted distant horizon?',
      choices: [
        '3000',
        '6000, of course',
        'only a small fraction of the 6000, say 1000, because the rest are hidden by Earth',
        "It depends on the observer's latitude; observers at the poles will see 6000, while equatorial observers will see only one-half of this number, or 3000."
      ],
      correct: 0,
      difficulty: 'M',
      explanation:
        'Your horizon cuts the celestial sphere exactly in half: one half is overhead, the other is blocked by the solid Earth under your feet. With the ~6000 naked-eye stars spread roughly evenly over the sky, about half — 3000 — are above the horizon at any moment.\n• "6000, of course" — forgets that Earth hides the half of the sky below your horizon.\n• "only a small fraction … say 1000" — Earth blocks half the sky, not five-sixths of it.\n• "It depends on the observer’s latitude…" — latitude decides WHICH half you see and how much of the sky you can see over a whole year (an observer at a pole never sees the other hemisphere’s stars at all), but at any one instant everyone sees half the sphere. Polar observers certainly don’t see all 6000.',
      takeaway: 'From anywhere on Earth you see half the celestial sphere at any instant. Latitude only changes which half, and how much of the sky you can eventually see over a year (all of it from the equator, only half from a pole).'
    },
    {
      source: 'Quiz 1 #6',
      type: 'mcq',
      q: 'The constellations',
      choices: [
        'are 88 in number and cover the entire sky.',
        'that the ancients imagined are constantly being augmented by newly invented constellations as new stars are being discovered.',
        'are of historical interest only and play no role at all in modern astronomy.',
        'consist of groups of stars that are all about the same distance from us.'
      ],
      correct: 0,
      difficulty: 'E',
      explanation:
        'Astronomers officially recognize exactly 88 constellations, whose boundaries fit together like a quilt so that every direction in the sky lies in one of them.\n• "constantly being augmented…" — the list and the boundaries are fixed; a newly catalogued star is simply assigned to the region it falls in.\n• "of historical interest only…" — constellations are still used to name and locate objects (Orion Nebula, Alpha Centauri, the Perseid meteor shower).\n• "groups of stars that are all about the same distance from us" — the stars in a constellation usually lie at very different distances and only line up from our viewpoint.',
      takeaway: 'Constellation = one of 88 regions that together cover the entire sky. Its stars are generally unrelated and at different distances.'
    },
    {
      source: 'Quiz 1 #7',
      type: 'mcq',
      q: 'In modern astronomy, the constellations are',
      choices: [
        'specific patterns of stars that point to certain directions that are useful for navigation.',
        '13 specific regions of stars through which the planets and Moon appear to move in our sky.',
        'a small number of well-defined and separate groups of stars in our sky.',
        '88 non-overlapping sky regions, covering the whole sky.'
      ],
      correct: 3,
      difficulty: 'E',
      explanation:
        'Modern astronomy defines a constellation as a region, not a pattern: 88 non-overlapping areas, bounded by lines of constant right ascension and declination, that together cover the whole celestial sphere.\n• "specific patterns of stars that point to certain directions…" — that describes asterisms such as the Big Dipper’s pointer stars.\n• "13 specific regions … through which the planets and Moon appear to move" — that is just the zodiac, a small subset along the ecliptic.\n• "a small number of well-defined and separate groups" — there are 88 of them and they touch edge to edge with no gaps.',
      takeaway: 'Constellation = region (88, complete coverage, no overlap); asterism = star pattern; zodiac = the 13 constellations along the ecliptic.'
    },
    {
      source: 'Quiz 1 #8',
      type: 'mcq',
      q: 'Which of the following statements correctly describes the relationship between stars and constellations?',
      choices: [
        "Only stars close to the ecliptic (Earth's orbital plane) are located in constellations.",
        'Every star is located in a constellation.',
        'Only the brighter stars are in constellations.',
        'Only those stars that were visible to the ancient Greeks are located in constellations.'
      ],
      correct: 1,
      difficulty: 'E',
      explanation:
        'Because the 88 constellations cover the whole sky with no gaps, every star — bright or faint, northern or southern — lies inside exactly one constellation’s boundary.\n• "Only stars close to the ecliptic…" — that would be only the zodiac constellations; most constellations are far from the ecliptic.\n• "Only the brighter stars…" — faint stars, and even distant galaxies, belong to the region that contains them.\n• "Only those stars that were visible to the ancient Greeks…" — far-southern constellations, named later by European navigators, cover the stars the Greeks never saw.',
      takeaway: 'Every object in the sky belongs to exactly one constellation — that is the whole point of dividing the sky into 88 regions.'
    },
    {
      source: 'Quiz 1 #9',
      type: 'mcq',
      q: 'From any location on Earth, the zenith defines a direction',
      choices: ['vertically above the North Pole.', 'vertically above an observer.', 'toward the Sun at noon.', 'vertically above a point on the equator.'],
      correct: 1,
      difficulty: 'E',
      explanation:
        'The zenith is the point on the celestial sphere directly over your head, at altitude 90°. Since “straight up” depends on where you stand, every observer has a different zenith.\n• "vertically above the North Pole" — that is the zenith only for someone standing at the North Pole (where it coincides with the north celestial pole).\n• "toward the Sun at noon" — the noon Sun reaches the zenith only in the tropics on certain days; from the continental U.S. it is always lower.\n• "vertically above a point on the equator" — that point is on the celestial equator; it is your zenith only if you live on the equator.',
      takeaway: 'Zenith = straight up from you (altitude 90°); horizon = altitude 0°. It is a local direction, not a fixed point among the stars.'
    },
    {
      source: 'Quiz 1 #10',
      type: 'mcq',
      q: 'In the system of celestial coordinates that matches latitude and longitude on Earth, which is the coordinate that is equivalent to longitude?',
      choices: ['declination', 'elongation angle', 'precession', 'right ascension'],
      correct: 3,
      difficulty: 'E',
      explanation:
        'Right ascension measures position east–west around the sky, just as longitude does on Earth. Its lines run pole to pole, perpendicular to the celestial equator, and it is measured in hours (0h–24h, 1h = 15°) eastward from the vernal equinox.\n• "declination" — the north–south coordinate, the equivalent of latitude.\n• "elongation angle" — the angle between a planet and the Sun as seen from Earth (Ch 2), not a sky coordinate.\n• "precession" — the slow 26,000-year wobble of Earth’s axis, not a coordinate.',
      takeaway: 'Declination ↔ latitude (north–south, degrees); right ascension ↔ longitude (east–west, hours). Lock those two pairs in and every coordinate-matching question is free.'
    },
    {
      source: 'Quiz 1 #11',
      type: 'mcq',
      q: 'In the system of celestial coordinates that matches latitude and longitude upon Earth, which is the coordinate that is equivalent to latitude?',
      choices: ['precession', 'elongation angle', 'declination', 'right ascension'],
      correct: 2,
      difficulty: 'E',
      explanation:
        'Declination measures how far north (+) or south (−) of the celestial equator an object lies, in degrees from 0° at the celestial equator to ±90° at the celestial poles — exactly how latitude works on Earth.\n• "precession" — the 26,000-year wobble of Earth’s axis, not a coordinate.\n• "elongation angle" — a planet’s angular distance from the Sun (Ch 2).\n• "right ascension" — the east–west coordinate, equivalent to longitude.',
      takeaway: 'Declination = celestial latitude (degrees N/S of the celestial equator); right ascension = celestial longitude (hours east of the vernal equinox).'
    },
    {
      source: 'Quiz 1 #12',
      type: 'mcq',
      q: 'The celestial coordinate system of declination and right ascension',
      choices: [
        'can be used to assign coordinates to any direction in the sky.',
        "is an extension of the latitude-longitude system used on Earth. The celestial equator is an extension of Earth's equator, and the location for the zero of right ascension is an extension of the Prime Meridian through Greenwich, England.",
        'rotates along with Earth.',
        'is centered at the Sun rather than at Earth.'
      ],
      correct: 0,
      difficulty: 'M',
      explanation:
        'R.A. and Dec. form a complete grid on the celestial sphere, so every direction in the sky — a star, a galaxy, or an empty patch — gets a unique pair of coordinates. That is why star catalogs use them.\n• "is an extension of the latitude-longitude system … zero of right ascension is … the Prime Meridian through Greenwich" — the first part is fine (the celestial equator IS Earth’s equator projected), but zero R.A. is fixed among the stars at the vernal equinox. A line above Greenwich would spin around with Earth every day.\n• "rotates along with Earth" — the grid is attached to the stars, so a star keeps the same R.A. and Dec. all night (it is altitude/azimuth that change as Earth turns).\n• "is centered at the Sun rather than at Earth" — the celestial sphere is centered on Earth.',
      takeaway: 'R.A./Dec. are fixed to the stars and can label any direction; altitude/azimuth are fixed to your horizon. In a two-part answer choice, one false half makes the whole choice false.'
    },
    {
      source: 'Quiz 1 #13',
      type: 'mcq',
      q: 'In angular measurements used in astronomy, the number of degrees in a semicircle is how many times the number of degrees in a right angle?',
      choices: ['six', 'one', 'four', 'two'],
      correct: 3,
      difficulty: 'E',
      explanation:
        'A semicircle (half a circle) is 180° and a right angle is 90°, so a semicircle is 180 ÷ 90 = 2 right angles.\n• "six" — no combination of these angles gives 6.\n• "one" — would mean a semicircle equals a right angle (180° ≠ 90°).\n• "four" — four right angles make a FULL circle (360°), not a semicircle.',
      takeaway: 'Anchor angles: full circle 360°, semicircle 180°, right angle 90° (horizon to zenith). Divide to compare them.'
    },
    {
      source: 'Quiz 1 #14',
      type: 'mcq',
      q: 'An arc second is a measure of',
      choices: [
        'time interval, the time between oscillations of a standard clock, the American Reference Clock (ARC).',
        'length along the circumference of a circle.',
        'angle.',
        'time Earth takes to move through 1° along its orbit.'
      ],
      correct: 2,
      difficulty: 'E',
      explanation:
        'An arc second (″) is a unit of ANGLE: 1/60 of an arc minute, or 1/3600 of a degree. Astronomers need it because most objects look tiny on the sky — a planet’s disk or the gap between two close stars may be just a few arc seconds.\n• "time interval … American Reference Clock (ARC)" — invented; “arc” refers to an arc of a circle.\n• "length along the circumference of a circle" — an arc LENGTH depends on the size of the circle; the arc second is the angle, which is the same for any circle.\n• "time Earth takes to move through 1° along its orbit" — that is about a day; despite the name, arc seconds are not time.',
      takeaway: 'Arc minutes and arc seconds sound like clock units but measure angles: 1° = 60′, 1′ = 60″.'
    },
    {
      source: 'Quiz 1 #15',
      type: 'mcq',
      q: '1 arc second is equal to',
      choices: ['1/3600°.', '1/60°.', '1/360 of a full circle.', '1/60 of a full circle.'],
      correct: 0,
      difficulty: 'E',
      explanation:
        '1° = 60′ and 1′ = 60″, so 1° = 60 × 60 = 3600″. Therefore 1″ = 1/3600 of a degree.\n• "1/60°" — that is one arc MINUTE.\n• "1/360 of a full circle" — that is one whole degree.\n• "1/60 of a full circle" — that is 6°.',
      takeaway: 'Angle ladder: circle = 360°, 1° = 60′, 1′ = 60″, so 1° = 3600″. Each step down, divide by 60.'
    },
    {
      source: 'Quiz 1 #16',
      type: 'mcq',
      q: '1 arc minute is equal to',
      choices: ['1/60 of a full circle.', '1/60 arc second.', '1/3600°.', '1/60°.'],
      correct: 3,
      difficulty: 'E',
      explanation:
        'Just as a minute is 1/60 of an hour, an arc minute (1′) is 1/60 of a degree.\n• "1/60 of a full circle" — that is 6°, far bigger.\n• "1/60 arc second" — upside down: one arc minute CONTAINS 60 arc seconds.\n• "1/3600°" — that is one arc second.',
      takeaway: '1′ = 1/60°, 1″ = 1/3600°. When choices mix “of a full circle” with “degrees,” convert everything to degrees first.'
    },
    {
      source: 'Quiz 1 #17',
      type: 'mcq',
      q: 'In astronomy, what is the difference between "revolution" and "rotation"?',
      choices: [
        'Revolution refers to motion of one body about another, whereas rotation refers to the motion of one body about its own axis.',
        'Rotation refers to motion of one body about another, whereas revolution refers to the motion of one body about its own axis.',
        'The two words have the same meaning and are used interchangeably.',
        'Revolution refers to the motion of large objects like stars and planets, whereas rotation is reserved for smaller bodies like electrons in atoms.'
      ],
      correct: 0,
      difficulty: 'E',
      explanation:
        'Rotation is spinning about an axis through the object itself (Earth rotates once a day → day and night). Revolution is moving around another body (Earth revolves around the Sun once a year → the year and the seasons).\n• The second choice swaps the two definitions.\n• "The two words have the same meaning…" — astronomers keep them strictly separate.\n• "Revolution refers to the motion of large objects…" — the difference is the type of motion, not the size of the object; planets both rotate and revolve.',
      takeaway: 'Rotate = spin on your own axis (a day); revolve = orbit something else (a year). Earth rotates ~365¼ times per revolution.'
    },
    {
      source: 'Quiz 1 #18',
      type: 'mcq',
      q: "Seasonal variations on a planet's surface are caused by",
      choices: [
        'clouds that periodically form and disappear as the planet orbits the Sun.',
        "the tilt of the planet's spin axis with respect to the perpendicular to its orbital plane.",
        'volcanoes that erupt periodically because of tidal interactions and obscure the atmospheres of planets.',
        "the variation of the planet's distance from the Sun during its passage along its elliptical orbit."
      ],
      correct: 1,
      difficulty: 'E',
      explanation:
        'A planet has seasons because its spin axis is tilted (Earth: 23½°) and keeps pointing the same way in space. As it orbits, first one hemisphere and then the other leans toward the Sun, so the Sun climbs higher (concentrating its energy) and stays up longer there.\n• "clouds that periodically form…" — clouds affect weather, but they don’t create a regular yearly cycle with opposite seasons in the two hemispheres.\n• "volcanoes that erupt periodically…" — unrelated to the orbit and not yearly.\n• "the variation of the planet’s distance from the Sun…" — the classic misconception: Earth is closest to the Sun around January 3 (northern winter), its distance changes by only ~3%, and distance would give both hemispheres summer at the same time.',
      takeaway: 'Seasons come from axial tilt (Sun height + day length), not distance. The giveaway: the hemispheres have opposite seasons at the same moment, which a distance effect could never produce.'
    },
    {
      source: 'Quiz 1 #19',
      type: 'mcq',
      q: "How long will it take, in solar time, for the Big Dipper to return to the same position in an observer's sky?",
      choices: ['24 hours 4 minutes', '23 hours 56 minutes', '365 days', '24 hours exactly'],
      correct: 1,
      difficulty: 'M',
      explanation:
        'The Big Dipper is made of stars, so it returns to the same place in your sky after one rotation of Earth measured relative to the stars — one sidereal day, 23 h 56 min on our ordinary (solar) clocks. That is why every star rises about 4 minutes earlier each night.\n• "24 hours 4 minutes" — wrong direction; the star cycle is SHORTER than the solar day.\n• "365 days" — after a year it is back in the same place at the same CLOCK time, but it gets back to the same position every 23 h 56 min.\n• "24 hours exactly" — that is the solar day, the time for the SUN to return to the same position.',
      takeaway: 'Anything fixed to the stars repeats every sidereal day (23 h 56 m 4 s); the Sun repeats every solar day (24 h). So stars gain ~4 minutes on the clock each day.'
    },
    {
      source: 'Quiz 1 #20',
      type: 'mcq',
      q: 'The direction of Earth\'s rotation about its axis is the same as the direction of its revolution about the Sun. How does a solar day compare to a sidereal day on Earth?',
      choices: [
        'A solar day is always longer.',
        'A sidereal day is always longer.',
        'A solar day and a sidereal day are always the same length.',
        'A sidereal day is longer when Earth is farther from the Sun (northern summer), but a solar day is longer when Earth is closer to the Sun (northern winter).'
      ],
      correct: 0,
      difficulty: 'M',
      explanation:
        'Because Earth orbits in the same direction it spins, after one full 360° rotation (a sidereal day) it has moved about 1° along its orbit, so it must turn about 1° more — about 4 extra minutes — before the Sun is back in the same spot. A solar day (24 h on average) is therefore always longer than a sidereal day (23 h 56 m).\n• "A sidereal day is always longer" — reversed.\n• "always the same length" — they would be equal only if Earth didn’t orbit the Sun.\n• "A sidereal day is longer when Earth is farther…" — Earth’s changing speed makes the solar day vary by a few tens of seconds during the year (the equation of time), but it never drops below the sidereal day.',
      takeaway: 'Same-direction spin and orbit → Earth must over-rotate ~1° a day to face the Sun → solar day = sidereal day + ~4 min. The identical argument makes the synodic month longer than the sidereal month.'
    },

    // ===================== New questions (block order) =====================
    {
      source: 'New · The night sky & what’s in the universe',
      type: 'mcq',
      q: 'Why can’t we see stars in the daytime sky?',
      choices: [
        'The stars are all below the horizon during the day.',
        'Sunlight scattered by Earth’s atmosphere makes the whole sky bright, drowning out the much fainter starlight.',
        'Stars stop shining while the Sun is up.',
        'The Sun’s gravity bends starlight away from Earth during the day.'
      ],
      correct: 1,
      difficulty: 'E',
      explanation:
        'Air molecules scatter sunlight in every direction (blue most strongly), so the entire sky glows. The stars are still there — half the celestial sphere is above the horizon day and night — but their light is swamped by the bright sky. Only the Sun, the Moon and occasionally Venus are bright enough to show through.\n• "The stars are all below the horizon…" — at any moment half the sky’s stars are above the horizon, day or night.\n• "Stars stop shining…" — stars shine continuously; our daytime has nothing to do with them.\n• "The Sun’s gravity bends starlight away…" — the Sun does bend starlight very slightly (a famous test of relativity), but that doesn’t hide stars; scattered light does.',
      takeaway: 'Bright scattered light — sunlight by day, city lights at night — hides faint stars. The stars themselves never “turn off” or all set at once.'
    },
    {
      source: 'New · Scientific notation, SI units & angles',
      type: 'mcq',
      q: 'What is 10³ × 10⁻⁵?',
      choices: ['10⁻²', '10⁸', '10⁻¹⁵', '10²'],
      correct: 0,
      difficulty: 'M',
      explanation:
        'For multiplication, add the exponents, keeping the sign: 3 + (−5) = −2, so 10³ × 10⁻⁵ = 10⁻² = 0.01. Check: 1000 × 0.00001 = 0.01.\n• "10⁸" — ignores the minus sign (3 + 5).\n• "10⁻¹⁵" — multiplies the exponents, the rule for a power of a power.\n• "10²" — subtracts in the wrong order (5 − 3) and loses the negative.',
      takeaway: 'Multiplying powers of ten always means adding exponents — including negative ones. A negative result just means the number is smaller than 1.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'How do you use the Big Dipper to find Polaris, the North Star?',
      choices: [
        'Follow the curve of the Dipper’s handle; Polaris is the bright star at the end of the arc.',
        'Polaris is the brightest star in the Big Dipper’s bowl.',
        'Look straight overhead (at the zenith); Polaris is always there for northern-hemisphere observers.',
        'Follow the two “pointer” stars at the end of the Dipper’s bowl; they point to Polaris, at the end of the Little Dipper’s handle.'
      ],
      correct: 3,
      difficulty: 'E',
      explanation:
        'The two stars that form the outer edge of the Big Dipper’s bowl are called the pointer stars: a line through them leads to Polaris, which sits at the end of the Little Dipper’s handle (Ursa Minor), very close to the north celestial pole.\n• "Follow the curve of the Dipper’s handle…" — that arc leads to Arcturus (in Boötes) and then Spica, not Polaris.\n• "Polaris is the brightest star in the Big Dipper’s bowl" — Polaris isn’t part of the Big Dipper at all.\n• "Look straight overhead…" — Polaris is overhead only at the North Pole; elsewhere its altitude roughly equals your latitude (about 28° up from central Florida).',
      takeaway: 'Big Dipper star-hop: pointer stars → Polaris; arc (handle) → Arcturus → Spica. Polaris marks north, at an altitude about equal to your latitude.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'Which statement about Polaris, the North Star, is correct?',
      choices: [
        'It is the brightest star in the night sky.',
        'It is important because it lies very close to the north celestial pole, so it barely moves while the rest of the sky circles around it.',
        'It will be the pole star forever because Earth’s axis never changes direction.',
        'It can be seen easily from everywhere on Earth, including Australia.'
      ],
      correct: 1,
      difficulty: 'E',
      explanation:
        'Polaris is special only because of where it is: almost exactly on the extension of Earth’s rotation axis, so it stays put while other stars circle it, and it marks true north.\n• "the brightest star in the night sky" — the classic myth. Polaris is only moderately bright (about the 50th brightest); Sirius is the brightest night-time star.\n• "pole star forever…" — precession swings Earth’s axis around a 26,000-year circle; Vega will be near the pole in about 12,000 years.\n• "seen easily from everywhere…" — it sits on or below the horizon for observers in the southern hemisphere.',
      takeaway: 'Polaris matters for its position (at the north celestial pole), not its brightness — and only temporarily, because of precession.'
    },
    {
      source: 'New · The celestial sphere & sky coordinates',
      type: 'mcq',
      q: 'Where is the north celestial pole?',
      choices: [
        'Directly above Earth’s North Pole, on the extension of Earth’s rotation axis.',
        'At the point where the ecliptic crosses the celestial equator in March.',
        'Directly overhead (at the zenith) for every observer in the northern hemisphere.',
        'At the northernmost point of the Sun’s yearly path on the sky.'
      ],
      correct: 0,
      difficulty: 'E',
      explanation:
        'The celestial poles are Earth’s rotation axis projected onto the sky: the north celestial pole is straight above Earth’s North Pole, and the sky appears to pivot around it (Polaris is nearby).\n• "where the ecliptic crosses the celestial equator in March" — that is the vernal equinox, the zero point of right ascension.\n• "Directly overhead for every observer in the northern hemisphere" — only at the North Pole; elsewhere the pole’s altitude equals your latitude.\n• "the northernmost point of the Sun’s yearly path" — that is the summer solstice, only 23½° north of the celestial equator, far from the pole.',
      takeaway: 'Celestial poles and equator = Earth’s poles and equator projected outward. The equinoxes and solstices are points on the ecliptic, not the poles.'
    },
    {
      source: 'New · The celestial sphere & sky coordinates',
      type: 'mcq',
      q: 'Which pair of coordinates for a given star changes during the night and is different for observers at different places on Earth?',
      choices: ['Right ascension and declination', 'Altitude and azimuth', 'Declination only', 'Right ascension only'],
      correct: 1,
      difficulty: 'M',
      explanation:
        'Altitude (angle above the horizon) and azimuth (angle eastward from north) are measured from YOUR horizon. As Earth turns, a star rises, climbs and sets, so its altitude and azimuth change continuously, and someone in another city sees it at different values.\n• "Right ascension and declination" — fixed to the stars; the same everywhere and all night.\n• "Declination only" — declination is fixed to the celestial sphere and doesn’t change during the night.\n• "Right ascension only" — also fixed; the whole R.A. grid turns with the sky.',
      takeaway: 'Horizon-based coordinates (altitude, azimuth, zenith) are local and time-dependent; sky-based coordinates (R.A., Dec.) are universal and fixed to the stars.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'What are the ecliptic and the zodiac?',
      choices: [
        'The ecliptic is the projection of Earth’s equator onto the sky; the zodiac is the set of constellations along it.',
        'The ecliptic is the Moon’s nightly path across the sky; the zodiac is the 88 constellations.',
        'The ecliptic is the Sun’s apparent yearly path among the stars (the plane of Earth’s orbit); the zodiac is the band of 13 constellations the Sun passes through along it.',
        'The ecliptic is the line dividing day from night on Earth; the zodiac is the set of circumpolar constellations.'
      ],
      correct: 2,
      difficulty: 'M',
      explanation:
        'As Earth orbits, the Sun appears to move eastward through the background stars about 1° per day, tracing a great circle — the ecliptic — which is also the plane of Earth’s orbit. The constellations along that circle form the zodiac: 13 of them by the official boundaries, including Ophiuchus.\n• "the projection of Earth’s equator onto the sky" — that is the celestial equator, tilted 23½° to the ecliptic.\n• "the Moon’s nightly path…; the zodiac is the 88 constellations" — the Moon stays within ~5° of the ecliptic but doesn’t define it, and the zodiac is only a small subset of the 88.\n• "the line dividing day from night…; circumpolar constellations" — that line is the terminator, and circumpolar stars depend on latitude, not on the ecliptic.',
      takeaway: 'Ecliptic = Sun’s yearly path = Earth’s orbital plane, tilted 23½° to the celestial equator. Zodiac = the 13 constellations along it; the Moon and planets always appear near it.'
    },
    {
      source: 'New · Earthly cycles: sidereal vs solar day',
      type: 'mcq',
      q: 'A particular star rises at 9:00 p.m. tonight. At about what time will it rise 30 days from now?',
      choices: ['9:00 p.m.', '11:00 p.m.', '7:00 p.m.', '8:56 p.m.'],
      correct: 2,
      difficulty: 'M',
      explanation:
        'Stars run on the sidereal day (23 h 56 m), about 4 minutes shorter than the 24-hour solar day our clocks use. So each star rises ~4 minutes earlier every night: 30 × 4 min = 120 min = 2 hours earlier, about 7:00 p.m.\n• "9:00 p.m." — would be true only if sidereal and solar days were equal.\n• "11:00 p.m." — shifts in the wrong direction; stars rise earlier, not later.\n• "8:56 p.m." — that is only one night’s shift (tomorrow), not a month’s.',
      takeaway: 'Stars rise ~4 min earlier each night → ~2 h earlier each month → all the way around in a year. That steady drift is why the evening constellations change with the seasons.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'What causes the Sun, Moon, and stars to rise in the east and set in the west every day?',
      choices: [
        'The celestial sphere physically rotates around a stationary Earth.',
        'Earth’s revolution around the Sun.',
        'The Moon’s orbit around Earth.',
        'Earth’s rotation on its axis from west to east.'
      ],
      correct: 3,
      difficulty: 'E',
      explanation:
        'This daily (diurnal) motion is an illusion created by our own spin. Earth rotates from west to east once a day, so everything in the sky appears to sweep the opposite way, from east to west, like scenery seen from a moving car.\n• "The celestial sphere physically rotates…" — that was the ancient geocentric picture; the stars aren’t whirling around us once a day.\n• "Earth’s revolution around the Sun" — that takes a year and causes the slow seasonal shift of the constellations, not the daily rising and setting.\n• "The Moon’s orbit around Earth" — that causes phases and moves the Moon slowly EASTWARD among the stars; it can’t move the stars.',
      takeaway: 'Anything that happens once a day (rising/setting, star trails) is caused by Earth’s rotation; anything that cycles once a year is caused by Earth’s revolution.'
    },
    {
      source: 'New · Daily motion & circumpolar stars',
      type: 'mcq',
      q: 'An observer at Earth’s equator watches the stars all night. What does she see?',
      choices: [
        'All the stars move in horizontal circles parallel to the horizon, and none rise or set.',
        'Polaris directly overhead, with every star circling around it.',
        'Stars rising in the west and setting in the east.',
        'Stars rising straight up from the eastern horizon and setting straight down in the west, with no circumpolar stars.'
      ],
      correct: 3,
      difficulty: 'M',
      explanation:
        'At the equator you stand perpendicular to Earth’s axis; the two celestial poles lie on your north and south horizons. Every star therefore rises vertically in the east, spends about 12 hours above the horizon, and sets vertically in the west. No star is circumpolar — but over a year you can see the entire sky.\n• "horizontal circles … none rise or set" — that is the view from the North or South Pole.\n• "Polaris directly overhead…" — also the North Pole; from the equator Polaris sits right on the northern horizon.\n• "rising in the west and setting in the east" — backward everywhere on Earth, because Earth spins west to east.',
      takeaway: 'Latitude sets the angle of star motion: equator = straight up and down, no circumpolar stars; pole = horizontal circles, all circumpolar; in between = slanted paths with some circumpolar stars.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'At what time of year is Earth closest to the Sun?',
      choices: [
        'Early January, in the middle of northern-hemisphere winter',
        'Around June 21, which is why the northern summer is hot',
        'Around March 20, at the vernal equinox',
        'Around September 22, at the autumnal equinox'
      ],
      correct: 0,
      difficulty: 'E',
      explanation:
        'Earth’s orbit is slightly elliptical, and its closest approach to the Sun (perihelion) falls around January 3 — during northern winter. The distance changes by only about 5 million km (~3%), which has just a minor effect on temperature; the 23½° tilt controls the seasons.\n• "Around June 21…" — the textbook misconception that closeness causes summer; in June Earth is actually near its FARTHEST point.\n• "Around March 20" — the vernal equinox is defined by the Sun crossing the celestial equator, not by distance.\n• "Around September 22" — same: the equinoxes have nothing to do with Earth–Sun distance.',
      takeaway: 'Earth is nearest the Sun in early January, when the north is coldest — proof that distance does not cause the seasons; tilt does.'
    },
    {
      source: 'New · Tilt, solstices, equinoxes & the seasons',
      type: 'mcq',
      q: 'If Earth’s rotation axis were exactly perpendicular to the plane of its orbit (zero tilt), what would happen to the seasons?',
      choices: [
        'They would become much more extreme.',
        'Each hemisphere would have two summers a year.',
        'There would be essentially no seasons: every day would be like an equinox, with about 12 hours of daylight everywhere, leaving only a small effect from the ~3% change in distance.',
        'Day and night would stop alternating.'
      ],
      correct: 2,
      difficulty: 'M',
      explanation:
        'Seasons exist because the tilt makes the Sun’s noon height and the length of daylight change through the year. With zero tilt, the Sun would always be on the celestial equator: it would rise due east, set due west, and give ~12-hour days every day at every latitude. Only the tiny 3% distance variation would remain, so seasons would essentially vanish.\n• "much more extreme" — that would come from a LARGER tilt (Uranus, tilted ~98°, has extreme seasons).\n• "two summers a year" — no mechanism produces that; the tilt is what creates one summer per hemisphere.\n• "Day and night would stop alternating" — day and night come from rotation, which tilt doesn’t affect.',
      takeaway: 'More tilt → stronger seasons; zero tilt → no seasons. Tilt changes the seasons, rotation makes day and night — keep the two causes separate.'
    },
    {
      source: 'New · Tilt, solstices, equinoxes & the seasons',
      type: 'mcq',
      q: 'For someone in Australia (southern hemisphere), the winter solstice — the shortest day of the year — falls around',
      choices: ['December 21', 'June 21', 'March 20', 'September 22'],
      correct: 1,
      difficulty: 'M',
      explanation:
        'The solstices are the same astronomical moments for everyone, but the hemispheres experience opposite seasons. Around June 21 the northern hemisphere is tilted toward the Sun (its longest day), so the southern hemisphere is tilted away and has its shortest day — its winter solstice. For southern dates, add six months to the northern ones.\n• "December 21" — that is the southern SUMMER solstice (longest day there).\n• "March 20" — an equinox (in the south it marks the start of autumn).\n• "September 22" — an equinox (spring in the south).',
      takeaway: 'Southern-hemisphere seasons are shifted six months from the north: June = southern winter, December = southern summer. Equinoxes still have ~12-hour days everywhere.'
    },
    {
      source: 'New · Timekeeping & precession',
      type: 'mcq',
      q: 'What causes the precession of Earth’s rotation axis?',
      choices: [
        'The gravitational pull of the Sun and the Moon on Earth’s equatorial bulge',
        'The elliptical shape of Earth’s orbit',
        'The 5° tilt of the Moon’s orbit',
        'The solar wind pushing on Earth’s magnetic field'
      ],
      correct: 0,
      difficulty: 'M',
      explanation:
        'Earth bulges slightly at the equator, and its axis is tilted. The Sun’s and Moon’s gravity pull on that bulge, trying to twist Earth upright; like a spinning top, Earth responds by having its axis sweep around in a slow circle — one cycle about every 26,000 years.\n• "The elliptical shape of Earth’s orbit" — that changes Earth’s distance and speed during the year (perihelion in January), not the direction of its axis.\n• "The 5° tilt of the Moon’s orbit" — that controls when eclipses can happen.\n• "The solar wind…" — far too weak to steer a planet’s spin axis.',
      takeaway: 'Precession = gyroscope-like wobble of a spinning, bulging, tilted body under outside gravity (Sun + Moon). Period ~26,000 years; the tilt angle stays ~23½°, only its direction changes.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'Why does the Moon go through phases?',
      choices: [
        'Earth’s shadow covers different amounts of the Moon during the month.',
        'The Moon makes different amounts of its own light as it ages.',
        'Clouds on the Moon block varying amounts of sunlight.',
        'The Sun always lights half the Moon, and as the Moon orbits Earth we see different amounts of that sunlit half.'
      ],
      correct: 3,
      difficulty: 'E',
      explanation:
        'Half the Moon is always sunlit. As the Moon orbits, the angle between the Sun, Moon and Earth changes, so we see anything from none of the lit half (new Moon) to all of it (full Moon). Phase = how much of the lit hemisphere faces Earth.\n• "Earth’s shadow covers different amounts…" — the most common misconception. Earth’s shadow reaches the Moon only during a lunar eclipse, which happens only at full Moon.\n• "The Moon makes … its own light" — the Moon shines only by reflected sunlight.\n• "Clouds on the Moon…" — the Moon has essentially no atmosphere and no clouds.',
      takeaway: 'Phases come from viewing geometry (how much of the always-half-lit Moon faces us), never from Earth’s shadow. If a choice blames Earth’s shadow for phases, it’s wrong.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'At about what time does a first-quarter Moon rise?',
      choices: ['About 6 a.m. (sunrise)', 'About noon', 'About 6 p.m. (sunset)', 'About midnight'],
      correct: 1,
      difficulty: 'H',
      explanation:
        'At first quarter the Moon is 90° east of the Sun in the sky, so it trails the Sun by a quarter of a day (6 hours). The Sun rises ~6 a.m., so the first-quarter Moon rises ~noon, is highest ~6 p.m. at sunset, and sets ~midnight.\n• "About 6 a.m." — that is the new Moon, which rises with the Sun.\n• "About 6 p.m." — that is the full Moon, opposite the Sun, rising as the Sun sets.\n• "About midnight" — that is the third-quarter Moon, 90° WEST of the Sun.',
      takeaway: 'Each quarter of the cycle adds ~6 hours to the Moon’s rising time: new ~6 a.m., first quarter ~noon, full ~6 p.m., third quarter ~midnight. The Moon is highest ~6 hours after it rises.'
    },
    {
      source: 'New · Phases of the Moon & the two months',
      type: 'mcq',
      q: 'Why is the synodic month (about 29½ days) longer than the sidereal month (about 27.3 days)?',
      choices: [
        'The Moon slows down at full phase.',
        'The sidereal month is measured from one full Moon to the next.',
        'The Moon’s orbit is tilted 5° to the ecliptic.',
        'While the Moon orbits, Earth moves along its orbit around the Sun, so the Moon must go more than 360° to line up with the Sun again.'
      ],
      correct: 3,
      difficulty: 'M',
      explanation:
        'The sidereal month is one 360° orbit relative to the stars (27.3 days). But during that time Earth has carried the Moon about 27° along its orbit around the Sun, so the Sun’s direction has shifted. To return to the same phase (e.g., new Moon to new Moon) the Moon must travel extra, which takes about 2.2 more days.\n• "The Moon slows down at full phase" — the Moon’s speed doesn’t depend on its phase.\n• "The sidereal month is measured from one full Moon to the next" — that is the definition of the SYNODIC month.\n• "The Moon’s orbit is tilted 5°" — the tilt explains why eclipses are rare, not the length of the month.',
      takeaway: 'Sidereal = relative to the stars (shorter); synodic = relative to the Sun (longer), because Earth’s orbital motion forces extra catch-up. Same logic as solar day vs sidereal day.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'Why don’t we have a solar eclipse at every new Moon and a lunar eclipse at every full Moon?',
      choices: [
        'The Moon’s orbit is tilted about 5° to the ecliptic, so at most new and full Moons the Moon passes above or below the Sun–Earth line and the shadows miss.',
        'The Moon is too small to block the Sun.',
        'New and full Moons happen only a few times a year.',
        'Earth’s atmosphere bends the shadows away from the Moon.'
      ],
      correct: 0,
      difficulty: 'M',
      explanation:
        'Eclipses require a near-perfect line-up. Because the Moon’s orbit is tilted ~5° to the plane of Earth’s orbit, the Moon is usually a bit north or south of the ecliptic at new or full phase. Only when a new or full Moon happens near a node (where the Moon crosses the ecliptic) do the shadows land, giving 4 to 7 eclipses a year.\n• "The Moon is too small…" — the Moon and Sun both span about ½°, which is exactly why total solar eclipses are possible.\n• "New and full Moons happen only a few times a year" — each happens every 29½ days, about 12–13 times a year.\n• "Earth’s atmosphere bends the shadows…" — the atmosphere only reddens the totally eclipsed Moon; it doesn’t prevent eclipses.',
      takeaway: 'Eclipse = right phase (new for solar, full for lunar) AND the Moon near the ecliptic. The 5° tilt is why that second condition usually fails.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'During a lunar eclipse, the Sun, Earth and Moon are lined up as',
      choices: [
        'Sun – Moon – Earth, at new Moon',
        'Earth – Sun – Moon, at first quarter',
        'Sun – Earth – Moon, at full Moon',
        'Sun – Earth – Moon, at new Moon'
      ],
      correct: 2,
      difficulty: 'E',
      explanation:
        'A lunar eclipse is the Moon passing through Earth’s shadow, so Earth must be between the Sun and the Moon. With the Moon on the far side of Earth from the Sun, its whole sunlit face points at us: a full Moon. Anyone on Earth’s night side can see it.\n• "Sun – Moon – Earth, at new Moon" — that is a SOLAR eclipse.\n• "Earth – Sun – Moon, at first quarter" — the Sun can’t sit between Earth and Moon, and at first quarter nothing is lined up.\n• "Sun – Earth – Moon, at new Moon" — impossible combination: if Earth is in the middle, the Moon is full, not new.',
      takeaway: 'Name the body in the middle: Earth in the middle → lunar eclipse at full Moon; Moon in the middle → solar eclipse at new Moon.'
    },
    {
      source: 'New · Lunar & solar eclipses',
      type: 'mcq',
      q: 'What produces an annular solar eclipse?',
      choices: [
        'Earth’s shadow falling on the Moon while the Moon is far from Earth.',
        'The Moon being near its farthest from Earth, so it looks slightly too small to cover the Sun and leaves a ring of sunlight.',
        'An observer standing in the Moon’s penumbra during a total eclipse.',
        'The Moon passing only through Earth’s penumbra.'
      ],
      correct: 1,
      difficulty: 'M',
      explanation:
        'The Moon’s orbit is an oval, so its angular size changes. If a solar eclipse occurs when the Moon is relatively far away, its disk is a bit smaller than the Sun’s: the umbra falls short of Earth, and a bright ring (annulus) of the Sun remains around the Moon at mid-eclipse.\n• "Earth’s shadow falling on the Moon…" — that is a lunar eclipse, not a solar one.\n• "An observer standing in the Moon’s penumbra…" — that observer sees a PARTIAL solar eclipse.\n• "The Moon passing only through Earth’s penumbra" — that is a penumbral LUNAR eclipse.',
      takeaway: 'Total vs annular solar eclipse depends on the Moon’s distance: near → covers the Sun (total, corona visible); far → too small (annular ring). Partial = you are only in the penumbra.'
    }
  ],
  finalExam: [
    {
      source: 'New · final',
      type: 'mcq',
      q: 'Which two effects make northern-hemisphere summer warmer than winter?',
      choices: [
        'The Sun is higher in the sky (its energy is more concentrated on each square meter) and the days are longer.',
        'Earth is closer to the Sun and moves faster in its orbit.',
        'The Sun gives off more energy in summer and Earth rotates more slowly.',
        'The atmosphere is thinner in summer and the Moon reflects more sunlight onto Earth.'
      ],
      correct: 0,
      difficulty: 'E',
      explanation:
        'When the northern hemisphere leans toward the Sun, the noon Sun climbs higher, so sunlight hits the ground more directly and each square meter gets more energy; the Sun also stays up longer, giving more hours of heating and shorter nights for cooling.\n• "Earth is closer to the Sun and moves faster" — reversed: Earth is closest and fastest in early January, northern winter.\n• "The Sun gives off more energy … Earth rotates more slowly" — the Sun’s output and Earth’s rotation are essentially constant through the year.\n• "The atmosphere is thinner … the Moon reflects more sunlight" — neither has any seasonal role.',
      takeaway: 'Summer = higher Sun + longer days, both caused by the 23½° tilt. Any “closer to the Sun” explanation is a trap.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'For an observer standing at the North Pole, which of the visible stars are circumpolar?',
      choices: [
        'None of them — all stars rise and set.',
        'Only Polaris.',
        'All of them — every visible star circles parallel to the horizon and never sets.',
        'Only the stars of the zodiac.'
      ],
      correct: 2,
      difficulty: 'M',
      explanation:
        'At the North Pole the north celestial pole is at the zenith and the celestial equator lies along the horizon. As Earth turns, every star moves in a horizontal circle around the zenith, so no star ever rises or sets: all visible stars are circumpolar. (The other half of the sky, south of the celestial equator, is never seen.)\n• "None of them" — that is the view from the equator.\n• "Only Polaris" — Polaris is near the zenith there, but every other visible star also stays up.\n• "Only the stars of the zodiac" — zodiac stars lie near the ecliptic, which is partly BELOW the polar horizon; there’s nothing special about them here.',
      takeaway: 'The closer you are to a pole, the more of your sky is circumpolar — all of it at the pole, none at the equator.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'Because of precession, which of the following will be true thousands of years from now?',
      choices: [
        'Earth’s tilt will grow to 90°, giving extreme seasons.',
        'The sidereal day will become longer than the solar day.',
        'The north celestial pole will point near a different star (such as Vega), and the equinoxes will have shifted to different zodiac constellations.',
        'The Moon will show its far side to Earth.'
      ],
      correct: 2,
      difficulty: 'M',
      explanation:
        'Precession swings the direction of Earth’s axis around a circle every ~26,000 years while keeping the tilt near 23½°. So the north celestial pole drifts away from Polaris (Vega will be the pole star around AD 14,000), and the equinoxes — where the celestial equator crosses the ecliptic — slide westward through the zodiac (the precession of the equinoxes).\n• "Earth’s tilt will grow to 90°" — precession changes the axis direction, not the tilt angle.\n• "The sidereal day will become longer…" — the solar day stays longer as long as Earth spins and orbits in the same direction.\n• "The Moon will show its far side…" — the Moon’s locked rotation has nothing to do with Earth’s precession.',
      takeaway: 'Precession changes WHERE the axis points (pole star, equinox positions, R.A./Dec. values) on a 26,000-year cycle — not how much it is tilted.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'Tonight the Moon is a waning crescent. When and where is the best time to see it?',
      choices: [
        'In the west just after sunset',
        'High in the south at midnight',
        'All night long, rising at sunset',
        'In the east shortly before sunrise'
      ],
      correct: 3,
      difficulty: 'H',
      explanation:
        'A waning crescent is just before new Moon, so it sits a little WEST of the Sun in the sky and runs a few hours ahead of it: it rises around 3 a.m. and is best seen low in the east before dawn, lit on its left side (as seen from the north).\n• "In the west just after sunset" — that is the WAXING crescent, which trails the Sun and sets soon after it.\n• "High in the south at midnight" — that is the full Moon.\n• "All night long, rising at sunset" — again the full Moon, the only phase up all night.',
      takeaway: 'Waxing phases trail the Sun (evening sky); waning phases lead it (morning sky). Crescents are always near the Sun; full Moon is opposite it.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'To see the Sun’s corona during a solar eclipse, where must you be?',
      choices: [
        'Anywhere on the daytime side of Earth during any solar eclipse',
        'Inside the narrow path traced by the Moon’s umbra during a total solar eclipse',
        'Inside the Moon’s penumbra during a partial eclipse',
        'Anywhere on the night side of Earth during a lunar eclipse'
      ],
      correct: 1,
      difficulty: 'M',
      explanation:
        'The corona is far fainter than the Sun’s disk, so it appears only when the disk is completely covered — during totality, which is seen only inside the Moon’s umbra as it sweeps a narrow eclipse path (often ~100 km wide) across Earth.\n• "Anywhere on the daytime side…" — most of the day side sees no eclipse at all, and those in the penumbra see only a partial one.\n• "Inside the Moon’s penumbra…" — part of the Sun’s glaring disk still shows, so the corona stays hidden.\n• "Anywhere on the night side … during a lunar eclipse" — a lunar eclipse darkens the Moon, not the Sun; the Sun isn’t even up.',
      takeaway: 'Total solar eclipse = Moon’s umbra on Earth = narrow path = corona visible. Lunar eclipses are visible from the whole night side; total solar eclipses only from a thin strip.'
    }
  ]
};
