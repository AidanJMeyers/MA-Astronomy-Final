import React from 'react';
import { Callout, Table, Figure, ExamTip, Mnemonic, AnchorImage } from '../components/Visual.jsx';

// ---------------------------------------------------------------------------
// Local diagrams for Chapter 9
// ---------------------------------------------------------------------------

const AX = '#334155';
const MUTED = '#64748b';
const KEY = '#e11d48';

/** The four Galilean moons in order, distances to scale, sizes exaggerated. */
function GalileanLineup({ maxWidth = 620 }) {
  const W = 640, H = 230, cy = 95;
  const X = (d) => 100 + (d / 1883) * 470; // d in thousands of km from Jupiter’s center
  const moons = [
    { name: 'Io', d: 422, r: 10, fill: '#eab308', per: '1.8 d', rho: '3.5 g/cm³', note: 'sulfur volcanoes' },
    { name: 'Europa', d: 671, r: 8.5, fill: '#e7d7b8', per: '3.6 d', rho: '3.0 g/cm³', note: 'ice over ocean' },
    { name: 'Ganymede', d: 1070, r: 14, fill: '#a8a29e', per: '7.2 d', rho: '1.9 g/cm³', note: 'largest moon' },
    { name: 'Callisto', d: 1883, r: 13, fill: '#57534e', per: '16.7 d', rho: '1.8 g/cm³', note: 'cratered, dead' }
  ];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth }} role="img" aria-label="Galilean moons in order from Jupiter">
      <defs>
        <marker id="gl-arrow" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill={AX} />
        </marker>
      </defs>
      <circle cx={42} cy={cy} r={34} fill="#d6a76c" stroke="#92400e" strokeWidth="1" />
      <line x1={10} y1={cy - 10} x2={74} y2={cy - 10} stroke="#92400e" strokeWidth="3" opacity="0.5" />
      <line x1={9} y1={cy + 8} x2={75} y2={cy + 8} stroke="#92400e" strokeWidth="3" opacity="0.5" />
      <text x={42} y={cy + 52} fontSize="11" textAnchor="middle" fill={AX} fontWeight="600">Jupiter</text>
      <line x1={78} y1={cy} x2={X(1883)} y2={cy} stroke="#cbd5e1" strokeDasharray="3 4" />
      {moons.map((m) => (
        <g key={m.name}>
          <circle cx={X(m.d)} cy={cy} r={m.r} fill={m.fill} stroke={AX} strokeWidth="0.8" />
          <text x={X(m.d)} y={cy - m.r - 22} fontSize="12" textAnchor="middle" fill={AX} fontWeight="700">{m.name}</text>
          <text x={X(m.d)} y={cy - m.r - 8} fontSize="10" textAnchor="middle" fill={MUTED}>{m.note}</text>
          <text x={X(m.d)} y={cy + m.r + 15} fontSize="10" textAnchor="middle" fill={AX}>{m.per}</text>
          <text x={X(m.d)} y={cy + m.r + 28} fontSize="10" textAnchor="middle" fill={AX}>{m.rho}</text>
        </g>
      ))}
      <line x1={X(422) - 14} y1={170} x2={X(671) + 14} y2={170} stroke="#b45309" strokeWidth="2" />
      <text x={(X(422) + X(671)) / 2} y={184} fontSize="10" textAnchor="middle" fill="#b45309">Moon-sized, rocky</text>
      <line x1={X(1070) - 18} y1={170} x2={X(1883) + 16} y2={170} stroke="#0369a1" strokeWidth="2" />
      <text x={(X(1070) + X(1883)) / 2} y={184} fontSize="10" textAnchor="middle" fill="#0369a1">Mercury-sized, icy</text>
      <line x1={110} y1={208} x2={600} y2={208} stroke={AX} strokeWidth="1.5" markerEnd="url(#gl-arrow)" />
      <text x={355} y={224} fontSize="11" textAnchor="middle" fill={KEY} fontWeight="600">density, heat &amp; activity DECREASE outward · periods 1 : 2 : 4</text>
    </svg>
  );
}

/** Saturn’s rings from the cloud tops outward, in Saturn radii (R). */
function RingMap({ maxWidth = 640 }) {
  const W = 660, H = 220, y0 = 70, h = 44;
  const X = (r) => 40 + (r - 1) * 200;
  const bands = [
    { n: 'D', a: 1.11, b: 1.236, fill: '#f1f5f9' },
    { n: 'C', a: 1.239, b: 1.527, fill: '#d6d3d1' },
    { n: 'B', a: 1.527, b: 1.951, fill: '#78716c' },
    { n: 'A', a: 2.027, b: 2.269, fill: '#a8a29e' },
    { n: 'G', a: 2.75, b: 2.88, fill: '#e7e5e4' }
  ];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth }} role="img" aria-label="Map of Saturn’s rings">
      <defs>
        <linearGradient id="rm-e" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#e2e8f0" stopOpacity="0.2" />
          <stop offset="0.4" stopColor="#bae6fd" stopOpacity="0.9" />
          <stop offset="1" stopColor="#e2e8f0" stopOpacity="0.3" />
        </linearGradient>
      </defs>
      <rect x={0} y={y0 - 30} width={X(1)} height={h + 60} fill="#e9c98f" stroke="#a16207" />
      <text x={20} y={y0 + h + 48} fontSize="10" textAnchor="middle" fill={AX}>Saturn</text>
      <rect x={X(2.2)} y={y0 - 22} width={X(2.5) - X(2.2)} height={h + 44} fill="#fecdd3" opacity="0.45" />
      <text x={X(2.26)} y={y0 - 26} fontSize="10" fill={KEY} fontWeight="600">≈ Roche limit</text>
      <rect x={X(3.0)} y={y0 + 8} width={W - X(3.0)} height={h - 16} fill="url(#rm-e)" />
      <text x={X(3.22)} y={y0 + h / 2 + 4} fontSize="11" fill="#0369a1" fontWeight="700">E ring → ~8 R (Enceladus)</text>
      {bands.map((b) => (
        <g key={b.n}>
          <rect x={X(b.a)} y={y0} width={X(b.b) - X(b.a)} height={h} fill={b.fill} stroke="#a8a29e" strokeWidth="0.5" />
          <text x={(X(b.a) + X(b.b)) / 2} y={y0 + h + 16} fontSize="12" textAnchor="middle" fill={AX} fontWeight="700">{b.n}</text>
        </g>
      ))}
      <line x1={X(2.214)} x2={X(2.214)} y1={y0} y2={y0 + h} stroke="white" strokeWidth="2" />
      <line x1={X(2.326)} x2={X(2.326)} y1={y0 + 4} y2={y0 + h - 4} stroke="#57534e" strokeWidth="1.6" />
      <text x={X(2.326)} y={y0 + h + 16} fontSize="12" textAnchor="middle" fill={AX} fontWeight="700">F</text>
      <text x={X(1.99)} y={y0 - 8} fontSize="10" textAnchor="middle" fill={AX}>Cassini div.</text>
      <line x1={X(1.99)} y1={y0 - 5} x2={X(1.99)} y2={y0 + 2} stroke={AX} />
      <text x={X(2.17)} y={y0 - 44} fontSize="10" textAnchor="middle" fill={AX}>Encke gap (Pan)</text>
      <line x1={X(2.214)} y1={y0 - 40} x2={X(2.214)} y2={y0} stroke={AX} />
      <circle cx={X(3.08)} cy={y0 + h / 2} r="4" fill="#475569" />
      <text x={X(3.08)} y={y0 + h + 16} fontSize="10" textAnchor="middle" fill={AX}>Mimas</text>
      {[1, 1.5, 2, 2.5, 3].map((r) => (
        <g key={r}>
          <line x1={X(r)} x2={X(r)} y1={y0 + h + 24} y2={y0 + h + 30} stroke={AX} />
          <text x={X(r)} y={y0 + h + 42} fontSize="10" textAnchor="middle" fill={MUTED}>{r} R</text>
        </g>
      ))}
      <text x={W / 2} y={H - 6} fontSize="11" textAnchor="middle" fill={AX}>From Saturn outward: D · C · B · (Cassini division) · A (Encke gap) · F · G · E</text>
    </svg>
  );
}

/** Uranus’s axis lies nearly in its orbital plane and keeps a fixed direction in space. */
function UranusSeasons({ maxWidth = 560 }) {
  const W = 580, H = 310, cx = 290, cy = 155;
  const r = 15;
  const half = (x, y, side) => {
    if (side === 'right') return `M${x},${y - r} A${r},${r} 0 0 1 ${x},${y + r} Z`;
    if (side === 'left') return `M${x},${y - r} A${r},${r} 0 0 0 ${x},${y + r} Z`;
    if (side === 'top') return `M${x - r},${y} A${r},${r} 0 0 1 ${x + r},${y} Z`;
    return `M${x - r},${y} A${r},${r} 0 0 0 ${x + r},${y} Z`;
  };
  const pos = [
    { x: 75, y: cy, lit: 'right', l1: 'Southern summer', l2: 'N pole in 42-yr night', ly: cy + 42 },
    { x: 505, y: cy, lit: 'left', l1: 'Northern summer', l2: 'S pole in 42-yr night', ly: cy + 42 },
    { x: cx, y: 60, lit: 'bottom', l1: 'Equinox: Sun over equator', l2: 'ordinary ~17-h day–night everywhere', ly: 20 },
    { x: cx, y: 250, lit: 'top', l1: 'Equinox (other side of orbit)', l2: '', ly: 290 }
  ];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth }} role="img" aria-label="Uranus seasons with a sideways axis">
      <ellipse cx={cx} cy={cy} rx={215} ry={95} fill="none" stroke="#cbd5e1" strokeDasharray="4 4" />
      <circle cx={cx} cy={cy} r={20} fill="#facc15" stroke="#ca8a04" />
      <text x={cx} y={cy + 4} fontSize="10" textAnchor="middle" fill="#713f12" fontWeight="700">Sun</text>
      {pos.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r={r} fill="#155e75" />
          <path d={half(p.x, p.y, p.lit)} fill="#67e8f9" />
          <line x1={p.x - 26} y1={p.y} x2={p.x + 26} y2={p.y} stroke={AX} strokeWidth="2" />
          <text x={p.x - 32} y={p.y + 4} fontSize="10" textAnchor="end" fill={AX} fontWeight="700">N</text>
          <text x={p.x + 32} y={p.y + 4} fontSize="10" fill={AX} fontWeight="700">S</text>
          <text x={p.x} y={p.ly} fontSize="10.5" textAnchor="middle" fill={KEY} fontWeight="600">{p.l1}</text>
          {p.l2 && <text x={p.x} y={p.ly + 13} fontSize="10" textAnchor="middle" fill={MUTED}>{p.l2}</text>}
        </g>
      ))}
      <text x={cx} y={cy + 44} fontSize="10" textAnchor="middle" fill={AX}>axis (N–S line) points the same way all orbit · 84-yr orbit</text>
    </svg>
  );
}

const IMG = 'ch09_outer_planets/';

// ---------------------------------------------------------------------------
// Chapter module
// ---------------------------------------------------------------------------

export default {
  id: 9,
  label: 'Ch 9',
  longLabel: 'Chapter 9',
  title: 'The Outer Planets',
  subtitle: 'Jupiter, Saturn, Uranus & Neptune — belts & zones, the Great Red Spot, metallic hydrogen, the Galilean moons, Saturn’s rings & the Roche limit, Titan & Enceladus, the ice giants, Miranda and Triton',
  objective:
    'The four giant planets are huge balls of hydrogen and helium (Jupiter, Saturn) or water-rich “ice giants” (Uranus, Neptune) with no solid surfaces, strong magnetic fields, rings, and big families of moons. Expect the final to ask you to match features to planets (Great Red Spot, lowest density, sideways tilt, Great Dark Spot), explain Jupiter’s excess heat, belts vs zones, and liquid metallic hydrogen, order and describe the Galilean moons (and why Io is volcanic), and explain Saturn’s rings, the Cassini division, shepherd moons and the Roche limit.',
  blocks: [
    // -----------------------------------------------------------------------
    {
      id: 'jupiter-giant',
      title: 'Jupiter: the giant of giants',
      subtitle: 'Size, mass, excess heat, fast spin and differential rotation',
      images: [
        { src: IMG + 'ch09_s003_1.jpg', alt: 'Hubble image of Jupiter with the Great Red Spot beside a table of Jupiter’s vital statistics', caption: 'Slide 3 — Fig 9-1: Jupiter’s vital statistics (5.20 au, 11.86-yr orbit, 9 h 50 m day, 318 Earth masses, density 1330 kg/m³, 89.8% H₂ + 10.2% He).' },
        { src: IMG + 'ch09_s011_1.jpg', alt: 'Cassini map of Jupiter unwrapped into a rectangle, showing bands that fade near the poles', caption: 'Slide 11 — Fig 9-4: Jupiter “unwrapped” — the banded belts and zones vanish near the poles.' },
        { src: IMG + 'ch09_s007_1.jpg', alt: 'Juno images of Jupiter’s polar regions crowded with cyclones', caption: 'Slides 7–8 — Fig 9-2: Juno’s views of Jupiter’s poles — clusters of cyclones up to 1000 km across.' }
      ],
      content: (
        <>
          <p>
            <strong>Jupiter is the largest and most massive planet</strong> in the solar system. It is 11.2 Earth diameters across
            (142,984 km at the equator — over 1,300 Earths would fit inside) and has <strong>318 Earth masses</strong>. All the other
            planets put together add up to only about 129 Earth masses, so Jupiter has roughly <strong>2½ times the mass of all the other
            planets combined</strong> (the slides say “more massive than all the other planets combined”; the test-bank answer is
            “twice”). Even so, its average density is only 1330 kg/m³ — barely more than water (1000 kg/m³) and a quarter of Earth’s. A
            planet that heavy and that light per cubic meter must be made mostly of the lightest elements: Jupiter’s atmosphere is
            89.8% hydrogen and 10.2% helium, with traces of methane, ammonia and water vapor.
          </p>
          <Table
            headers={['Jupiter fact', 'Value (Fig 9-1)', 'Why it matters']}
            rows={[
              ['Distance / orbit', '5.20 au; 11.86 years', 'The first giant beyond the asteroid belt'],
              ['Diameter', '11.2 Earth diameters', 'Largest planet'],
              ['Mass', '318 Earth masses (≈ 2½ × all other planets)', 'Most massive planet; still ~1/1000 of the Sun'],
              ['Average density', '1330 kg/m³ (0.24 × Earth)', 'Low density → mostly H and He'],
              ['Rotation', '9 h 50 m (equator), 9 h 55 m (interior)', 'Fastest spin of any planet → flattened, banded'],
              ['Cloud-top temperature', '165 K (−108 °C)', 'Cold enough for ammonia ice clouds'],
              ['Energy budget', 'Radiates ≈ 2 × the energy it receives', 'Has its own internal heat']
            ]}
          />
          <Callout kind="info" title="Jupiter gives off about twice the energy it gets from the Sun">
            Infrared measurements show Jupiter radiates roughly twice as much energy as it absorbs from sunlight. The extra is heat from
            inside: energy left over from Jupiter’s formation, plus heat released as the planet very slowly contracts (gravitational
            energy turning into heat). It is <em>not</em> nuclear fusion — Jupiter would need about 80 times more mass to become a star.
          </Callout>
          <p>
            <strong>A fast-spinning fluid ball.</strong> Jupiter rotates in under 10 hours — the shortest day of any planet. That spin
            flings the equator outward, so Jupiter is visibly flattened (its polar diameter is about 7% smaller than its equatorial
            diameter). Because Jupiter has <strong>no solid surface</strong>, different latitudes don’t have to turn together: clouds near
            the equator lap the planet in 9 h 50 m, higher latitudes in about 9 h 55 m. That is <strong>differential rotation</strong>
            (the Sun does the same thing — Ch 11).
          </p>
          <p>
            <strong>Belts, zones and zonal flow.</strong> Jupiter’s face is striped with dark reddish <strong>belts</strong> and light
            <strong> zones</strong> running parallel to the equator. Each band flows steadily east or west — a <strong>zonal flow</strong>,
            very different from Earth’s swirling weather systems. The bands are the framework for turbulent eddies and for rotating storms
            built like hurricanes (next block). Near the poles the neat banding breaks down (Fig 9-4); the Juno spacecraft, orbiting
            Jupiter since 2016, found the poles packed with clusters of giant cyclones (Fig 9-2).
          </p>
          <AnchorImage src={IMG + 'ch09_s009_1.jpg'} alt="Juno close-up images of Jupiter’s brown and white ovals and equatorial clouds" caption="Slides 9–10 — Fig 9-3: Juno close-ups — wind, rapid rotation, internal heat and chemistry make the banded pattern, brown and white ovals and countless small storms." />
          <Mnemonic title="Jupiter is the sweaty fat guy at the gym" means="Jupiter radiates ≈ 2× the energy it receives because it still holds heat from its formation and slow contraction; it is ≈ 2½× the mass of all other planets combined.">
            Jupiter is the fat guy who finished his workout 4.6 billion years ago and is <em>still</em> sweating — he gives off twice the
            heat the Sun puts into him because he’s still cooling down and slowly sagging (contracting). He also weighs more than twice
            everybody else in the gym combined, and he spins so fast (under 10 hours) his gut bulges out at the equator.
          </Mnemonic>
          <ExamTip>
            Quiz 8 #1–#3 asked: biggest planet (Jupiter), Jupiter’s mass compared with the others (“twice the mass of all other planets
            combined” is the keyed choice; the real ratio is ≈ 2½), and Jupiter’s energy budget (it radiates ≈ 2× what it receives — some
            answer keys elsewhere vary, but 2× is right). Variants: fastest-rotating planet, what powers the excess heat (leftover heat +
            contraction, not fusion), and what differential rotation means.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'jupiter-weather',
      title: 'Belts, zones, cloud layers & the Great Red Spot',
      subtitle: 'Rising and sinking gas, three cloud decks, and centuries-old storms',
      images: [
        { src: IMG + 'ch09_s017_1.jpg', alt: 'Diagram of rising gas in light zones and sinking gas in dark belts on Jupiter', caption: 'Slides 17–18 — Fig 9-8: Zones (light) are rising gas with high clouds; belts (dark) are sinking gas with lower clouds.' },
        { src: IMG + 'ch09_s012_1.jpg', alt: 'Voyager image of the Great Red Spot with turbulent clouds flowing around it', caption: 'Slide 12 — Fig 9-5: The Great Red Spot (1979) — counterclockwise circulation about every 6 days; clouds are forced around it.' },
        { src: IMG + 'ch09_s015_1.jpg', alt: 'Temperature profiles of Jupiter and Saturn with ammonia, ammonium hydrosulfide and water cloud layers', caption: 'Slides 15–16 — Fig 9-7: Three cloud layers — NH₃ on top, NH₄SH in the middle, H₂O at the bottom; Saturn’s are spread over a much greater depth.' }
      ],
      content: (
        <>
          <p>
            <strong>Why the stripes?</strong> Heat leaking out of Jupiter’s interior drives convection, just like a pot of soup on a
            stove. In the light-colored <strong>zones</strong>, warm gas rises; as it rises it cools, ammonia condenses, and bright white
            clouds form at high altitude. In the dark <strong>belts</strong>, gas that has cooled sinks back down and warms up, so the high
            white clouds evaporate and we see down to deeper, darker cloud layers. Jupiter’s rapid differential rotation smears these
            rising and sinking regions into bands that wrap all the way around the planet, with strong winds running along the boundaries.
          </p>
          <Table
            headers={['', 'Zones', 'Belts']}
            rows={[
              ['Color', 'Light (white / cream)', 'Dark (reddish-brown)'],
              ['Gas motion', 'Rising (warmed from below)', 'Sinking (cooled gas descending)'],
              ['Clouds we see', 'High-altitude ammonia-ice clouds', 'Lower, deeper cloud layers'],
              ['Temperature at the visible clouds', 'Cooler (higher up)', 'Warmer (deeper down)']
            ]}
          />
          <p>
            <strong>Three cloud decks.</strong> All of Jupiter’s visible weather happens in the outermost ~100 km of its atmosphere. Fig 9-7
            shows three layers, set by the temperature at which each chemical condenses: <strong>ammonia (NH₃) ice</strong> clouds on top
            (white), <strong>ammonium hydrosulfide (NH₄SH)</strong> clouds in the middle (tan to brown), and <strong>water (H₂O)</strong>
            ice and droplets at the bottom. Trace compounds (sulfur, phosphorus and organic molecules, colored by sunlight) give the reds
            and browns. The Galileo probe (1995) found that the decks are patchy — there are clear, cloud-free areas.
          </p>
          <Callout kind="warn" title="Methane is NOT a Jupiter cloud">
            Quiz 8 #7 keys “ice crystals of methane, ammonia and water.” Pick it — it’s the only choice with ammonia and water — but know
            that methane stays a gas at Jupiter’s temperatures. White methane-ice clouds are a feature of the much colder Uranus and
            Neptune. The real Jupiter list is ammonia, ammonium hydrosulfide, water.
          </Callout>
          <p>
            <strong>The Great Red Spot</strong> is a giant storm in Jupiter’s southern hemisphere, wider than Earth. It is a high-pressure
            system whose gas circulates counterclockwise about once every 6 days, and its cloud tops stand higher than the clouds around
            it. It has been watched continuously for well over a century and possibly since the 1660s. Why does it last so long when
            Earth’s hurricanes die in days? Hurricanes weaken over land, but Jupiter has no land — and the spot keeps swallowing smaller
            storms. Clouds that run into it are forced to flow around it, and when other ovals pass nearby the whole region churns “like
            batter in a two-bladed blender” (Fig 9-5).
          </p>
          <p>
            Storms on Jupiter come and go, and they can merge. For 60 years three white ovals (FA, DE, BC) drifted along the same latitude;
            between 1998 and 2000 they merged into one white oval (BA), which turned red and was nicknamed <strong>Red Spot Jr.</strong> in
            2006 (Fig 9-6).
          </p>
          <AnchorImage src={IMG + 'ch09_s013_1.jpg'} alt="Sequence of Hubble images showing three white ovals merging into Red Spot Jr." caption="Slides 13–14 — Fig 9-6: Three white ovals (FA, DE, BC) merged into oval BA (1998–2000), which became Red Spot Jr. in 2006." />
          <p>
            <strong>Saturn has the same three cloud layers</strong>, but its weaker gravity and colder atmosphere spread them over about
            three times the depth and push them deeper under haze (Fig 9-7b). That is why Saturn’s bands look muted and washed out.
          </p>
          <Mnemonic title="Zits rise, guts sink" means="Zones = light, rising gas, high clouds; belts = dark, sinking gas, lower clouds.">
            <strong>Z</strong>ones are <strong>z</strong>its — white bumps pushing <em>up</em> (rising warm gas, high white clouds).
            <strong> B</strong>elts are where your beer gut sinks over your <strong>b</strong>elt — dark, <em>down</em>, and deeper.
          </Mnemonic>
          <Mnemonic title="Jupiter’s cloud deck: piss, farts, then water" means="Cloud layers from top to bottom: ammonia (NH₃), ammonium hydrosulfide (NH₄SH), water (H₂O).">
            Sniff your way down through Jupiter’s clouds: the top layer smells like <strong>piss</strong> (ammonia), the middle is the
            rotten-egg <strong>fart</strong> layer (ammonium hydro<em>sulfide</em>), and at the bottom you finally hit <strong>water</strong>.
            No methane in Jupiter’s clouds — that gassy shit is for the ice giants.
          </Mnemonic>
          <ExamTip>
            Quiz 8 #4–#7: dark reddish bands are <strong>belts</strong> (“zones” is the trap), the Great Red Spot is on
            <strong> Jupiter</strong> and is a <strong>storm</strong>, and Jupiter’s clouds are ammonia/water ice (keyed with methane).
            Expect variants on why zones are light (rising gas), why the GRS lasts so long, and why Saturn’s bands are fainter.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'giant-interiors',
      title: 'Inside the gas giants: metallic hydrogen, magnetism & Shoemaker–Levy 9',
      subtitle: 'Four interior layers, the biggest magnetosphere, aurorae, lightning and a comet’s death',
      images: [
        { src: IMG + 'ch09_s019_1.jpg', alt: 'Cutaway diagrams of Jupiter and Saturn showing rocky core, liquid water shell, liquid metallic hydrogen and liquid hydrogen', caption: 'Slide 19 — Fig 9-9: Jupiter and Saturn — rocky core, liquid-water shell, liquid metallic hydrogen, liquid molecular hydrogen, thin atmosphere.' },
        { src: IMG + 'ch09_s020_1.jpg', alt: 'Diagram of Jupiter’s magnetosphere with radiation belts, Io and Europa tori, and a long magnetotail', caption: 'Slides 20–21 — Fig 9-10a: Jupiter’s magnetosphere — radiation belts reach the Galilean moons; Io and Europa feed plasma tori; the magnetotail stretches 500+ million km.' },
        { src: IMG + 'ch09_s024_1.jpg', alt: 'Hubble image of the fragments of Comet Shoemaker-Levy 9 strung out in a line', caption: 'Slide 24 — Fig 9-11a: Comet Shoemaker–Levy 9, torn into at least 21 pieces by Jupiter’s gravity in July 1992.' }
      ],
      content: (
        <>
          <p>
            <strong>No surface, just squeeze.</strong> If you dropped into Jupiter you would never land: the gas just gets denser and
            hotter until it is effectively liquid. The interiors of both Jupiter and Saturn are thought to have <strong>four regions</strong>
            (Fig 9-9): a <strong>rocky (terrestrial) core</strong> several times Earth’s mass, a shell of <strong>liquid water</strong>, a
            thick layer of <strong>liquid metallic hydrogen</strong>, and a mantle of ordinary <strong>liquid (molecular) hydrogen</strong>.
            The atmosphere — everything we actually see — is a thin skin on top, and convection in the hydrogen below drives the belts and
            zones. Juno’s gravity measurements suggest Jupiter’s core may be partly dissolving into the layers around it.
          </p>
          <p>
            <strong>Liquid metallic hydrogen</strong> forms where the pressure reaches millions of atmospheres: hydrogen molecules are
            crushed so tightly that their electrons are no longer tied to particular atoms and roam freely — exactly what makes a metal a
            metal. So this layer <strong>conducts electricity</strong>. Saturn, with less than a third of Jupiter’s mass, has less
            internal pressure, so it has a <em>thinner</em> metallic-hydrogen layer and a relatively bigger rocky core.
          </p>
          <Callout kind="warn" title="“Gas giant” doesn’t mean gas all the way down">
            Most of Jupiter’s and Saturn’s interiors are <em>liquid</em> hydrogen (ordinary and metallic) under enormous pressure — not gas,
            and not hot gas like a star. Their low average density tells you the main ingredient is hydrogen (plus helium), not ice,
            water or rock.
          </Callout>
          <p>
            <strong>The magnetic fields.</strong> A planetary magnetic field needs a moving, electrically conducting fluid — a dynamo.
            Jupiter’s thick metallic hydrogen, stirred by convection and spun by a 10-hour rotation, makes the strongest planetary field in
            the solar system: about <strong>14 times Earth’s</strong> at the cloud tops and about 19,000 times Earth’s in total strength
            (Table 9-1). Its <strong>magnetosphere</strong> is the largest structure in the solar system. Ion-trapping radiation belts like
            Earth’s Van Allen belts (Ch 7) extend out past the Galilean moons; gas from Io and Europa forms doughnut-shaped
            <strong> plasma tori</strong>; and the solar wind stretches the field into a <strong>magnetotail</strong> often more than 500
            million km long — sometimes reaching all the way to Saturn.
          </p>
          <AnchorImage src={IMG + 'ch09_s022_1.jpg'} alt="Hubble ultraviolet image of a glowing auroral oval at Jupiter’s pole" caption="Slide 22 — Fig 9-10b: High-energy particles trapped in the magnetosphere make Jupiter’s upper atmosphere glow in aurorae." />
          <AnchorImage src={IMG + 'ch09_s023_1.jpg'} alt="Galileo night-side images of lightning flashes in Jupiter’s water clouds" caption="Slide 23 — Fig 9-10c: Lightning storms in Jupiter’s water-cloud layer — single flashes far more powerful than any lightning on Earth." />
          <p>
            <strong>Comet Shoemaker–Levy 9 (SL-9).</strong> This comet had been captured into orbit around Jupiter. On July 7, 1992, it
            passed so close that Jupiter pulled much harder on its near side than its far side; that difference — the <strong>tidal
            force</strong> — overwhelmed the weak gravity holding the loose comet together, and it broke into at least 21 pieces strung out
            like pearls. The fragments came back and slammed into Jupiter between July 16 and 22, 1994. Astronomers expected white scars
            (condensing ammonia or water) but saw dark ones, probably carbon compounds from the comet. The lesson: giant planets sweep up and
            shred small bodies — the same tidal physics as the <strong>Roche limit</strong> that keeps Saturn’s rings from forming a moon
            and will one day destroy Triton.
          </p>
          <AnchorImage src={IMG + 'ch09_s025_1.jpg'} alt="Hubble visible and ultraviolet images of dark impact scars on Jupiter from Shoemaker-Levy 9" caption="Slide 25 — Fig 9-11b: Dark SL-9 impact sites in visible (left) and ultraviolet (right) light; aurorae show in the UV image." />
          <Mnemonic title="A giant planet is built like a frat party" means="Jupiter/Saturn interior from the center out: rocky core → liquid water → liquid metallic hydrogen → liquid (ordinary) hydrogen → thin atmosphere.">
            From the inside out: a <strong>rock-hard</strong> core, a <strong>wet</strong> layer (water), a <strong>heavy-metal</strong>
            mosh pit (liquid metallic hydrogen — the part that’s electric and makes the magnetic field), then a giant sloshing ocean of
            <strong> liquor</strong> (liquid hydrogen), with a thin cloud of vape smoke (the atmosphere) on top. The heavy-metal pit is
            what makes Jupiter’s field so damn strong.
          </Mnemonic>
          <ExamTip>
            Quiz 8 #8, #9 and #14: low density despite huge mass → mostly <strong>hydrogen and helium</strong>; Jupiter’s magnetic field is
            <strong> much more powerful than Earth’s</strong>; Saturn’s interior is mostly <strong>hydrogen</strong>. The test bank also
            asks what <em>generates</em> Jupiter’s field — answer: electric currents in rapidly rotating liquid metallic hydrogen.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'galilean-moons',
      title: 'The Galilean moons: Io, Europa, Ganymede & Callisto',
      subtitle: 'A mini solar system — rocky and hot inside, icy and dead outside',
      images: [
        { src: IMG + 'ch09_s026_1.jpg', alt: 'The four Galilean moons to scale with cutaways of their interiors', caption: 'Slides 26–27 — Fig 9-12: The Galilean moons to scale, with interiors: Io and Europa are Moon-sized and rocky; Ganymede and Callisto are Mercury-sized with thick water-ice layers.' },
        { src: IMG + 'ch09_s028_1.jpg', alt: 'Voyager and Galileo images of Io’s colorful sulfur surface and erupting volcanoes', caption: 'Slides 28–29 — Fig 9-13: Io — sulfur-colored surface, the 100-km plume of Prometheus, lava flows at Tvashtar Patera and an eruption of Pilan Patera.' },
        { src: IMG + 'ch09_s030_1.jpg', alt: 'Galileo image of Europa’s cracked icy surface and Hubble image of possible water plumes', caption: 'Slides 30–31 — Fig 9-14: Europa — streaked, cracked ice (streaks 20–40 km wide) and possible water plumes near the south pole.' }
      ],
      content: (
        <>
          <p>
            Galileo discovered Jupiter’s four big moons in 1610 — proof that not everything orbits Earth (Ch 2). In order outward from
            Jupiter they are <strong>Io, Europa, Ganymede and Callisto</strong>. They form a miniature solar system: the inner two are about
            the size and density of our Moon and are <strong>rocky</strong>; the outer two are about the size of Mercury but have low
            densities because they contain thick layers of <strong>water ice</strong>. Why the pattern? The young Jupiter glowed hot, so
            close to it only rock could condense; farther out, ice survived — Jupiter’s own version of the solar system’s snow line (Ch 6).
          </p>
          <Figure caption="Distances to scale, moon sizes exaggerated. Io, Europa and Ganymede are locked in a 1 : 2 : 4 orbital resonance.">
            <GalileanLineup />
          </Figure>
          <Table
            headers={['Moon (from Jupiter out)', 'Size', 'Density', 'Surface', 'Headline fact']}
            rows={[
              ['Io', '3640 km (≈ our Moon)', '≈ 3.5 g/cm³ (rocky)', 'Yellow-orange sulfur compounds; no impact craters', 'Most volcanically active body in the solar system — tidal heating'],
              ['Europa', '3120 km (a bit smaller than our Moon)', '≈ 3.0 g/cm³ (rocky + ice shell)', 'Smooth water ice criss-crossed by cracks and ridges; few craters', 'Liquid-water ocean under the ice; water plumes; a top target for life'],
              ['Ganymede', '5270 km (bigger than Mercury)', '≈ 1.9 g/cm³ (half ice)', 'Dark, old, cratered terrain + bright, grooved, younger terrain', 'Largest AND most massive moon in the solar system; has its own magnetic field'],
              ['Callisto', '4820 km (≈ Mercury)', '≈ 1.8 g/cm³ (ice + rock)', 'Saturated with craters; huge Valhalla impact basin', 'Ancient, frozen, geologically inactive']
            ]}
          />
          <p>
            <strong>Io: the pizza moon with volcanoes.</strong> Io has hundreds of volcanoes; plumes from Prometheus rise 100 km and it has
            erupted in every image since Voyager (1979). Sulfur compounds paint the surface yellow, orange, red and white, and fresh lava
            buries craters as fast as they form. The heat source is <strong>tidal heating</strong>. Io orbits close to enormous Jupiter, and
            it is locked in an <strong>orbital resonance</strong> with Europa and Ganymede: Io goes around 4 times for every 2 Europa orbits
            and 1 Ganymede orbit. Those regular, repeated tugs keep Io’s orbit from ever becoming perfectly circular. As Io’s distance from
            Jupiter changes slightly, Jupiter’s tidal stretch on it changes too, flexing the moon’s interior back and forth (by up to about
            100 m). That constant kneading heats Io by friction — like a paperclip getting hot when you bend it back and forth.
          </p>
          <Callout kind="warn" title="Io is NOT heated by the Sun or by radioactivity">
            Our Moon is the same size and has been geologically dead for billions of years — radioactivity in a Moon-sized body isn’t
            enough. Io is five times farther from the Sun than our Moon. The difference is <em>tides</em>: Jupiter’s pull plus the resonance
            with Europa and Ganymede. Choose the answer that mentions tidal flexing and the other Galilean moons.
          </Callout>
          <p>
            <strong>Europa: an ocean under the ice.</strong> Europa’s bright surface is water ice with very few craters, so it is young and
            constantly renewed. Long cracks and ridges (Fig 9-15a) trace tidal stresses; jumbled “chaos” regions show liquid water activity
            underground; and domes called <strong>lenticulae</strong> form where warmer ice and debris rise by convection, like blobs in a
            lava lamp (Fig 9-15c, d). Hubble has spotted possible water plumes near the south pole. Weaker tidal heating than Io’s is enough
            to keep a salty liquid-water ocean beneath the ice — which is why Europa is one of the best places to look for life (Ch 20).
          </p>
          <AnchorImage src={IMG + 'ch09_s032_1.jpg'} alt="Europa surface features: ice plains, mineral ridges, jumbled terrain, domes and a lava lamp comparison" caption="Slides 32–34 — Fig 9-15: Europa’s smooth ice plains, mineral ridges from upwelling water, jumbled terrain, and lenticulae domes rising like blobs in a lava lamp." />
          <p>
            <strong>Ganymede: the biggest moon.</strong> At 5270 km across, Ganymede is larger than the planet Mercury (though only about
            half Mercury’s mass, since it is about half ice) and is the largest and most massive moon in the solar system. Its surface has
            two kinds of terrain: <strong>dark terrain</strong> — older, rougher and heavily cratered, like the huge Galileo Regio, the
            largest remnant of its ancient crust — and <strong>bright terrain</strong> — younger, smoother, grooved with parallel ridges made
            by tectonic stretching. Large impacts punch through to clean ice and leave white craters.
          </p>
          <AnchorImage src={IMG + 'ch09_s035_1.jpg'} alt="Ganymede showing the dark circular Galileo Regio and lighter grooved terrain" caption="Slide 35 — Fig 9-16: Ganymede — dark Galileo Regio (old crust), lighter tectonically deformed regions, and white craters." />
          <AnchorImage src={IMG + 'ch09_s036_1.jpg'} alt="Close-up of Ganymede’s dark cratered terrain next to bright grooved terrain" caption="Slide 36 — Fig 9-17: Two surfaces of Ganymede — old, cratered dark terrain beside younger, ridged bright terrain." />
          <p>
            <strong>Callisto: the dead one.</strong> The outermost Galilean moon is almost exactly the size of Mercury. Its icy surface is
            saturated with craters — the oldest surface of the four — including the giant multi-ringed Valhalla basin. Callisto shows no
            sign of internal activity; it gets almost no tidal heating that far out. Spires of ice and dark material, probably thrown up by
            impacts, slowly erode as the dark material absorbs sunlight.
          </p>
          <AnchorImage src={IMG + 'ch09_s037_1.jpg'} alt="Callisto’s heavily cratered surface with the Valhalla ring basin and close-up of icy spires" caption="Slides 37–38 — Fig 9-18: Callisto — the Valhalla impact basin and impact-thrown spires on a frozen, geologically inactive world." />
          <Mnemonic title="I Ejaculate, Europa’s wet, Ganymede’s girthy, Callisto’s crusty" means="Order from Jupiter: Io, Europa, Ganymede, Callisto. Io = volcanic eruptions; Europa = liquid ocean; Ganymede = largest moon; Callisto = ancient, cratered, dead.">
            Read it from Jupiter outward. <strong>I</strong>o <strong>e</strong>rupts constantly — it can’t stop blowing hot sulfur loads
            because Jupiter keeps squeezing it. <strong>E</strong>uropa is <strong>wet</strong> underneath (an ocean under the ice).
            <strong> G</strong>anymede is the <strong>girthiest</strong> moon in the solar system — bigger than Mercury. <strong>C</strong>allisto
            is the <strong>crusty</strong> old one in the back that nobody has touched in four billion years — nothing but craters. The
            farther from Jupiter’s squeezing, the less action.
          </Mnemonic>
          <ExamTip>
            Quiz 8 #11–#13: the volcanically active moon is <strong>Io</strong>; its activity comes from tidal flexing driven by the
            other Galilean moons (the keyed choice, not “highly eccentric orbit” or radioactivity); the most massive moon is
            <strong> Ganymede</strong> (Titan is the trap). Expect order-from-Jupiter, Europa’s ocean, and why density drops outward.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'jupiter-small-moons-ring',
      title: 'Jupiter’s small moons, faint ring & plasma tori',
      subtitle: 'Dozens of moons, a dusty ring made from moon debris, and Io’s doughnut of plasma',
      images: [
        { src: IMG + 'ch09_s039_1.jpg', alt: 'Images of Jupiter’s four small irregular inner moons Metis, Adrastea, Amalthea and Thebe', caption: 'Slide 39 — Fig 9-19: Jupiter’s four irregular inner moons (Metis, Adrastea, Amalthea, Thebe).' },
        { src: IMG + 'ch09_s040_1.jpg', alt: 'Cutaway diagram of Jupiter’s rings aligned with the orbits of its inner moons', caption: 'Slide 40 — Fig 9-20a: Jupiter’s rings are made of debris blasted off Adrastea, Metis, Amalthea and Thebe.' },
        { src: IMG + 'ch09_s041_1.jpg', alt: 'New Horizons image of a section of Jupiter’s faint ring', caption: 'Slide 41 — Fig 9-20b: Jupiter’s faint ring from New Horizons — bright outer rings of pebble-to-rock-sized pieces; the rest is dust.' }
      ],
      content: (
        <>
          <p>
            <strong>Many moons.</strong> Besides the four Galilean moons, Jupiter has four small <strong>inner moons</strong> — Metis,
            Adrastea, Amalthea and Thebe — and dozens of small outer moons, most only a few kilometers across. Many of the outer ones orbit
            backward (retrograde), a sign they are captured asteroids. The count keeps changing as telescopes improve: the 11th-edition era
            count was 69–79, the test bank says “more than 60,” and Jupiter now has about 95 confirmed moons. Any answer that says
            “dozens/many” fits; “only 4” describes just the Galilean moons.
          </p>
          <p>
            The inner moons are irregular, oval, potato-shaped bodies, too small for their gravity to pull them round. Craters haven’t been
            resolved on Adrastea and Metis, but their lumpy shapes strongly suggest heavy cratering. All are named for mythological figures
            connected with Jupiter (Zeus).
          </p>
          <p>
            <strong>Jupiter’s ring</strong> was discovered by Voyager 1 in 1979. It is faint and dark — nothing like Saturn’s bright icy
            rings. Micrometeoroids constantly blast dust off the small inner moons, whose weak gravity can’t hold it, so the dust spreads
            into rings along their orbits (Fig 9-20a). The three outer bright rings contain pebble- to rock-sized fragments; the rest is
            dust. The brightest part is about 6000 km wide; its outer edge is sharp, its inner edge fuzzy, and a thin sheet of material
            extends all the way down to the cloud tops.
          </p>
          <p>
            <strong>Plasma tori.</strong> Gas escaping from Io’s volcanoes (and from Europa) is ionized — stripped of electrons — and caught
            by Jupiter’s rapidly rotating magnetic field. The result is a doughnut (torus) of charged gas, a <strong>plasma torus</strong>,
            along each moon’s orbit. Plasma flows inward along the magnetic field lines into Jupiter’s atmosphere, helping power its
            aurorae.
          </p>
          <AnchorImage src={IMG + 'ch09_s042_1.jpg'} alt="Diagram of Io’s and Europa’s plasma tori around Jupiter with magnetic field lines" caption="Slide 42 — Fig 9-20c: Io’s and Europa’s plasma tori; plasma flows inward along Jupiter’s magnetic field lines." />
          <Table
            headers={['Planet', 'Ring system (all four giants have one)']}
            rows={[
              ['Jupiter', 'Faint, thin, dark — dust knocked off small inner moons'],
              ['Saturn', 'Broad, bright — water ice and ice-coated rock in thousands of ringlets'],
              ['Uranus', 'Thin, dark, narrow rings (found in 1977 by stellar occultation)'],
              ['Neptune', 'Thin, dark rings (two main rings + fainter ones)']
            ]}
          />
          <ExamTip>
            Quiz 8 #10 asked how many moons Jupiter has (“more than 60” — still true, though the real count is now ≈ 95). Expect “where does
            Jupiter’s ring material come from” (dust off the small inner moons) and “what is Io’s torus made of” (ionized gas, mainly sulfur
            and oxygen, from Io’s volcanoes).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'saturn-planet',
      title: 'Saturn: the floating, washed-out twin',
      subtitle: 'Lowest density, muted bands, a polar hexagon, seasons, and rings that vanish every ~15 years',
      images: [
        { src: IMG + 'ch09_s043_1.jpg', alt: 'Saturn with ultraviolet aurora at its south pole beside its vital statistics table', caption: 'Slides 43–44 — Fig 9-21: Saturn’s vital statistics (9.57 au, 29.4-yr orbit, 95.2 Earth masses, density 687 kg/m³, 26.7° tilt) and a southern aurora.' },
        { src: IMG + 'ch09_s045_1.jpg', alt: 'Cassini false-color image of the hexagon-shaped cloud pattern at Saturn’s north pole', caption: 'Slide 45 — Fig 9-22a: The ~30,000-km hexagon of clouds around Saturn’s north pole.' },
        { src: IMG + 'ch09_s052_1.jpg', alt: 'Diagram of Saturn’s orbit showing the rings seen at different tilts from Earth with photographs', caption: 'Slides 52–53 — Fig 9-25: Saturn’s rings keep a fixed 27° tilt, so from Earth we see them at changing angles — edge-on (nearly invisible) about every 15 years.' }
      ],
      content: (
        <>
          <p>
            Saturn is the second-largest planet (9.45 Earth diameters) with 95 Earth masses, orbiting at 9.57 au every 29.4 years. Its
            interior is like Jupiter’s — rocky core, liquid metallic hydrogen, liquid hydrogen — but with a bigger core and less metallic
            hydrogen. Its atmosphere is 96.3% H₂ and 3.3% He: less helium than Jupiter’s, probably because helium droplets “rain” down into
            Saturn’s interior. That sinking helium releases heat, part of the reason Saturn, like Jupiter, gives off more energy than it
            receives.
          </p>
          <Callout kind="tip" title="Saturn would float in a (very large) bathtub">
            Saturn’s average density is <strong>687 kg/m³</strong> (0.69 g/cm³) — the <strong>lowest of any planet</strong> and less than
            water (1000 kg/m³). It has less mass than Jupiter to squeeze its hydrogen, so it stays puffier. It also spins in about 10.2
            hours, so it is the most flattened planet: its polar diameter is about 10% smaller than its equatorial diameter.
          </Callout>
          <p>
            <strong>Muted bands.</strong> Saturn has belts and zones and the same three cloud decks as Jupiter (ammonia, ammonium
            hydrosulfide, water), but its weaker gravity and colder temperatures (93 K at the cloud tops) spread the decks over a much larger
            range of altitude, deeper beneath haze. Seen through all that haze, Saturn is a soft butterscotch with little contrast between
            its clouds.
          </p>
          <p>
            <strong>Polar weather.</strong> Around Saturn’s north pole is a <strong>hexagon</strong> of clouds about 30,000 km across that
            rotates more slowly than the belts and zones around it; its origin is still being investigated. Both poles host huge storms —
            the north pole has a cyclone you can look straight down into (Fig 9-22c), and near-infrared images show thick clouds as dark
            spots in the south polar region. Storms on Saturn merge just as they do on Jupiter (two 1000-km storms combined in 2004), and in
            2011 a giant storm wrapped all the way around the northern mid-latitudes.
          </p>
          <AnchorImage src={IMG + 'ch09_s046_1.jpg'} alt="Cassini visible-light image of storms covering and encircling Saturn’s north pole" caption="Slide 46 — Fig 9-22b: Saturn’s north pole covered and encircled by huge storms (Cassini, 2012)." />
          <AnchorImage src={IMG + 'ch09_s047_1.jpg'} alt="Looking down into the eye of the cyclone at Saturn’s north pole" caption="Slide 47 — Fig 9-22c: Looking down into the cyclone at Saturn’s north pole." />
          <AnchorImage src={IMG + 'ch09_s048_1.jpg'} alt="Near-infrared image of Saturn’s south polar region with dark spots of thick cloud" caption="Slide 48 — Fig 9-22d: Saturn’s south polar region in near-infrared; dark spots are thick clouds." />
          <AnchorImage src={IMG + 'ch09_s049_1.jpg'} alt="Sequence of Cassini images of two storms merging and a storm spreading around Saturn in 2011" caption="Slides 49–50 — Fig 9-23: Two hurricane-like storms merge (2004, each ~1000 km across); a great storm sweeps around the northern mid-latitudes (2011)." />
          <p>
            <strong>Seasons.</strong> Saturn’s equator is tilted 27° to its orbit, so — like Earth — it has seasons, each about 7 Earth years
            long. As northern summer approached (solstice in May 2017), the north polar region changed color, probably because stronger
            sunlight produced more of a light-sensitive chemical haze (Fig 9-24).
          </p>
          <AnchorImage src={IMG + 'ch09_s051_1.jpg'} alt="Natural-color images showing Saturn’s north polar region changing color over four years" caption="Slide 51 — Fig 9-24: Seasonal color change at Saturn’s north pole over 4 Earth years, leading up to summer (May 2017)." />
          <p>
            <strong>Why the rings “disappear” about every 15 years.</strong> The rings lie in Saturn’s equatorial plane, tilted 27° to the
            orbit, and that plane keeps the same orientation in space as Saturn orbits — just as Earth’s axis keeps its 23½° tilt. So over
            one 29.4-year orbit we see the rings from above, edge-on, from below, and edge-on again. Edge-on, rings only tens of meters thick
            almost vanish. Two edge-on views per orbit ≈ one every 15 years (most recently in 2025).
          </p>
          <Mnemonic title="Saturn: the fluffy ass that floats" means="Saturn has the lowest density of any planet (687 kg/m³), less than water; Saturn’s bands are muted because its cloud layers are spread out under haze.">
            Saturn is the big fluffy ass of the solar system — so full of hot air (hydrogen) that it would float in the bathtub
            (0.69 g/cm³, less than water). It’s also the washed-out twin: same three cloud layers as Jupiter, but spread out and buried
            under haze like a pale ass under sweatpants — no contrast.
          </Mnemonic>
          <ExamTip>
            Quiz 8 #14–#15: Saturn’s interior is mostly <strong>hydrogen</strong>, and Saturn has the <strong>lowest average density</strong>
            (other students’ sets phrase it as “would float in water”). Expect variants: why Saturn’s colors are muted, what the hexagon is,
            and why the rings vanish every ~15 years (edge-on geometry, not the rings changing).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'saturn-rings',
      title: 'Saturn’s rings, gaps, shepherd moons & the Roche limit',
      subtitle: 'Ice in thousands of ringlets, the Cassini and Encke divisions, resonances, spokes, and why rings aren’t moons',
      images: [
        { src: IMG + 'ch09_s058_1.jpg', alt: 'Cassini images of Saturn’s rings labeled D, C, B, A, F, G, E with the Cassini and Encke divisions and moons out to Rhea', caption: 'Slides 58–59 — Fig 9-29: Saturn’s ring system — D, C, B, Cassini division, A (Encke division, Pan), F (Prometheus, Pandora), G and the broad E ring out past the moons.' },
        { src: IMG + 'ch09_s054_1.jpg', alt: 'Cassini images of Saturn’s ringlets, moonlets in the A ring, the B ring edge, and the bright Cassini division seen from the night side', caption: 'Slides 54–55 — Fig 9-26: Thousands of ringlets; moonlets make ripples; seen from Saturn’s night side the dusty Cassini division is bright and the dense B ring dark.' },
        { src: IMG + 'ch09_s057_1.jpg', alt: 'Image of Saturn’s narrow, braided F ring with the shepherd moon Prometheus', caption: 'Slide 57 — Fig 9-28: The F ring and one of its shepherds — Prometheus and Pandora (~50 km each) confine it to a band ~100 km wide.' }
      ],
      content: (
        <>
          <p>
            <strong>What the rings are.</strong> Saturn’s rings are countless separate pieces of <strong>water ice and ice-coated rock</strong>,
            from dust grains to chunks as big as houses, each orbiting Saturn like a tiny moon. The ice makes them highly reflective — that
            is why they are so bright compared with the dark rings of the other giants. They are enormously broad (the main rings span
            about 270,000 km) but astonishingly thin: typically only tens of meters thick. The opening Cassini image shows Saturn’s rings as
            a razor-thin line.
          </p>
          <AnchorImage src={IMG + 'ch09_s001_1.jpg'} alt="Cassini image of Saturn with its rings seen nearly edge-on as a thin line and four moons" caption="Slide 1 — Saturn, four of its moons and its rings seen nearly edge-on: the rings are extremely thin." />
          <Figure caption="Schematic, distances in Saturn radii (R). Ring letters were assigned in order of discovery, not distance. Main rings lie inside the Roche limit; Mimas (3.1 R) and the big moons are outside it.">
            <RingMap />
          </Figure>
          <Table
            headers={['Ring / gap', 'Where', 'What to know']}
            rows={[
              ['D ring', 'Innermost, nearest the cloud tops', 'Very faint'],
              ['C ring', 'Inside the B ring', 'Faint, darker'],
              ['B ring', 'Middle of the main rings', 'Brightest, densest, widest; spokes appear here'],
              ['Cassini division', 'Between the B and A rings', 'Widest gap (~4800 km); found by G. D. Cassini in 1675; not empty, just thinly populated with fine particles; cleared mainly by a 2:1 resonance with Mimas'],
              ['A ring', 'Outer main ring', 'Contains the narrow Encke division, kept clear by the shepherd moon Pan'],
              ['F ring', 'Just outside A', 'Narrow (~100 km), braided; confined by shepherds Prometheus & Pandora'],
              ['G ring', 'Beyond F', 'Faint and dusty'],
              ['E ring', 'Broad, from ~3 to ~8 Saturn radii', 'Fed by water-ice jets from Enceladus'],
              ['Giant (Phoebe) ring', '6–18 million km from Saturn', 'Dust from Phoebe; as wide as 30 Saturns side by side; seen in infrared']
            ]}
          />
          <p>
            <strong>Ringlets and resonances.</strong> Up close, each major ring is made of hundreds to thousands of narrow
            <strong> ringlets</strong>, like the grooves on a record (Fig 9-31a). Small moonlets orbiting within the rings raise ripples and
            waves. Gaps form where moons tug repeatedly at the same spot — a <strong>resonance</strong>. A particle in the Cassini division
            would orbit exactly twice for every orbit of the moon Mimas, so it gets pulled the same way at the same point over and over until
            it is moved out of that orbit, just as small pushes timed to a swing make it go higher and higher.
          </p>
          <p>
            <strong>Shepherd moons.</strong> Small moons near or inside the rings herd the particles. <strong>Pan</strong>, the innermost
            known moon of Saturn, orbits inside the <strong>Encke division</strong> and sweeps it clear. <strong>Prometheus</strong> (just
            inside) and <strong>Pandora</strong> (just outside), each about 50 km across, confine the <strong>F ring</strong> to a band
            about 100 km wide; their passing makes the F ring braided and kinked and clumps its ice into large snowballs.
          </p>
          <AnchorImage src={IMG + 'ch09_s056_1.jpg'} alt="Image of the small moon Pan in the Encke division" caption="Slide 56 — Fig 9-27: Pan, the shepherd moon that keeps the Encke division clear of small debris; the innermost known moon of Saturn." />
          <p>
            <strong>Spokes.</strong> Dark, wedge-shaped markings sometimes sweep around the B ring like spokes on a rotating wheel. They are
            thought to be fine, electrically charged dust lifted out of the ring plane and moved by Saturn’s magnetic field.
          </p>
          <AnchorImage src={IMG + 'ch09_s061_1.jpg'} alt="High-resolution image of ringlets and dark spokes in Saturn’s rings" caption="Slides 61–62 — Fig 9-31: (a) the myriad ringlets of each ring; (b) dark spokes from charged dust moved by Saturn’s magnetic field." />
          <AnchorImage src={IMG + 'ch09_s060_1.jpg'} alt="Artist’s rendering of Saturn’s enormous outer ring to scale with an infrared image of Saturn" caption="Slide 60 — Fig 9-30: Saturn’s giant outer ring, 6–18 million km from the planet — as wide as 30 Saturns placed side by side." />
          <p>
            <strong>The Roche limit: why rings, not a moon.</strong> Gravity weakens with distance, so a moon close to a planet feels a
            noticeably stronger pull on its near side than on its far side. That difference — the <strong>tidal force</strong> — stretches
            the moon. Inside a certain distance, the <strong>Roche limit</strong> (about 2½ planet radii for a moon about as dense as its
            planet), the stretching beats the self-gravity holding a loose body together. So a moon that wanders inside is torn apart, and
            ring particles there can never clump into a moon. Saturn’s main rings lie inside its Roche limit; its large moons orbit outside
            it. (Small, solid moonlets such as Pan can survive inside because their material strength, not just gravity, holds them
            together.) The same rule tore apart Comet Shoemaker–Levy 9 and will destroy Triton.
          </p>
          <Callout kind="warn" title="Classic confusions">
            The Cassini division separates the <strong>B and A</strong> rings (not B and C). It is a <em>gap</em>, not a band of dark
            material, and it isn’t truly empty. And ring brightness depends on lighting: big icy chunks look bright when lit from the front,
            while fine dust lights up when you look toward the Sun (forward scattering) — that’s why the Cassini division glows in Fig
            9-26c.
          </Callout>
          <Mnemonic title="Ring order: Don’t Cum Before Asking — F***ing Gross, Eh?" means="Saturn’s rings from the planet outward: D, C, B, A, F, G, E; the Cassini division is the gap between B and A.">
            <strong>D</strong>on’t <strong>C</strong>um <strong>B</strong>efore <strong>A</strong>sking — <strong>F</strong>***ing
            <strong> G</strong>ross, <strong>E</strong>h? The first four are just the alphabet backwards (D-C-B-A); then F, G, and the
            giant E ring. The biggest crack is between <strong>B</strong> and <strong>A</strong> — the Cassini division — and Mimas keeps it
            open by pounding it with the same rhythm every second orbit.
          </Mnemonic>
          <Mnemonic title="Roche limit = the friend zone of death" means="Inside the Roche limit (≈ 2½ planet radii) tidal forces tear a moon apart and stop ring particles forming one — rings live inside, moons outside.">
            Get inside the Roche limit and the big guy’s tidal pull rips you apart like a cheap condom — so nothing in there can ever get it
            together into a moon. That’s why rings hang out <em>inside</em> the limit and real moons stay <em>outside</em>. SL-9 got too
            close and got shredded; Triton is headed there next.
          </Mnemonic>
          <ExamTip>
            Quiz 8 #16–#17: Saturn’s rings are <strong>water ice or ice-coated rock</strong>; the Cassini division is a <strong>wide, dark
            gap</strong> in the rings (between B and A). Expect: what shepherd moons do (Pan → Encke division; Prometheus & Pandora → F
            ring), what a resonance is, what spokes are, and why the rings lie inside the Roche limit.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'saturn-moons',
      title: 'Saturn’s moons: Titan, Enceladus & the oddballs',
      subtitle: 'A moon with weather, a moon with geysers, and a coal-black captive',
      images: [
        { src: IMG + 'ch09_s066_1.jpg', alt: 'Titan’s smoggy atmosphere, Xanadu highlands, riverbeds, methane lakes, Huygens surface image and interior diagram', caption: 'Slides 66–68 — Fig 9-33: Titan — orange smog, Xanadu highlands, methane/ethane riverbeds and lakes, the Huygens landing site (2005), and its layered interior.' },
        { src: IMG + 'ch09_s070_1.jpg', alt: 'Enceladus with cratered and crater-free terrain, blue tiger stripes, icy jets and interior diagram', caption: 'Slides 70–71 — Fig 9-35: Enceladus — old cratered terrain beside young crater-free terrain, blue “tiger stripes,” icy jets, and an interior with liquid water.' },
        { src: IMG + 'ch09_s063_1.jpg', alt: 'Montage of Saturn moons including Phoebe, Iapetus with its equatorial ridge and spongy Hyperion', caption: 'Slides 63–65 — Fig 9-32: Saturn’s diverse moons, including dark captured Phoebe, ridged Iapetus and sponge-like Hyperion.' }
      ],
      content: (
        <>
          <p>
            Saturn has the most known moons of any planet (dozens in the textbook; well over 200 after recent discoveries), but only seven
            are big enough to be round: Mimas, Enceladus, Tethys, Dione, Rhea, Titan and Iapetus. Most are icy, low-density worlds.
          </p>
          <p>
            <strong>Titan — the moon with weather.</strong> Titan (5150 km across) is the second-largest moon in the solar system, bigger
            than Mercury, and the <strong>only moon with a thick atmosphere</strong>: mostly <strong>nitrogen</strong>, with a surface
            pressure about 1.5 times Earth’s. Sunlight breaks apart methane high in the atmosphere; the fragments recombine into heavier
            <strong> hydrocarbons</strong> (molecules of hydrogen and carbon such as ethane and propane) and link into long-chain
            <strong> polymers</strong> that form an orange smog hiding the surface. At about −180 °C, methane and ethane are liquids, so
            Titan has a methane “water cycle”: clouds, rain, riverbeds meandering across the bright Xanadu highlands, and <strong>lakes and
            seas of liquid methane, ethane and propane</strong>. The Huygens probe landed on January 14, 2005, and photographed rounded
            “boulders” that are actually ice pebbles about 15 cm across. Beneath its ice crust Titan likely has a liquid-water ocean
            (Fig 9-33f).
          </p>
          <p>
            <strong>Enceladus — the moon that squirts.</strong> Enceladus is small (about 500 km across) but has two very different
            landscapes: an older, heavily cratered region and a younger, nearly crater-free region near the south pole, wrinkled by tectonic
            ridges. Across the south pole run blue <strong>“tiger stripes”</strong> — warm fractures where liquid wells up and freezes.
            Cassini saw <strong>jets of water-ice particles</strong> shooting out of them; much of that ice stays in orbit and feeds Saturn’s
            E ring. Tidal heating keeps a liquid-water ocean beneath the ice (Fig 9-35d), so Enceladus, like Europa, is a prime place to look
            for life.
          </p>
          <AnchorImage src={IMG + 'ch09_s069_1.jpg'} alt="Cassini image of heavily cratered Rhea with a bluish inset of exposed ice" caption="Slide 69 — Fig 9-34: Rhea (1530 km) is heavily cratered; bluish areas are ice exposed by impacts." />
          <Table
            headers={['Moon', 'What makes it special']}
            rows={[
              ['Titan', 'Largest Saturn moon (5150 km); thick N₂ atmosphere; orange hydrocarbon smog; methane/ethane rain, rivers, lakes; Huygens landed 2005'],
              ['Enceladus', 'Small but active; crater-free south pole with tiger stripes; water-ice jets feed the E ring; subsurface ocean'],
              ['Rhea', '1530 km; heavily cratered; impacts expose bluish ice'],
              ['Mimas', 'Its 2:1 resonance clears the Cassini division'],
              ['Iapetus', 'A ridge running along its equator — it cooled so fast the ridge never settled'],
              ['Hyperion', 'Ice-rich, sponge-like; crater walls never slumped to fill the floors (low gravity, tugs from Titan)'],
              ['Phoebe', 'Nonspherical, dark as coal, retrograde orbit, barely held by Saturn — captured from beyond Neptune; source of the giant ring']
            ]}
          />
          <Callout kind="info" title="Watery worlds of the outer solar system">
            Europa (Jupiter) and Enceladus (Saturn) both have young, cracked ice crusts, liquid-water oceans underneath, and water venting to
            space. Titan has liquid on its surface — but it’s methane and ethane, not water. All three get their heat from tides, not the Sun.
          </Callout>
          <Mnemonic title="Titan farts, Enceladus squirts" means="Titan = thick nitrogen atmosphere, hydrocarbon smog, lakes of liquid methane/ethane. Enceladus = south-pole tiger stripes spraying water-ice jets that feed the E ring.">
            <strong>Titan</strong> is a planet-sized fart cloud — a thick, smoggy nitrogen atmosphere with lakes of liquid methane and ethane
            (pure gas-station fumes). <strong>E</strong>nceladus is the little <strong>squirter</strong>: its south-pole tiger stripes spray
            water everywhere, and all that mess becomes the <strong>E</strong> ring.
          </Mnemonic>
          <ExamTip>
            No past quiz question was about Saturn’s moons directly, but Titan was the trap answer in Quiz 8 #13 (most massive moon —
            Ganymede wins). Likely final items: which moon has a thick atmosphere (Titan), which moon has geysers that feed a ring
            (Enceladus), and what a retrograde orbit like Phoebe’s implies (capture).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'uranus',
      title: 'Uranus: the sideways ice giant',
      subtitle: 'Herschel’s 1781 discovery, a 98° tilt, methane-blue color, water mantle, tilted magnetic field, dark rings and Miranda',
      images: [
        { src: IMG + 'ch09_s072_1.jpg', alt: 'Uranus and Neptune to scale with Earth beside their vital statistics tables', caption: 'Slides 72–74 — Fig 9-36: Uranus, Earth and Neptune to scale, with vital statistics (Uranus: 19.2 au, 84.1 yr, 14.5 Earth masses, 97.9° tilt; Neptune: 30.1 au, 164.8 yr, 17.1 Earth masses).' },
        { src: IMG + 'ch09_s075_1.jpg', alt: 'Diagram of Uranus orbiting the Sun with its axis lying nearly in the orbital plane', caption: 'Slides 75–76 — Fig 9-37: Uranus’s axis lies nearly in its orbital plane, so its seasons are hugely exaggerated.' },
        { src: IMG + 'ch09_s077_1.jpg', alt: 'Cutaways of Uranus and Neptune showing rocky core, liquid water mantle and hydrogen-helium layer', caption: 'Slide 77 — Fig 9-38: Uranus and Neptune — rocky core, large liquid-water mantle, outer layer of hydrogen and helium; no metallic hydrogen.' }
      ],
      content: (
        <>
          <p>
            <strong>Discovery.</strong> Uranus was discovered in 1781 by <strong>William Herschel</strong>, who noticed a “star” that showed a
            disk and moved — the first planet found with a telescope and the first discovered in recorded history (Mercury through Saturn
            were known since ancient times). This isn’t on the slides, but Quiz 8 #19 asked it.
          </p>
          <p>
            <strong>Vital statistics.</strong> Uranus orbits at 19.2 au every 84.1 years. It is about 4 Earth diameters across with 14.5
            Earth masses, a density of 1318 kg/m³, a 17.24-hour rotation, and cloud tops at a frigid 55 K. Its atmosphere is 82.5% H₂, 15.2%
            He and 2.3% <strong>methane</strong>. Methane absorbs red, orange and yellow light, so the sunlight that bounces back is mostly
            blue-green. Uranus looks nearly featureless: it has only a weak belt-and-zone system, though occasional clouds (each the size of
            Europe) and hurricane-like features show up in enhanced images.
          </p>
          <p>
            <strong>Tipped on its side.</strong> Uranus’s rotation axis is tilted <strong>97.9°</strong> (≈ 98°; some answer keys round it to
            “about 90°,” i.e., sideways), so the axis lies nearly in the plane of its orbit. As Uranus orbits, the axis keeps pointing the
            same direction in space, so at one point a pole faces almost straight at the Sun, and half an orbit later the other pole does.
            Each pole gets roughly <strong>42 years of continuous daylight followed by 42 years of night</strong> — the most exaggerated
            seasons in the solar system. The usual explanation is a giant collision early in Uranus’s history.
          </p>
          <Figure caption="View from above the orbit. The axis lies almost in the orbital plane and keeps one direction in space (like Earth’s), so each pole points at the Sun once per 84-year orbit.">
            <UranusSeasons />
          </Figure>
          <p>
            <strong>An ice giant inside.</strong> Uranus and Neptune have three interior regions: a <strong>rocky core</strong>, a large
            <strong> mantle of liquid water</strong> (with dissolved ammonia and methane — the planetary scientist’s “ices”), and an outer
            layer of <strong>liquid hydrogen and helium</strong>, topped by a thin atmosphere. With only 15–17 Earth masses they lack the
            pressure to make liquid metallic hydrogen. That’s why they are called <strong>ice giants</strong>, versus the gas giants Jupiter
            and Saturn.
          </p>
          <p>
            <strong>Weird magnetic fields.</strong> Uranus’s field (≈ 50× Earth’s in total, 0.73× at the cloud tops) is tilted about 60° from
            its rotation axis and offset from the planet’s center; Neptune’s is similar (Fig 9-39). The fields are probably generated in the
            electrically conducting, salty water mantle rather than in a deep core. (Jupiter, Saturn and Neptune have their north magnetic
            poles in the hemisphere where Earth has its south magnetic pole.)
          </p>
          <AnchorImage src={IMG + 'ch09_s078_1.jpg'} alt="Drawings of the magnetic fields of Earth, Jupiter, Saturn, Uranus and Neptune relative to their rotation axes" caption="Slides 78–79 — Fig 9-39: Magnetic fields of five planets; Uranus’s and Neptune’s are steeply tilted and offset from the planets’ centers." />
          <p>
            <strong>Rings found by a winking star.</strong> In 1977 astronomers watched a star pass behind Uranus — an
            <strong> occultation</strong>. The star blinked off and on several times <em>before</em> Uranus covered it and again in a
            matching pattern <em>after</em>, revealing thin rings around the planet (Fig 9-41). Uranus has 13 known rings: narrow, thin and
            dark, quite unlike Saturn’s broad bright ones.
          </p>
          <AnchorImage src={IMG + 'ch09_s082_1.jpg'} alt="Diagram of a star dimming as Uranus’s rings pass in front of it, with a light-intensity graph" caption="Slides 82–83 — Fig 9-41: Discovery of Uranus’s rings — a star’s light dipped as each ring passed in front of it, before and after Uranus itself occulted the star." />
          <AnchorImage src={IMG + 'ch09_s080_1.jpg'} alt="Images of Uranus with its rings and moons from Hubble and Voyager 2" caption="Slides 80–81 — Fig 9-40: Uranus’s rings and eight of its moons (Hubble); Voyager 2’s back-lit view shows dust between the main rings." />
          <p>
            <strong>Moons and Miranda.</strong> Uranus has about 28 known moons, named for characters from Shakespeare and Alexander Pope,
            including five moderate-sized ones: Miranda, Ariel, Umbriel, Titania and Oberon. The strangest is <strong>Miranda</strong>, a
            patchwork of mismatched terrains that may have been shattered by an ancient impact and then reassembled. Parallel valleys and
            ridges may have formed as dense rock sank toward its core, and its cliffs rise as high as 20 km — twice the height of Mount
            Everest.
          </p>
          <AnchorImage src={IMG + 'ch09_s084_1.jpg'} alt="Voyager 2 mosaic of Miranda showing patchwork terrain and tall cliffs" caption="Slides 84–85 — Fig 9-42: Miranda — a patchwork world of reassembled chunks, banded valleys and ridges, and 20-km-high cliffs." />
          <Mnemonic title="Herschel stuck a telescope up Uranus — and it’s been lying on its side ever since" means="Uranus: discovered by William Herschel (1781), first planet found by telescope; axis tilted ≈ 98° → each pole gets ~42 years of sun then ~42 years of dark.">
            In 1781 Herschel stuck his telescope up Uranus — first planet ever found that way — and the poor thing has been lying on its
            side (98°) ever since. It now gets 42 straight years of sun on one cheek, then 42 years of darkness, then rolls over. And yes,
            Uranus is <strong>blue</strong>: methane eats the red light.
          </Mnemonic>
          <Mnemonic title="Ice giants have blue balls" means="Uranus and Neptune are ice giants: rocky core + thick liquid-water mantle + H/He envelope, no metallic hydrogen; blue because methane absorbs red/orange/yellow light.">
            Uranus and Neptune are the ice giants with permanent <strong>blue balls</strong> — methane swallows the red light so only the blue
            comes back, and inside they’re full of slushy <strong>water</strong> instead of the heavy-metal hydrogen Jupiter and Saturn pack.
          </Mnemonic>
          <ExamTip>
            Quiz 8 #18–#19: Miranda is a moon of <strong>Uranus</strong>; Uranus was discovered by <strong>William Herschel</strong>. The test
            bank also asks about Uranus’s tilt (≈ 98° — “sideways”), why Uranus and Neptune are blue (methane), and that their interiors have
            extra water (“ice”) compared with Jupiter and Saturn.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'neptune-triton',
      title: 'Neptune, Triton & the four giants compared',
      subtitle: 'Found by mathematics, stormy and blue, a captured backward moon — then all four giants side by side',
      images: [
        { src: IMG + 'ch09_s088_1.jpg', alt: 'Voyager 2 view of Neptune with the Great Dark Spot and white methane clouds', caption: 'Slide 88 — Fig 9-44: Neptune from Voyager 2 (1989) — the Earth-sized Great Dark Spot (since vanished) and wispy white methane clouds.' },
        { src: IMG + 'ch09_s086_1.jpg', alt: 'Hubble enhanced-color view of Neptune’s banded structure', caption: 'Slides 86–87 — Fig 9-43a: Neptune’s belts (dark blue) and zones (light blue); white areas are high-altitude methane-ice clouds.' },
        { src: IMG + 'ch09_s093_1.jpg', alt: 'Drawings showing Triton captured into a retrograde orbit, spiraling inward and being torn into a ring', caption: 'Slide 93 — Fig 9-48: Triton was captured into a retrograde orbit; it is spiraling inward and will be torn apart at the Roche limit to form a ring.' }
      ],
      content: (
        <>
          <p>
            <strong>Found with a pencil.</strong> After Uranus’s discovery, astronomers noticed it drifting from its predicted path, as if
            something unseen were tugging on it. Using Newton’s law of gravity, <strong>Urbain Le Verrier</strong> (and independently
            <strong> John Couch Adams</strong>) calculated where that planet should be; in September 1846 <strong>Johann Galle</strong>
            looked there and found Neptune within about 1° of the prediction — a triumph for Newtonian gravity (Ch 2).
          </p>
          <p>
            <strong>Vital statistics.</strong> Neptune orbits at 30.1 au every 164.8 years. It is slightly smaller than Uranus (3.88 Earth
            diameters) but more massive (17.1 Earth masses), giving it the highest density of the four giants (1638 kg/m³). Its day is 16.1
            hours, its tilt 29.6°, its cloud tops 55 K. The atmosphere is 79% H₂, 18% He and 3% methane — hence the deep blue.
          </p>
          <p>
            <strong>Stormy, despite the cold.</strong> Unlike bland Uranus, Neptune shows belts and zones (dark and light blue), bright
            <strong> white, high-altitude methane-ice clouds</strong>, and the fastest winds in the solar system. The energy comes from inside:
            Neptune radiates more than twice the energy it receives from the faint Sun. In 1989 Voyager 2 photographed the
            <strong> Great Dark Spot</strong>, a storm whose long dimension was about Earth’s diameter, in the southern hemisphere. By the
            time Hubble looked in the mid-1990s it had vanished — unlike Jupiter’s centuries-old Great Red Spot. Other dark spots have come
            and gone since.
          </p>
          <AnchorImage src={IMG + 'ch09_s086_2.jpg'} alt="Voyager image of bright methane clouds casting shadows above Neptune’s belts and zones" caption="Slide 86 — Fig 9-43b: Methane clouds floating above Neptune’s belts and zones." />
          <p>
            <strong>Rings.</strong> Neptune has two main rings plus a faint inner ring and a fainter sheet of particles — thin and dark, like
            Uranus’s. To photograph them, the bright planet had to be blocked out (the black stripe in Fig 9-45).
          </p>
          <AnchorImage src={IMG + 'ch09_s089_1.jpg'} alt="Voyager image of Neptune’s two main rings with the overexposed planet blocked out" caption="Slides 89–90 — Fig 9-45: Neptune’s two main rings, a faint inner ring and a faint sheet of particles." />
          <p>
            <strong>Triton — the kidnapped moon.</strong> Triton (about 2700 km across) is Neptune’s largest moon and orbits in a
            <strong> retrograde orbit</strong> — opposite to the direction Neptune spins. Moons that form along with their planet orbit
            <strong> prograde</strong> (the same direction as the planet’s rotation), so a big retrograde moon was almost certainly
            <strong> captured</strong>, probably from the Kuiper belt. Triton is an icy world with a thin nitrogen atmosphere, a pinkish polar
            cap of frozen methane, very few craters (its surface was melted or flooded by icy lava after the early bombardment ended), and a
            200-km basin that seems to be flooded with water ice.
          </p>
          <AnchorImage src={IMG + 'ch09_s091_1.jpg'} alt="Voyager 2 mosaic of Triton’s pinkish south polar cap" caption="Slide 91 — Fig 9-46: Triton’s pinkish methane-ice south polar cap; few craters mean a young, resurfaced crust." />
          <AnchorImage src={IMG + 'ch09_s092_1.jpg'} alt="Voyager image of a flat basin on Triton thought to be filled with water ice" caption="Slide 92 — Fig 9-47: A frozen “lake” on Triton — a ~200-km basin filled with water ice." />
          <p>
            <strong>Triton’s fate.</strong> Because Triton orbits backward, the tides it raises on Neptune act as a brake. Its orbit has been
            made nearly circular, and it is <strong>slowly spiraling inward</strong>. Eventually it will cross Neptune’s
            <strong> Roche limit</strong> and be pulled apart into a ring. (Our Moon orbits prograde, so its tides push it slowly
            <em> outward</em> instead — Ch 7.)
          </p>
          <Callout kind="warn" title="Red spot vs dark spot">
            <strong>Great Red Spot</strong> = Jupiter, high-pressure storm, wider than Earth, lasting centuries.
            <strong> Great Dark Spot</strong> = Neptune, Earth-sized storm seen in 1989, gone within about 5 years. Uranus is the bland blue
            one with almost no storms.
          </Callout>
          <h4 className="font-semibold mt-4">The four giants side by side</h4>
          <Table
            headers={['', 'Jupiter', 'Saturn', 'Uranus', 'Neptune']}
            rows={[
              ['Type', 'Gas giant', 'Gas giant', 'Ice giant', 'Ice giant'],
              ['Distance · orbit', '5.20 au · 11.86 yr', '9.57 au · 29.4 yr', '19.2 au · 84.1 yr', '30.1 au · 164.8 yr'],
              ['Diameter (Earth = 1)', '11.2', '9.45', '4.01', '3.88'],
              ['Mass (Earth = 1)', '318', '95.2', '14.5', '17.1'],
              ['Avg. density', '1330 kg/m³', '687 kg/m³ (lowest; floats)', '1318 kg/m³', '1638 kg/m³ (densest giant)'],
              ['Rotation · tilt', '9 h 50 m · 3°', '10 h 14 m · 27°', '17.2 h · 98° (sideways)', '16.1 h · 30°'],
              ['Cloud-top temp.', '165 K', '93 K', '55 K', '55 K'],
              ['Atmosphere', '90% H₂, 10% He', '96% H₂, 3% He', 'H₂, He, 2.3% CH₄', 'H₂, He, 3% CH₄'],
              ['Interior', 'Rocky core, liquid metallic H, liquid H', 'Like Jupiter; bigger core, less metallic H', 'Rocky core, liquid water mantle, liquid H/He; no metallic H', 'Like Uranus'],
              ['Look', 'Bold belts & zones, Great Red Spot', 'Muted bands, polar hexagon', 'Blue-green, nearly featureless', 'Deep blue, white methane clouds, dark spots'],
              ['Magnetic field (cloud tops)', '14 × Earth’s', '⅔ × Earth’s', '0.73 × Earth’s; tilted & offset', '0.4 × Earth’s; tilted & offset'],
              ['Rings', 'Faint, dark dust', 'Broad, bright ice', 'Thin, dark (found 1977)', 'Thin, dark'],
              ['Signature moons', 'Io, Europa, Ganymede, Callisto', 'Titan, Enceladus', 'Miranda (+ Ariel, Umbriel, Titania, Oberon)', 'Triton (retrograde)'],
              ['Discovered', 'Ancient', 'Ancient', 'Herschel, 1781', 'Le Verrier/Adams → Galle, 1846']
            ]}
          />
          <p className="text-xs text-slate-500">Table 9-1 (slide 94): all four have no solid surface, rings, and atmospheres that are primarily H and He; Uranus’s and Neptune’s also contain some CH₄.</p>
          <Mnemonic title="Neptune: found by math, Triton: kidnapped and doomed" means="Neptune was predicted from Uranus’s orbital wobbles (Le Verrier/Adams) and found by Galle in 1846. Triton orbits retrograde → captured → spiraling in → torn apart at the Roche limit into a ring.">
            Uranus kept getting groped by something invisible, so Le Verrier did the math, said “the perv is right <em>there</em>,” and Galle
            caught Neptune red-handed in 1846. Neptune then kidnapped Triton, who’s going the wrong way around (retrograde) and is slowly
            being dragged in for a fatal hug at the Roche limit — where it gets shredded into a ring.
          </Mnemonic>
          <Mnemonic title="Red spot is an old zit; dark spot was a bruise" means="Great Red Spot = Jupiter, persistent (centuries). Great Dark Spot = Neptune, Earth-sized, vanished within years.">
            Jupiter’s <strong>Red</strong> Spot is a 300-year-old zit bigger than Earth that just won’t pop. Neptune’s <strong>Dark</strong>
            Spot was a bruise the size of Earth that healed up by the mid-’90s.
          </Mnemonic>
          <ExamTip>
            Quiz 8 #20: blue-green planet with white high-altitude methane clouds around dark storms = <strong>Neptune</strong> (Uranus is
            blue too, but bland). Expect: how Neptune was discovered, what Triton’s retrograde orbit implies, and comparison questions built
            from the table above (lowest density = Saturn, most massive = Jupiter, most tilted = Uranus, ice giants = Uranus & Neptune).
          </ExamTip>
        </>
      )
    }
  ],

  // -------------------------------------------------------------------------
  keyReview: {
    highYield: [
      <><strong>Jupiter</strong> is the largest, most massive planet: 11 Earth diameters, 318 Earth masses (≈ 2½× all other planets combined; the test bank says “twice”).</>,
      <>Jupiter <strong>radiates about twice the energy it receives</strong> from the Sun — leftover heat of formation and slow contraction, not fusion.</>,
      <><strong>Belts</strong> are dark, sinking gas with lower clouds; <strong>zones</strong> are light, rising gas with high ammonia clouds. Fast <strong>differential rotation</strong> stretches them into bands.</>,
      <>The <strong>Great Red Spot</strong> is a centuries-old, high-pressure storm on Jupiter, wider than Earth, rotating counterclockwise about every 6 days.</>,
      <>Jupiter’s clouds, top to bottom: <strong>ammonia, ammonium hydrosulfide, water</strong>. Saturn has the same layers spread out under haze, so its bands look muted.</>,
      <>Gas giants are mostly <strong>hydrogen and helium</strong>: rocky core → liquid metallic hydrogen → liquid hydrogen. <strong>Liquid metallic hydrogen</strong> + fast spin generate Jupiter’s magnetic field (≈ 14× Earth’s at the cloud tops).</>,
      <>Galilean moons from Jupiter out: <strong>Io</strong> (volcanoes), <strong>Europa</strong> (ice over a liquid ocean), <strong>Ganymede</strong> (largest and most massive moon), <strong>Callisto</strong> (cratered, dead). Density and activity drop outward.</>,
      <><strong>Io’s volcanism comes from tidal flexing</strong> by Jupiter, kept going by its 1:2:4 resonance with Europa and Ganymede.</>,
      <><strong>Saturn has the lowest density</strong> of any planet (687 kg/m³ — it would float); its rings look edge-on and vanish about every 15 years.</>,
      <>Saturn’s rings are <strong>water ice and ice-coated rock</strong> in thousands of thin ringlets; the <strong>Cassini division</strong> is the wide gap between rings B and A; shepherd moons (Pan, Prometheus, Pandora) sculpt gaps and the F ring.</>,
      <>Inside the <strong>Roche limit</strong> (≈ 2½ planet radii) tidal forces tear a moon apart and stop one from forming — rings live inside, moons outside (SL-9, Triton).</>,
      <><strong>Titan</strong>: thick nitrogen atmosphere, hydrocarbon smog, methane/ethane lakes. <strong>Enceladus</strong>: south-pole tiger stripes spraying water that feeds the E ring.</>,
      <><strong>Uranus</strong> (Herschel, 1781) is tipped ≈ 98°, so each pole gets ~42 years of sun then ~42 of night; its rings were found in 1977 by a stellar occultation; Miranda is its bizarre patchwork moon.</>,
      <><strong>Uranus and Neptune are ice giants</strong>: rocky core + thick liquid-water mantle + H/He envelope, no metallic hydrogen; blue because methane absorbs red light; magnetic fields tilted and offset.</>,
      <><strong>Neptune</strong> was predicted mathematically (Le Verrier/Adams) and found by Galle in 1846; it has white methane clouds, the vanished Great Dark Spot, and <strong>Triton</strong> — a captured, retrograde moon spiraling inward to be torn into a ring.</>
    ],
    vocab: [
      { term: 'Belt', def: 'Dark, reddish band on a giant planet where cooled gas sinks; we see lower, deeper clouds.', tag: 'Jupiter', tagColor: 'amber' },
      { term: 'Zone (atmospheric)', def: 'Light-colored band where warm gas rises and forms high-altitude ammonia clouds.', tag: 'Jupiter', tagColor: 'amber' },
      { term: 'Differential rotation', def: 'Different latitudes rotate at different rates — possible because the planet is fluid with no solid surface.', tag: 'Jupiter', tagColor: 'amber' },
      { term: 'Zonal flow', def: 'The steady east–west winds of the belts and zones, parallel to the equator.' },
      { term: 'Great Red Spot', def: 'Jupiter’s long-lived (centuries), high-pressure, counterclockwise storm, wider than Earth.', tag: 'Jupiter', tagColor: 'amber' },
      { term: 'Great Dark Spot', def: 'Earth-sized storm on Neptune seen by Voyager 2 in 1989; vanished within a few years.', tag: 'Neptune', tagColor: 'blue' },
      { term: 'Liquid metallic hydrogen', def: 'Hydrogen crushed by millions of atmospheres until its electrons move freely; conducts electricity and generates Jupiter’s and Saturn’s magnetic fields.', tag: 'core', tagColor: 'red' },
      { term: 'Magnetosphere / magnetotail', def: 'Region controlled by a planet’s magnetic field / its long downwind tail (Jupiter’s is 500+ million km).' },
      { term: 'Plasma torus', def: 'Doughnut of ionized gas along a moon’s orbit — Io’s comes from its volcanoes.' },
      { term: 'Galilean moon (satellite)', def: 'Io, Europa, Ganymede, Callisto — Jupiter’s four large moons, found by Galileo in 1610.', tag: 'core', tagColor: 'red' },
      { term: 'Tidal heating', def: 'Heating of a moon’s interior by friction as changing tidal forces flex it (Io, Europa, Enceladus).', tag: 'core', tagColor: 'red' },
      { term: 'Resonance (orbital)', def: 'Orbital periods in a simple whole-number ratio, so gravitational tugs repeat at the same place (Io : Europa : Ganymede = 1 : 2 : 4; Mimas clears the Cassini division).' },
      { term: 'Lenticulae', def: 'Domes on Europa where warmer ice rises by convection, like blobs in a lava lamp.' },
      { term: 'Ringlet', def: 'One of the hundreds to thousands of narrow rings that make up each of Saturn’s major rings.', tag: 'rings', tagColor: 'violet' },
      { term: 'A, B, C rings', def: 'Saturn’s main rings: C faint (inner), B brightest and densest, A outer (contains the Encke division).', tag: 'rings', tagColor: 'violet' },
      { term: 'F ring', def: 'Narrow (~100 km), braided ring just outside the A ring, confined by Prometheus and Pandora.', tag: 'rings', tagColor: 'violet' },
      { term: 'Cassini division', def: 'Widest gap in Saturn’s rings (~4800 km), between the B and A rings; thinly populated, cleared mainly by resonance with Mimas.', tag: 'rings', tagColor: 'violet' },
      { term: 'Encke division', def: 'Narrow gap in the A ring kept clear by the shepherd moon Pan.', tag: 'rings', tagColor: 'violet' },
      { term: 'Shepherd satellite (moon)', def: 'Small moon whose gravity keeps ring particles confined or clears a gap (Pan; Prometheus & Pandora).', tag: 'rings', tagColor: 'violet' },
      { term: 'Spoke', def: 'Dark radial marking that moves around Saturn’s B ring; charged dust lifted and moved by Saturn’s magnetic field.', tag: 'rings', tagColor: 'violet' },
      { term: 'Roche limit', def: 'Distance (≈ 2½ planet radii for similar densities) inside which tidal forces tear apart a moon held together by its own gravity; rings lie inside it.', tag: 'core', tagColor: 'red' },
      { term: 'Hydrocarbon', def: 'Molecule made of hydrogen and carbon — methane CH₄, ethane, propane; Titan’s lakes and smog.' },
      { term: 'Polymer', def: 'Long-chain molecule built of repeating units; hydrocarbon polymers make Titan’s orange smog.' },
      { term: 'Tiger stripes', def: 'Warm fractures at Enceladus’s south pole that vent water-ice jets.' },
      { term: 'Occultation', def: 'One object passing in front of another and blocking its light; a stellar occultation revealed Uranus’s rings (1977).', tag: 'Uranus', tagColor: 'sky' },
      { term: 'Prograde orbit', def: 'A moon orbiting in the same direction as its planet rotates — typical of moons that formed with the planet.' },
      { term: 'Retrograde orbit', def: 'A moon orbiting opposite to its planet’s rotation — the sign of a captured moon (Triton, Phoebe).', tag: 'Neptune', tagColor: 'blue' },
      { term: 'Gas giant', def: 'Jupiter and Saturn: mostly hydrogen and helium, with thick liquid metallic hydrogen layers.' },
      { term: 'Ice giant', def: 'Uranus and Neptune: rocky core + thick liquid-water (“ice”) mantle + H/He envelope; no metallic hydrogen.' },
      { term: 'Saturn’s hexagon', def: 'Six-sided cloud pattern ~30,000 km across around Saturn’s north pole.' }
    ],
    laws: [
      { name: 'Jupiter by the numbers', desc: '5.20 au · 11.86 yr · 11.2 Earth diameters · 318 Earth masses (≈ 2½× all other planets) · 1330 kg/m³ · 9 h 50 m day' },
      { name: 'Jupiter’s energy budget', desc: 'Radiates ≈ 2× the energy it receives from the Sun (internal heat from formation + contraction)' },
      { name: 'Saturn by the numbers', desc: '9.57 au · 29.4 yr · 9.45 Earth diameters · 95 Earth masses · 687 kg/m³ (< water 1000) · 27° tilt' },
      { name: 'Ring disappearance', desc: 'Saturn’s rings appear edge-on twice per 29.4-yr orbit → about every 15 years' },
      { name: 'Uranus by the numbers', desc: '19.2 au · 84.1 yr · 4.0 Earth diameters · 14.5 Earth masses · tilt 97.9° (≈ 98°) → ~42 yr polar day / ~42 yr night' },
      { name: 'Neptune by the numbers', desc: '30.1 au · 164.8 yr · 3.88 Earth diameters · 17.1 Earth masses · 1638 kg/m³ (densest giant)' },
      { name: 'Jupiter cloud layers (top → bottom)', desc: 'Ammonia (NH₃) → ammonium hydrosulfide (NH₄SH) → water (H₂O)' },
      { name: 'Galilean moons (out from Jupiter)', desc: 'Io 3.5 · Europa 3.0 · Ganymede 1.9 · Callisto 1.8 g/cm³; periods 1.8 · 3.6 · 7.2 · 16.7 days (1:2:4 resonance)' },
      { name: 'Largest moons', desc: 'Ganymede 5270 km > Titan 5150 km > Callisto 4820 km > Io > our Moon > Europa > Triton' },
      { name: 'Roche limit', desc: '≈ 2½ planet radii (for a moon as dense as its planet); inside it, tidal forces beat self-gravity' },
      { name: 'Magnetic fields at the cloud tops', desc: 'Jupiter 14× · Saturn ⅔× · Uranus 0.73× · Neptune 0.4× Earth’s surface field (Table 9-1)' },
      { name: 'Shoemaker–Levy 9', desc: 'Torn into ≥ 21 pieces by Jupiter’s tides July 7, 1992; fragments hit Jupiter July 16–22, 1994' },
      { name: 'Discovery dates', desc: 'Galilean moons — Galileo 1610 · Uranus — Herschel 1781 · Uranus’s rings — occultation 1977 · Neptune — Galle 1846 (Le Verrier/Adams prediction)' },
      { name: 'Titan', desc: '5150 km; N₂ atmosphere ≈ 1.5× Earth’s surface pressure; methane/ethane lakes; Huygens landed Jan 14, 2005' }
    ],
    methods: [
      { name: 'Gas giants vs ice giants', expand: 'Jupiter, Saturn vs Uranus, Neptune', desc: 'Gas giants: 95–318 Earth masses, mostly H/He, thick liquid metallic hydrogen, strong fields roughly aligned with the spin axis, belts & zones. Ice giants: 15–17 Earth masses, rocky core + liquid-water mantle + H/He envelope, no metallic hydrogen, methane-blue color, fields tilted and offset.' },
      { name: 'Belts vs zones', expand: 'dark/sinking vs light/rising', desc: 'Zones: warm gas rises, cools, forms high white ammonia clouds. Belts: cooled gas sinks and warms, high clouds evaporate, we see deeper and darker. Differential rotation stretches both into bands.' },
      { name: 'Great Red Spot vs Great Dark Spot', expand: 'Jupiter vs Neptune', desc: 'GRS: Jupiter, high-pressure, counterclockwise, wider than Earth, centuries old. GDS: Neptune, Earth-sized, seen by Voyager 2 in 1989, vanished within ~5 years.' },
      { name: 'Inner vs outer Galilean moons', expand: 'Io & Europa vs Ganymede & Callisto', desc: 'Inner: Moon-sized, rocky, dense (3.0–3.5 g/cm³), tidally heated (volcanoes, ocean). Outer: Mercury-sized, half ice (≈ 1.8–1.9 g/cm³), older surfaces; Callisto completely inactive.' },
      { name: 'Explain activity on any moon (tidal-heating checklist)', expand: 'big planet + close orbit + resonance', desc: '1) Is it close to a massive planet? 2) Does a resonance keep its orbit slightly non-circular, so the tidal stretch keeps changing? 3) If yes → flexing → friction → heat → volcanoes (Io) or a liquid ocean (Europa, Enceladus). If far out with no resonance → dead and cratered (Callisto).' },
      { name: 'Titan vs Enceladus vs Europa', expand: 'which liquid, where', desc: 'Titan: thick N₂ atmosphere, liquid METHANE/ETHANE lakes on the surface. Enceladus: water-ice jets from south-pole tiger stripes, ocean below, feeds the E ring. Europa: cracked ice crust over a salty WATER ocean, possible plumes.' },
      { name: 'Prograde vs retrograde moons', expand: 'formed in place vs captured', desc: 'Prograde (same direction as the planet spins) → formed with the planet; tides push it outward (our Moon). Retrograde → captured (Triton, Phoebe, Jupiter’s small outer moons); tides make it spiral inward toward the Roche limit.' },
      { name: 'Ring systems compared', expand: 'bright ice vs dark dust', desc: 'Saturn: broad, bright water ice, many ringlets, gaps from resonances and shepherds. Jupiter: faint dust from small inner moons. Uranus & Neptune: thin, dark, narrow rings. All lie mostly inside their planets’ Roche limits.' },
      { name: 'Why Saturn’s rings vanish every ~15 years', expand: 'fixed tilt + orbit = changing view', desc: 'The ring plane is tilted 27° and keeps a fixed direction in space. As Saturn orbits (29.4 yr), Earth sees the rings from above, edge-on, from below, edge-on — and edge-on, rings tens of meters thick disappear.' },
      { name: 'Discovering Uranus vs Neptune', expand: 'telescope luck vs Newton’s math', desc: 'Uranus: William Herschel spotted it with a telescope in 1781. Neptune: Le Verrier and Adams predicted its position from Uranus’s orbital wobbles; Galle found it in 1846.' }
    ],
    mnemonics: [
      { name: 'Galilean moons in order', mnemonic: 'I Ejaculate, Europa’s wet, Ganymede’s girthy, Callisto’s crusty — Io blows sulfur loads nonstop, Europa’s wet underneath, Ganymede’s the girthiest moon (bigger than Mercury), Callisto’s the crusty old untouched one.', means: 'Io, Europa, Ganymede, Callisto (from Jupiter outward); volcanoes, ocean, largest moon, cratered and dead.' },
      { name: 'Belts vs zones', mnemonic: 'Zones are zits — white bumps pushing UP. Belts are where your beer gut sinks over your belt — dark and DOWN.', means: 'Zones = light, rising, high clouds; belts = dark, sinking, lower clouds.' },
      { name: 'Jupiter’s cloud layers', mnemonic: 'Piss, farts, water: ammonia (piss smell) on top, ammonium hydroSULFIDE (rotten-egg farts) in the middle, water at the bottom. No methane — that gassy shit is for the ice giants.', means: 'NH₃ → NH₄SH → H₂O from the top down; methane clouds belong to Uranus/Neptune.' },
      { name: 'Jupiter’s excess heat', mnemonic: 'Jupiter is the fat guy still sweating 4.6 billion years after his workout — gives off twice the heat the Sun puts in because he’s still cooling and slowly sagging.', means: 'Jupiter radiates ≈ 2× the energy it receives — heat from formation and slow contraction, not fusion.' },
      { name: 'Gas-giant interior', mnemonic: 'Frat party, inside out: rock-hard core, a wet layer, a heavy-metal mosh pit (electric — makes the magnetic field), then an ocean of liquor, with a thin cloud of vape smoke on top.', means: 'Rocky core → liquid water → liquid metallic hydrogen (magnetic field) → liquid hydrogen → thin atmosphere.' },
      { name: 'Saturn’s density', mnemonic: 'Saturn is the fluffy ass that floats — 0.69 g/cm³, less than bathwater — and it’s the washed-out twin: Jupiter’s cloud layers spread out under sweatpants of haze.', means: 'Lowest density planet (687 kg/m³ < water); muted bands from spread-out cloud layers.' },
      { name: 'Saturn’s ring order', mnemonic: 'Don’t Cum Before Asking — F***ing Gross, Eh? (D-C-B-A is just the alphabet backwards, then F, G, E). The big crack between B and A is the Cassini division.', means: 'Rings from Saturn outward: D, C, B, A, F, G, E; Cassini division between B and A.' },
      { name: 'Roche limit', mnemonic: 'Inside the Roche limit the big guy’s tides rip you apart like a cheap condom — nothing in there can get it together into a moon. Rings inside, moons outside.', means: 'Within ≈ 2½ planet radii tidal forces beat self-gravity: rings, not moons; SL-9 and (someday) Triton get shredded.' },
      { name: 'Titan vs Enceladus', mnemonic: 'Titan farts, Enceladus squirts: Titan is a planet-sized fart cloud of nitrogen with gasoline lakes (methane/ethane); little Enceladus squirts water from its south-pole tiger stripes and makes the E ring.', means: 'Titan: thick N₂ atmosphere, hydrocarbon lakes. Enceladus: water jets feeding the E ring.' },
      { name: 'Uranus', mnemonic: 'Herschel stuck a telescope up Uranus in 1781 and it’s been lying on its side (98°) ever since — 42 years of sun on one cheek, 42 years of dark, then it rolls over.', means: 'Uranus discovered by Herschel (1781); tilt ≈ 98° → ~42-yr polar days and nights.' },
      { name: 'Ice giants', mnemonic: 'Uranus and Neptune have permanent blue balls — methane eats the red light — and they’re full of slushy water instead of Jupiter’s heavy-metal hydrogen.', means: 'Ice giants: blue from methane absorbing red; water-rich mantles, no metallic hydrogen.' },
      { name: 'Neptune & Triton', mnemonic: 'Something kept groping Uranus, Le Verrier did the math, and Galle caught Neptune red-handed (1846). Neptune kidnapped Triton, who goes the wrong way around and is being dragged in for a fatal hug at the Roche limit.', means: 'Neptune found by prediction (1846); Triton retrograde → captured → spiraling in → future ring.' }
    ],
    diagrams: [
      { title: 'The Galilean moons in order', visual: <GalileanLineup maxWidth={560} />, caption: 'Io, Europa, Ganymede, Callisto — density and activity fall outward; 1:2:4 resonance.' },
      { title: 'Saturn’s rings from the planet out', visual: <RingMap maxWidth={580} />, caption: 'D, C, B, (Cassini division), A (Encke gap), F, G, E; main rings inside the Roche limit.' },
      { title: 'Uranus’s sideways seasons', visual: <UranusSeasons maxWidth={500} />, caption: 'Axis ≈ 98° and fixed in space → each pole gets ~42 years of sunlight, then ~42 years of night.' }
    ]
  },

  // -------------------------------------------------------------------------
  questions: [
    // ======================= Past quiz questions (Quiz 8) =======================
    {
      source: 'Quiz 8 #1',
      type: 'mcq',
      q: 'Which is the biggest planet in the solar system?',
      choices: ['Earth', 'Neptune', 'Jupiter', 'Saturn'],
      correct: 2,
      difficulty: 'E',
      explanation: 'Jupiter is 11.2 Earth diameters across (142,984 km) and has 318 Earth masses — the largest planet by both size and mass. Saturn is second at 9.45 Earth diameters.\n• "Earth" — the largest terrestrial planet, but more than 1,300 Earths would fit inside Jupiter.\n• "Neptune" — the smallest of the four giants (3.88 Earth diameters).\n• "Saturn" — second largest; close in diameter but less than a third of Jupiter’s mass.',
      takeaway: 'Giant planets by size: Jupiter > Saturn > Uranus > Neptune (but Neptune is slightly MORE massive than Uranus). “Biggest” or “most massive planet” is always Jupiter.'
    },
    {
      source: 'Quiz 8 #2',
      type: 'mcq',
      q: 'What is the mass of Jupiter compared with other objects in the solar system?',
      choices: ['20 times the mass of all other planets combined', 'half the mass of the Sun', 'as large as the mass of Saturn and Neptune combined', 'twice the mass of all other planets combined'],
      correct: 3,
      difficulty: 'M',
      explanation: 'Jupiter has 318 Earth masses. Add up every other planet (Saturn 95 + Neptune 17 + Uranus 14.5 + Earth, Venus, Mars, Mercury ≈ 2) and you get about 129 Earth masses — so Jupiter is roughly 2½ times all the others combined. “Twice” is the closest choice offered.\n• "20 times all other planets" — far too big; Saturn alone is almost a third of Jupiter’s mass.\n• "half the mass of the Sun" — Jupiter is only about 1/1000 of the Sun’s mass; it would need ~80× more mass to fuse hydrogen.\n• "as large as Saturn and Neptune combined" — Saturn + Neptune ≈ 112 Earth masses, about a third of Jupiter.',
      takeaway: 'Jupiter outweighs all the other planets put together (≈ 2½×), yet is only ~0.1% of the Sun’s mass. On mass comparisons, pick the option that has Jupiter beating all the planets combined but nowhere near star-sized.',
      keyNote: 'The Quizlet key (“twice”) is right as the best available choice, but the true ratio is ≈ 2.5×; the slides just say “more massive than all the other planets combined.” If a final version offers “about 2½ times,” take that.'
    },
    {
      source: 'Quiz 8 #3',
      type: 'mcq',
      q: 'How does the amount of radiation radiated from Jupiter compare with the amount of radiation it receives from the Sun?',
      choices: ['Jupiter receives more radiation than it radiates because of the external energy required to maintain its powerful magnetic field.', 'These two are in balance, as they must be.', 'Jupiter radiates about twice as much energy as it receives from the Sun.', 'Jupiter radiates almost 75 times as much energy as it receives from the Sun.'],
      correct: 2,
      difficulty: 'M',
      explanation: 'Infrared measurements show Jupiter gives off about twice the energy it absorbs from sunlight (slide 5). The extra comes from inside: heat left over from Jupiter’s formation plus energy released as the planet very slowly contracts. It is not fusion.\n• "receives more than it radiates ... magnetic field" — backwards; the magnetic field is powered by Jupiter’s own interior motions, not by absorbed sunlight.\n• "in balance, as they must be" — only true for a body with no internal heat source; Jupiter has one.\n• "almost 75 times" — far too large; that would make Jupiter nearly star-like.',
      takeaway: 'Jupiter, Saturn and Neptune emit more energy than they absorb because they still hold internal heat (formation, slow contraction, Saturn’s helium rain). Jupiter’s number is ≈ 2× — some flashcard sets show other values, but 2× is correct.'
    },
    {
      source: 'Quiz 8 #4',
      type: 'mcq',
      q: 'The dark, reddish bands on Jupiter are called',
      choices: ['streams.', 'zones.', 'voids.', 'belts.'],
      correct: 3,
      difficulty: 'E',
      explanation: 'The dark, reddish bands are belts — regions where cooled gas sinks, so the high white clouds evaporate and we see down to lower, darker cloud layers. The light bands are zones, where warm gas rises and forms high ammonia clouds.\n• "streams" — not a term for Jupiter’s bands.\n• "zones" — the LIGHT-colored bands of rising gas; the classic swap.\n• "voids" — not a real feature; belts are full of clouds, just deeper ones.',
      takeaway: 'Belts = dark + descending; zones = light + rising. Both are stretched east–west by Jupiter’s rapid differential rotation.'
    },
    {
      source: 'Quiz 8 #5',
      type: 'mcq',
      q: 'On which planet is the Great Red Spot found?',
      choices: ['Mercury', 'Mars', 'Jupiter', 'Saturn'],
      correct: 2,
      difficulty: 'E',
      explanation: 'The Great Red Spot is a giant, long-lived storm in Jupiter’s southern hemisphere, wider than Earth and observed for well over a century.\n• "Mercury" — no real atmosphere, so no storms.\n• "Mars" — the “Red Planet” (that’s the trap), with dust storms but no permanent red storm.\n• "Saturn" — has big storms and a polar hexagon, but no Great Red Spot.',
      takeaway: 'Match famous features to planets: Great Red Spot → Jupiter; polar hexagon → Saturn; sideways tilt → Uranus; Great Dark Spot → Neptune.'
    },
    {
      source: 'Quiz 8 #6',
      type: 'mcq',
      q: "Jupiter's Great Red Spot is probably a(n)",
      choices: ['continent.', 'storm.', 'optical illusion.', 'hole in the clouds.'],
      correct: 1,
      difficulty: 'E',
      explanation: 'The GRS is a huge high-pressure storm whose gas circulates counterclockwise about once every 6 days. It lasts for centuries because Jupiter has no land to sap its energy, and it keeps absorbing smaller storms.\n• "continent" — Jupiter has no solid surface at all.\n• "optical illusion" — spacecraft images show its swirling winds directly (Fig 9-5).\n• "hole in the clouds" — its cloud tops are actually higher than the surrounding clouds; it is a raised storm, not a gap.',
      takeaway: 'Colored ovals on giant planets (red spots, white ovals, dark spots) are storms — hurricane-like vortices that last far longer than Earth’s because there is no land to break them up.'
    },
    {
      source: 'Quiz 8 #7',
      type: 'mcq',
      q: "What is the composition of Jupiter's clouds?",
      choices: ['ice crystals of water and carbon dioxide', 'liquid droplets of carbon dioxide', 'ice crystals of methane, ammonia, and water', 'water ice crystals'],
      correct: 2,
      difficulty: 'M',
      explanation: 'Jupiter has three main cloud decks (Fig 9-7): ammonia (NH₃) ice on top, ammonium hydrosulfide (NH₄SH) in the middle, and water (H₂O) ice and droplets at the bottom. The only choice that includes both ammonia and water is the keyed one.\n• "water and carbon dioxide" — CO₂ is a Venus/Mars gas; it isn’t a cloud-former on Jupiter.\n• "liquid droplets of carbon dioxide" — wrong substance and wrong phase.\n• "water ice crystals" — water clouds exist only in the deepest layer; the clouds we actually see are ammonia.',
      takeaway: 'Jupiter’s (and Saturn’s) clouds from the top down: ammonia → ammonium hydrosulfide → water. White methane-ice clouds belong to the colder ice giants, Uranus and Neptune.',
      keyNote: 'Keep the Quizlet answer — it is the best of these four — but methane does NOT form clouds on Jupiter (it’s too warm there; methane stays a gas). The real layers are ammonia, ammonium hydrosulfide and water. If a final variant lists “ammonia, ammonium hydrosulfide, and water,” pick that.'
    },
    {
      source: 'Quiz 8 #8',
      type: 'mcq',
      q: 'The Jovian planets have high masses and hence generate powerful gravitational fields, and yet they have low average densities. What does this fact indicate about their interiors?',
      choices: ['The Jovian planets are composed almost entirely of ice crystals and dust.', 'The Jovian planets are composed almost entirely of water.', 'The interiors of the Jovian planets are hot and gaseous, like those of cool stars.', 'The Jovian planets are composed almost entirely of hydrogen and helium.'],
      correct: 3,
      difficulty: 'M',
      explanation: 'Huge mass plus low average density (Jupiter 1330 kg/m³, Saturn 687 kg/m³, vs Earth ≈ 5500) means the planets must be built mostly of the lightest elements, hydrogen and helium. Their own gravity squeezes that hydrogen into liquid and, deeper, liquid metallic hydrogen around a small rocky core.\n• "ice crystals and dust" — ice and rock are much heavier per atom; a body that massive made of them would be far denser.\n• "almost entirely water" — water molecules are 9× heavier than H₂; squeezed by a giant’s gravity, a water planet that massive would be much denser. Spectra show mostly H₂ and He.\n• "hot and gaseous, like cool stars" — the interiors are hot but mostly LIQUID under enormous pressure, and they don’t fuse hydrogen.',
      takeaway: 'Density is the composition clue: ≈ 5000 kg/m³ → rock and metal (terrestrial); ≈ 700–1600 kg/m³ despite enormous mass → mostly hydrogen and helium (giants).'
    },
    {
      source: 'Quiz 8 #9',
      type: 'mcq',
      q: 'Jupiter has a magnetic field that is',
      choices: ['much more powerful than that of Earth.', 'about the same strength and extent as that of Earth.', 'weak and variable, sometimes existing only above the Great Red Spot.', 'very weak, almost nonexistent.'],
      correct: 0,
      difficulty: 'E',
      explanation: 'Jupiter’s field is about 14× Earth’s at the cloud tops and ~19,000× Earth’s in total strength (Table 9-1). Its magnetosphere is the largest structure in the solar system, with a tail that sometimes reaches Saturn. It is generated by electric currents in Jupiter’s thick, rapidly rotating liquid metallic hydrogen.\n• "about the same as Earth’s" — far too small.\n• "weak and variable, only above the GRS" — the field is global, not tied to a storm.\n• "very weak, almost nonexistent" — that describes Venus or Mars, which lack active dynamos.',
      takeaway: 'Magnetic field = conducting fluid + convection + rotation. Jupiter has the most conducting fluid (metallic hydrogen) and the fastest spin, so it has the strongest planetary field.'
    },
    {
      source: 'Quiz 8 #10',
      type: 'mcq',
      q: 'How many moons are now known to orbit Jupiter?',
      choices: ['only 4, discovered by Galileo', '10', 'more than 60', 'none, just like Mercury and Venus'],
      correct: 2,
      difficulty: 'E',
      explanation: 'Galileo found the four big moons in 1610, but telescopes and spacecraft have since found dozens of small ones — most only a few km across, many of them captured asteroids in retrograde orbits. When the 11th edition was written the count was about 69–79; today it is about 95.\n• "only 4" — those are just the Galilean moons.\n• "10" — far too few.\n• "none, like Mercury and Venus" — Mercury and Venus are the moonless planets, not Jupiter.',
      takeaway: 'Moon counts in the test bank are snapshots. For any giant planet, pick the answer that says “many/dozens”; the four Galilean moons are only the famous few.',
      keyNote: 'The key is still right (“more than 60” is true), but the number is dated: Jupiter now has about 95 confirmed moons, and Saturn has passed it with well over 200. Choose whichever option is consistent with “dozens and growing.”'
    },
    {
      source: 'Quiz 8 #11',
      type: 'mcq',
      q: 'Which satellite of Jupiter is volcanically active?',
      choices: ['Europa', 'Io', 'Callisto', 'Ganymede'],
      correct: 1,
      difficulty: 'E',
      explanation: 'Io is the most volcanically active body in the solar system: hundreds of volcanoes, plumes like Prometheus’s rising 100 km, and a surface constantly repainted with sulfur compounds (so it has no impact craters). The heat comes from tidal flexing by Jupiter.\n• "Europa" — active in a different way (cracked ice over an ocean, possible water plumes), but no lava volcanoes.\n• "Callisto" — geologically dead and saturated with craters.\n• "Ganymede" — past tectonics made its grooved bright terrain, but it has no current volcanism.',
      takeaway: 'Activity of the Galilean moons falls with distance from Jupiter: Io (volcanoes) > Europa (ocean under cracked ice) > Ganymede (old tectonics) > Callisto (dead) — because tidal heating weakens with distance.'
    },
    {
      source: 'Quiz 8 #12',
      type: 'mcq',
      q: 'What causes Io to be so active geologically?',
      choices: ['Its mantle has an unusually high density of long-term radioactive elements.', 'It is still contracting gravitationally and gives out energy via the Kelvin-Helmholtz mechanism.', 'It is in a highly eccentric orbit and thus is subjected to tidal flexing from Jupiter.', 'It is in a very circular orbit, but it is subjected to tidal flexing from Jupiter because of orbital perturbations from the other Galilean satellites.'],
      correct: 3,
      difficulty: 'H',
      explanation: 'Io’s heat is tidal. Io is in a 1:2:4 orbital resonance with Europa and Ganymede, so they tug on it at the same points over and over. Those repeated nudges keep Io’s nearly circular orbit from ever becoming perfectly circular, so Io’s distance from Jupiter keeps changing slightly and Jupiter’s enormous tidal pull alternately squeezes and relaxes it. Friction from that flexing heats the interior and powers the volcanoes — which is what the keyed answer describes.\n• "radioactive elements" — radioactivity can’t keep a Moon-sized body this hot; our Moon (same size) is geologically dead.\n• "contracting (Kelvin-Helmholtz)" — that heats giant planets and forming stars, not small rocky moons.\n• "highly eccentric orbit" — Io’s orbit is only very slightly non-circular (eccentricity ≈ 0.004); the key ingredient is the other moons forcing that small eccentricity.',
      takeaway: 'Geologic activity on a small moon = tidal heating, which needs a changing tidal stretch: a massive planet, a close orbit, and a resonance that keeps the orbit slightly non-circular (Io, Europa, Enceladus).',
      keyNote: 'The key is correct but worded oddly: physically, the resonance keeps Io’s orbit SLIGHTLY elliptical, and that small eccentricity lets Jupiter’s tides flex it. The test bank calls the orbit “very circular” and credits the perturbations from the other Galilean satellites — on the final, pick the option that mentions the other Galilean moons, not “highly eccentric.”'
    },
    {
      source: 'Quiz 8 #13',
      type: 'mcq',
      q: 'The most massive planetary satellite in the solar system is',
      choices: ["Jupiter's satellite Europa.", "Jupiter's satellite Ganymede.", "Earth's Moon.", "Saturn's satellite Titan."],
      correct: 1,
      difficulty: 'M',
      explanation: 'Ganymede (5270 km across) is the largest and most massive moon in the solar system — bigger than the planet Mercury, though only about half Mercury’s mass because it is roughly half ice. Titan is a close second (5150 km).\n• "Europa" — the smallest Galilean moon, a bit smaller than our Moon.\n• "Earth’s Moon" — 3474 km; fifth largest.\n• "Titan" — the runner-up and the trap: it is also wider than Mercury and has a thick atmosphere, but Ganymede beats it in size and mass.',
      takeaway: 'Largest moons in order: Ganymede > Titan > Callisto > Io > our Moon > Europa > Triton. Ganymede and Titan are both wider than Mercury but less massive.'
    },
    {
      source: 'Quiz 8 #14',
      type: 'mcq',
      q: 'The major constituent in the interior of Saturn is',
      choices: ['rock.', 'hydrogen.', 'carbon dioxide.', 'nitrogen.'],
      correct: 1,
      difficulty: 'E',
      explanation: 'Like Jupiter, Saturn is mostly hydrogen (its atmosphere is 96% H₂ by number of molecules). Inside, the hydrogen is liquid and, deeper down, liquid metallic, wrapped around a rocky core that is only a small fraction of Saturn’s mass.\n• "rock" — only the core is rock.\n• "carbon dioxide" — a terrestrial-planet atmosphere gas (Venus, Mars).\n• "nitrogen" — dominant in Earth’s air and Titan’s atmosphere, not inside Saturn.',
      takeaway: 'Any “what is a gas giant mostly made of” question: hydrogen (then helium). Nitrogen → Earth, Titan, Triton; CO₂ → Venus, Mars.'
    },
    {
      source: 'Quiz 8 #15',
      type: 'mcq',
      q: 'Which planet in the solar system has the lowest average density?',
      choices: ['smallest terrestrial planet, Mercury', 'Saturn', 'Uranus', 'Jupiter'],
      correct: 1,
      difficulty: 'E',
      explanation: 'Saturn’s average density is 687 kg/m³ (0.69 g/cm³) — less than water (1000 kg/m³), so it would float in a big enough bathtub. It has less mass than Jupiter, so its hydrogen is squeezed less.\n• "Mercury" — a dense terrestrial planet (≈ 5400 kg/m³) with a huge iron core.\n• "Uranus" — about 1318 kg/m³ (rock + water mantle).\n• "Jupiter" — 1330 kg/m³; its extra mass compresses its hydrogen more.',
      takeaway: 'Lowest-density planet = Saturn (it would float); highest = Earth. Among the giants, more mass squeezes hydrogen tighter (Jupiter > Saturn) and more ice/rock raises density (Neptune is the densest giant).'
    },
    {
      source: 'Quiz 8 #16',
      type: 'mcq',
      q: "What is the composition of Saturn's rings?",
      choices: ['particles of methane and ammonia ice', 'sodium and sulfur ions', 'small grains of rock', 'water ice or ice-coated rock'],
      correct: 3,
      difficulty: 'E',
      explanation: 'Spectra and spacecraft show Saturn’s rings are countless pieces of water ice and ice-coated rock, from dust grains to house-sized chunks. The ice makes them highly reflective — that’s why they are so much brighter than the dark rings of the other giants.\n• "methane and ammonia ice" — those are cloud chemicals of the giant planets, not ring material.\n• "sodium and sulfur ions" — that’s Io’s plasma torus around Jupiter.\n• "small grains of rock" — describes Jupiter’s faint, dark, dusty ring.',
      takeaway: 'Ring composition by planet: Saturn = bright water ice; Jupiter = dark dust from small inner moons; Uranus & Neptune = thin, dark rings.'
    },
    {
      source: 'Quiz 8 #17',
      type: 'mcq',
      q: 'What is the Cassini division?',
      choices: ["boundary between the bright B ring and the faint C ring in Saturn's rings", "layer of relatively clear air separating Saturn's upper cloud deck from the middle cloud deck", "wide, dark gap in Saturn's rings", "division between the two dark equatorial belts of Jupiter"],
      correct: 2,
      difficulty: 'E',
      explanation: 'The Cassini division (found by G. D. Cassini in 1675) is the widest gap in Saturn’s rings, about 4800 km across, separating the outer A ring from the bright B ring. It isn’t truly empty — it holds fewer, finer particles — and it is cleared mainly by a 2:1 resonance with the moon Mimas.\n• "boundary between B and C" — wrong rings; the Cassini division separates B from A.\n• "clear air between cloud decks" — an invented atmospheric feature.\n• "between Jupiter’s belts" — wrong planet.',
      takeaway: 'Cassini division = big gap between rings B and A (resonance with Mimas); Encke division = narrow gap inside ring A kept open by the shepherd moon Pan.'
    },
    {
      source: 'Quiz 8 #18',
      type: 'mcq',
      q: 'Miranda is a satellite of',
      choices: ['Pluto.', 'Neptune.', 'Uranus.', 'Jupiter.'],
      correct: 2,
      difficulty: 'E',
      explanation: 'Miranda is the smallest of Uranus’s five moderate-sized moons and one of the strangest objects in the solar system: a patchwork of terrains, possibly shattered and reassembled, with cliffs up to 20 km high.\n• "Pluto" — Pluto’s big moon is Charon.\n• "Neptune" — Neptune’s big moon is Triton.\n• "Jupiter" — Jupiter’s big moons are the Galilean moons (Io, Europa, Ganymede, Callisto).',
      takeaway: 'Link moons to planets: Io/Europa/Ganymede/Callisto → Jupiter; Titan/Enceladus/Rhea/Mimas/Phoebe → Saturn; Miranda/Ariel/Umbriel/Titania/Oberon (Shakespeare & Pope names) → Uranus; Triton → Neptune; Charon → Pluto.'
    },
    {
      source: 'Quiz 8 #19',
      type: 'mcq',
      q: 'The discoverer of the planet Uranus was',
      choices: ['William Herschel.', 'Galileo Galilei.', 'Clyde Tombaugh.', 'Edmund Halley.'],
      correct: 0,
      difficulty: 'E',
      explanation: 'William Herschel discovered Uranus in 1781 with his own telescope — the first planet discovered in recorded history (the planets out to Saturn were known since antiquity). The Ch 9 slides don’t mention it, so memorize it.\n• "Galileo" — discovered Jupiter’s four big moons (1610), not Uranus.\n• "Clyde Tombaugh" — discovered Pluto (1930).\n• "Edmund Halley" — predicted the return of Halley’s Comet.',
      takeaway: 'Discoverers: Uranus — Herschel (1781, by telescope); Neptune — predicted by Le Verrier and Adams, found by Galle (1846); Pluto — Tombaugh (1930); Galilean moons — Galileo (1610).'
    },
    {
      source: 'Quiz 8 #20',
      type: 'mcq',
      q: 'Which planet is characterized by a blue-green appearance and white, high-altitude methane clouds surrounding dark storms?',
      choices: ['Jupiter', 'Saturn', 'Uranus', 'Neptune'],
      correct: 3,
      difficulty: 'M',
      explanation: 'Neptune is blue (methane absorbs red light) and has an active atmosphere: white, high-altitude methane-ice clouds and dark storms such as the Earth-sized Great Dark Spot seen by Voyager 2 in 1989.\n• "Jupiter" — browns, reds and whites; its famous storm is RED.\n• "Saturn" — muted butterscotch tones.\n• "Uranus" — also blue-green from methane, but nearly featureless with few storms; the “dark storms” clue points to Neptune.',
      takeaway: 'Uranus vs Neptune: both methane-blue, but Uranus is bland and tipped on its side, while Neptune is stormy (dark spots, white methane clouds, fastest winds) thanks to its internal heat.'
    },

    // ======================= New questions (block order) =======================
    // Block: Jupiter the giant
    {
      source: 'New · Jupiter: the giant of giants',
      type: 'mcq',
      q: 'Clouds near Jupiter’s equator complete one rotation in about 9 h 50 min, while clouds at higher latitudes take a few minutes longer. What is this effect called, and what makes it possible?',
      choices: [
        'Precession — Jupiter’s axis wobbles like a spinning top',
        'Retrograde rotation — the planet spins backward relative to its orbit',
        'Differential rotation — Jupiter is a fluid with no solid surface, so different latitudes can rotate at different rates',
        'Synchronous rotation — tides from the Galilean moons slow the clouds near the poles'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'Jupiter has no solid surface — it is fluid all the way down — so nothing forces every latitude to turn together. Equatorial clouds lap the planet in about 9 h 50 min, higher latitudes in about 9 h 55 min. That differential rotation also stretches Jupiter’s rising and sinking gas into east–west belts and zones.\n• "Precession" — a slow wobble of the rotation axis (Earth’s takes 26,000 years); it doesn’t make latitudes spin at different speeds.\n• "Retrograde rotation" — spinning backward (Venus, and technically Uranus); Jupiter spins forward.\n• "Synchronous rotation" — keeping one face toward a partner (our Moon toward Earth); not a cloud-speed effect.',
      takeaway: 'Bodies without a solid surface (Jupiter, Saturn, the Sun) rotate differentially — the equator laps faster than higher latitudes. A rigid, solid planet like Earth cannot.'
    },
    // Block: weather
    {
      source: 'New · Belts, zones, cloud layers & the Great Red Spot',
      type: 'mcq',
      q: 'Jupiter’s light-colored zones are regions where',
      choices: [
        'warm gas rises, cools, and forms high-altitude ammonia clouds',
        'cool gas sinks and warms, revealing deeper cloud layers',
        'holes in the clouds let us see the planet’s white surface',
        'ammonia has been bleached by lightning from the magnetosphere'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'Heat from Jupiter’s interior drives convection. In the zones, warm gas rises; as it rises it cools, ammonia condenses, and bright white clouds form high up. In the belts, cooled gas sinks and warms, so the high ammonia clouds evaporate and we see deeper, darker layers (Fig 9-8).\n• "cool gas sinks and warms" — that describes the dark BELTS.\n• "holes ... white surface" — Jupiter has no solid surface to see.\n• "bleached by lightning" — lightning happens down in the water clouds; it doesn’t create the bands.',
      takeaway: 'Up = light, down = dark: rising gas makes high, bright clouds (zones); sinking gas clears them and exposes deeper, darker clouds (belts).'
    },
    {
      source: 'New · Belts, zones, cloud layers & the Great Red Spot',
      type: 'mcq',
      q: 'Which statement about Jupiter’s Great Red Spot is correct?',
      choices: [
        'It is a volcano whose red color comes from sulfur, like the volcanoes on Io',
        'It is a short-lived storm that forms and disappears every Jovian year',
        'It is a low-pressure hurricane smaller than a typical Earth hurricane',
        'It is a long-lived, high-pressure storm larger than Earth that rotates about once every 6 days'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'The GRS is a high-pressure storm in Jupiter’s southern hemisphere, wider than Earth, circulating counterclockwise about once every 6 days. It has been watched for well over a century, possibly since the 1660s; with no land to weaken it and smaller storms feeding it, it keeps going (though it has been shrinking).\n• "a volcano like Io’s" — Jupiter has no solid surface; sulfur volcanoes are on the moon Io.\n• "short-lived, every Jovian year" — it has lasted through dozens of Jupiter’s 12-year orbits.\n• "low-pressure, smaller than an Earth hurricane" — it is high pressure and bigger than the whole Earth.',
      takeaway: 'Giant-planet storms last far longer than Earth’s because there is no land to drain their energy. GRS facts: Jupiter, high pressure, wider than Earth, ~6-day spin, centuries old.'
    },
    // Block: interiors & magnetism
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'What generates Jupiter’s extremely strong magnetic field?',
      choices: [
        'A solid, magnetized iron core that acts like a giant bar magnet',
        'Electric currents in its thick layer of rapidly rotating liquid metallic hydrogen',
        'Charged particles from Io’s volcanoes',
        'The solar wind compressing Jupiter’s atmosphere'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'Under millions of atmospheres of pressure, hydrogen becomes a liquid metal whose electrons move freely, so it conducts electricity. Jupiter’s thick metallic-hydrogen layer, churned by convection and spun by a 10-hour rotation, acts as a dynamo: moving conducting fluid makes electric currents, and the currents make the magnetic field (≈ 14× Earth’s at the cloud tops).\n• "solid, magnetized iron core" — planetary fields come from moving conducting FLUID, not permanent magnets; even Earth’s field comes from its liquid outer core.\n• "Io’s volcanoes" — Io supplies the charged gas that fills the magnetosphere (the plasma torus), but it doesn’t create the field.\n• "the solar wind" — it shapes the magnetosphere (stretching out the magnetotail) but doesn’t generate it.',
      takeaway: 'Recipe for a planetary magnetic field: electrically conducting fluid + convection + rotation. Jupiter/Saturn: liquid metallic hydrogen. Uranus/Neptune: salty water mantle. Earth: liquid iron outer core.'
    },
    {
      source: 'New · Inside the gas giants: metallic hydrogen, magnetism & Shoemaker–Levy 9',
      type: 'mcq',
      q: 'In July 1992 Comet Shoemaker–Levy 9 broke into more than 20 pieces, which slammed into Jupiter in July 1994. What broke the comet apart?',
      choices: [
        'A collision with the moon Io',
        'Heating by the Sun, which boiled away the ice holding it together',
        'Jupiter’s tidal force — the difference in Jupiter’s pull across the comet when it passed very close',
        'An explosion triggered by lightning in Jupiter’s atmosphere'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'The comet was orbiting Jupiter. On a very close pass, Jupiter pulled much harder on the comet’s near side than on its far side. That difference — the tidal force — was stronger than the weak gravity holding the loose comet together, so it split into a “string of pearls” of at least 21 pieces that hit Jupiter two years later. This is the same physics as the Roche limit.\n• "collision with Io" — the comet never hit a moon; its fragments were tracked in a neat line.\n• "heating by the Sun" — at 5 au sunlight is weak; it would make a tail, not a clean split into a chain of fragments.\n• "lightning explosion" — lightning stays in Jupiter’s water clouds and can’t reach a comet in orbit.',
      takeaway: 'When a loosely held body passes too close to a massive planet, tidal forces (unequal gravity across it) tear it apart — SL-9, the stuff of planetary rings, and Triton’s future all follow this rule.'
    },
    // Block: Galilean moons
    {
      source: 'New · The Galilean moons: Io, Europa, Ganymede & Callisto',
      type: 'mcq',
      q: 'Which list gives the Galilean moons in order of increasing distance from Jupiter?',
      choices: ['Callisto, Ganymede, Europa, Io', 'Europa, Io, Callisto, Ganymede', 'Ganymede, Callisto, Io, Europa', 'Io, Europa, Ganymede, Callisto'],
      correct: 3,
      difficulty: 'E',
      explanation: 'From Jupiter outward: Io (≈ 422,000 km), Europa (≈ 671,000 km), Ganymede (≈ 1.07 million km), Callisto (≈ 1.88 million km). Their orbital periods are 1.8, 3.6, 7.2 and 16.7 days — the inner three are locked in a 1:2:4 resonance.\n• "Callisto, Ganymede, Europa, Io" — the right order read backwards (outside in).\n• "Europa, Io, Callisto, Ganymede" — swaps each pair.\n• "Ganymede, Callisto, Io, Europa" — puts the big icy moons first; the icy ones are the OUTER two.',
      takeaway: 'Galilean moons from Jupiter out: Io, Europa, Ganymede, Callisto — and density, internal heat and geologic activity all DECREASE outward.'
    },
    {
      source: 'New · The Galilean moons: Io, Europa, Ganymede & Callisto',
      type: 'mcq',
      q: 'Europa’s surface is smooth water ice crossed by long cracks, with very few craters, and Hubble has spotted possible water plumes. What do these clues suggest?',
      choices: [
        'A global ocean of liquid water lies beneath a relatively young ice crust',
        'Europa is the most volcanically active body in the solar system',
        'Europa’s surface is billions of years old and geologically dead',
        'Europa has a thick nitrogen atmosphere that erases its craters'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'Few craters mean the surface is young — it keeps getting renewed. The cracks and ridges trace ice flexed by Jupiter’s tides, and the lenticulae domes show warmer ice rising from below like blobs in a lava lamp. Together with the plumes, they point to a salty liquid-water ocean under the ice, kept liquid by tidal heating — a top place to look for life.\n• "most volcanically active" — that’s Io (sulfur lava volcanoes).\n• "billions of years old, geologically dead" — that describes crater-saturated Callisto.\n• "thick nitrogen atmosphere" — Europa has only a trace atmosphere; thick N₂ belongs to Titan.',
      takeaway: 'Few craters = young, resurfaced crust. On icy moons, a young cracked crust plus plumes points to liquid water below (Europa, Enceladus).'
    },
    {
      source: 'New · The Galilean moons: Io, Europa, Ganymede & Callisto',
      type: 'mcq',
      q: 'Io and Europa have densities of about 3000–3500 kg/m³, while Ganymede and Callisto are only about 1800–1900 kg/m³. What is the best explanation?',
      choices: [
        'Ganymede and Callisto are partly hollow inside',
        'Io and Europa are made mostly of iron',
        'Ganymede and Callisto contain thick layers of water ice; the young, hot Jupiter let ice survive only farther out',
        'Tidal heating has puffed Ganymede and Callisto up like balloons'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'Low density means lots of a light material — here, water ice mixed with rock. When the moons formed, the young Jupiter was glowing hot, so near it only rock could condense; farther out, ice survived and was built in. This is Jupiter’s version of the solar system’s snow line (Ch 6): rocky inside, icy outside.\n• "partly hollow" — gravity would crush any large hollow; low density means light material, not empty space.\n• "mostly iron" — iron is ≈ 7900 kg/m³; Io and Europa are rocky, close to our Moon’s density.\n• "puffed up by tidal heating" — tidal heating is strongest for the INNER moons, and it doesn’t lower density this way.',
      takeaway: 'Density falling with distance from a hot central body (the Sun or the young Jupiter) means rock condensed close in and ice farther out — the snow-line pattern.'
    },
    // Block: small moons & ring
    {
      source: 'New · Jupiter’s small moons, faint ring & plasma tori',
      type: 'mcq',
      q: 'Jupiter’s faint ring is dark and dusty, unlike Saturn’s bright rings. Where does its material come from?',
      choices: [
        'Water ice erupting from Europa’s plumes',
        'Dust knocked off Jupiter’s small inner moons (Metis, Adrastea, Amalthea, Thebe) by meteoroid impacts',
        'Debris left over from Comet Shoemaker–Levy 9',
        'Sulfur ash blown directly off Io’s volcanoes'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'Tiny meteoroids constantly pepper Jupiter’s small inner moons. Their weak gravity can’t hold the dust that gets blasted off, so it spreads into rings along their orbits (Fig 9-20a). That’s why Jupiter’s ring is dark rock dust, not bright ice.\n• "Europa’s plumes" — Europa feeds a gas torus, not the dusty ring. (Saturn’s E ring IS fed by Enceladus’s jets — don’t mix them up.)\n• "Shoemaker–Levy 9" — its fragments plunged into Jupiter in 1994; the ring was discovered by Voyager in 1979.\n• "sulfur ash off Io" — Io’s gas becomes the charged plasma torus, not the dust ring.',
      takeaway: 'Ring material comes from moons: dust knocked off small moons (Jupiter’s ring, Saturn’s Phoebe ring), icy jets (Saturn’s E ring from Enceladus), or a moon torn apart inside the Roche limit.'
    },
    // Block: Saturn
    {
      source: 'New · Saturn: the floating, washed-out twin',
      type: 'mcq',
      q: 'About every 15 years Saturn’s rings nearly vanish as seen from Earth. Why?',
      choices: [
        'Saturn’s moons periodically sweep the ring particles away, and the rings slowly reform',
        'The rings evaporate when Saturn is closest to the Sun',
        'Saturn’s rotation axis flips over every 15 years',
        'The rings keep a fixed tilt in space, so twice each 29.4-year orbit we see them exactly edge-on — and they are extremely thin'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'The rings lie in Saturn’s equatorial plane, tilted 27° to its orbit, and — like Earth’s axis — that tilt keeps a fixed direction in space. As Saturn orbits, we see the rings from above, edge-on, from below, edge-on again: two edge-on views per 29.4-year orbit ≈ one every 15 years. Rings only tens of meters thick practically disappear edge-on (most recently in 2025).\n• "moons sweep them away" — moons shape gaps, but the rings don’t vanish and rebuild.\n• "evaporate at perihelion" — Saturn’s distance changes only ~10%, and ice at −180 °C doesn’t boil off.\n• "axis flips" — the axis direction stays fixed; it’s our viewing angle that changes.',
      takeaway: 'When an appearance changes on a cycle tied to a planet’s orbit, think geometry, not physical change: fixed tilt + orbital motion = changing viewing angle (Saturn’s rings; Earth’s seasons work the same way).'
    },
    {
      source: 'New · Saturn: the floating, washed-out twin',
      type: 'mcq',
      q: 'Saturn has the same three cloud layers as Jupiter, yet its belts and zones look much fainter. What is the main reason?',
      choices: [
        'Saturn’s weaker gravity and colder temperatures spread its cloud layers over a much greater range of altitudes, deeper below a haze',
        'Saturn has no internal heat, so it has no belts or zones at all',
        'Saturn’s rings block most of the light reflected from its clouds',
        'Saturn’s atmosphere is made mostly of methane, which hides the colors'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'Fig 9-7 shows it: Saturn’s ammonia, ammonium-hydrosulfide and water clouds are spread over roughly 300 km of altitude instead of about 100 km on Jupiter. Weaker gravity doesn’t compress the layers as much, and the colder atmosphere puts them deeper, under more haze. Seen through that haze, the colors blend into muted butterscotch.\n• "no internal heat, no belts" — Saturn does have belts, zones, and internal heat (it radiates more than it receives).\n• "rings block the light" — the rings shade only part of the planet; the bands are faint everywhere.\n• "mostly methane" — Saturn is 96% hydrogen; methane is only about 0.4%.',
      takeaway: 'Saturn = Jupiter’s washed-out twin: same chemistry, but weaker gravity and colder air spread the clouds out and bury them under haze, so the contrast drops.'
    },
    // Block: rings
    {
      source: 'New · Saturn’s rings, gaps, shepherd moons & the Roche limit',
      type: 'mcq',
      q: 'Saturn’s narrow F ring is only about 100 km wide. What keeps its particles confined to such a thin band?',
      choices: [
        'Saturn’s magnetic field, which traps the charged ice particles',
        'The Cassini division, which pushes particles outward',
        'The gravity of two small shepherd moons, Prometheus and Pandora, orbiting on either side of it',
        'Friction with Saturn’s upper atmosphere'
      ],
      correct: 2,
      difficulty: 'E',
      explanation: 'Prometheus (just inside) and Pandora (just outside), each about 50 km across, nudge stray particles back toward the ring. Their passage also makes ripples, braids and clumps in the F ring. Pan does the same job inside the Encke division of the A ring.\n• "Saturn’s magnetic field" — it is linked to the spokes (charged dust), not to keeping the F ring narrow.\n• "the Cassini division pushes particles" — the Cassini division is a gap, not a force, and it lies between rings B and A, well inside the F ring.\n• "friction with the atmosphere" — the F ring is about 140,000 km from Saturn’s center, far above any atmosphere.',
      takeaway: 'Narrow rings and sharp ring edges point to shepherd moons: small moons whose gravity herds ring particles (Pan → Encke division; Prometheus & Pandora → F ring).'
    },
    {
      source: 'New · Saturn’s rings, gaps, shepherd moons & the Roche limit',
      type: 'mcq',
      q: 'Saturn’s main rings lie inside its Roche limit. Why can’t the ring particles there clump together into a single moon?',
      choices: [
        'They move too slowly to ever collide with one another',
        'Saturn’s tidal force — the difference in its pull across a would-be moon — is stronger than the clump’s own gravity, so it is pulled apart',
        'They are electrically charged and repel each other',
        'Saturn’s magnetic field melts any clump that forms'
      ],
      correct: 1,
      difficulty: 'H',
      explanation: 'Close to a planet, gravity on an object’s near side is noticeably stronger than on its far side. Inside the Roche limit — about 2½ planet radii for a moon about as dense as its planet — that stretching beats the self-gravity of a loose clump, so ring particles can’t gather into a moon (and a moon that strays inside is torn apart). Saturn’s main rings sit inside this limit; its large moons orbit outside it.\n• "move too slowly to collide" — ring particles orbit at roughly 20 km/s and constantly jostle each other.\n• "electrically charged, repel" — only the finest dust carries noticeable charge (think spokes); ice chunks aren’t held apart by charge.\n• "magnetic field melts clumps" — magnetic fields don’t heat ice that way.',
      takeaway: 'Inside the Roche limit: rings (no large moons can form or survive). Outside it: moons. The same tidal-force rule explains SL-9’s breakup and Triton’s future.'
    },
    // Block: Saturn's moons
    {
      source: 'New · Saturn’s moons: Titan, Enceladus & the oddballs',
      type: 'mcq',
      q: 'Which moon has a thick nitrogen atmosphere with orange hydrocarbon smog, rivers and lakes of liquid methane and ethane, and was landed on by the Huygens probe in 2005?',
      choices: ['Ganymede', 'Europa', 'Triton', 'Titan'],
      correct: 3,
      difficulty: 'E',
      explanation: 'Titan, Saturn’s largest moon (5150 km), is the only moon with a thick atmosphere — mostly nitrogen, with a surface pressure about 1.5× Earth’s. Sunlight breaks methane into heavier hydrocarbons that link into polymers and form an orange smog. At about −180 °C, methane and ethane are liquid, so they rain, carve riverbeds and fill lakes. Huygens landed on January 14, 2005.\n• "Ganymede" — the largest moon, but essentially airless.\n• "Europa" — an ice crust over a WATER ocean, with only a trace atmosphere.\n• "Triton" — has nitrogen, but only a very thin atmosphere and no liquid lakes on its surface.',
      takeaway: 'Titan = the moon with weather: thick N₂ air, with methane playing the role water plays on Earth (clouds, rain, rivers, lakes). “Thick atmosphere” + moon → Titan.'
    },
    {
      source: 'New · Saturn’s moons: Titan, Enceladus & the oddballs',
      type: 'mcq',
      q: 'Cassini found jets of water-ice particles erupting from warm “tiger stripe” fractures near the south pole of one of Saturn’s moons. Which moon is it, and where do the particles end up?',
      choices: [
        'Enceladus — the particles feed Saturn’s broad E ring',
        'Titan — the particles form its orange smog',
        'Mimas — the particles create the Cassini division',
        'Phoebe — the particles form Saturn’s giant outer ring'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'Enceladus is only about 500 km across but very active: one region is old and heavily cratered, while its south polar region is nearly crater-free and cut by blue tiger stripes. Tidal heating keeps a liquid-water ocean beneath the ice, and water escapes through the stripes as jets of ice particles. Many stay in orbit and supply the E ring, which is centered on Enceladus’s orbit.\n• "Titan — smog" — Titan’s haze comes from sunlight breaking up methane, not from jets.\n• "Mimas — Cassini division" — Mimas IS tied to the Cassini division, but through a gravitational resonance, not by shedding material.\n• "Phoebe — giant ring" — Phoebe supplies the giant ring as dust knocked off by impacts, not from tiger-stripe jets.',
      takeaway: 'Enceladus = small moon, big activity: south-pole tiger stripes, water jets, a hidden ocean, and the E ring. Small + active almost always means tidal heating.'
    },
    // Block: Uranus
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'Uranus’s rotation axis is tilted about 98°, so it lies nearly in the plane of its orbit. What is the consequence?',
      choices: [
        'Uranus has no seasons at all because its axis is so tilted',
        'Uranus’s day lasts 84 Earth years',
        'Each pole gets about 42 years of continuous sunlight followed by about 42 years of darkness',
        'Uranus orbits the Sun backward compared with the other planets'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'With the axis lying almost in the orbital plane and keeping a fixed direction in space, at one point in its 84-year orbit Uranus points a pole nearly straight at the Sun; half an orbit later the other pole faces the Sun. So each pole gets roughly 42 years of sunlight, then 42 years of night — the most exaggerated seasons of any planet. (Some answer keys give the tilt as “about 90°,” meaning sideways; the slides’ value is 97.9°.)\n• "no seasons" — backwards: more tilt makes seasons MORE extreme.\n• "day lasts 84 years" — Uranus spins once every ~17 hours; 84 years is its orbital period.\n• "orbits backward" — Uranus orbits in the same direction as every planet; only its spin axis is tipped over.',
      takeaway: 'Seasons come from axial tilt (Ch 1): more tilt → more extreme seasons. Uranus (≈ 98°) is the extreme case; Jupiter (3°) has almost none.'
    },
    {
      source: 'New · Uranus: the sideways ice giant',
      type: 'mcq',
      q: 'Why do Uranus and Neptune look blue-green to blue?',
      choices: [
        'Their surfaces are covered by liquid-water oceans',
        'Methane in their atmospheres absorbs red, orange and yellow light, so mostly blue-green light is reflected back',
        'They are hotter than Jupiter, and hot objects glow blue',
        'Ammonia clouds scatter blue light, just as Earth’s air makes the sky blue'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'Sunlight passes through the hydrogen–helium atmosphere, and the 2–3% methane absorbs the longer wavelengths (red, orange, yellow). What reflects back to us is mostly blue-green light.\n• "liquid-water oceans" — their water is deep inside, under thousands of km of atmosphere; there is no visible surface.\n• "hotter, glow blue" — their cloud tops are about 55 K (−218 °C), far colder than Jupiter’s; they shine by reflected sunlight, not their own glow.\n• "ammonia scatters blue like Earth’s sky" — at these temperatures ammonia is frozen far below; the color comes from methane absorption.',
      takeaway: 'A planet’s color = which wavelengths its atmosphere absorbs vs reflects. Methane absorbs red → blue ice giants; sulfur compounds → yellow-orange Io; iron oxides → red Mars.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'Uranus and Neptune are called “ice giants” rather than gas giants. What is the main difference from Jupiter and Saturn?',
      choices: [
        'They have solid icy surfaces you could stand on',
        'They contain no hydrogen or helium',
        'They are made of frozen methane all the way through',
        'Beneath a hydrogen–helium envelope they have a thick mantle of liquid water around a rocky core, and no liquid metallic hydrogen'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'Fig 9-38: Uranus and Neptune have a rocky core, a large mantle of liquid water (with dissolved ammonia and methane — the “ices”), and an outer layer of hydrogen and helium. With only 15–17 Earth masses they can’t squeeze hydrogen into a metal, so — unlike Jupiter and Saturn — they have no liquid metallic hydrogen. They contain proportionally much more water (“ice”) than the gas giants. “Ice” describes what the material was when the planets formed, not its state today.\n• "solid icy surfaces" — none of the giants has a solid surface; the water is a hot, high-pressure liquid.\n• "no hydrogen or helium" — their atmospheres are about 80% H₂ and 15–18% He.\n• "frozen methane all the way through" — methane is only a few percent; water dominates the interior.',
      takeaway: 'Gas giants (Jupiter, Saturn): mostly H/He with metallic hydrogen. Ice giants (Uranus, Neptune): water-rich mantle + rock under a thinner H/He envelope, no metallic hydrogen.'
    },
    // Block: Neptune & Triton
    {
      source: 'New · Neptune, Triton & the four giants compared',
      type: 'mcq',
      q: 'Triton orbits Neptune in the direction opposite to Neptune’s rotation. What does this suggest, and what will eventually happen to Triton?',
      choices: [
        'Triton was captured; its retrograde orbit is decaying, and it will spiral inward until it is torn apart at Neptune’s Roche limit, forming a ring',
        'Triton formed together with Neptune; it is slowly moving outward and will escape',
        'Triton was knocked off Uranus; it will eventually collide with another moon',
        'Triton is a former comet that will evaporate within a few thousand years'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'Moons that form with their planet orbit in the planet’s spin direction (prograde), so a large retrograde moon was most likely captured, probably from the Kuiper belt. Because Triton orbits backward, the tides it raises on Neptune slow it down: its orbit has become nearly circular and it is spiraling inward. When it crosses Neptune’s Roche limit, tidal forces will rip it apart into a ring (Fig 9-48).\n• "formed with Neptune, moving outward" — that’s the prograde story of our Moon, which tides push outward.\n• "knocked off Uranus" — no evidence for that; capture from beyond Neptune is the accepted idea.\n• "former comet that will evaporate" — Triton is a 2700-km icy world far from the Sun; it isn’t evaporating.',
      takeaway: 'Retrograde orbit ⇒ captured moon (Triton, Phoebe, Jupiter’s small outer moons). Retrograde moons spiral inward toward the Roche limit; prograde moons like ours drift outward.'
    },
    {
      source: 'New · Neptune, Triton & the four giants compared',
      type: 'mcq',
      q: 'How was Neptune discovered in 1846?',
      choices: [
        'Galileo spotted it while observing Jupiter’s moons',
        'William Herschel found it by accident while mapping stars',
        'Le Verrier (and independently Adams) used irregularities in Uranus’s orbit to predict where an unseen planet should be, and Galle found it there',
        'Voyager 2 photographed it during its flyby'
      ],
      correct: 2,
      difficulty: 'E',
      explanation: 'Uranus kept drifting from its predicted path. Assuming an unknown planet was tugging on it, Urbain Le Verrier (and John Couch Adams independently) used Newton’s law of gravity to calculate where that planet should be. Johann Galle pointed a telescope there in September 1846 and found Neptune within about 1° of the prediction — a triumph for Newtonian gravity.\n• "Galileo" — he probably glimpsed Neptune in 1612–13 but thought it was a star, so he didn’t discover it.\n• "Herschel by accident" — that’s how URANUS was found (1781).\n• "Voyager 2" — it flew past Neptune in 1989, 143 years after the discovery.',
      takeaway: 'Uranus = found by telescope, by luck (Herschel, 1781). Neptune = found by mathematics from gravity (Le Verrier/Adams → Galle, 1846).'
    }
  ],

  // -------------------------------------------------------------------------
  finalExam: [
    {
      source: 'New · final',
      type: 'mcq',
      q: 'Io and Earth’s Moon are almost the same size, yet Io is covered with active volcanoes while our Moon has been geologically quiet for billions of years. What is the main reason for the difference?',
      choices: [
        'Io is much closer to the Sun, so sunlight melts its interior',
        'Io is constantly flexed by Jupiter’s strong, changing tidal forces, kept going by its orbital resonance with Europa and Ganymede',
        'Io has a much higher concentration of radioactive elements than our Moon',
        'Io formed much more recently than our Moon'
      ],
      correct: 1,
      difficulty: 'H',
      explanation: 'Size alone says a Moon-sized body should have cooled off long ago — exactly what happened to our Moon. Io is different because of where it lives: close to massive Jupiter, in a 1:2:4 resonance with Europa and Ganymede that keeps its orbit slightly non-circular, so Jupiter’s tidal stretch on it keeps changing. That constant flexing heats Io’s interior by friction (tidal heating), enough to power hundreds of volcanoes.\n• "closer to the Sun" — Io is at 5.2 au, five times farther from the Sun than our Moon.\n• "more radioactive elements" — no evidence, and radioactivity is far too weak to explain Io’s heat output.\n• "formed more recently" — the Galilean moons formed with Jupiter about 4.6 billion years ago.',
      takeaway: 'For small worlds, ask where the heat comes from: size alone means they cool and die; an outside source — tidal flexing by a giant planet — can keep them active.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'Which planet–feature pairing is INCORRECT?',
      choices: [
        'Jupiter — Great Red Spot',
        'Saturn — hexagonal cloud pattern around the north pole',
        'Uranus — rotation axis tipped about 98°',
        'Saturn — Great Dark Spot'
      ],
      correct: 3,
      difficulty: 'E',
      explanation: 'The Great Dark Spot was an Earth-sized storm that Voyager 2 photographed on NEPTUNE in 1989; it has since vanished. Every other pairing is correct.\n• "Jupiter — Great Red Spot" — correct: a centuries-old high-pressure storm.\n• "Saturn — hexagon" — correct: a ~30,000-km six-sided cloud pattern around the north pole.\n• "Uranus — 98° tilt" — correct: the sideways planet with 42-year seasons.',
      takeaway: 'Feature → planet: red spot = Jupiter; hexagon, bright icy rings, lowest density = Saturn; sideways tilt, rings found by occultation, Miranda = Uranus; dark spot, Triton, fastest winds = Neptune.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'Which statement correctly contrasts Jupiter and Saturn with Uranus and Neptune?',
      choices: [
        'Jupiter and Saturn have thick layers of liquid metallic hydrogen; Uranus and Neptune have water-rich mantles and no metallic hydrogen',
        'Jupiter and Saturn have solid surfaces; Uranus and Neptune do not',
        'Only Jupiter and Saturn have rings',
        'Uranus and Neptune are each more massive than Saturn'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'Jupiter (318 Earth masses) and Saturn (95) are massive enough to crush hydrogen into a liquid metal, which powers their strong magnetic fields. Uranus (14.5) and Neptune (17.1) are far less massive; their interiors are dominated by a rocky core and a thick liquid-water mantle beneath a hydrogen–helium envelope.\n• "solid surfaces" — none of the four giants has a solid surface.\n• "only Jupiter and Saturn have rings" — all four giants have rings; Uranus’s and Neptune’s are thin and dark.\n• "more massive than Saturn" — Saturn has 95 Earth masses, five to six times either ice giant.',
      takeaway: 'Split the giants into pairs: gas giants (Jupiter, Saturn) — massive, metallic hydrogen, strong fields; ice giants (Uranus, Neptune) — smaller, water mantles, tilted and offset fields, methane-blue.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'In a Cassini image taken looking back toward the Sun from Saturn’s night side, the Cassini division looks bright while the dense B ring looks dark. What does this tell astronomers?',
      choices: [
        'The Cassini division is completely empty, and the brightness is light reflected from Saturn’s surface',
        'The B ring is made of dark rock rather than ice',
        'The Cassini division contains fine, dust-sized particles that scatter sunlight forward, while the B ring is too densely packed to let much light through',
        'The image was taken in ultraviolet light, which reverses bright and dark'
      ],
      correct: 2,
      difficulty: 'H',
      explanation: 'Tiny dust grains scatter light mostly forward, so when you look toward the Sun through a dusty region it lights up — the same reason a dusty windshield glares when you drive into the sunset. The B ring is packed with large icy chunks that block the sunlight, so from behind it looks dark (Fig 9-26c). The “gap” isn’t empty; it just holds far fewer, finer particles.\n• "completely empty" — an empty gap would look dark; there is nothing there to scatter light.\n• "B ring of dark rock" — in normal front-lit views the B ring is the brightest ring; it is water ice.\n• "UV reverses bright and dark" — wavelength doesn’t flip images like a photo negative; the lighting geometry does.',
      takeaway: 'Brightness depends on lighting geometry: dust shines when back-lit (forward scattering), big chunks shine when front-lit. Ring “gaps” are thinly populated, not truly empty.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'Astronomers rank Jupiter’s moon Europa and Saturn’s moon Enceladus among the best places to search for life beyond Earth. What do the two moons have in common?',
      choices: [
        'Both have thick nitrogen atmospheres and lakes of liquid methane',
        'Both show evidence of liquid water beneath icy crusts, kept warm by tidal heating, with water escaping in plumes or jets',
        'Both are the largest moons of their planets',
        'Both orbit their planets in retrograde orbits'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'Both moons have young, cracked, lightly cratered ice crusts, and both vent water — possible plumes near Europa’s south pole (Hubble) and confirmed jets from Enceladus’s south-polar tiger stripes (Cassini). The heat that keeps their oceans liquid comes from tidal flexing by their giant planets. Liquid water + an energy source + chemistry is the recipe life needs (Ch 20).\n• "thick nitrogen atmospheres and methane lakes" — that’s Titan only.\n• "largest moons of their planets" — Ganymede is Jupiter’s largest and Titan is Saturn’s; Enceladus is only ~500 km across.\n• "retrograde orbits" — both orbit prograde; retrograde (captured) moons include Triton and Phoebe.',
      takeaway: 'Searching for life in the outer solar system means searching for liquid water, and that water is kept liquid by tidal heating under ice shells (Europa, Enceladus, possibly Ganymede and Titan).'
    }
  ]
};
