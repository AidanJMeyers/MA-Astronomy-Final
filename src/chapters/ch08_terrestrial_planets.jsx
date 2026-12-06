import React from 'react';
import { Callout, Table, Eq, Worked, Figure, ExamTip, Mnemonic, AnchorImage } from '../components/Visual.jsx';

// ---------------------------------------------------------------------------
// Local diagrams for Chapter 8
// ---------------------------------------------------------------------------

const AX = '#334155';
const MUTED = '#64748b';

/** The four terrestrial planets and the Moon drawn to the same scale (diameters from the vital-statistics figures). */
function PlanetSizes({ maxWidth = 560 }) {
  const W = 560, H = 200, cy = 85, k = 60 / 12756;
  const P = [
    { n: 'Mercury', d: 4880, x: 45, c: '#9ca3af', s: '0.38 × Earth' },
    { n: 'Venus', d: 12104, x: 150, c: '#e8c27a', s: '0.95 × Earth' },
    { n: 'Earth', d: 12756, x: 290, c: '#3b82f6', s: '12,756 km' },
    { n: 'Mars', d: 6787, x: 415, c: '#d9653b', s: '0.53 × Earth' },
    { n: 'Moon', d: 3474, x: 510, c: '#d1d5db', s: '0.27 × Earth' }
  ];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth }} role="img" aria-label="Mercury, Venus, Earth, Mars and the Moon drawn to scale">
      {P.map((p) => (
        <g key={p.n}>
          <circle cx={p.x} cy={cy} r={p.d * k} fill={p.c} stroke={AX} strokeWidth="1" />
          <text x={p.x} y={170} fontSize="12" fontWeight="600" textAnchor="middle" fill={AX}>{p.n}</text>
          <text x={p.x} y={186} fontSize="10" textAnchor="middle" fill={MUTED}>{p.s}</text>
        </g>
      ))}
    </svg>
  );
}

/** Surface-temperature ranges of the terrestrial planets (Table 8-1 values), with the liquid-water band at 1 atm. */
function TempRanges({ maxWidth = 560 }) {
  const W = 560, H = 236, x0 = 90, x1 = 540;
  const X = (k) => x0 + (k / 800) * (x1 - x0);
  const rows = [
    { n: 'Mercury', lo: 100, hi: 700, c: '#9ca3af', note: '100 K night → 700 K noon (600 K swing!)', end: false },
    { n: 'Venus', lo: 730, hi: 750, c: '#d97706', note: '≈ 750 K day AND night', end: true },
    { n: 'Earth', lo: 180, hi: 330, c: '#3b82f6', note: '180–330 K', end: false },
    { n: 'Mars', lo: 120, hi: 310, c: '#d9653b', note: '120–310 K', end: false }
  ];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth }} role="img" aria-label="Temperature ranges of Mercury, Venus, Earth and Mars">
      <rect x={X(273)} y={22} width={X(373) - X(273)} height={168} fill="#bae6fd" opacity="0.55" />
      <text x={(X(273) + X(373)) / 2} y={16} fontSize="10" textAnchor="middle" fill="#0369a1">liquid water (1 atm): 273–373 K</text>
      {rows.map((r, i) => {
        const y = 48 + i * 40;
        return (
          <g key={r.n}>
            <text x={x0 - 8} y={y + 4} fontSize="12" fontWeight="600" textAnchor="end" fill={AX}>{r.n}</text>
            <rect x={X(r.lo)} y={y - 7} width={Math.max(5, X(r.hi) - X(r.lo))} height="14" rx="3" fill={r.c} />
            <text x={r.end ? X(r.hi) : X(r.lo)} y={y - 11} fontSize="10" textAnchor={r.end ? 'end' : 'start'} fill={AX}>{r.note}</text>
          </g>
        );
      })}
      <line x1={x0} y1={196} x2={x1} y2={196} stroke={AX} strokeWidth="1.5" />
      {[0, 100, 200, 300, 400, 500, 600, 700, 800].map((k) => (
        <g key={k}>
          <line x1={X(k)} y1={196} x2={X(k)} y2={201} stroke={AX} />
          <text x={X(k)} y={213} fontSize="10" textAnchor="middle" fill={AX}>{k}</text>
        </g>
      ))}
      <text x={(x0 + x1) / 2} y={230} fontSize="11" textAnchor="middle" fill={AX}>surface temperature (kelvin)</text>
    </svg>
  );
}

function zigzag(x, y0, y1, amp = 6, step = 10) {
  const pts = [];
  const n = Math.floor(Math.abs(y1 - y0) / step);
  const dir = y1 < y0 ? -1 : 1;
  for (let i = 0; i <= n; i++) pts.push(`${x + (i % 2 ? amp : -amp)},${y0 + dir * i * step}`);
  return pts.join(' ');
}

/** Cartoon of the greenhouse effect on Venus (Fig 8-18 logic). */
function GreenhouseSketch({ maxWidth = 470 }) {
  const W = 470, H = 270;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth }} role="img" aria-label="Greenhouse effect: visible light in, infrared trapped by carbon dioxide">
      <defs>
        <marker id="gh-y" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#ca8a04" /></marker>
        <marker id="gh-r" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#dc2626" /></marker>
      </defs>
      <rect x="0" y="70" width={W} height="155" fill="#fde68a" opacity="0.4" />
      <text x={W - 8} y="88" fontSize="11" textAnchor="end" fill="#92400e" fontWeight="600">thick CO₂ atmosphere (92 atm)</text>
      <rect x="0" y="225" width={W} height="45" fill="#a16207" opacity="0.8" />
      <text x={W / 2} y="252" fontSize="11" textAnchor="middle" fill="white" fontWeight="600">surface heats up until energy out = energy in (≈ 750 K)</text>
      <circle cx="36" cy="32" r="22" fill="#facc15" stroke="#ca8a04" />
      <text x="36" y="36" fontSize="10" textAnchor="middle" fill="#713f12" fontWeight="700">Sun</text>
      <line x1="58" y1="44" x2="140" y2="222" stroke="#ca8a04" strokeWidth="2.5" markerEnd="url(#gh-y)" />
      <line x1="66" y1="34" x2="200" y2="222" stroke="#ca8a04" strokeWidth="2.5" markerEnd="url(#gh-y)" />
      <text x="90" y="125" fontSize="10" fill="#713f12" transform="rotate(62 90 125)">visible light passes through</text>
      <polyline points={zigzag(285, 222, 110)} fill="none" stroke="#dc2626" strokeWidth="2" markerEnd="url(#gh-r)" />
      <polyline points={zigzag(318, 110, 222)} fill="none" stroke="#dc2626" strokeWidth="2" markerEnd="url(#gh-r)" />
      <text x="300" y="104" fontSize="10" textAnchor="middle" fill="#991b1b">CO₂ absorbs IR and</text>
      <text x="300" y="116" fontSize="10" textAnchor="middle" fill="#991b1b">re-emits much of it down</text>
      <polyline points={zigzag(420, 222, 20)} fill="none" stroke="#dc2626" strokeWidth="2" markerEnd="url(#gh-r)" />
      <text x="410" y="40" fontSize="10" textAnchor="end" fill="#991b1b">a little IR leaks to space</text>
      <text x="230" y="215" fontSize="10" textAnchor="middle" fill="#7c2d12">surface emits infrared</text>
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Chapter module
// ---------------------------------------------------------------------------

const IMG = 'ch08_terrestrial_planets/';

export default {
  id: 8,
  label: 'Ch 8',
  longLabel: 'Chapter 8',
  title: 'The Other Terrestrial Planets',
  subtitle: 'Mercury (craters, scarps, iron core, 3-to-2 spin), Venus (runaway greenhouse, sulfuric-acid clouds, retrograde rotation), Mars (volcanoes, canyons, thin CO₂ air, water past and present, Phobos & Deimos), and how the four rocky planets compare',
  objective:
    'Chapter 8 tours the three rocky worlds besides Earth. Mercury is a small, airless, heavily cratered planet with a huge iron core and a strange 3-to-2 spin–orbit lock; Venus is Earth’s twin in size but a 750 K, 92-atm, sulfuric-acid-clouded greenhouse that spins backward; Mars is a cold desert with a thin CO₂ atmosphere, giant extinct volcanoes and canyons, and strong evidence that liquid water once flowed. The final asks you to identify a planet from its description, explain WHY Venus is hotter than Mercury, recall the record holders (Olympus Mons, Valles Marineris, Caloris Basin, Maxwell Montes), and compare atmospheres, rotation, magnetic fields, density and moons across Mercury, Venus, Earth and Mars.',
  blocks: [
    // -----------------------------------------------------------------------
    {
      id: 'mercury-basics',
      title: 'Mercury: vital statistics & how we see it',
      subtitle: 'The smallest, innermost planet — hard to spot, explored by Mariner 10 and MESSENGER',
      images: [
        { src: IMG + 'ch08_s003_1.jpg', alt: 'MESSENGER image of gray, cratered Mercury beside a table of its vital statistics', caption: 'Slide 3 — Fig 8-1: Mercury’s vital statistics (MESSENGER image from 27,000 km).' },
        { src: IMG + 'ch08_s005_1.jpg', alt: 'Mercury and the far side of the Moon shown side by side at the same scale; both gray and cratered', caption: 'Slide 5 — Fig 8-2: Mercury (radius 2439 km) and the Moon’s far side (1738 km) at the same scale.' }
      ],
      content: (
        <>
          <p>Mercury is the innermost planet, orbiting an average of <strong>0.387 au</strong> (58 million km) from the Sun and racing around its orbit in just <strong>88 Earth days</strong>. It is also the smallest planet: 4880 km across, only <strong>38% of Earth’s diameter and 5.5% of Earth’s mass</strong>. Put it next to our Moon (radius 1738 km vs Mercury’s 2439 km) and the two look like siblings — gray, airless, and pocked with craters. The textbook’s point is that Mercury is much closer in size to the Moon than to the other terrestrial planets. One visible difference: Mercury’s craters are spread more uniformly over its surface.</p>
          <p><strong>Why Mercury is hard to see.</strong> Mercury’s orbit lies inside Earth’s, so from Earth it always appears close to the Sun in the sky. Its greatest angular distance from the Sun (its <strong>greatest elongation</strong>) is only <strong>18° to 28°</strong>. The value changes from one appearance to the next because Mercury has the most elliptical orbit of any planet (eccentricity 0.21; its distance swings from 0.31 to 0.47 au). In practice you can only catch it low on the horizon in twilight, briefly after sunset or before sunrise. Even so, when you do see it, it can be one of the brightest objects in the sky. That is not because its surface is shiny — it is nearly as dark as coal (albedo 0.12, meaning it reflects only 12% of the light hitting it) — but because it sits in such intense sunlight.</p>
          <p><strong>A world of extremes.</strong> With an incredibly thin atmosphere and a weak magnetic field, Mercury is almost unprotected from impacts and from a constant bath of solar radiation. Its noon temperature at the equator reaches <strong>700 K (800°F)</strong>, hot enough to melt lead or tin, yet before dawn the surface falls to about 100 K. The next two blocks explain the craters and the temperature swing.</p>
          <p><strong>Who has visited.</strong> Only two spacecraft have studied Mercury up close. <strong>Mariner 10</strong> <em>flew past</em> the planet three times in 1974–75 and photographed less than half of its surface. <strong>MESSENGER</strong> went into <em>orbit</em> around Mercury on March 18, 2011, mapped the entire planet, and was deliberately crashed into it on April 30, 2015, when it ran out of fuel. No spacecraft has ever soft-landed on Mercury.</p>
          <Table
            headers={['Mercury vital statistic', 'Value', 'Why it matters']}
            rows={[
              ['Average distance from Sun', '0.387 au (5.79 × 10⁷ km)', 'Closest planet → always near the Sun in our sky'],
              ['Orbital eccentricity', '0.21 (0.31–0.47 au)', 'Most elliptical planetary orbit → elongation varies 18°–28°'],
              ['Sidereal year', '88.0 Earth days', 'Fastest orbit of any planet (47.9 km/s)'],
              ['Sidereal rotation / solar day', '58.6 days / 176 days', '3-to-2 spin–orbit coupling (see block 3)'],
              ['Diameter, mass', '4880 km = 0.38 Earth; 0.055 Earth mass', 'Smallest planet; nearer the Moon’s size than Earth’s'],
              ['Average density', '5430 kg/m³ = 0.98 × Earth’s', 'Huge for its size → huge iron core'],
              ['Surface gravity, escape speed', '0.38 g; 4.3 km/s', 'Too weak to hold a permanent atmosphere'],
              ['Albedo', '0.12', 'Dark as coal, yet bright in our sky because it’s so close to the Sun'],
              ['Surface temperatures', 'Day ≈ 623–700 K; night ≈ 100 K', 'Biggest day–night swing of any planet'],
              ['Atmosphere', '10⁻¹⁴ × Earth’s pressure; transient H₂, He, K, Na, O₂', 'Essentially none']
            ]}
          />
          <Callout kind="warn" title="Closest is NOT hottest">Mercury is the planet closest to the Sun, but <strong>Venus</strong> is the hottest planet. Mercury’s night side is one of the coldest places among the terrestrial planets. Test-bank questions love to bait you with “Mercury” for “hottest planet.”</Callout>
          <Mnemonic title="Mariner 10 vs MESSENGER" means="Mariner 10 = three flybys (1974–75); MESSENGER = orbiter (2011–2015) that ended by crashing into Mercury on purpose. Nothing has landed.">Mariner 10 was a drive-by flasher — three quick passes and gone. MESSENGER actually moved in and stayed for four years of orbiting, then went out with a deliberate face-plant into the planet. Nobody has ever gone all the way and landed.</Mnemonic>
          <ExamTip>Quiz 7 #4 asked for the major difference between Mariner 10 and MESSENGER (flyby vs orbiter). Quiz 7 #1 and #2 describe Mercury (“solid, cratered, alternately very hot and very cold, no atmosphere”; “large iron core, heavily cratered, no atmosphere”) and ask you to name it. Expect variants asking why Mercury is only seen near sunrise or sunset (its orbit is inside ours, so its elongation is at most ~28°).</ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'mercury-surface',
      title: 'Mercury’s surface: craters, plains, Caloris & scarps',
      subtitle: 'An old, Moon-like crust wrinkled by a shrinking planet',
      images: [
        { src: IMG + 'ch08_s007_1.jpg', alt: 'MESSENGER views of Mercury: craters separated by smooth intercrater plains, and a color-enhanced global mosaic', caption: 'Slide 7 — Fig 8-3: Mercury’s craters and intercrater plains (lava from now-extinct volcanoes); color-enhanced mosaic.' },
        { src: IMG + 'ch08_s009_1.jpg', alt: 'Color-enhanced MESSENGER image of the huge Caloris impact basin, shown in orange', caption: 'Slide 9 — Fig 8-4a: the Caloris Basin (orange), a huge impact basin on Mercury’s equator.' },
        { src: IMG + 'ch08_s013_1.jpg', alt: 'A long meandering cliff, Victoria Rupes, cutting across Mercury’s surface and distorting a crater', caption: 'Slide 13 — Fig 8-6: Victoria Rupes, a scarp more than 1 km high and hundreds of km long.' }
      ],
      content: (
        <>
          <p>At first glance Mercury looks like the Moon: a gray surface saturated with <strong>impact craters</strong>. Those craters are mostly ancient. They were blasted out during the <strong>heavy bombardment</strong> early in the solar system’s history (roughly 4 billion years ago), when leftover planetesimals were still plentiful. Mercury has no air to burn up incoming rocks, no water or wind to erode craters, and no plate tectonics to recycle its crust, so the record has been preserved. Impacts still happen occasionally, but at a tiny fraction of the early rate.</p>
          <p><strong>Intercrater plains.</strong> Unlike the Moon’s highlands, Mercury’s craters are separated by broad, smoother <strong>intercrater plains</strong>. MESSENGER showed that these were made by <strong>lava flows from now-extinct volcanoes</strong> that flooded the low areas early in Mercury’s history, while the interior was still hot. Some craters are themselves lava-filled. One MESSENGER image (below) shows a <strong>caldera</strong> — the sunken vent of an explosive volcano. You can tell it is not an impact crater because it has no raised rim.</p>
          <AnchorImage src={IMG + 'ch08_s012_1.jpg'} alt="A rimless, irregular depression on Mercury believed to be a volcanic caldera" caption="Slide 12 — Fig 8-5: a possible volcanic vent (caldera). No raised crater wall → volcanic, not an impact." />
          <p><strong>The Caloris Basin.</strong> The biggest impact feature on Mercury is the <strong>Caloris Basin</strong>, about 1550 km across, surrounded by rings of mountains. Mariner 10 saw only half of it because it lay on the <strong>terminator</strong> (the day–night line) during the flyby; MESSENGER imaged the whole basin. The impact was so violent that its seismic (shock) waves traveled around and through the planet and converged on the exact opposite side, shaking that region into a <strong>jumbled, hilly terrain</strong> covering nearly 500,000 km². Younger craters such as Petrarch (170 km) sit on top of this terrain, so they formed later.</p>
          <AnchorImage src={IMG + 'ch08_s010_1.jpg'} alt="Mariner 10 image showing semicircular rings of mountains around half of the Caloris Basin" caption="Slide 10 — Fig 8-4b: half of the Caloris Basin on the terminator (Mariner 10); rings of mountains show its size." />
          <AnchorImage src={IMG + 'ch08_s011_1.jpg'} alt="Closely spaced hills forming jumbled terrain, with the smooth-floored crater Petrarch" caption="Slide 11 — Fig 8-4c: jumbled, hilly terrain on the side opposite Caloris; crater Petrarch formed later." />
          <p><strong>Scarps: a planet that shrank.</strong> Long, winding cliffs called <strong>scarps</strong> (also called <em>rupes</em>) run for hundreds of kilometers across Mercury and stand more than 1 km high. <strong>Victoria Rupes</strong> is one. They formed when Mercury’s huge iron core and mantle <strong>cooled and contracted</strong>, so the crust had to shrink. A shrinking crust can’t just get smaller — it buckles, and one slab is pushed up over another, like the wrinkles on a drying apple. Scarps cut across and distort older craters, which tells us they formed after those craters.</p>
          <AnchorImage src={IMG + 'ch08_s014_1.jpg'} alt="MESSENGER image labeling lava-filled craters, secondary craters, a scarp cutting an old crater, and bright material in a crater" caption="Slide 14 — Fig 8-7: lava-filled craters, secondary craters (made by ejecta), a scarp slicing an old crater, and unidentified bright rock." />
          <Table
            headers={['Feature on Mercury', 'What it looks like', 'What made it']}
            rows={[
              ['Impact craters', 'Round bowls with raised rims, ejecta, secondary craters', 'Impacts, mostly during the early heavy bombardment'],
              ['Intercrater plains', 'Smooth areas between craters', 'Lava from now-extinct volcanoes flooding low ground'],
              ['Caldera (volcanic vent)', 'Irregular pit with NO raised rim', 'Explosive volcanic eruption'],
              ['Caloris Basin', '~1550-km basin ringed by mountains', 'One gigantic impact'],
              ['Jumbled (hilly) terrain', 'Closely spaced hills opposite Caloris', 'Seismic waves from the Caloris impact focusing on the far side'],
              ['Scarps (e.g., Victoria Rupes)', 'Cliffs >1 km high, hundreds of km long', 'Crust buckling as the planet cooled and shrank']
            ]}
          />
          <Callout kind="warn" title="Craters vs volcanoes vs scarps">Craters on Mercury are <strong>impact</strong> craters, not volcanic ones; most date from early in its history, not “continuously up to the present.” The planet’s cooling and shrinking made <strong>scarps</strong>, not craters.</Callout>
          <Mnemonic title="Scarps = shrinkage" means="Mercury cooled, its interior contracted, and the crust buckled into kilometer-high scarps.">Mercury is the guy who just got out of a freezing pool: everything shrank, and his skin wrinkled up like a ballsack into kilometer-high scarps. Shrinkage — it happens to planets too.</Mnemonic>
          <ExamTip>Quiz 7 #3 asked what produced Mercury’s craters — impacts early in the planet’s history (not thermal expansion/contraction, not volcanoes, not mainly recent impacts). Variants: what formed the scarps (cooling and shrinking), what made the hilly terrain opposite the Caloris Basin (seismic waves from that impact), and what filled the intercrater plains (lava).</ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'mercury-interior-spin',
      title: 'Mercury’s iron heart, 3-to-2 spin & temperature extremes',
      subtitle: 'Big core, weak magnetic field, a day two years long, polar ice, and a comet-like tail',
      images: [
        { src: IMG + 'ch08_s015_1.jpg', alt: 'Cutaway comparison of Earth’s and Mercury’s interiors showing Mercury’s iron core filling most of the planet', caption: 'Slide 15 — Fig 8-8: interiors of Earth and Mercury. Mercury’s iron core fills an exceptionally large fraction of the planet.' },
        { src: IMG + 'ch08_s019_1.jpg', alt: 'Diagram following a flag on Mercury through 29 timesteps over two orbits, showing three rotations', caption: 'Slide 19 — Fig 8-11: 3-to-2 spin–orbit coupling — 3 rotations in exactly 2 Mercurian years.' },
        { src: IMG + 'ch08_s016_1.jpg', alt: 'Mercury’s small magnetosphere deflecting the solar wind', caption: 'Slide 16 — Fig 8-9: Mercury’s magnetosphere (field ~1% of Earth’s, just enough to deflect the solar wind).' }
      ],
      content: (
        <>
          <p><strong>A planet that is mostly iron.</strong> Mercury’s average density, 5430 kg/m³, is almost as high as Earth’s even though Mercury is far too small to squeeze its own interior very much. The only way to explain that is a lot of iron: Mercury has the <strong>highest percentage of iron of any planet</strong>, and its iron core fills an exceptionally large fraction of its interior. MESSENGER measurements put the core’s radius at about 85% of the planet’s radius. Older textbooks and the test bank say the core takes up “almost half of the volume.” Either way, the picture is a giant iron core wrapped in a thin rocky mantle and crust.</p>
          <Callout kind="warn" title="Highest density vs highest iron content (a textbook trap)">Earth has the highest <em>overall (average) density</em> of any planet, 5520 kg/m³ vs Mercury’s 5430 kg/m³, because Earth’s strong gravity compresses its interior. If you could “un-squeeze” both planets (their <em>uncompressed</em> density), Mercury would win. That is what slide 98 means when it says Mercury “has the highest density, meaning that it has the highest percentage of iron.” On a test: “highest average density” → <strong>Earth</strong>; “highest percentage of iron” → <strong>Mercury</strong>.</Callout>
          <p><strong>Why so much iron?</strong> One leading theory (Fig 8-10) is a <strong>giant collision</strong>. Computer simulations show a nearly head-on hit between proto-Mercury and a body about one-sixth its mass, shattering both and vaporizing much of their rocky mantles. Mercury re-formed from the remaining iron-rich debris, while much of the rock (and the impactor) was flung away. The same kind of giant impact shows up again and again in this course: it is thought to have made Earth’s Moon and may have flipped Venus’s spin.</p>
          <AnchorImage src={IMG + 'ch08_s017_1.jpg'} alt="Three frames of a computer simulation of a head-on collision shattering proto-Mercury" caption="Slide 17 — Fig 8-10: simulated collision stripping Mercury’s rocky mantle; Mercury re-forms from iron-rich debris." />
          <p><strong>A weak magnetic field.</strong> Mariner 10 surprised scientists by detecting a global magnetic field around Mercury. It is weak — about <strong>1% as strong as Earth’s</strong> (Fig 8-9; Table 8-1 says “0.1 times Earth’s field” — the book disagrees with itself, but both say <em>weak</em>) — yet just strong enough to deflect the solar wind and create a small magnetosphere. A global field requires a partially molten, circulating iron core, so Mercury’s core must still be partly liquid. The book links the field to Mercury’s extremely high iron content.</p>
          <p><strong>3-to-2 spin–orbit coupling.</strong> Mercury is not tidally locked 1-to-1 the way the Moon is with Earth. Instead, the Sun’s tidal pull on Mercury’s slightly elongated body, together with its eccentric orbit, has locked it into a <strong>3-to-2 resonance</strong>: it rotates exactly <strong>3 times for every 2 orbits</strong>. Follow the flag in Fig 8-11: it points to the right at timesteps 1, 10, 20 and 29 — three full turns — during two 88-day years. The odd result is that a <strong>solar day</strong> (noon to noon) lasts 176 Earth days, which equals two Mercurian years.</p>
          <Worked
            title="Worked example — Mercury’s three “clocks”"
            given="Sidereal year = 88 Earth days; 3 rotations per 2 orbits"
            steps={[
              'Time for 2 orbits = 2 × 88 = 176 Earth days.',
              'Mercury spins 3 times (relative to the stars) in that time → sidereal rotation = 176 ÷ 3 ≈ 58.7 Earth days.',
              'But because Mercury moves along its orbit while it turns, the Sun returns to noon over the flag only at timestep 1 and timestep 29 → one solar day = 176 Earth days.'
            ]}
            answer="Year = 88 d · sidereal day = 58.7 d · solar day = 176 d (= 2 Mercurian years)"
          />
          <p><strong>Ice on the planet next to the Sun.</strong> MESSENGER found <strong>water ice</strong> inside craters near Mercury’s poles (yellow in Fig 8-12). Mercury’s axis is tilted only about 0.5°, so the floors of deep polar craters <strong>never receive direct sunlight</strong> and stay cold enough to keep ice for billions of years. The water was probably delivered by impacts of water-rich comets.</p>
          <AnchorImage src={IMG + 'ch08_s022_1.jpg'} alt="MESSENGER polar image with yellow patches marking ice inside permanently shadowed craters" caption="Slide 22 — Fig 8-12: water ice (yellow) in polar craters that are never exposed to direct sunlight." />
          <p><strong>An atmosphere that keeps leaking away.</strong> Mercury’s gravity is too weak to hold a permanent atmosphere, but trace amounts of at least eight gases surround it. Hydrogen and helium come from the Sun (the solar wind). Sodium, magnesium, calcium, argon and potassium escape from rocks inside the planet — a process called <strong>outgassing</strong>, which also happens on Earth. Oxygen may come from slowly sublimating polar ice. All of these gases drift off into space and are continually replenished, and the Sun’s radiation pushes them outward into a <strong>tail pointing away from the Sun</strong>, like a comet’s tail.</p>
          <p><strong>The biggest temperature swing.</strong> Two things combine: Mercury rotates very slowly (each spot bakes for about 88 days of continuous daylight, then freezes through 88 days of night), and it has almost no atmosphere to trap heat or carry it around the planet. The result:</p>
          <Table
            headers={['Where on Mercury', 'Temperature']}
            rows={[
              ['Noon (equator)', '700 K (800°F) — melts lead and tin'],
              ['Terminator (day–night line)', '≈ 425 K (305°F)'],
              ['Night side, just before sunrise', '100 K (−280°F) — coldest of any terrestrial planet surface'],
              ['Daily range', '600 K (1080°F) — vs only ≈ 11 K (20°F) on Earth']
            ]}
          />
          <Mnemonic title="Mercury’s 3-to-2 lock" means="3 rotations per 2 orbits; sidereal day 58.7 d, year 88 d, solar day 176 d = 2 Mercury years.">Mercury’s a three-pump, two-lap chump: 3 spins for every 2 trips around the Sun. And its sunrise-to-sunrise “day” lasts 176 days — two full Mercury years. Longest foreplay in the solar system: you wait two whole years for the next morning.</Mnemonic>
          <Mnemonic title="Mercury = all balls of iron" means="Mercury has the highest iron percentage of any planet; a giant impact probably stripped its rocky mantle; partly molten core → weak global field.">Mercury is all iron balls and no meat: something slammed into it so hard it knocked the rocky mantle clean off, leaving a tiny planet that’s mostly core. Its magnetic field is weak but present — small balls, but they still work.</Mnemonic>
          <ExamTip>Quiz 7 #5 (highest overall density → Earth, see the trap above), #6 (Mercury’s interior: dense iron core taking up a huge fraction of the planet plus a rocky mantle), #7 (magnetic field weak but clearly present) and #8 (atmosphere almost nonexistent) all come from this block. Variants: the 3-to-2 spin–orbit coupling and the 176-day solar day, why the day–night temperature range is so large (slow rotation + no atmosphere), and how ice survives in polar craters (permanent shadow).</ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'venus-atmosphere',
      title: 'Venus: a crushing, acid-clouded greenhouse',
      subtitle: 'Earth’s “twin” in size, but 92 atm of CO₂ and 750 K at the surface',
      images: [
        { src: IMG + 'ch08_s026_1.jpg', alt: 'Ultraviolet Pioneer Venus Orbiter image of Venus’s cloud tops beside its vital statistics', caption: 'Slide 26 — Fig 8-14: Venus’s vital statistics; ultraviolet view of its sulfuric-acid cloud deck (Pioneer Venus Orbiter, 1979).' },
        { src: IMG + 'ch08_s028_1.jpg', alt: 'Graph of temperature and pressure versus altitude in Venus’s atmosphere, decreasing from the surface upward', caption: 'Slide 28 — Fig 8-15: temperature and pressure fall smoothly with altitude, from ~750 K and 92 atm at the ground to ~173 K at 100 km.' },
        { src: IMG + 'ch08_s032_1.jpg', alt: 'Diagram of the greenhouse effect on Venus: sunlight heats the surface, infrared is absorbed by carbon dioxide', caption: 'Slide 32 — Fig 8-18: the greenhouse effect — sunlight in, infrared trapped by CO₂.' }
      ],
      content: (
        <>
          <p><strong>The brightest planet.</strong> After the Moon, Venus is the brightest object in the night sky. It comes closer to Earth than any other planet, and its unbroken cloud deck reflects about <strong>75% of the sunlight</strong> that hits it (albedo 0.75). Like Mercury it orbits inside Earth’s orbit, so it is always seen in the evening or morning sky (“evening star” / “morning star”). Low on the horizon, turbulence in Earth’s air makes it seem to flicker, move and change color, which is why Venus is one of the most common “UFO” reports.</p>
          <AnchorImage src={IMG + 'ch08_s025_1.jpg'} alt="Very bright Venus low over a horizon at twilight" caption="Slide 25 — Fig 8-13: “UFO? Just Venus.” Bright and near the horizon, it seems to move and change color." />
          <p><strong>Earth’s twin — on paper.</strong> Venus is 12,104 km across (<strong>95% of Earth’s diameter</strong>), has <strong>82% of Earth’s mass</strong>, nearly the same average density (5240 kg/m³) and 91% of Earth’s surface gravity. That is where the resemblance ends.</p>
          <p><strong>The atmosphere.</strong> Venus’s air is <strong>96.5% carbon dioxide (CO₂)</strong> and 3.5% nitrogen, with almost no water vapor (0.003%). There is so much of it that the surface pressure is <strong>92 atm</strong> (1296 lb/in²) — the pressure you would feel about 900 m (3000 ft) under the ocean. The surface temperature is about <strong>750 K (≈ 900°F)</strong>, <strong>hotter than Mercury’s day side</strong> even though Venus is nearly twice as far from the Sun. Because the thick atmosphere circulates heat so efficiently, it is about that hot everywhere: day side, night side, poles and equator. Both temperature and pressure drop smoothly with altitude, to about 173 K at 100 km.</p>
          <p><strong>The clouds.</strong> Venus’s clouds are not water. They are very dry and made of droplets of <strong>concentrated sulfuric acid</strong> (H₂SO₄) mixed with yellowish sulfur dust. Active volcanoes are probably the ongoing source of the sulfur. The clouds completely hide the surface from visible-light telescopes. Hints of <strong>lightning</strong> detected at Venus may come from volcanic eruption plumes, like the lightning seen in the 2010 eruption of Iceland’s Eyjafjallajökull volcano.</p>
          <AnchorImage src={IMG + 'ch08_s031_1.jpg'} alt="Lightning bolts flashing inside the ash plume of an erupting Icelandic volcano" caption="Slide 31 — Fig 8-17: volcanic lightning on Earth (Eyjafjallajökull, 2010) — the kind of phenomenon possibly seen on Venus." />
          <p><strong>Landing in hell.</strong> Only the <strong>former Soviet Union</strong> has soft-landed spacecraft on Venus: the <strong>Venera</strong> landers (and two Vega landers), built like pressure vessels, survived about an hour or two before the heat and pressure destroyed them. Their photos show a flat, rocky plain under an orange sky. The orange tint comes from sunlight filtered through the thick, sulfur-rich clouds; by comparing the known color of the spacecraft with its color in the photo, scientists corrected the image and found the rocks are actually <strong>gray</strong>, probably slabs of thin, fractured lava.</p>
          <AnchorImage src={IMG + 'ch08_s030_1.jpg'} alt="Venera lander view of Venus’s horizon and cloudy carbon-dioxide sky" caption="Slide 30 — Fig 8-16: Venus’s horizon and cloudy CO₂ sky, imaged by a Venera lander." />
          <AnchorImage src={IMG + 'ch08_s034_1.jpg'} alt="Two Venera 13 images of rocky plates: the original orange version and a color-corrected gray version" caption="Slide 34 — Fig 8-19: Venera 13 photos. (a) orange through sulfurous light; (b) color-corrected — the rocks are gray." />
          <p><strong>Why Venus is so hot: the greenhouse effect.</strong> Some sunlight (mostly visible light) gets through the clouds and atmosphere and heats the ground. Warm ground radiates its energy as <strong>infrared</strong>. Carbon dioxide (and to a much lesser degree water vapor) is transparent to visible light but <strong>absorbs infrared</strong>, so most of that heat cannot escape directly. It is absorbed and re-radiated, much of it back down. The surface keeps warming until it is hot enough that the small amount of infrared leaking to space equals the energy arriving from the Sun. At that point the planet is in equilibrium, but at a far higher temperature than it would have without the CO₂ blanket.</p>
          <Figure caption="Visible sunlight reaches the ground; the ground emits infrared; CO₂ absorbs and re-emits it, so the surface must get very hot before enough IR leaks out to balance the incoming sunlight.">
            <GreenhouseSketch />
          </Figure>
          <p><strong>A runaway greenhouse.</strong> Venus and Earth probably started with similar amounts of CO₂ and water. On Earth, liquid oceans dissolved CO₂ and locked it into carbonate rocks (limestone), and life helped too, so our air became the thin nitrogen–oxygen mix we breathe. On Venus, closer to the Sun, any oceans evaporated. Water vapor is itself a greenhouse gas, so it trapped more heat, which evaporated more water — a <strong>runaway greenhouse effect</strong>. With no oceans, CO₂ could not be pulled out of the air, and ultraviolet sunlight split the water vapor apart so its hydrogen escaped to space. That is why Venus today is bone-dry and buried under CO₂.</p>
          <Callout kind="warn" title="The usual wrong reasons for Venus’s heat">Venus is NOT hot because of continuous volcanic lava, chemical reactions in its clouds, or fast rotation (it rotates extremely slowly). The sulfuric-acid clouds actually reflect most sunlight away. The cause is the <strong>CO₂ greenhouse effect</strong>: the thick atmosphere prevents the absorbed solar energy from being re-emitted into space.</Callout>
          <Mnemonic title="Hottest planet = Venus, the gassy one" means="Venus ≈ 750 K, hotter than Mercury, because its 92-atm CO₂ atmosphere traps infrared (runaway greenhouse). Clouds = sulfuric acid.">Venus is the hottest planet because she’s the gassiest: one gigantic, 92-atmosphere CO₂ fart blanket that traps every bit of heat, so she’s 750 K day and night. Mercury may be closer to the Sun, but he has no blanket and freezes his ass off at night. And don’t touch Venus’s clouds — they’re sulfuric acid.</Mnemonic>
          <ExamTip>This block is the most heavily tested part of the chapter. Quiz 7 #9 (properties similar to Earth: mass and radius, hence density and gravity), #10 (clouds = sulfuric acid droplets), #11 (only the former Soviet Union has landed on Venus), #12 (hottest planet = Venus), #13 (CO₂ causes the greenhouse heating) and #14 (Venus hotter than Mercury because the thick CO₂ atmosphere prevents re-emission of absorbed heat). Expect variants on the greenhouse mechanism (visible in, infrared trapped) and on the 92-atm pressure.</ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'venus-surface-rotation',
      title: 'Venus’s radar-mapped surface & backward spin',
      subtitle: 'Lava plains, two “continents,” few craters, retrograde rotation, no seasons, no magnetic field',
      images: [
        { src: IMG + 'ch08_s037_1.jpg', alt: 'False-color radar elevation map of Venus showing Ishtar Terra and Aphrodite Terra highlands in red and yellow', caption: 'Slide 37 — Fig 8-21: radar topographic map of Venus (red = highest, blue = lowest — NOT oceans). Maxwell Montes is on Ishtar Terra.' },
        { src: IMG + 'ch08_s039_1.jpg', alt: 'Computer-generated globe of Venus from Magellan radar data showing lava plains and a bright highland band', caption: 'Slide 39 — Fig 8-22: Magellan “global” view; lava flows and plains cover ~80% of the surface; Aphrodite Terra is the bright band.' },
        { src: IMG + 'ch08_s036_1.jpg', alt: 'Perspective radar view of gently sloping volcanoes Sapas Mons and Maat Mons with bright lava flows', caption: 'Slide 36 — Fig 8-20: Sapas Mons and Maat Mons (vertical scale exaggerated 10×).' }
      ],
      content: (
        <>
          <p><strong>Seeing through the clouds with radar.</strong> Visible light cannot get through Venus’s clouds, but radio waves can. Orbiting spacecraft — most importantly NASA’s <strong>Magellan</strong> (1990–1994) — bounced <strong>radar</strong> pulses off the surface and timed the echoes to map almost the whole planet. In these images, brightness means how strongly the ground reflects radio waves (rough, fresh lava flows look bright), and the colors are added by computer.</p>
          <p><strong>What the radar found.</strong> Venus’s surface is surprisingly <strong>flat</strong>, mostly gently rolling hills. <strong>Lava flows and lava plains cover about 80%</strong> of it. There are two continent-like highlands: <strong>Ishtar Terra</strong> in the north, home of <strong>Maxwell Montes</strong>, the planet’s highest mountain (about 11 km high), and scorpion-shaped <strong>Aphrodite Terra</strong> along the equator, which contains several spectacular volcanoes. Large shield volcanoes such as <strong>Sapas Mons</strong> and <strong>Maat Mons</strong> have gentle slopes (Fig 8-20 exaggerates their height 10×). The surface shows signs of local tectonic activity — faults, folded ridges — but <strong>not the large-scale plate motions</strong> that keep reshaping Earth. Like Earth, though, it does have continent-like plateaus and ocean-bottom-like lowlands (without any water).</p>
          <p><strong>Few craters.</strong> Venus has only about a thousand impact craters, far fewer than Mercury or the Moon, and they are spread randomly with little erosion. Two reasons: (1) the <strong>thick atmosphere</strong> slows, heats and breaks up smaller incoming bodies, so small craters are missing; and (2) <strong>lava has resurfaced the planet</strong>, melting or burying the craters that did form. The surface we see is geologically young — a few hundred million years old.</p>
          <AnchorImage src={IMG + 'ch08_s041_1.jpg'} alt="Three radar-imaged impact craters on Venus surrounded by extensive ejecta" caption="Slide 41 — Fig 8-23: three impact craters with extensive ejecta in Venus’s southern hemisphere (Magellan radar)." />
          <p><strong>Retrograde rotation.</strong> Almost every planet spins in the same direction it orbits (counterclockwise as seen from above Earth’s North Pole). Venus spins the <strong>opposite way</strong> — clockwise — which is called <strong>retrograde rotation</strong>. It also spins extremely slowly: one rotation relative to the stars (sidereal) takes <strong>243 Earth days</strong>, longer than its 224.7-day year. Combining the backward spin with the orbital motion, the time from one sunrise to the next (the solar day) is <strong>116.8 Earth days</strong>. If you could see the Sun through the clouds, it would <strong>rise in the west and set in the east</strong>.</p>
          <p>Venus’s rotation axis is tilted <strong>177°</strong> (vs Earth’s 23½°). A tilt of 177° means the planet is essentially upside-down, and its axis is within 3° of being perpendicular to its orbit. That is why Venus has <strong>no seasons</strong>. Nobody knows for certain what caused the backward spin; one likely explanation is that a <strong>monumental impact</strong> flipped the rotation axis early in Venus’s history.</p>
          <p><strong>No magnetic field.</strong> Spacecraft have found <strong>no planetwide magnetic field</strong> at Venus. The only magnetism detected is a transient field created in its atmosphere by lightning. A global field needs a churning liquid-iron core plus rotation, and Venus’s very slow spin is a likely part of the reason it has none.</p>
          <Table
            headers={['Property', 'Venus', 'Earth', 'Twin?']}
            rows={[
              ['Diameter / mass', '0.95 / 0.82 × Earth', '1 / 1', 'Yes'],
              ['Average density / surface gravity', '5240 kg/m³ / 0.91 g', '5520 kg/m³ / 1 g', 'Yes'],
              ['Atmosphere', '96.5% CO₂, 92 atm', '78% N₂, 21% O₂, 1 atm', 'No'],
              ['Surface temperature', '≈ 750 K everywhere', '180–330 K', 'No'],
              ['Rotation', '243 d, retrograde; solar day 116.8 d', '23 h 56 min; solar day 24 h', 'No'],
              ['Axis tilt / seasons', '177° / none', '23½° / yes', 'No'],
              ['Magnetic field', 'None planetwide', 'Moderate global field', 'No'],
              ['Surface', '~80% lava plains, few craters, no plate tectonics', 'Oceans, plate tectonics, few craters', 'Partly'],
              ['Moons', '0', '1', 'No']
            ]}
          />
          <Callout kind="warn" title="Don’t read the radar map as a globe of Earth">On the Venus topographic map, blue and green are just <strong>low elevations</strong>, not oceans and forests. Venus has essentially no water.</Callout>
          <Mnemonic title="Venus does it backwards" means="Venus: retrograde rotation (Sun rises in the west), 243-day sidereal day > 225-day year, solar day ≈ 117 d, tilt 177° → no seasons; probably flipped by an impact.">Venus is the hot mess who only does it reverse cowgirl: she spins backward, so the Sun rises in the west. She takes 243 days to turn around once — longer than her whole year — and she’s literally upside-down (177° tilt), so there’s no change of seasons in that bedroom. Probably got flipped by a big hit early on.</Mnemonic>
          <ExamTip>Quiz 7 #15 asked which terrestrial planet rotates the “wrong” way (Venus), and #20 asked about Venus’s magnetic field (no planetwide field). Likely variants: why Venus has so few craters (thick atmosphere + lava resurfacing), how its surface was mapped (radar — Magellan), where the Sun rises on Venus (west), and why it has no seasons (axis within 3° of perpendicular).</ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'mars-surface',
      title: 'Mars: fake canals, giant volcanoes & a huge canyon',
      subtitle: 'Vital statistics, a north–south split, Tharsis, Olympus Mons, Valles Marineris, Hellas, and the “face”',
      images: [
        { src: IMG + 'ch08_s043_1.jpg', alt: 'Hubble image of orange Mars with white polar caps beside its vital statistics', caption: 'Slide 43 — Fig 8-24: Mars’s vital statistics; the lighter orange region at center is Arabia Terra.' },
        { src: IMG + 'ch08_s048_1.jpg', alt: 'Color-coded elevation map of Mars showing low blue northern plains and high red-orange southern highlands and Tharsis volcanoes', caption: 'Slide 48 — Fig 8-27: Mars topography from Mars Global Surveyor’s laser altimeter (blue = low north, red/white = high; landers marked x).' },
        { src: IMG + 'ch08_s050_1.jpg', alt: 'Mosaic of Mars showing Tharsis volcanoes at left and the Valles Marineris canyon crossing the center, with a close-up inset', caption: 'Slide 50 — Fig 8-28: Tharsis Bulge volcanoes (left) and the Valles Marineris canyon system; inset floor 8 km and 5 km below the plateau.' }
      ],
      content: (
        <>
          <p><strong>Vital statistics.</strong> Mars orbits at <strong>1.52 au</strong>, so its year is <strong>687 Earth days (1.88 years)</strong>. It is small — <strong>53% of Earth’s diameter and 11% of its mass</strong>, with a density of only 3950 kg/m³ and 38% of Earth’s surface gravity. In some ways, though, it is the most Earthlike planet: its solar day is <strong>24 h 39 min</strong> (sidereal 24 h 37 min), it spins in the <strong>same direction as Earth</strong>, and its axis is tilted 25.2°, so it has seasons, each about twice as long as ours. Its red color comes from iron oxide — rust — in its dust and rocks.</p>
          <p><strong>The canal illusion.</strong> In 1877 Giovanni Schiaparelli, using a telescope only 20 cm (8 in.) across, drew Mars with long, straight lines he called <em>canali</em> (“channels”). Percival Lowell and others took them to be irrigation <strong>canals built by intelligent Martians</strong>. Higher-resolution telescopes and, finally, spacecraft (starting with Mariner 4 in 1965) showed <strong>no canals</strong>: the “lines” were an optical illusion, the eye connecting faint, blotchy markings. The Martian surface has craters, volcanoes, a vast canyon and dried riverbeds — but no canals made by intelligent life.</p>
          <AnchorImage src={IMG + 'ch08_s045_1.jpg'} alt="Historical drawing of Mars covered with a network of straight canal-like lines" caption="Slide 45 — Fig 8-25: the illusion of Martian canals, from Schiaparelli-era drawings. Spacecraft found no such features." />
          <p><strong>Pieces of Mars on Earth.</strong> We even have Martian rocks to study. Impacts on Mars have blasted debris into space, some of which eventually landed on Earth as meteorites. NWA 7533, found in the Sahara, contains light-colored crystals that hold water.</p>
          <AnchorImage src={IMG + 'ch08_s047_1.jpg'} alt="Dark Martian meteorite fragment with light-colored crystals" caption="Slide 47 — Fig 8-26: Martian meteorite NWA 7533 (about 40 mm across), with water-bearing crystals." />
          <p><strong>A planet split in two.</strong> Mars Global Surveyor’s laser altimeter (it timed reflected light pulses) produced the elevation map above. It shows a striking <strong>north–south difference</strong>. The <strong>northern hemisphere</strong> is a vast, smooth, low plain with relatively few craters — the “<strong>northern waste</strong>” or “northern devastation” — so its surface is younger (resurfaced by lava, and possibly once the floor of an ocean). The <strong>southern highlands</strong> are several kilometers higher, older and heavily cratered.</p>
          <p><strong>Tharsis and Olympus Mons.</strong> On the boundary sits the <strong>Tharsis Bulge</strong>, an enormous volcanic upland crowned by giant shield volcanoes. The biggest, <strong>Olympus Mons</strong>, is the <strong>largest volcano in the solar system</strong>: about 25 km high (nearly three times the height of Mount Everest) and about 600 km across. Mars’s volcanoes grew so huge because of <strong>hot-spot volcanism</strong> on a planet <strong>without moving tectonic plates</strong>. On Earth, the Pacific plate slides over the Hawaiian hot spot, so the lava builds a chain of medium-sized volcanoes. On Mars the crust stayed put, so lava from one hot spot piled up in the same place for hundreds of millions of years. Mars’s low gravity also helps tall structures stand. These volcanoes are now extinct (or dormant).</p>
          <AnchorImage src={IMG + 'ch08_s055_1.jpg'} alt="Panels showing water-vapor clouds over Mars with an inset of Olympus Mons, volcanic cones, and the Eden Patera supervolcano remnant" caption="Slide 55 — Fig 8-30: (a) water-vapor clouds, inset Olympus Mons; (b) cones possibly formed when lava heated underground ice; (c) remnant supervolcano Eden Patera." />
          <p><strong>Valles Marineris.</strong> Just east of Tharsis, the <strong>Valles Marineris</strong> canyon system stretches about 4000 km — roughly as long as the United States is wide — and is up to 200 km wide in places. Its northern floor lies <strong>8 km</strong> below the surrounding plateau (the southern floor 5 km). It is mainly a tectonic crack that opened as the Tharsis region bulged upward, later widened by landslides and possibly water. Earth’s Grand Canyon would be a side gully.</p>
          <p><strong>Craters on Mars.</strong> Mars has a moderate number of craters, but compared with those on Mercury and the Moon they are <strong>flat-bottomed and worn down</strong> by wind and, in the past, water. <strong>Hellas Planitia</strong> was carved by a single impact and is about 5 times the size of Texas. Arabia Terra is an old, eroded, cratered region; dark, lava-covered <strong>Syrtis Major</strong> was first noted by Christiaan Huygens in 1659. Mars’s thin atmosphere does little to stop impacts even today: the Mars Reconnaissance Orbiter photographed a brand-new 30-m crater with ejecta spread 15 km.</p>
          <AnchorImage src={IMG + 'ch08_s052_1.jpg'} alt="Hubble image of Mars labeling Arabia Terra, Syrtis Major and Hellas Planitia, with an inset of eroded craters" caption="Slide 52 — Fig 8-29: Arabia Terra, Syrtis Major, Hellas Planitia (5 × Texas); inset: worn-down Martian craters." />
          <AnchorImage src={IMG + 'ch08_s057_1.jpg'} alt="New dark-rayed impact crater on Mars with ejecta spreading outward" caption="Slide 57 — Fig 8-31: a new impact crater, about 30 m across, with an ejecta blanket reaching 15 km." />
          <p><strong>The “Face on Mars.”</strong> A low-resolution 1976 Viking image showed a mesa that looked like a human face, and some people claimed it was an alien monument. Images taken 22 years later with better cameras, at a different angle, show an ordinary eroded hill. Other erosion features resemble pyramids, skulls, and even a “happy face” (Galle Crater). The lesson is about our brains, which are wired to find faces in random patterns.</p>
          <AnchorImage src={IMG + 'ch08_s058_1.jpg'} alt="Side-by-side images of the same Martian mesa: a face-like low-resolution version and a natural-looking high-resolution version" caption="Slide 58 — Fig 8-32a,b: the “face” (1976) and the same site 22 years later at high resolution." />
          <AnchorImage src={IMG + 'ch08_s060_1.jpg'} alt="Martian erosion features resembling a skull and pyramids, and Galle Crater resembling a smiley face" caption="Slide 60 — Fig 8-32c,d: pyramid- and skull-like erosion features, and the “happy face” of Galle Crater." />
          <Table
            headers={['Mars record holder', 'What it is', 'Number to know']}
            rows={[
              ['Olympus Mons', 'Largest volcano in the solar system (shield volcano on Tharsis)', '≈ 25 km high, ≈ 600 km across'],
              ['Tharsis Bulge', 'Huge volcanic highland with several giant volcanoes', 'Thousands of km across'],
              ['Valles Marineris', 'Enormous canyon system', '≈ 4000 km long, up to 8 km deep'],
              ['Hellas Planitia', 'Giant impact basin', '5 × the area of Texas'],
              ['Northern lowlands (“northern waste”)', 'Smooth, low, few craters → younger', 'Kilometers below the southern highlands'],
              ['Southern highlands', 'High, old, heavily cratered', '—']
            ]}
          />
          <Mnemonic title="Olympus Mons & Valles Marineris" means="Mars has the largest volcano (Olympus Mons, hot spot + no plate tectonics) and a canyon as long as the US is wide (Valles Marineris).">Mars has the biggest boner in the solar system — Olympus Mons, 25 km tall — because with no plate tectonics the same hot spot kept pumping into the same spot for ages and never had to move. Right next to it, Mars has the biggest crack in the solar system — Valles Marineris, a butt-crack as long as the United States.</Mnemonic>
          <ExamTip>Quiz 7 #17 asked where Olympus Mons is (Mars — not Venus’s Ishtar Terra, Earth or Io), and #16 asked for Mars’s rotation period and direction (a little longer than 24 h, same direction as Earth). Expect variants on why Olympus Mons is so big (hot-spot volcanism, no plate motion), what Valles Marineris is, the north–south dichotomy (northern lowlands younger, southern highlands older), and what Lowell’s canals turned out to be (an illusion).</ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'mars-atmosphere',
      title: 'Mars’s thin air: seasons, dust & a dead magnetic field',
      subtitle: '95% CO₂ at less than 1% of Earth’s pressure; CO₂ polar caps; dust devils; only local magnetic fields',
      images: [
        { src: IMG + 'ch08_s064_1.jpg', alt: 'Mars north polar cap shrinking from winter to summer, exposing dark dunes, and spiral troughs in the polar cap', caption: 'Slide 64 — Fig 8-34: (a) the CO₂ frost cap shrinks from winter to summer, exposing dark dunes; (b) wind-carved spirals in the north polar cap.' },
        { src: IMG + 'ch08_s066_1.jpg', alt: 'A Martian sunset photographed by Opportunity and the Sojourner rover beside a rock under a pink sky', caption: 'Slide 66 — Fig 8-35: (a) Martian sunset (Opportunity); (b) Sojourner rover at rock “Moe” under a pink, dusty sky (Mars Pathfinder).' },
        { src: IMG + 'ch08_s068_1.jpg', alt: 'Orbital image of a tall dust devil casting a long shadow, and dark dust-devil tracks crossing the surface', caption: 'Slide 68 — Fig 8-36: (a) a dust devil 800 m high; (b) dark tracks left by dust devils.' }
      ],
      content: (
        <>
          <p><strong>A thin CO₂ atmosphere.</strong> Chemically, Mars’s air looks like Venus’s: <strong>95.3% carbon dioxide</strong>, 2.7% nitrogen, and traces of water vapor and other gases. But there is very little of it. The surface pressure is only about <strong>0.006 atm</strong> — <strong>less than 1% of Earth’s</strong>. Because the air is so thin, it holds little heat. Temperatures range from about 310 K (95°F) on a summer afternoon at the equator down to about 120 K at night and in the polar winter, with an average around 220 K. At such low pressure, <strong>liquid water quickly boils or evaporates away</strong> (or freezes), so it cannot stay on the surface today.</p>
          <p><strong>Seasons and polar caps.</strong> With an axis tilt of 25° (close to Earth’s 23½°), Mars has seasons. Long before spacecraft, observers saw its polar caps grow and shrink and its surface change color with the seasons. In winter the polar regions get so cold that <strong>carbon dioxide itself freezes out of the atmosphere</strong> as frost (dry ice), coating a broad area around the pole. In summer the CO₂ frost cap shrinks dramatically, exposing a ring of dark sand dunes around the north pole. Underneath the seasonal CO₂ frost are smaller, permanent caps containing <strong>water ice</strong>. Winds carve long-lived spiral troughs into the north polar cap.</p>
          <p><strong>Sky color and dust.</strong> Most photos of Mars show a <strong>pinkish, butterscotch sky</strong>, colored by fine reddish dust suspended in the air. When the air is relatively free of dust, the sky looks more like ours, and the setting Sun can look almost white. <strong>Dust devils</strong> — whirlwinds formed when the ground heats the air above it — can rise 800 m high and leave dark tracks across hills, dunes and boulder fields. Sometimes dust storms grow to cover the entire planet for weeks.</p>
          <p><strong>Movie science check.</strong> The title photo of this chapter shows Acidalia Planitia, the setting of <em>The Martian</em>. The book’s author has admitted one deliberate error, which was needed for the plot. The story opens with a violent dust storm that nearly topples a rocket and strands an astronaut. Mars’s air is less than 1% as dense as Earth’s, so even a 100-mph Martian wind pushes about as hard as a gentle breeze. It could carry dust, but it could not knock anything over.</p>
          <AnchorImage src={IMG + 'ch08_s001_1.jpg'} alt="Wind-worn craters in the Acidalia Planitia region of Mars" caption="Slide 1 — wind-worn craters in Acidalia Planitia, where The Martian is set. Its storm is the story’s one essential error: the air is too thin." />
          <p><strong>Only local magnetic fields.</strong> Mars has <strong>no global magnetic field</strong>. Instead, spacecraft found <strong>local magnetic fields</strong> coming from <strong>magnetized rock</strong> in the crust, mostly in the ancient southern highlands. Those rocks were magnetized when they cooled in the presence of a global field, so Mars must once have had a working dynamo: a molten, churning iron core. Mars is small, so its interior cooled faster than Earth’s, its core is much smaller, and the dynamo shut down. Without a magnetic shield, the solar wind has been stripping away Mars’s atmosphere for billions of years, and the planet’s low gravity made that loss easier. This helps explain how a once thicker, wetter Mars became a cold desert.</p>
          <AnchorImage src={IMG + 'ch08_s062_1.jpg'} alt="Map of Mars showing patches of local magnetic field in yellow and orange, concentrated in the southern hemisphere" caption="Slide 62 — Fig 8-33: Mars’s local magnetic fields (yellow/orange), from magnetized rock below the surface." />
          <Table
            headers={['Atmosphere', 'Mars', 'Earth', 'Venus']}
            rows={[
              ['Main gases', '95.3% CO₂, 2.7% N₂', '78% N₂, 21% O₂', '96.5% CO₂, 3.5% N₂'],
              ['Surface pressure', '0.006 atm (less than 0.01)', '1 atm', '92 atm'],
              ['Clouds', 'Thin water-ice and CO₂-ice clouds; dust', 'Water droplets / ice', 'Sulfuric acid droplets'],
              ['Liquid water on surface today?', 'No — boils/evaporates or freezes', 'Yes', 'No — far too hot'],
              ['Magnetic field', 'Local fields only (crustal rock)', 'Global', 'None planetwide']
            ]}
          />
          <Callout kind="warn" title="Mars’s air: like Venus’s in recipe, opposite in amount">Same main ingredient (CO₂) as Venus, but Venus has about 15,000 times more of it. Thin CO₂ = weak greenhouse = cold Mars; thick CO₂ = runaway greenhouse = hot Venus.</Callout>
          <Mnemonic title="Atmospheres of the rocky planets" means="Mercury: none. Venus: thick CO₂, 92 atm. Earth: N₂/O₂, 1 atm. Mars: thin CO₂, 0.006 atm.">Getting dressed for bed: Mercury sleeps naked (no atmosphere), Venus smothers under a 92-layer CO₂ fart blanket, Earth has a normal sheet, and Mars is wearing a see-through CO₂ thong — less than 1% coverage.</Mnemonic>
          <Mnemonic title="Mars’s dynamo went limp" means="Mars once had a global field (magnetized crust proves it); its small core cooled and the dynamo died, leaving only local fields — and the solar wind stripped its air.">Mars couldn’t keep it up: its little core cooled off and the dynamo went limp. All that’s left are a few local hard spots in the crust, and with no protection the solar wind blew away most of its atmosphere.</Mnemonic>
          <ExamTip>Likely questions: what the seasonal polar caps are made of (CO₂ frost over a water-ice cap), why liquid water can’t last on the surface (pressure less than 0.01 atm), what Mars’s atmosphere is made of (mostly CO₂, like Venus’s, but more than 100 times thinner than Earth’s), and what kind of magnetic field Mars has (local fields from magnetized rock, no global field).</ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'mars-water',
      title: 'Water on Mars: then and now',
      subtitle: 'Dry riverbeds, lakebeds, layered rocks, hematite “blueberries,” ice, gullies, brines and ALH84001',
      images: [
        { src: IMG + 'ch08_s073_1.jpg', alt: 'Winding canyon on Mars beside the snaking Yangtze River on Earth', caption: 'Slide 73 — Fig 8-39: (a) a winding Martian channel (Viking 1) carved by sustained water flow; (b) Earth’s Yangtze River for comparison.' },
        { src: IMG + 'ch08_s079_1.jpg', alt: 'Close-up of layered sedimentary rock with small dark spherules called blueberries', caption: 'Slide 79 — Fig 8-42a: angled, curved rock layers at “the Dells” (deposited by water) and hematite “blueberries” (Opportunity).' },
        { src: IMG + 'ch08_s085_1.jpg', alt: 'Martian meteorite ALH84001 and a microscope image of tiny wormlike structures', caption: 'Slide 85 — Fig 8-45: (a) Martian meteorite ALH84001 found in Antarctica; (b) structures argued to be fossil bacteria.' }
      ],
      content: (
        <>
          <p>Today Mars is a frozen desert, but its rocks preserve a wetter past. Orbiters and rovers have built up several independent lines of evidence that <strong>large amounts of liquid water once flowed on Mars</strong>.</p>
          <p><strong>Rivers, floods and lakes.</strong> Winding channels seen from orbit look just like Earth’s rivers (compare the Yangtze in China), and high-resolution images show <strong>terraces</strong> on their walls, which form only when water flows for a long time. Long periods of flowing water require that Mars’s atmosphere was once <strong>thicker and its climate warmer and more Earthlike</strong>. Other images show a dry <strong>lakebed</strong> whose features match lakebeds on Earth, and giant outflow channels such as Osuga Valles, carved by catastrophic <strong>floods</strong>.</p>
          <AnchorImage src={IMG + 'ch08_s075_1.jpg'} alt="A dry lakebed on Mars and the flood-scoured Osuga Valles" caption="Slide 75 — Fig 8-40: (a) a dry Martian lake (Mars Global Surveyor, 1.5 m resolution); (b) Osuga Valles, showing intense flooding." />
          <p><strong>Rocks laid down in water.</strong> Inside Valles Marineris, “stair-step” layers look like sediment that settled at the bottom of an ancient body of water. The rover <strong>Opportunity</strong> photographed Burns Cliff, whose layers record a body of water that went through wet and dry periods. At a site called the Dells it found <strong>angled, curved (cross-bedded) layering</strong> that, on Earth, forms only when sediment is deposited by flowing water. Scattered everywhere were small dark spheres nicknamed <strong>“blueberries.”</strong> They are made of <strong>hematite</strong>, an iron-rich mineral that usually forms in water. Blueberries even surround an iron meteorite (“Heat Shield Rock”) that Opportunity found lying on Mars. Opportunity also photographed polygonal cracks in Escher Rock, thought to have formed when water soaked into the rock, froze, expanded and then sublimated away.</p>
          <AnchorImage src={IMG + 'ch08_s077_1.jpg'} alt="Stair-step layered terrain in Valles Marineris and layered rock at Burns Cliff" caption="Slide 77 — Fig 8-41: (a) stair-step sedimentary layers in Valles Marineris; (b) Burns Cliff, layers from a body of water with wet and dry periods." />
          <AnchorImage src={IMG + 'ch08_s080_1.jpg'} alt="Close-up of many small, round, dark hematite spherules on the Martian surface" caption="Slide 80 — Fig 8-42b: hematite-rich “blueberries” in Fram Crater (Opportunity)." />
          <AnchorImage src={IMG + 'ch08_s081_1.jpg'} alt="A dark iron meteorite on the Martian surface surrounded by small blueberries" caption="Slide 81 — Fig 8-42c: “Heat Shield Rock,” an iron meteorite on Mars, surrounded by hematite blueberries." />
          <AnchorImage src={IMG + 'ch08_s070_1.jpg'} alt="Panorama of Endurance Crater with layered rocks in its walls" caption="Slide 70 — Fig 8-37: Endurance Crater (≈130 m across), photographed by Opportunity; its wall rocks record Mars’s water history." />
          <p><strong>Where is the water now?</strong> Most of the remaining water is <strong>frozen</strong>. Water ice makes up the permanent polar caps and fills some craters year-round — Mars Express found a crater near the north pole holding pure water ice. A layer of <strong>permafrost</strong> lies beneath parts of the <strong>regolith</strong> (the loose, broken surface layer). The rover Spirit’s stuck wheel churned up the regolith and exposed <strong>sulfur-based salts</strong> just below the surface, the kind of minerals left behind when salty water evaporates. Much of Mars’s original water was also lost to space as the atmosphere thinned.</p>
          <AnchorImage src={IMG + 'ch08_s072_1.jpg'} alt="Bright patch of water ice inside an impact crater near Mars’s north pole" caption="Slide 72 — Fig 8-38: pure water ice in a crater near the north pole, present year-round (Mars Express)." />
          <AnchorImage src={IMG + 'ch08_s089_1.jpg'} alt="Rover wheel track exposing bright, salty soil beneath darker Martian regolith" caption="Slide 89 — Fig 8-47: Spirit’s wheels churned up the regolith, revealing sulfur-based salts just below the surface." />
          <p><strong>Is anything flowing today?</strong> Possibly, briefly. A gully in a crater wall grew a new deposit in just six years; it may have been triggered by ground vibration (a dry landslide) or by a short burst of liquid water from inside Mars — still under investigation. Orbiters have also caught an <strong>active avalanche</strong> of ice, dust and rock falling down a cliff. Dark streaks running down some slopes are believed to be <strong>salt deposits left by salty water</strong> seeping downhill. Salt lowers water’s freezing point, so <strong>brines</strong> can stay liquid briefly where pure water could not; some scientists, however, argue that these streaks are dry flows. Whether liquid water exists deep underground is still unknown.</p>
          <AnchorImage src={IMG + 'ch08_s082_1.jpg'} alt="Two images of the same crater gully six years apart showing a new bright deposit, and polygonal cracks in Escher Rock" caption="Slide 82 — Fig 8-43: (a, b) the same gully 6 years apart — a new deposit; (c) polygonal cracks in Escher Rock from freezing water." />
          <AnchorImage src={IMG + 'ch08_s084_1.jpg'} alt="Cloud of debris from an avalanche falling down a steep Martian cliff" caption="Slide 84 — Fig 8-44: an active avalanche of ice, dust and rock (Mars Reconnaissance Orbiter); debris cloud ≈180 m wide." />
          <AnchorImage src={IMG + 'ch08_s087_1.jpg'} alt="Dark streaks running downhill on a Martian slope" caption="Slide 87 — Fig 8-46: brown streaks believed to be salt deposits left by salty water flowing downhill." />
          <p><strong>ALH84001 — fossils from Mars?</strong> Some Martian meteorites (the “SNC” group) carry gas bubbles that match Mars’s atmosphere, which is how we know where they came from. One of them, <strong>ALH84001</strong>, found in Antarctica, is about 4.1 billion years old and shows strong evidence of having been exposed to liquid water on Mars, perhaps for hundreds of years. In 1996 scientists announced tiny wormlike structures in it and argued they might be <strong>fossils of primitive bacteria</strong>. Non-biological explanations have since been proposed, and most scientists do <strong>not</strong> regard it as proof of Martian life. The question of life on Mars returns in Chapter 20.</p>
          <Table
            headers={['Evidence', 'What it tells us']}
            rows={[
              ['Winding channels with terraces', 'Water flowed for long periods → thicker, warmer ancient atmosphere'],
              ['Dry lakebeds, outflow channels', 'Standing lakes and catastrophic floods'],
              ['Stair-step & cross-bedded sediment layers', 'Rock deposited by flowing/standing water (wet–dry cycles)'],
              ['Hematite “blueberries”', 'Iron mineral that usually forms in water'],
              ['Sulfur-based salts in the regolith', 'Salty water evaporated'],
              ['Polar caps, crater ice, permafrost', 'Water still present — but frozen'],
              ['New gully deposits, salt streaks', 'Possible brief flows of salty water today (debated)'],
              ['ALH84001 meteorite', '4.1-billion-year-old Martian rock altered by water; possible (unproven) microfossils']
            ]}
          />
          <Callout kind="warn" title="Water ≠ life">Every piece of evidence above shows that Mars <strong>had liquid water</strong>. None of it proves Mars <strong>had life</strong>. ALH84001’s “fossils” remain unconfirmed.</Callout>
          <Mnemonic title="Mars used to be wet" means="Past water: river channels, lakebeds, sediment layers, hematite blueberries, salts. Now: frozen in polar caps and permafrost; water can’t stay liquid in the thin air.">Mars used to get wet — rivers, lakes, floods, the works — and the hematite blueberries are the stains on the sheets. Now it’s dried up and frigid; whatever’s left is frozen in its caps and under its skin. And the meteorite that supposedly had “bacteria fossils”? Unconfirmed, like most claims made the morning after.</Mnemonic>
          <ExamTip>Expect: “Which is evidence that Mars once had liquid water?” (river channels with terraces, sedimentary layers, hematite blueberries, salts), “Where is most of Mars’s water today?” (frozen in polar caps and permafrost), “Why can’t liquid water last on the surface?” (pressure too low), and “What is ALH84001?” (a Martian meteorite with evidence of water and disputed possible microfossils).</ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'mars-moons',
      title: 'Phobos and Deimos',
      subtitle: 'Mars’s two tiny, potato-shaped moons',
      images: [
        { src: IMG + 'ch08_s090_1.jpg', alt: 'Two irregular, cratered moons: Phobos with the large crater Stickney, and smaller, smoother Deimos', caption: 'Slide 90 — Fig 8-48: (a) Phobos (≈28 × 23 × 20 km) with crater Stickney; (b) Deimos (≈16 × 12 × 10 km), less cratered.' }
      ],
      content: (
        <>
          <p>Of the four terrestrial planets, only Earth and Mars have moons: Mercury and Venus have none, Earth has one large Moon, and <strong>Mars has two tiny ones, Phobos and Deimos</strong>. Asaph Hall discovered both in 1877. They are named for the sons of the war god Ares (the Greek Mars): <em>Phobos</em> means fear and <em>Deimos</em> means dread or panic.</p>
          <p><strong>Phobos</strong> is the larger and closer of the two. It is a lumpy, <strong>potato-shaped</strong> body measuring roughly <strong>28 × 23 × 20 km</strong>, dominated by the crater <strong>Stickney</strong>, named for Hall’s wife, Angeline Stickney, who encouraged him to keep searching. Phobos orbits only about 6000 km above Mars’s surface and circles the planet in under 8 hours, faster than Mars rotates. Tides are slowly dragging it inward; in a few tens of millions of years it will crash into Mars or be torn apart into a ring. <strong>Deimos</strong> is smaller (about <strong>16 × 12 × 10 km</strong>), farther out, and smoother, with fewer visible craters because loose dust fills them in.</p>
          <p>Both moons are in <strong>synchronous rotation</strong> with Mars, always keeping the same face toward the planet, just as our Moon does with Earth. They are far too small for their own gravity to pull them into spheres. <strong>How they came to orbit Mars is still under investigation.</strong> Their dark, carbon-rich surfaces resemble certain asteroids, which suggests they might be <strong>captured asteroids</strong>. However, their nearly circular orbits, lying close to Mars’s equator, are hard to explain by capture, so another idea is that they formed from debris thrown up by a giant impact on Mars.</p>
          <Table
            headers={['', 'Phobos', 'Deimos']}
            rows={[
              ['Size', '≈ 28 × 23 × 20 km (larger)', '≈ 16 × 12 × 10 km (smaller)'],
              ['Distance from Mars', 'Closer (≈ 6000 km above the surface)', 'Farther (≈ 20,000 km above the surface)'],
              ['Surface', 'Heavily cratered; giant crater Stickney', 'Smoother, less cratered'],
              ['Rotation', 'Synchronous', 'Synchronous'],
              ['Fate', 'Spiraling inward; will crash or break into a ring', 'Slowly drifting outward'],
              ['Origin', 'Unknown — captured asteroids or impact debris', 'Same question']
            ]}
          />
          <Mnemonic title="Fear and Panic" means="Mars’s moons: Phobos (bigger, closer, crater Stickney) and Deimos (smaller, farther); both tiny, irregular, synchronous; origin uncertain.">Mars’s two moons are Fear and Panic — exactly what you feel when the condom breaks. Phobos (Fear) hits first and hardest: bigger, closer, and covered in a sticky crater called Stickney. Deimos (Panic) is the smaller one that sets in later. Both are lumpy little potatoes, not real round moons.</Mnemonic>
          <ExamTip>Quiz 7 #19 asked which planet Phobos and Deimos orbit (Mars). Variants: “How many moons do Mercury and Venus have?” (none), “Which describes Mars’s moons?” (small, irregular, potato-shaped, synchronous rotation, possibly captured asteroids), and “Which is larger, Phobos or Deimos?” (Phobos).</ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'inner-planets-compared',
      title: 'The inner planets compared',
      subtitle: 'Table 8-1: size, atmosphere, surface, interior, water, temperature, rotation and magnetism side by side',
      images: [
        { src: IMG + 'ch08_s092_1.jpg', alt: 'Textbook Table 8-1 comparing Mercury, Venus, Earth and Mars: temperatures, surface features, atmosphere pie charts, magnetic fields and interiors', caption: 'Slide 92 — Table 8-1: The Inner Planets: A Comparison.' }
      ],
      content: (
        <>
          <p>The terrestrial planets all formed from the same rocky, metallic material in the warm inner solar system. All four have <strong>solid, rocky surfaces</strong> and <strong>iron cores surrounded by rock</strong>, and all have at least partially molten cores. Almost everything else about them differs. This block is the “compare and contrast” sheet the final will draw on.</p>
          <Figure caption="The four terrestrial planets and the Moon drawn to the same scale. Venus is nearly Earth’s size; Mercury is closer to the Moon’s size than to Earth’s.">
            <PlanetSizes />
          </Figure>
          <Table
            headers={['', 'Mercury', 'Venus', 'Earth', 'Mars']}
            rows={[
              ['Distance from Sun', '0.39 au', '0.72 au', '1.00 au', '1.52 au'],
              ['Diameter (Earth = 1)', '0.38', '0.95', '1 (12,756 km)', '0.53'],
              ['Mass (Earth = 1)', '0.055', '0.82', '1', '0.11'],
              ['Average density', '5430 kg/m³ (most iron-rich)', '5240 kg/m³', '5520 kg/m³ (highest)', '3950 kg/m³'],
              ['Year', '88 d', '224.7 d', '365.25 d', '687 d (1.88 yr)'],
              ['Sidereal rotation', '58.6 d (3-to-2 lock)', '243 d RETROGRADE', '23 h 56 min', '24 h 37 min'],
              ['Solar day', '176 d (= 2 Mercury years)', '116.8 d', '24 h (shortest)', '24 h 39 min'],
              ['Axis tilt', '≈ 0°', '177° (no seasons)', '23½°', '25° (seasons)'],
              ['Atmosphere', 'Transient traces (H, He, Na, K, O)', '96.5% CO₂, 3.5% N₂', '78% N₂, 21% O₂', '95% CO₂, 2.7% N₂'],
              ['Surface pressure', '≈ 10⁻¹⁴ atm (none)', '92 atm', '1 atm', '0.006 atm'],
              ['Surface temperature', '100 K night – 700 K day', '≈ 750 K (hottest)', '180–330 K', '120–310 K'],
              ['Craters', 'Heavy, Moon-like', 'Few (atmosphere + lava resurfacing)', 'Very few (plates + weathering)', 'Moderate, eroded'],
              ['Volcanoes', 'Extinct (lava plains)', 'Many; likely still active', 'Active', 'Huge but extinct (Olympus Mons)'],
              ['Signature features', 'Scarps, Caloris Basin', 'Lava plains, Ishtar & Aphrodite Terra, Maxwell Montes', 'Oceans, plate tectonics, life', 'Tharsis, Valles Marineris, polar caps, dry riverbeds'],
              ['Water', 'A little ice in shadowed polar craters (from comets)', 'Very little (boiled off)', 'By far the most', 'Frozen in caps & permafrost; liquid in the past'],
              ['Magnetic field', 'Weak global (≈ 1% of Earth’s)', 'None planetwide', 'Moderate–strong global', 'Local fields only'],
              ['Moons', '0', '0', '1', '2 (Phobos, Deimos)']
            ]}
          />
          <p><strong>Size and mass.</strong> Earth is the largest and most massive terrestrial planet. Venus is almost Earth’s sister (95% of the diameter, 82% of the mass). Mars, although similar to Earth in its history of surface water and its rotation rate, is only about half Earth’s diameter (53%) and 11% of its mass. Mercury (38% of the diameter, 5.5% of the mass) is much closer in size to our Moon.</p>
          <p><strong>Atmospheres.</strong> Venus has by far the densest atmosphere, about 92 times as much gas as ours, mostly CO₂. Mars’s atmosphere is most like Venus’s in composition but is extremely thin; its craters are slowly being worn away, mainly by wind. Earth’s atmosphere was once probably similar to Venus’s in density and composition but was transformed by liquid water and life into today’s nitrogen–oxygen air. Mercury’s gravity is too low to hold any permanent atmosphere.</p>
          <p><strong>Surfaces.</strong> All four have craters, but only Mercury has them in large numbers, like the Moon. Venus’s thick atmosphere prevented many craters, and lava erased most of the rest. Mars lost many craters to erosion and weather and has a low northern region but no real continents. Earth removed most of its craters through plate motion and weathering. Water erosion shaped only Mars and Earth. All four have volcanoes, but those of Mercury and Mars are extinct.</p>
          <p><strong>Interiors and water.</strong> All have iron cores surrounded by rock. Mercury has the highest percentage of iron of any planet. Earth has by far the most water. Mars has water frozen near its surface. Venus has very little because its heat drove water into the atmosphere, where it was lost, and volcanoes and periodic surface melting expelled water from its interior. Mercury has a little ice at its poles, delivered by comets.</p>
          <p><strong>Temperature.</strong> Venus is the hottest (≈ 750 K, day and night). Mercury reaches 700 K by day but drops to 100 K at night, much colder than any other terrestrial planet. Earth ranges from about 180 to 330 K, Mars from about 120 to 310 K.</p>
          <Figure caption="Temperature ranges (Table 8-1 / slide 100). Mercury has the widest swing and the coldest nights; Venus is the hottest and barely varies; only Earth spends much time in the liquid-water band.">
            <TempRanges />
          </Figure>
          <p><strong>Rotation and magnetic fields.</strong> Earth has the shortest solar day (24 h). Its fast rotation plus a large liquid iron core produce a strong global magnetic field. Mars has nearly the same day (24 h 39 min), but its molten core is much smaller and it has only local fields. Venus (117-day solar day) and Mercury (176-day solar day) rotate very slowly. Venus has no planetwide field, only a transient one created by lightning. Mercury, surprisingly, has a weak global field, apparently because of its huge amount of iron.</p>
          <Table
            headers={['If the question says…', 'Pick']}
            rows={[
              ['Heavily cratered, no atmosphere, hot by day and cold by night, big iron core', 'Mercury'],
              ['Hottest surface, thick CO₂, sulfuric-acid clouds, 92 atm, retrograde rotation, no magnetic field', 'Venus'],
              ['Earth’s near-twin in size, mass, density and surface gravity', 'Venus'],
              ['Largest volcano (Olympus Mons), huge canyon, CO₂ polar caps, two small moons, dry riverbeds', 'Mars'],
              ['Day ≈ 24 h 39 min, same spin direction as Earth, seasons', 'Mars'],
              ['Highest average density / strongest global magnetic field among the four', 'Earth'],
              ['Highest percentage of iron', 'Mercury'],
              ['Longest solar day', 'Mercury (176 d) — Venus is second (117 d)']
            ]}
          />
          <Callout kind="tip" title="What all four share">Solid rocky surfaces, iron-rich cores surrounded by rock, relatively small size and high density, and orbits inside the asteroid belt. They do NOT all have thick atmospheres, clouds, moons, magnetic fields or years shorter than one Earth year (Mars takes 1.88 years).</Callout>
          <Mnemonic title="Magnetic fields of the rocky planets" means="Earth strong global; Mercury weak global (~1%); Venus none (only lightning-made transients); Mars local fossil fields only.">Rate their magnetic packages: Earth is hung and fully functional (strong global field). Mercury’s is small but it works (weak global, ~1%). Venus has nothing — just the occasional static zap from lightning. Mars has a few leftover hard spots in its crust but the main thing went limp billions of years ago.</Mnemonic>
          <ExamTip>Quiz 7 #18 asked what the terrestrial planets all have in common (solid surfaces — not years of one year or less, not clouds, not dense atmospheres). Quiz 7 #5 (highest overall density → Earth) and #9 (Venus ≈ Earth in mass and radius) also live here. The final likes “which planet…” questions built straight from this table: the coldest nights (Mercury), the longest solar day (Mercury), no moons (Mercury and Venus), local magnetic fields only (Mars), thickest atmosphere (Venus).</ExamTip>
        </>
      )
    }
  ],
  keyReview: {
    highYield: [
      <><strong>Venus is the hottest planet</strong> (≈ 750 K, day and night) — hotter than Mercury — because its thick CO₂ atmosphere traps infrared radiation (a runaway greenhouse effect).</>,
      <><strong>Mercury</strong>: smallest planet, heavily cratered, essentially no atmosphere, a huge iron core (highest percentage of iron of any planet) and a weak but real global magnetic field (~1% of Earth’s).</>,
      <><strong>3-to-2 spin–orbit coupling</strong>: Mercury spins 3 times per 2 orbits → year 88 d, sidereal day 58.7 d, solar day 176 d (= 2 Mercury years).</>,
      <>Mercury has the <strong>biggest day–night temperature swing</strong> (700 K noon → 100 K before dawn) because it rotates slowly and has no atmosphere to hold heat.</>,
      <><strong>Mariner 10</strong> flew past Mercury (1974–75); <strong>MESSENGER</strong> orbited it (2011–2015), found water ice in permanently shadowed polar craters, then was crashed into it.</>,
      <>Mercury’s craters are from <strong>impacts early in its history</strong>; its <strong>scarps</strong> formed as the planet cooled and shrank; the <strong>Caloris Basin</strong> impact jumbled the terrain on the opposite side.</>,
      <><strong>Highest average density = Earth</strong> (5520 kg/m³); Mercury (5430) is the most iron-rich and would be densest if uncompressed.</>,
      <><strong>Venus ≈ Earth’s twin</strong> only in size, mass, density and gravity; its atmosphere is 96.5% CO₂ at <strong>92 atm</strong>, and its clouds are <strong>sulfuric acid</strong> droplets.</>,
      <>Venus has <strong>retrograde rotation</strong> (Sun rises in the west): sidereal day 243 d (longer than its 225-d year), solar day 117 d, tilt 177° → no seasons; <strong>no planetwide magnetic field</strong>.</>,
      <>Only the <strong>Soviet Union’s Venera</strong> landers have landed on Venus; NASA’s <strong>Magellan</strong> mapped it by <strong>radar</strong>: ~80% lava plains, few craters, Ishtar Terra (Maxwell Montes) and Aphrodite Terra.</>,
      <><strong>Mars</strong>: solar day 24 h 39 min (same direction as Earth), year 687 d, tilt 25° → seasons; seasonal <strong>CO₂ frost caps</strong> over water-ice caps.</>,
      <><strong>Olympus Mons</strong> (Mars) is the largest volcano in the solar system — hot-spot volcanism with no plate tectonics; <strong>Valles Marineris</strong> is a canyon ~4000 km long.</>,
      <>Mars’s air is <strong>95% CO₂ at less than 0.01 atm</strong>, too thin for liquid water to last; Mars has only <strong>local magnetic fields</strong> from magnetized crustal rock.</>,
      <>Strong evidence of <strong>past liquid water</strong> on Mars: river channels with terraces, lakebeds, sediment layers, hematite “blueberries,” salts; today’s water is frozen in caps and permafrost.</>,
      <>Mars has two small, irregular, synchronously rotating moons, <strong>Phobos</strong> (larger) and <strong>Deimos</strong>; Mercury and Venus have none. All four terrestrial planets share <strong>solid rocky surfaces</strong>.</>
    ],
    vocab: [
      { term: 'Greatest elongation', def: 'An inner planet’s largest angular distance from the Sun in our sky; only 18°–28° for Mercury, so it’s seen only near sunrise or sunset.' },
      { term: 'Intercrater plains', def: 'Smooth areas between Mercury’s craters, made by lava from now-extinct volcanoes.', tag: 'Mercury', tagColor: 'slate' },
      { term: 'Caloris Basin', def: 'Mercury’s largest impact basin (~1550 km); its seismic waves jumbled the terrain on the opposite side.', tag: 'Mercury', tagColor: 'slate' },
      { term: 'Terminator', def: 'The line between day and night on a planet or moon.' },
      { term: 'Caldera', def: 'A sunken volcanic vent; unlike an impact crater it has no raised rim.', tag: 'key term', tagColor: 'violet' },
      { term: 'Scarp (rupes)', def: 'A long cliff; on Mercury, formed when the crust buckled as the planet cooled and shrank (e.g., Victoria Rupes).', tag: 'Mercury', tagColor: 'slate' },
      { term: '3-to-2 spin–orbit coupling', def: 'Mercury rotates exactly 3 times for every 2 orbits of the Sun, locked by solar tides.', tag: 'key term', tagColor: 'violet' },
      { term: 'Sidereal vs solar day', def: 'Sidereal = one rotation relative to the stars; solar = sunrise to sunrise (noon to noon). They differ because the planet moves along its orbit as it turns.' },
      { term: 'Outgassing', def: 'Release of gases from a planet’s interior rocks (source of Mercury’s Na, K, Ca, Mg, Ar).' },
      { term: 'Magnetosphere', def: 'The region around a planet controlled by its magnetic field, which deflects the solar wind.' },
      { term: 'Greenhouse effect', def: 'Visible sunlight heats a surface; the surface emits infrared; gases like CO₂ absorb the IR and keep the surface warmer than it would otherwise be.', tag: 'key term', tagColor: 'violet' },
      { term: 'Runaway greenhouse effect', def: 'A feedback in which warming evaporates water, the vapor traps more heat, causing more evaporation — Venus lost its oceans and kept its CO₂ this way.', tag: 'Venus', tagColor: 'amber' },
      { term: 'Retrograde rotation', def: 'Spinning in the opposite direction to the orbital motion; Venus (Sun rises in the west).', tag: 'key term', tagColor: 'violet' },
      { term: 'Venera', def: 'Soviet Venus landers — the only spacecraft to soft-land on Venus and send back surface photos.', tag: 'Venus', tagColor: 'amber' },
      { term: 'Magellan', def: 'NASA orbiter (1990–94) that mapped Venus’s surface by radar.', tag: 'Venus', tagColor: 'amber' },
      { term: 'Ishtar Terra / Maxwell Montes', def: 'Venus’s northern continent-like highland and its highest mountain.', tag: 'Venus', tagColor: 'amber' },
      { term: 'Aphrodite Terra', def: 'Scorpion-shaped continent-like highland along Venus’s equator, with large volcanoes.', tag: 'Venus', tagColor: 'amber' },
      { term: 'Northern waste (northern devastation)', def: 'Mars’s low, smooth, sparsely cratered (younger) northern plains.', tag: 'key term', tagColor: 'violet' },
      { term: 'Southern highlands', def: 'Mars’s high, old, heavily cratered southern terrain.', tag: 'key term', tagColor: 'violet' },
      { term: 'Hot-spot volcanism', def: 'Volcanism fed by a plume of hot material rising from deep inside a planet; on plate-less Mars it built giant single volcanoes like Olympus Mons.', tag: 'key term', tagColor: 'violet' },
      { term: 'Tharsis Bulge', def: 'Huge volcanic upland on Mars topped by giant shield volcanoes.', tag: 'Mars', tagColor: 'red' },
      { term: 'Olympus Mons', def: 'Largest volcano in the solar system (~25 km high, ~600 km wide), on Mars; extinct.', tag: 'Mars', tagColor: 'red' },
      { term: 'Valles Marineris', def: 'Mars’s enormous canyon system, ~4000 km long and up to 8 km deep.', tag: 'Mars', tagColor: 'red' },
      { term: 'Hellas Planitia', def: 'Giant impact basin on Mars, about 5 times the size of Texas.', tag: 'Mars', tagColor: 'red' },
      { term: 'Dust devil', def: 'A whirlwind of dust; on Mars up to 800 m tall, leaving dark tracks.', tag: 'key term', tagColor: 'violet' },
      { term: 'Regolith', def: 'The loose, broken rock and dust layer covering a planet’s surface.' },
      { term: 'Permafrost', def: 'Permanently frozen ground; lies beneath parts of Mars’s regolith.' },
      { term: 'Hematite “blueberries”', def: 'Small iron-mineral spheres found by Opportunity; hematite usually forms in water.', tag: 'Mars', tagColor: 'red' },
      { term: 'SNC meteorites / ALH84001', def: 'Meteorites from Mars; ALH84001 (4.1 billion years old) shows water alteration and disputed possible microfossils.', tag: 'Mars', tagColor: 'red' },
      { term: 'Phobos & Deimos', def: 'Mars’s two small, potato-shaped, synchronously rotating moons (Phobos larger and closer).', tag: 'Mars', tagColor: 'red' },
      { term: 'Synchronous rotation', def: 'Rotation period equals orbital period, so the same face always points at the planet.' }
    ],
    laws: [
      { name: 'Mercury’s clocks', desc: 'Year 88 d · sidereal rotation 58.6–58.7 d (= ⅔ of a year) · solar day 176 d = 2 Mercury years' },
      { name: 'Mercury temperatures', desc: 'Noon 700 K (800°F) · terminator ≈ 425 K · pre-dawn 100 K (−280°F) · range 600 K (Earth ≈ 11 K)' },
      { name: 'Mercury size & elongation', desc: 'Diameter 4880 km (0.38 Earth), mass 0.055 Earth, density 5430 kg/m³; greatest elongation 18°–28°' },
      { name: 'Mercury magnetic field', desc: '≈ 1% of Earth’s (Fig 8-9); Table 8-1 says 0.1 × — either way, weak but global' },
      { name: 'Venus atmosphere', desc: '96.5% CO₂, 3.5% N₂; surface pressure 92 atm; surface temperature ≈ 750 K (733 K average, ≈ 900°F); clouds = sulfuric acid; albedo 0.75' },
      { name: 'Venus rotation', desc: 'Sidereal 243 d retrograde (> 224.7-d year) · solar day 116.8 d · tilt 177.4° (no seasons) · Sun rises in the west' },
      { name: 'Venus vs Earth (bulk)', desc: '0.95 × diameter, 0.82 × mass, density 5240 kg/m³, 0.91 g' },
      { name: 'Mars basics', desc: '1.52 au · year 687 d (1.88 yr) · solar day 24 h 39 min (sidereal 24 h 37 min) · tilt 25.2° · 0.53 × Earth’s diameter, 0.11 × mass, density 3950 kg/m³, 0.38 g' },
      { name: 'Mars atmosphere', desc: '95.3% CO₂, 2.7% N₂ · pressure 0.006 atm (less than 0.01) · 120–310 K' },
      { name: 'Mars record features', desc: 'Olympus Mons ≈ 25 km high · Valles Marineris ≈ 4000 km long, up to 8 km deep · Hellas ≈ 5 × Texas' },
      { name: 'Phobos & Deimos sizes', desc: 'Phobos ≈ 28 × 23 × 20 km (crater Stickney) · Deimos ≈ 16 × 12 × 10 km' },
      { name: 'Densities', desc: 'Earth 5520 > Mercury 5430 > Venus 5240 > Mars 3950 kg/m³ (Mercury highest uncompressed)' },
      { name: 'Solar days', desc: 'Earth 24 h (shortest) · Mars 24 h 39 min · Venus 116.8 d · Mercury 176 d (longest)' },
      { name: 'Moons', desc: 'Mercury 0 · Venus 0 · Earth 1 · Mars 2' }
    ],
    methods: [
      { name: 'Identify the planet from a description', expand: 'atmosphere + temperature + craters + spin', desc: 'Airless + heavily cratered + hot/cold extremes + iron core → Mercury. Thick CO₂ + sulfuric-acid clouds + hottest + backward spin + no magnetic field → Venus. Thin CO₂ + polar caps + giant volcanoes/canyon + 24.6-h day + two small moons → Mars.' },
      { name: 'Why is Venus hotter than Mercury?', expand: 'atmosphere beats distance', desc: 'Sunlight in, infrared out: Venus’s 92-atm CO₂ blanket absorbs the IR, so the surface must reach ~750 K before enough heat leaks out. Mercury has no blanket, so its heat escapes at night. Distance alone would make Mercury hotter — the atmosphere reverses that.' },
      { name: 'Sidereal vs solar day', expand: 'turn vs stars / sunrise to sunrise', desc: 'A sidereal day counts one spin relative to the stars; a solar day counts until the Sun returns to the same spot in the sky. Orbital motion (and backward spin on Venus) makes them differ: Mercury 58.7 d vs 176 d; Venus 243 d vs 116.8 d; Earth 23 h 56 min vs 24 h.' },
      { name: 'Impact crater vs volcanic caldera', expand: 'raised rim? ejecta?', desc: 'Impact craters have raised rims, ejecta blankets, and often secondary craters and central peaks. A caldera is a sunken vent with no raised rim.' },
      { name: 'Reading crater counts', expand: 'more craters = older surface', desc: 'Many craters (Mercury, Moon) → old, unaltered surface. Few craters → surface renewed: by lava and a thick atmosphere (Venus), by plate tectonics and weathering (Earth), by wind and past water (Mars).' },
      { name: 'Global vs local magnetic fields', expand: 'molten churning iron core + rotation', desc: 'Global field = active dynamo (Earth strong, Mercury weak). No field = no working dynamo (Venus — very slow spin). Local fields from magnetized rock = a dead dynamo that once worked (Mars).' },
      { name: 'Venus vs Earth: twin or not?', expand: 'bulk yes, everything else no', desc: 'Twins in diameter, mass, density and gravity. Not twins in atmosphere, temperature, pressure, rotation (retrograde, 243 d), tilt/seasons, magnetic field, water or moons.' },
      { name: 'Evidence that Mars once had liquid water', expand: 'landforms + rocks + minerals', desc: 'Landforms: winding channels with terraces, deltas, lakebeds, flood channels. Rocks: stair-step and cross-bedded sediment layers. Minerals: hematite blueberries, sulfate salts. Today: ice in caps and permafrost; liquid can’t last because pressure is below 0.01 atm.' },
      { name: 'Mars vs Venus atmospheres', expand: 'same recipe, opposite amounts', desc: 'Both ~95–96% CO₂ with a few % N₂. Venus: 92 atm → runaway greenhouse, 750 K. Mars: 0.006 atm → weak greenhouse, frozen desert.' }
    ],
    mnemonics: [
      { name: 'Hottest planet', mnemonic: 'Venus is the hottest because she’s the gassiest: a 92-atmosphere CO₂ fart blanket traps all the heat — 750 K day and night. Mercury is closer but sleeps with no blanket and freezes his ass off at night.', means: 'Venus (≈ 750 K) is hotter than Mercury because of its CO₂ greenhouse; Mercury drops to 100 K at night.' },
      { name: 'Venus backwards', mnemonic: 'Venus only does it reverse cowgirl: she spins backward (Sun rises in the west), takes 243 days to turn around once — longer than her year — and is literally upside-down (177°), so nothing ever changes with the seasons.', means: 'Retrograde rotation; sidereal day 243 d > 225-d year; solar day 117 d; tilt 177° → no seasons.' },
      { name: 'Mercury 3-to-2', mnemonic: 'Mercury’s a three-pump, two-lap chump: 3 spins for every 2 orbits, and you wait 176 days — two whole Mercury years — for the next sunrise.', means: '3 rotations per 2 orbits; solar day 176 d = 2 Mercury years; sidereal rotation 58.7 d.' },
      { name: 'Mercury = iron balls', mnemonic: 'Mercury is all iron balls and no meat: a collision knocked its rocky mantle off. Small balls, but they still work — a weak global magnetic field.', means: 'Highest iron percentage; giant-impact mantle stripping; weak (~1%) global field.' },
      { name: 'Scarps = shrinkage', mnemonic: 'Mercury got out of a freezing pool: everything shrank and its skin wrinkled up like a ballsack into kilometer-high scarps.', means: 'Scarps formed as Mercury cooled and contracted.' },
      { name: 'Mariner 10 vs MESSENGER', mnemonic: 'Mariner 10 was a drive-by flasher (3 flybys, 1974–75). MESSENGER moved in and orbited for 4 years, then face-planted into the planet on purpose. Nobody has gone all the way and landed.', means: 'Mariner 10 = flyby; MESSENGER = orbiter (2011–2015); no Mercury lander.' },
      { name: 'Only the Soviets landed on Venus', mnemonic: 'Only the Soviets were crazy enough to put it down on Venus — the Venera landers lasted about an hour before getting cooked, crushed and acid-washed.', means: 'Venera (USSR) = only soft landings on Venus.' },
      { name: 'Olympus Mons & Valles Marineris', mnemonic: 'Mars has the biggest boner in the solar system (Olympus Mons, 25 km) because with no plate tectonics one hot spot kept pumping into the same spot — and right next to it, the biggest butt-crack (Valles Marineris, as long as the US).', means: 'Largest volcano = Olympus Mons (hot spot, no plates); Valles Marineris ≈ 4000 km canyon.' },
      { name: 'Phobos & Deimos', mnemonic: 'Mars’s moons are Fear and Panic — what you feel when the condom breaks. Phobos (Fear) is bigger and closer, with a sticky crater called Stickney; Deimos (Panic) is smaller and farther. Both lumpy potatoes.', means: 'Mars’s 2 small irregular moons; Phobos larger/closer (Stickney); Deimos smaller/farther.' },
      { name: 'Atmospheres', mnemonic: 'Bedtime: Mercury sleeps naked (no air), Venus smothers under a 92-layer CO₂ fart blanket, Earth has a normal sheet, Mars wears a see-through CO₂ thong (0.006 atm).', means: 'Mercury none · Venus 92 atm CO₂ · Earth 1 atm N₂/O₂ · Mars 0.006 atm CO₂.' },
      { name: 'Magnetic packages', mnemonic: 'Earth: hung and fully functional (strong global). Mercury: small but works (weak global). Venus: nothing but a static zap from lightning. Mars: a few leftover hard spots in the crust — the main dynamo went limp.', means: 'Earth strong global, Mercury weak global, Venus none, Mars local only.' },
      { name: 'Mars used to be wet', mnemonic: 'Mars used to get wet — rivers, lakes, floods — and the hematite blueberries are the stains on the sheets. Now it’s dry and frigid; what’s left is frozen in its caps and under its skin.', means: 'Past liquid water (channels, lakebeds, layers, hematite); now ice in caps and permafrost.' }
    ],
    diagrams: [
      { title: 'The terrestrial planets to scale', visual: <PlanetSizes maxWidth={480} />, caption: 'Venus ≈ Earth; Mars ≈ half; Mercury closer to the Moon’s size.' },
      { title: 'Surface temperature ranges', visual: <TempRanges maxWidth={480} />, caption: 'Mercury: biggest swing and coldest nights. Venus: hottest, nearly constant.' },
      { title: 'Greenhouse effect on Venus', visual: <GreenhouseSketch maxWidth={420} />, caption: 'Visible light in, infrared trapped by CO₂ → ≈ 750 K surface.' }
    ]
  },
  questions: [
    // ===================== Past quiz questions (Quiz 7, older edition numbering) =====================
    {
      source: 'Quiz 7 #1',
      type: 'mcq',
      q: '"This planet has a solid, cratered surface, which is alternately very hot and very cold, and it has no atmosphere." Which of the planets fits this description?',
      choices: ['Venus', 'Mercury', 'Jupiter', 'Mars'],
      correct: 1,
      difficulty: 'E',
      explanation: 'Mercury is airless (only transient traces of gas), heavily cratered, and swings from about 700 K at noon to 100 K before dawn. With no atmosphere to trap or spread heat and an 88-day-long daytime, the surface bakes and then freezes.\n• "Venus" — has the thickest atmosphere of the terrestrial planets and is ≈ 750 K everywhere, day and night; it barely varies.\n• "Jupiter" — a gas giant with no solid surface and a deep, thick atmosphere.\n• "Mars" — has a thin CO₂ atmosphere and moderate, eroded craters; its temperature range (120–310 K) is much smaller than Mercury’s.',
      takeaway: 'Hot-AND-cold + cratered + airless = Mercury. Big day–night temperature swings signal a missing atmosphere; a thick atmosphere (Venus) evens temperatures out.'
    },
    {
      source: 'Quiz 7 #2',
      type: 'mcq',
      q: '"This planet has a large iron core, a heavily cratered surface, and no atmosphere." Which planet in our solar system fits this description?',
      choices: ['Mars', 'Neptune', 'Mercury', 'Earth'],
      correct: 2,
      difficulty: 'E',
      explanation: 'Mercury has the highest percentage of iron of any planet, so its iron core fills most of its interior; its surface is Moon-like with craters, and its gravity is too weak to hold an atmosphere.\n• "Mars" — has a thin CO₂ atmosphere and a relatively small core (density only 3950 kg/m³).\n• "Neptune" — a Jovian (ice giant) planet with a thick hydrogen–helium atmosphere and no solid cratered surface.\n• "Earth" — has a thick atmosphere and very few craters, erased by plate tectonics and weathering.',
      takeaway: 'Big iron core + craters + no air = Mercury. When a description mentions “no atmosphere,” only Mercury (and the Moon) among rocky bodies fits.'
    },
    {
      source: 'Quiz 7 #3',
      type: 'mcq',
      q: 'Craters on Mercury appear to have been produced by',
      choices: [
        "impacts from objects from space early in the planet's history.",
        "successive expansion and contraction of the planet's surface because of intense heating by the Sun and severe cooling during rotation because the craters appear to be in irregular lines across the surface.",
        "volcanic eruptions early in the planet's history.",
        "continuous impacts by objects from space throughout the planet's history, including very recently in geological time."
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'Like the Moon’s, Mercury’s craters were blasted out mainly during the heavy bombardment about 4 billion years ago, when leftover planetesimals were plentiful. With no air, water or plate tectonics, those old craters are still there.\n• "Expansion and contraction from heating/cooling" — thermal stress doesn’t make round, rimmed craters. Mercury’s overall cooling and shrinking made scarps (cliffs), not craters.\n• "Volcanic eruptions" — volcanoes made the intercrater plains and a few calderas (rimless pits), not the cratered landscape.\n• "Continuous impacts including very recently" — impacts still happen, but at a tiny fraction of the early rate; most craters are ancient.',
      takeaway: 'Crater-saturated, airless surfaces are OLD: their craters date mostly from the early heavy bombardment. Fewer craters means something (lava, erosion, plates) renewed the surface.'
    },
    {
      source: 'Quiz 7 #4',
      type: 'mcq',
      q: 'What is the major difference between Mariner 10 and Messenger?',
      choices: [
        'Mariner 10 flew past Mercury several times. Messenger went into orbit around the planet.',
        'Messenger made a soft landing on Mercury, but Mariner 10 only flew by.',
        'The two spacecraft were essentially identical, except that Mariner 10 landed on the daylight side of the planet and Messenger landed on the night side.',
        'Mariner 10 was a failed mission. It crashed into Mercury. Messenger conducted a successful flyby.'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'Mariner 10 made three flybys of Mercury in 1974–75 and imaged less than half the surface. MESSENGER entered orbit on March 18, 2011, mapped the whole planet, and was deliberately crashed into it on April 30, 2015.\n• "MESSENGER made a soft landing" — it never landed; its mission ended with an intentional crash.\n• "Both landed (day side / night side)" — neither spacecraft landed.\n• "Mariner 10 failed and crashed; MESSENGER did a flyby" — reversed: Mariner 10 succeeded as a flyby mission; MESSENGER was the orbiter (and the one that ended by crashing).',
      takeaway: 'Exploration usually goes flyby → orbiter → lander. For Mercury: Mariner 10 = flyby, MESSENGER = orbiter; nothing has landed on Mercury.'
    },
    {
      source: 'Quiz 7 #5',
      type: 'mcq',
      q: 'The planet with the highest overall density is',
      choices: ['Mercury.', 'Venus.', 'Earth.', 'Mars.'],
      correct: 2,
      difficulty: 'M',
      explanation: 'Earth’s average density, 5520 kg/m³, is the highest of any planet. Earth is massive enough that its own gravity squeezes its interior, pushing its density above Mercury’s 5430 kg/m³ (the vital-statistics figure lists Mercury as 0.984 Earth density).\n• "Mercury" — a very close second, and the most iron-rich planet; it would be densest only if both planets were “uncompressed.”\n• "Venus" — 5240 kg/m³, similar to Earth but lower.\n• "Mars" — only 3950 kg/m³, with a small core.',
      takeaway: 'Highest measured (average) density → Earth; highest iron percentage / uncompressed density → Mercury. Read the wording: “overall” or “average” means Earth.',
      keyNote: 'The Quizlet key (Earth) is correct for OVERALL density, and it matches the vital-statistics figures (Earth 5520 vs Mercury 5430 kg/m³). Heads-up: slide 98 says Mercury “has the highest density, meaning that it has the highest percentage of iron.” The book means uncompressed density there. On the final: “highest overall/average density” → Earth; “highest percentage of iron” or “highest uncompressed density” → Mercury.'
    },
    {
      source: 'Quiz 7 #6',
      type: 'mcq',
      q: 'The internal structure of Mercury is a',
      choices: [
        'dense iron core taking up almost half of the volume of the planet and a rocky mantle surrounding the core.',
        'rocky core with a liquid (or perhaps frozen) water mantle and icy surface.',
        'thick rocky mantle taking up most of the volume of the planet, overlaying a small but dense iron core.',
        'rocky core surrounded by liquid metallic hydrogen and a hydrogen-helium atmosphere.'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'Mercury’s high density for its small size requires a lot of iron: its iron core occupies an exceptionally large fraction of the interior, wrapped in a relatively thin rocky mantle and crust (Fig 8-8). (MESSENGER data put the core radius at ~85% of the planet’s radius — more than half the volume — but “almost half” is the test bank’s older wording and still the only sensible choice.)\n• "Rocky core + water mantle + icy surface" — describes icy moons such as Europa or Ganymede.\n• "Thick rocky mantle over a small iron core" — describes Mars or the Moon, not Mercury.\n• "Rocky core + liquid metallic hydrogen + H/He atmosphere" — describes Jupiter and Saturn.',
      takeaway: 'Match interiors to bodies: huge iron core + thin rock = Mercury; small core + thick mantle = Mars/Moon; metallic hydrogen = Jupiter/Saturn; water/ice layers = icy moons.'
    },
    {
      source: 'Quiz 7 #7',
      type: 'mcq',
      q: "Compared with that of Earth, Mercury's magnetic field is",
      choices: [
        'weak but clearly present.',
        'below the limit of detection and therefore still needs confirmation.',
        'similar in strength.',
        'much more powerful.'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'Mariner 10 discovered, and MESSENGER confirmed, a global magnetic field around Mercury about 1% as strong as Earth’s — weak, but enough to deflect the solar wind and form a small magnetosphere. (Table 8-1 says “0.1 times Earth’s field”; either way it is weak.) A global field means part of Mercury’s iron core is still molten and circulating.\n• "Below detection, needs confirmation" — it has been measured repeatedly by two spacecraft.\n• "Similar in strength" — it is only about 1% of Earth’s.\n• "Much more powerful" — no terrestrial planet beats Earth; the most powerful planetary field is Jupiter’s.',
      takeaway: 'Magnetic fields need a molten, churning iron core: Earth strong and global, Mercury weak but global, Venus none, Mars only local fossil fields in its crust.'
    },
    {
      source: 'Quiz 7 #8',
      type: 'mcq',
      q: "Mercury's atmosphere is",
      choices: [
        'almost nonexistent.',
        'relatively dense, composed mostly of nitrogen (80%) and oxygen (20%).',
        'very thin, made up of sulfur dioxide and hydrogen sulfide from volcanoes.',
        'relatively thin, composed of carbon dioxide with small quantities of nitrogen and argon.'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'Mercury’s gravity is too weak and its surface too hot to hold a permanent atmosphere. It has only transient traces (about 10⁻¹⁴ of Earth’s pressure) of H and He from the solar wind and Na, K, Ca, Mg, Ar outgassed from rocks, constantly lost and replenished and pushed into a comet-like tail.\n• "Nitrogen 80% + oxygen 20%" — that is Earth’s air.\n• "Sulfur dioxide and hydrogen sulfide from volcanoes" — sounds like Jupiter’s moon Io, or Venus’s sulfur clouds; Mercury’s volcanoes are extinct.\n• "Thin CO₂ with nitrogen and argon" — that is Mars’s atmosphere.',
      takeaway: 'Atmosphere fingerprints: none (transient traces) → Mercury and the Moon; thick CO₂ + sulfuric-acid clouds → Venus; N₂/O₂ → Earth; thin CO₂ → Mars.'
    },
    {
      source: 'Quiz 7 #9',
      type: 'mcq',
      q: 'Which of the following physical properties of Venus are very similar in value to those of Earth?',
      choices: [
        'mass and radius and hence average density and surface gravity',
        'rotation rate around its axis and length of solar day',
        'temperatures of surface and atmosphere',
        'magnetic field and magnetosphere'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'Venus has 95% of Earth’s diameter and 82% of its mass, so its average density (5240 vs 5520 kg/m³) and surface gravity (0.91 g) are also close to Earth’s. That is why it is called Earth’s twin.\n• "Rotation rate and solar day" — Venus takes 243 days to rotate (retrograde), with a 116.8-day solar day vs Earth’s 24 h.\n• "Temperatures" — Venus’s surface is ≈ 750 K vs Earth’s ≈ 290 K average.\n• "Magnetic field" — Venus has no planetwide field; Earth’s is strong.',
      takeaway: 'Venus is Earth’s twin only in bulk properties (size, mass, density, gravity). Anything that depends on its atmosphere or spin — temperature, pressure, day length, magnetism — is wildly different.'
    },
    {
      source: 'Quiz 7 #10',
      type: 'mcq',
      q: 'The clouds in the atmosphere of Venus consist primarily of',
      choices: ['dust particles.', 'droplets of carbon dioxide.', 'water.', 'droplets of sulfuric acid.'],
      correct: 3,
      difficulty: 'E',
      explanation: 'Venus’s unbroken clouds are very dry droplets of concentrated sulfuric acid (with yellowish sulfur dust), probably fed by sulfur from volcanoes. They reflect about 75% of sunlight, making Venus so bright.\n• "Dust particles" — dust colors Mars’s sky, not Venus’s clouds.\n• "Droplets of carbon dioxide" — CO₂ is the main GAS of Venus’s atmosphere, but at those temperatures it doesn’t condense into droplets (CO₂ ice clouds and frost happen on cold Mars).\n• "Water" — Earth’s clouds are water; Venus has almost no water (0.003% of its air).',
      takeaway: 'Separate “what the air is made of” from “what the clouds are made of”: Venus’s air is CO₂, its clouds are sulfuric acid.'
    },
    {
      source: 'Quiz 7 #11',
      type: 'mcq',
      q: 'Spacecraft from which country or countries have landed on the surface of Venus?',
      choices: [
        'United States and former Soviet Union',
        'No country has yet successfully landed spacecraft on the surface of Venus.',
        'United States',
        'former Soviet Union'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'The Soviet Venera landers (and two Vega landers) are the only spacecraft to soft-land on Venus. Built like pressure vessels, they survived about an hour or two in the 750 K, 92-atm conditions and sent back the surface photos on the slides (Figs 8-16, 8-19).\n• "United States and former Soviet Union" — NASA’s Pioneer Venus probes (1978) reached the surface, but they were atmospheric probes that crashed, not landers.\n• "No country" — the Venera photographs prove otherwise.\n• "United States" — the US mapped Venus from orbit (Pioneer Venus Orbiter, Magellan) but never landed there.',
      takeaway: 'Venus surface = Soviet Venera landers (photos); Venus mapping = US radar orbiters (Magellan). “Landed” in a question means Venera.',
      keyNote: 'The Quizlet key (former Soviet Union) is the intended answer, and other students’ sets agree that the USSR landed. Some sets show “United States and former Soviet Union” because NASA’s 1978 Pioneer Venus probes hit the surface (one even transmitted for about an hour afterward). Those were atmospheric probes that crash-landed, not landers. On the final, pick former Soviet Union.'
    },
    {
      source: 'Quiz 7 #12',
      type: 'mcq',
      q: 'Which planet is the hottest one in the solar system, measured at the surface?',
      choices: ['Earth', 'Mars', 'Venus', 'Mercury'],
      correct: 2,
      difficulty: 'E',
      explanation: 'Venus’s surface is about 750 K (≈ 900°F), day and night, because its 92-atm CO₂ atmosphere traps infrared radiation (runaway greenhouse effect).\n• "Earth" — about 180–330 K.\n• "Mars" — cold: 120–310 K.\n• "Mercury" — reaches 700 K at noon but falls to 100 K at night; it has no atmosphere to hold heat, so even its peak is below Venus’s.',
      takeaway: 'Hottest planet = Venus, not the closest planet. Atmosphere beats distance for surface temperature.'
    },
    {
      source: 'Quiz 7 #13',
      type: 'mcq',
      q: "The component of Venus's atmosphere that is responsible for the excess heating, caused by the greenhouse effect, is",
      choices: ['water vapor.', 'nitrogen.', 'carbon dioxide.', 'sulfuric acid droplets.'],
      correct: 2,
      difficulty: 'E',
      explanation: 'Carbon dioxide absorbs the infrared radiation emitted by Venus’s hot surface, and there is an enormous amount of it (96.5% of a 92-atm atmosphere). The trapped radiation raises the surface temperature until the small amount of IR leaking out balances the incoming sunlight.\n• "Water vapor" — a greenhouse gas too, but Venus has almost none left (0.003%); the slide says it contributes “to a much lesser degree.”\n• "Nitrogen" — doesn’t absorb infrared, so it is not a greenhouse gas (and is only 3.5%).\n• "Sulfuric acid droplets" — the clouds reflect most sunlight back to space, which actually cools the planet.',
      takeaway: 'Greenhouse gases are molecules that absorb infrared (CO₂, H₂O, CH₄); N₂ and O₂ do not. On Venus the culprit is CO₂, because there is so much of it.'
    },
    {
      source: 'Quiz 7 #14',
      type: 'mcq',
      q: 'Why is the surface of Venus hotter than that of Mercury, even though Mercury is much closer to the Sun?',
      choices: [
        'Venus experiences continuous volcanic activity and the release of hot lava onto the surface.',
        'The thick carbon dioxide atmosphere of Venus has prevented re-emission into space of the heat absorbed from sunlight.',
        'Chemical reactions within the thick clouds and dense atmosphere of Venus are continuously supplying heat to the surface.',
        'Venus rotates rapidly, which ensures that its entire surface is being heated regularly and uniformly.'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'Sunlight that reaches Venus’s surface is re-emitted as infrared, which the dense CO₂ atmosphere absorbs, so the heat can’t escape efficiently. The surface heats up until it reaches ≈ 750 K — the greenhouse effect run to an extreme. Mercury has no atmosphere, so its heat radiates straight back to space.\n• "Continuous volcanic lava" — Venus may have active volcanoes, but lava can’t keep a whole planet uniformly at 750 K.\n• "Chemical reactions in the clouds" — the clouds reflect sunlight; they are not a heat source.\n• "Venus rotates rapidly" — Venus rotates extremely slowly (243 days, retrograde). Its uniform temperature comes from its thick atmosphere circulating heat.',
      takeaway: 'When a planet is hotter or colder than its distance from the Sun suggests, look at its atmosphere: a thick greenhouse blanket heats it (Venus); no atmosphere gives huge day–night swings (Mercury).'
    },
    {
      source: 'Quiz 7 #15',
      type: 'mcq',
      q: 'The one terrestrial planet that rotates in the "wrong" way (opposite to the rotation of most other planets and to the planet\'s revolutionary direction) is',
      choices: ['Mars.', 'Earth.', 'Mercury.', 'Venus.'],
      correct: 3,
      difficulty: 'E',
      explanation: 'Venus has retrograde rotation: it spins clockwise (seen from above Earth’s North Pole) while orbiting counterclockwise, so the Sun rises in the west. Its axis is tilted 177°, essentially upside-down, possibly flipped by a giant early impact.\n• "Mars" — rotates in the same direction as Earth, in 24 h 37 min.\n• "Earth" — rotates prograde (counterclockwise), the normal direction.\n• "Mercury" — rotates prograde in its 3-to-2 spin–orbit lock.',
      takeaway: 'Backward spinners: Venus (tilt 177°) among the terrestrial planets, and Uranus (tilt 98°) among the Jovians. Giant impacts are the favorite explanation for both.'
    },
    {
      source: 'Quiz 7 #16',
      type: 'mcq',
      q: 'Mars has a period and direction of rotation that are',
      choices: [
        'a little longer than 24 hours and in the same direction as Earth.',
        '687 days (1 Martian year) because Mars always turns the same face toward the Sun.',
        'just less than 10 hours and in the same direction as Earth.',
        'about 240 days and in the opposite direction as Earth (retrograde rotation).'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'Mars rotates once in 24 h 37 min (sidereal; the solar day is 24 h 39 min), in the same direction as Earth. Together with its 25° tilt, that gives Mars Earth-like days and seasons (each season about twice as long, since its year is 687 days).\n• "687 days, same face toward the Sun" — 687 days is Mars’s YEAR; Mars is not tidally locked to the Sun.\n• "Just under 10 hours" — that is Jupiter or Saturn.\n• "About 240 days, retrograde" — that describes Venus (243 days).',
      takeaway: 'Mars’s day ≈ Earth’s (24 h 37–39 min, same direction, similar tilt). Long, backward days belong to Venus; sub-10-hour days belong to the giant planets.'
    },
    {
      source: 'Quiz 7 #17',
      type: 'mcq',
      q: 'Where in the planetary system is the massive extinct supervolcano Olympus Mons?',
      choices: ['on the mountain range Ishtar Terra on Venus', 'on Earth', 'on Mars', 'on Io, one of the moons of Jupiter'],
      correct: 2,
      difficulty: 'E',
      explanation: 'Olympus Mons, on Mars’s Tharsis Bulge, is the largest volcano in the solar system (≈ 25 km high, ≈ 600 km across). It grew so large because Mars has no moving tectonic plates, so lava from one hot spot piled up in the same place.\n• "Ishtar Terra on Venus" — Venus’s northern highland, home of Maxwell Montes (its highest mountain), not Olympus Mons.\n• "Earth" — Earth’s largest volcanoes (Mauna Loa) are far smaller because plates carry the crust off the hot spot.\n• "Io" — has the most ACTIVE volcanoes in the solar system, but not Olympus Mons.',
      takeaway: 'Mars holds the solar system’s geologic records: Olympus Mons (largest volcano), Valles Marineris (giant canyon), Hellas (huge impact basin). Venus’s big names are Ishtar Terra, Maxwell Montes and Aphrodite Terra.'
    },
    {
      source: 'Quiz 7 #18',
      type: 'mcq',
      q: 'Which of the following properties do the terrestrial planets, Mercury, Venus, Earth, and Mars, have in common?',
      choices: [
        'The terrestrial planets all orbit the Sun in a year or less.',
        'The terrestrial planets all have solid surfaces.',
        'The terrestrial planets are all cloud-covered.',
        'The terrestrial planets all have very dense atmospheres.'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: '“Terrestrial” means Earthlike: small, dense, rocky planets with solid surfaces and iron cores. That is the shared, defining feature.\n• "All orbit in a year or less" — Mars takes 687 days (1.88 years).\n• "All cloud-covered" — only Venus is completely cloud-covered; Mercury has no clouds at all.\n• "All have very dense atmospheres" — only Venus does; Mercury has essentially none and Mars’s is extremely thin.',
      takeaway: 'Rocky surface + iron core + small size + high density defines the terrestrial planets. Atmospheres, clouds, moons, rotation and magnetic fields all vary widely among them.'
    },
    {
      source: 'Quiz 7 #19',
      type: 'mcq',
      q: 'Phobos and Deimos are moons of which planet?',
      choices: ['Jupiter', 'Venus', 'Uranus', 'Mars'],
      correct: 3,
      difficulty: 'E',
      explanation: 'Phobos (≈ 28 × 23 × 20 km) and Deimos (≈ 16 × 12 × 10 km) are Mars’s two small, irregular, synchronously rotating moons, discovered in 1877. They may be captured asteroids.\n• "Jupiter" — its famous moons are Io, Europa, Ganymede and Callisto (plus many more).\n• "Venus" — has no moons (neither does Mercury).\n• "Uranus" — its major moons have Shakespearean names such as Miranda, Ariel, Titania and Oberon.',
      takeaway: 'Moons of the rocky planets: Mercury 0, Venus 0, Earth 1, Mars 2 (Phobos and Deimos — tiny potato-shaped bodies, possibly captured asteroids).'
    },
    {
      source: 'Quiz 7 #20',
      type: 'mcq',
      q: 'Spacecraft measurements near Venus indicate that the planet has',
      choices: [
        'a very powerful magnetic field, much stronger than that of Earth.',
        'a magnetic field that varies in concert with the 11-year solar activity cycle and is linked to it via the solar wind.',
        'no planetwide magnetic field.',
        'a variable planetwide magnetic field like Earth.'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'Spacecraft have found no planetwide magnetic field at Venus — only a transient field created in its atmosphere by lightning. A global field needs a churning, molten iron core plus rotation, and Venus’s extremely slow (243-day) spin is likely part of why it has no working dynamo.\n• "Very powerful, stronger than Earth’s" — the strongest planetary field belongs to Jupiter; Venus has none.\n• "Varies with the 11-year solar cycle" — invents a link; there is no intrinsic Venus field to vary.\n• "Variable planetwide field like Earth" — Venus has no planetwide field at all.',
      takeaway: 'No global magnetic field → no active dynamo. Venus has none; Mars has only local fossil fields; Mercury’s is weak; Earth’s is strong.'
    },
    // ===================== New questions (block order) =====================
    {
      source: 'New · Mercury: vital statistics & how we see it',
      type: 'mcq',
      q: 'Why can Mercury be seen from Earth only low in the sky shortly after sunset or shortly before sunrise?',
      choices: [
        'Its surface is too dark to be seen against a fully dark sky.',
        'Its orbit lies inside Earth’s orbit, so it never appears more than about 28° from the Sun in our sky.',
        'Its eccentric orbit carries it behind Earth for most of the year.',
        'Earth’s atmosphere absorbs the light Mercury reflects except at twilight.'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'Because Mercury orbits inside Earth’s orbit, it always appears near the Sun in our sky. Its greatest elongation is only 18°–28°, so it is visible only in twilight, low on the horizon, right after sunset or before sunrise.\n• "Too dark to see" — its surface is dark (albedo 0.12), yet it can be one of the brightest objects in the sky because it is so strongly lit by the nearby Sun.\n• "Carried behind Earth" — no planet hides “behind Earth”; Mercury is hidden by the Sun’s glare, not by Earth.\n• "Atmosphere absorbs its light" — Earth’s air doesn’t selectively block Mercury; the problem is how close it appears to the Sun.',
      takeaway: 'Inferior planets (Mercury, Venus) are always near the Sun in our sky, so they appear only as evening or morning objects; their maximum elongation limits how dark the sky can be when you see them.'
    },
    {
      source: 'New · Mercury’s surface: craters, plains, Caloris & scarps',
      type: 'mcq',
      q: 'The long, kilometer-high cliffs called scarps that wind across Mercury’s surface most likely formed when',
      choices: [
        'lava flowed out along cracks and froze into tall walls.',
        'water erosion carved valleys during an early wet period.',
        'the planet’s interior cooled and contracted, so the crust buckled and shrank.',
        'tidal forces from the Sun stretched the crust and pulled it apart.'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'As Mercury’s huge iron core and mantle cooled, they contracted. The crust had to cover a smaller sphere, so it buckled, pushing slabs up over one another into long cliffs like Victoria Rupes. Scarps cut across older craters, so they formed after those craters.\n• "Lava froze into walls" — lava made the flat intercrater plains, not long cliffs.\n• "Water erosion" — Mercury never had flowing water; water erosion shaped only Earth and Mars.\n• "Tidal stretching pulled the crust apart" — stretching would make rifts and cracks; scarps are the opposite, compression features from shrinking.',
      takeaway: 'A cooling planet shrinks, and its crust wrinkles into scarps. Compression → cliffs/scarps; stretching → rifts/canyons (like Valles Marineris).'
    },
    {
      source: 'New · Mercury’s surface: craters, plains, Caloris & scarps',
      type: 'mcq',
      q: 'On the side of Mercury exactly opposite the Caloris Basin lies a large region of jumbled, closely spaced hills. What is the best explanation for this terrain?',
      choices: [
        'A second giant impact struck that spot at the same time.',
        'Volcanoes erupted there because that side faces the Sun at noon.',
        'The solar wind eroded that region into hills.',
        'Seismic waves from the Caloris impact traveled through and around the planet and converged on the opposite side, shaking up the surface.'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'The Caloris impact sent powerful seismic (shock) waves through Mercury’s interior and around its surface. They focused at the point directly opposite the impact (the antipode), heaving and fracturing the ground into nearly 500,000 km² of hilly terrain.\n• "A second simultaneous impact" — an unlikely coincidence, and an impact would make a basin, not a field of hills.\n• "Volcanoes because it faces the Sun" — solar heating doesn’t trigger volcanoes, and every part of Mercury gets noon in turn.\n• "Solar-wind erosion" — the solar wind slowly darkens and alters surface material; it can’t sculpt hills.',
      takeaway: 'Giant impacts affect a whole planet: their energy can focus on the far side. The Caloris Basin and its antipodal “jumbled terrain” are a cause-and-effect pair.'
    },
    {
      source: 'New · Mercury’s iron heart, 3-to-2 spin & temperature extremes',
      type: 'mcq',
      q: 'Mercury rotates exactly three times for every two trips around the Sun. One consequence of this 3-to-2 spin–orbit coupling is that',
      choices: [
        'one solar day on Mercury (noon to noon) lasts two Mercurian years, about 176 Earth days.',
        'Mercury always keeps the same face toward the Sun.',
        'Mercury’s sidereal day and its year are exactly equal.',
        'the Sun rises in the west on Mercury.'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'Three spins (each 58.7 days relative to the stars) fit into two 88-day orbits. Because Mercury moves along its orbit as it turns, the Sun returns to noon over a given spot only once every 176 days — two full Mercurian years.\n• "Same face toward the Sun" — that would be a 1-to-1 lock, the old (wrong) idea about Mercury; every part of Mercury gets daylight.\n• "Sidereal day = year" — that is also 1-to-1 synchronous rotation; Mercury’s sidereal day (58.7 d) is ⅔ of its year (88 d).\n• "Sun rises in the west" — that happens on Venus, which rotates retrograde; Mercury rotates prograde.',
      takeaway: 'Spin–orbit resonances: the Moon is 1-to-1 (same face to Earth); Mercury is 3-to-2 (3 spins per 2 orbits → 176-day solar day). Solar and sidereal days differ because the planet moves along its orbit while it turns.'
    },
    {
      source: 'New · Mercury’s iron heart, 3-to-2 spin & temperature extremes',
      type: 'mcq',
      q: 'Why is the day-to-night temperature range on Mercury (about 600 K) so much larger than on Earth (about 11 K)?',
      choices: [
        'Mercury’s orbit is highly elliptical.',
        'Mercury rotates slowly and has almost no atmosphere to trap or redistribute heat.',
        'Mercury’s iron core conducts heat away from the surface at night.',
        'Mercury has no oceans or polar caps to reflect sunlight.'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'Two things combine. Slow rotation means each spot bakes in about 88 days of continuous daylight and then radiates away its heat through 88 days of night. With no atmosphere, nothing traps the heat or carries it from the day side to the night side. Noon reaches 700 K; pre-dawn falls to 100 K.\n• "Elliptical orbit" — changing distance alters temperatures over the orbit, but it doesn’t create a day–night difference.\n• "Iron core conducts heat away" — the core is deep inside; surface temperatures are set by sunlight and radiation to space.\n• "No oceans or polar caps to reflect sunlight" — reflection affects how much light is absorbed, not why nights are so cold.',
      takeaway: 'Big day–night temperature swings come from long days/nights plus no atmosphere (Mercury, the Moon). A thick atmosphere (Venus, Earth) evens temperatures out.'
    },
    {
      source: 'New · Mercury’s iron heart, 3-to-2 spin & temperature extremes',
      type: 'mcq',
      q: 'Which hypothesis does the textbook offer to explain why Mercury has such an unusually large iron core for its size?',
      choices: [
        'A collision with a massive planetesimal stripped away most of Mercury’s rocky mantle, and Mercury re-formed from iron-rich debris.',
        'Iron from the solar wind has been raining onto Mercury for billions of years.',
        'Mercury’s strong magnetic field pulled iron in from the asteroid belt.',
        'Mercury formed beyond the snow line, where iron is most common.'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'Computer simulations (Fig 8-10) show a nearly head-on collision between proto-Mercury and a body about one-sixth its mass. The impact shatters both and vaporizes much of their rocky mantles; Mercury re-forms from the iron-rich debris while much of the rock escapes.\n• "Iron from the solar wind" — the solar wind is mostly protons and electrons (hydrogen and helium) and delivers a negligible amount of mass.\n• "Strong magnetic field pulling in iron" — Mercury’s field is weak (≈ 1% of Earth’s), and planetary fields don’t gather iron from space.\n• "Formed beyond the snow line" — Mercury formed closest to the Sun, far inside the snow line, where only rock and metal could condense.',
      takeaway: 'Giant impacts explain many odd features in the solar system: Mercury’s oversized core, the formation of Earth’s Moon, and possibly Venus’s backward spin.'
    },
    {
      source: 'New · Venus: a crushing, acid-clouded greenhouse',
      type: 'mcq',
      q: 'Which statement correctly describes how the greenhouse effect heats the surface of Venus?',
      choices: [
        'Carbon dioxide absorbs incoming ultraviolet sunlight high in the atmosphere and carries it down to the ground.',
        'The sulfuric-acid clouds release heat through continuous chemical reactions.',
        'The surface reflects visible light upward, and the clouds reflect it back down again and again.',
        'Visible sunlight reaches and heats the surface; the surface emits infrared, which CO₂ absorbs, so the surface warms until the infrared leaking out balances the sunlight coming in.'
      ],
      correct: 3,
      difficulty: 'H',
      explanation: 'Gases like CO₂ are largely transparent to visible light but absorb infrared. Sunlight that gets through heats the ground; the warm ground emits infrared; CO₂ absorbs it and re-radiates much of it back down. The surface must become very hot (≈ 750 K) before enough infrared escapes to equal the incoming solar energy — equilibrium at a high temperature.\n• "CO₂ absorbs incoming UV" — the greenhouse effect is about trapping OUTGOING infrared, not absorbing incoming ultraviolet.\n• "Chemical reactions in the clouds" — the clouds reflect sunlight; they are not a heat source.\n• "Visible light bouncing between surface and clouds" — the trapped energy is infrared emitted by the warm surface, not reflected visible light.',
      takeaway: 'Greenhouse effect = shortwave (visible) in, longwave (infrared) trapped. The more IR-absorbing gas, the higher the temperature needed to reach balance.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'What is meant by the “runaway greenhouse effect” that is thought to have produced Venus’s present conditions?',
      choices: [
        'Venus’s volcanoes erupted faster and faster until they covered the planet in lava.',
        'Venus’s clouds trapped visible sunlight that kept bouncing between the clouds and the surface.',
        'A feedback loop: warming evaporated Venus’s water, the water vapor trapped more heat, causing more evaporation, until the oceans were gone and the CO₂ stayed in the atmosphere.',
        'Heat from Venus’s core escaped through its thin crust faster and faster.'
      ],
      correct: 2,
      difficulty: 'H',
      explanation: 'Close to the Sun, young Venus was warm enough that its water began to evaporate. Water vapor is a greenhouse gas, so the extra vapor trapped more heat, which evaporated still more water — a self-reinforcing (runaway) loop. With no oceans left, CO₂ could not be dissolved and locked into carbonate rocks as on Earth, so it stayed in the air; UV sunlight split the water vapor and its hydrogen escaped to space. The result: a dry, 92-atm CO₂ atmosphere at ≈ 750 K.\n• "Volcanoes erupting faster and faster" — volcanism resurfaced Venus, but “runaway greenhouse” refers to the heat-trapping feedback, not lava.\n• "Visible light bouncing" — greenhouse warming traps infrared, not visible light.\n• "Core heat escaping" — internal heat is tiny compared with trapped solar energy.',
      takeaway: '“Runaway” means positive feedback: warming → more greenhouse gas → more warming. Earth avoided it because liquid oceans pulled CO₂ out of the air into rocks; Venus lost its oceans and kept its CO₂.'
    },
    {
      source: 'New · Venus’s radar-mapped surface & backward spin',
      type: 'mcq',
      q: 'Venus has very few impact craters compared with Mercury or the Moon. What are the main reasons?',
      choices: [
        'Venus formed after the period of heavy bombardment had ended.',
        'Its thick atmosphere breaks up smaller impactors, and lava flows have resurfaced the planet, erasing older craters.',
        'Jupiter’s gravity shields Venus from all incoming objects.',
        'Plate tectonics and running water constantly recycle Venus’s crust.'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'Slide 96: Venus’s thick atmosphere prevented many craters from forming (small bodies slow down, heat up and break apart before hitting), and it has erased most of those that did form by melting them or covering them with magma. The surface seen by radar is only a few hundred million years old.\n• "Formed after the bombardment" — all the planets formed about 4.6 billion years ago, before the heavy bombardment ended.\n• "Jupiter shields Venus completely" — Jupiter deflects some comets, but Venus still has about a thousand craters; no planet is fully shielded.\n• "Plate tectonics and running water" — that is how Earth erases craters; Venus has no plate tectonics and no liquid water.',
      takeaway: 'Few craters = young surface. Ask what renewed it: lava + a thick atmosphere (Venus), plates + weathering (Earth), wind + ancient water (Mars). Many craters = old, unaltered surface (Mercury, Moon).'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'If you could see the Sun from the surface of Venus, what would you observe?',
      choices: [
        'It would rise in the west and set in the east, with about 117 Earth days from one sunrise to the next.',
        'It would rise in the east and set in the west, with 243 Earth days between sunrises.',
        'It would never move, because Venus keeps one face toward the Sun.',
        'It would rise in the east and set in the west about every 24 hours, as on Earth.'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'Venus has retrograde rotation: it spins clockwise while orbiting counterclockwise, so the Sun rises in the west and sets in the east. Combining the slow backward spin (243 d sidereal) with its orbital motion (224.7-d year) gives a solar day — sunrise to sunrise — of 116.8 Earth days.\n• "East to west, 243 days" — 243 days is the SIDEREAL rotation (relative to the stars), and the direction is wrong.\n• "Never moves" — Venus is not tidally locked to the Sun.\n• "Every 24 hours like Earth" — Venus rotates extremely slowly; Mars is the planet with a ~24-h day.',
      takeaway: 'On a retrograde rotator (Venus) the Sun rises in the west. Always separate the sidereal rotation (243 d) from the solar day (117 d); questions about sunrises are about the solar day.'
    },
    {
      source: 'New · Mars: fake canals, giant volcanoes & a huge canyon',
      type: 'mcq',
      q: 'Why does Olympus Mons on Mars dwarf every volcano on Earth?',
      choices: [
        'Mars’s stronger surface gravity compresses lava into taller piles.',
        'Mars’s thick atmosphere freezes lava instantly, so it stacks up.',
        'It formed from the overlapping rims of many large impact craters.',
        'Mars lacks moving tectonic plates, so the crust stayed over one hot spot and lava kept piling up in the same place.'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'Olympus Mons is a shield volcano built by hot-spot volcanism. On Earth, plates slide over hot spots (the Pacific plate over Hawaii), spreading the lava out into a chain of medium-sized volcanoes. Mars’s crust doesn’t move, so lava from one plume erupted in the same spot for hundreds of millions of years, building a mountain about 25 km high and 600 km wide. Mars’s low gravity (0.38 g) also lets tall structures stand.\n• "Stronger gravity" — Mars’s gravity is weaker than Earth’s, and stronger gravity would make tall mountains harder, not easier.\n• "Thick atmosphere" — Mars’s atmosphere is extremely thin (0.006 atm).\n• "Overlapping impact rims" — Olympus Mons has lava flows and a summit caldera; it is a volcano, not a crater feature.',
      takeaway: 'Stationary crust + hot spot = one giant volcano (Mars); moving plates + hot spot = a chain of smaller ones (Hawaii). Mars’s volcanic records come from having no plate tectonics.'
    },
    {
      source: 'New · Mars: fake canals, giant volcanoes & a huge canyon',
      type: 'mcq',
      q: 'The “canals” that Percival Lowell and others reported seeing on Mars turned out to be',
      choices: [
        'dried-up riverbeds carved by ancient water.',
        'the walls of the Valles Marineris canyon system.',
        'an optical illusion — spacecraft and high-resolution images show no such features.',
        'tracks left by Martian dust devils.'
      ],
      correct: 2,
      difficulty: 'E',
      explanation: 'Schiaparelli’s 1877 drawings of “canali” (channels), made through a small 20-cm telescope, were interpreted by Lowell as irrigation canals built by intelligent Martians. Better telescopes and spacecraft (beginning with Mariner 4 in 1965) found no canals: the human eye had connected faint, blotchy markings into straight lines.\n• "Dried riverbeds" — real dry channels do exist on Mars, but they are far too small to see from Earth and don’t match the drawn canal network.\n• "Valles Marineris" — one real canyon, discovered by Mariner 9 in 1971; it doesn’t explain a planetwide network of lines.\n• "Dust-devil tracks" — tiny, temporary streaks visible only in orbital images.',
      takeaway: 'Low-resolution data invite pattern-seeing (canals, the “Face on Mars”). Better resolution is the scientific test — and both claims failed it.'
    },
    {
      source: 'New · Mars: fake canals, giant volcanoes & a huge canyon',
      type: 'mcq',
      q: 'How does Mars’s northern hemisphere (the “northern waste”) differ from its southern highlands?',
      choices: [
        'The north is higher, older and more heavily cratered.',
        'The north is lower and smoother, with fewer craters, so its surface is younger.',
        'The north is covered by permanent liquid-water oceans.',
        'The north contains all of Mars’s volcanoes, while the south has none.'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'Mars Global Surveyor’s laser altimeter revealed a strong north–south split. The northern plains lie several kilometers lower, are smooth, and have relatively few craters, so they were resurfaced more recently (by lava and possibly water). The southern highlands are higher, older and heavily cratered.\n• "North higher, older, more cratered" — that describes the SOUTHERN highlands.\n• "Permanent liquid oceans" — the north may once have held an ocean, but no liquid water can last on Mars’s surface today.\n• "All the volcanoes in the north" — the giant volcanoes cluster on the Tharsis Bulge near the boundary, and others exist elsewhere.',
      takeaway: 'Use crater density to date surfaces anywhere: fewer craters = younger. On Mars, the low northern plains are younger than the high, cratered south.'
    },
    {
      source: 'New · Mars’s thin air: seasons, dust & a dead magnetic field',
      type: 'mcq',
      q: 'Mars’s polar caps grow dramatically each winter. What causes most of this seasonal growth?',
      choices: [
        'Water vapor snows out of the atmosphere onto the poles.',
        'Dust storms deposit bright dust at the poles.',
        'Nitrogen, the main gas in Mars’s air, condenses into ice.',
        'The polar regions get so cold that carbon dioxide freezes out of the atmosphere as frost.'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'Mars’s atmosphere is about 95% CO₂. In the polar winter, temperatures fall low enough that CO₂ freezes directly onto the ground as frost (dry ice), spreading a thin seasonal cap over a broad region. In summer that frost turns back to gas and the cap shrinks, exposing dark dunes and a smaller permanent cap that contains water ice.\n• "Water snow" — Mars’s air holds only about 0.03% water vapor, far too little to build the seasonal caps.\n• "Dust deposits" — dust storms move dust around, but they don’t create bright caps that come and go with the seasons.\n• "Nitrogen" — nitrogen is only 2.7% of Mars’s air, and it doesn’t freeze at Martian temperatures.',
      takeaway: 'Mars’s seasonal caps = frozen CO₂ (its main atmospheric gas); permanent caps underneath hold water ice. The seasons themselves come from Mars’s 25° tilt, as on Earth.'
    },
    {
      source: 'New · Mars’s thin air: seasons, dust & a dead magnetic field',
      type: 'mcq',
      q: 'Liquid water cannot remain on the surface of Mars today mainly because',
      choices: [
        'the atmospheric pressure is so low (less than 0.01 atm) that water quickly boils and evaporates away (or freezes).',
        'Mars is too close to the Sun.',
        'Mars’s strong magnetic field breaks water molecules apart.',
        'Mars’s soil is too acidic for water to exist.'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'Whether water can be liquid depends on both temperature and pressure. At Mars’s surface pressure of about 0.006 atm, water boils at only a few degrees above freezing, so exposed water either freezes or rapidly evaporates. That is why Mars’s water today is ice in its caps and permafrost, and why past rivers require a thicker ancient atmosphere.\n• "Too close to the Sun" — Mars is farther from the Sun than Earth and is generally colder.\n• "Strong magnetic field" — Mars has no global field, and magnetic fields don’t split water anyway.\n• "Acidic soil" — soil chemistry doesn’t prevent liquid water; brines (salty water) can even help it stay liquid briefly.',
      takeaway: 'Liquid water needs enough pressure as well as the right temperature. Thin air (Mars) → water boils or freezes; that’s why evidence of ancient rivers implies a once-thicker atmosphere.'
    },
    {
      source: 'New · Mars’s thin air: seasons, dust & a dead magnetic field',
      type: 'mcq',
      q: 'Mars has no global magnetic field, but it does have local magnetic fields coming from magnetized rock in its crust. What does this suggest?',
      choices: [
        'Mars’s core is larger and more molten than Earth’s.',
        'Mars’s rapid rotation generates its magnetic field today.',
        'Mars once had a global field from a molten, churning core; the rocks were magnetized then, and the dynamo has since shut down.',
        'The local fields are produced by the solar wind striking the surface.'
      ],
      correct: 2,
      difficulty: 'H',
      explanation: 'Rock records the magnetic field present when it cools. Strongly magnetized ancient crust (mostly in the old southern highlands) means Mars once had a global dynamo. Mars is small, so its interior cooled quickly; its core is much smaller than Earth’s, and the dynamo died. Without a magnetic shield, the solar wind gradually stripped away much of Mars’s atmosphere.\n• "Core larger and more molten than Earth’s" — Mars’s molten core is much smaller; if it were larger and churning, Mars would have a global field.\n• "Rapid rotation generates it today" — Mars spins about as fast as Earth, but rotation alone can’t make a field without a churning liquid core; today there is no global field.\n• "Solar wind striking the surface" — the solar wind doesn’t create fields locked in crustal rock.',
      takeaway: 'Local fossil magnetism = a dynamo that used to work. Small planets cool faster, lose their dynamos, then lose atmosphere to the solar wind — Mars’s life story.'
    },
    {
      source: 'New · Water on Mars: then and now',
      type: 'mcq',
      q: 'Which discovery by the rover Opportunity is strong evidence that liquid water once existed on the surface of Mars?',
      choices: [
        'Lava flows on the slopes of Olympus Mons',
        'Hematite “blueberries” and cross-bedded sedimentary rock layers',
        'Dust-devil tracks crossing sand dunes',
        'Local magnetic fields in the southern highlands'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'Opportunity found rock layers with angled, curved (cross-bedded) layering that on Earth forms only when flowing water deposits sediment, plus small spheres of hematite, an iron mineral that usually forms in water. Together with layered cliffs like Burns Cliff, these point to standing and flowing water with wet and dry periods.\n• "Lava flows" — evidence of volcanism, not water (and Opportunity never visited Olympus Mons).\n• "Dust-devil tracks" — show wind activity today.\n• "Local magnetic fields" — tell us about Mars’s ancient core, not its water.',
      takeaway: 'Evidence for past water on Mars comes in three kinds: landforms (channels, lakebeds), rock textures (sediment layers, cross-bedding), and minerals (hematite, sulfate salts).'
    },
    {
      source: 'New · Water on Mars: then and now',
      type: 'mcq',
      q: 'The meteorite ALH84001, found in Antarctica, is famous because',
      choices: [
        'it proved beyond doubt that bacteria once lived on Mars.',
        'it is the only meteorite known to have come from Mercury.',
        'it contains the oldest fossils ever found on Earth.',
        'it is a 4.1-billion-year-old rock from Mars that was altered by liquid water and contains structures some scientists argued are fossil bacteria.'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'ALH84001 is one of the SNC meteorites blasted off Mars by impacts. It is about 4.1 billion years old and shows strong evidence of exposure to liquid water on Mars. In 1996 researchers argued that tiny wormlike structures inside it were fossil bacteria; non-biological explanations have since been proposed, and the claim is unconfirmed.\n• "Proved bacteria lived on Mars" — the evidence is disputed; it is not accepted proof.\n• "From Mercury" — it came from Mars (its trapped gases match Mars’s atmosphere).\n• "Oldest Earth fossils" — it is a Martian rock, not an Earth fossil.',
      takeaway: 'Evidence of water is not evidence of life. Extraordinary claims (Martian microfossils) need extraordinary evidence, and ALH84001’s “fossils” remain unproven.'
    },
    {
      source: 'New · Phobos and Deimos',
      type: 'mcq',
      q: 'Which description best fits Mars’s moons, Phobos and Deimos?',
      choices: [
        'Small, irregular, potato-shaped bodies in synchronous rotation; possibly captured asteroids',
        'Large, round moons with thick atmospheres',
        'Icy moons with liquid oceans beneath their crusts',
        'Moons that orbit in the opposite direction to Mars’s spin, far outside its equator'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'Phobos (≈ 28 × 23 × 20 km) and Deimos (≈ 16 × 12 × 10 km) are far too small for gravity to make them round. Both keep the same face toward Mars (synchronous rotation). Their dark, carbon-rich surfaces resemble asteroids, though their circular equatorial orbits make their origin uncertain.\n• "Large, round, thick atmospheres" — describes Saturn’s Titan, not Mars’s tiny moons.\n• "Icy with subsurface oceans" — describes Europa or Enceladus.\n• "Backward orbits far from the equator" — both orbit in Mars’s equatorial plane, in the same direction Mars rotates.',
      takeaway: 'Mars’s moons are tiny, lumpy and synchronous — closer to asteroids than to our round Moon. Their origin (capture vs impact debris) is still under investigation.'
    },
    {
      source: 'New · The inner planets compared',
      type: 'mcq',
      q: 'Which list ranks the terrestrial planets from the thickest (densest) atmosphere to the thinnest?',
      choices: [
        'Earth, Venus, Mars, Mercury',
        'Mars, Earth, Venus, Mercury',
        'Venus, Earth, Mars, Mercury',
        'Venus, Mars, Earth, Mercury'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'Surface pressures: Venus 92 atm, Earth 1 atm, Mars 0.006 atm, Mercury ≈ 10⁻¹⁴ atm (essentially none).\n• "Earth, Venus, …" — Venus’s atmosphere is about 92 times denser than Earth’s.\n• "Mars first" — Mars’s air is less than 1% of Earth’s.\n• "Venus, Mars, Earth" — Mars shares Venus’s COMPOSITION (mostly CO₂), not its amount; Earth’s atmosphere is far thicker than Mars’s.',
      takeaway: 'Rank atmospheres by pressure: Venus (92) ≫ Earth (1) ≫ Mars (0.006) ≫ Mercury (≈ 0). Don’t confuse similar composition (Venus and Mars are both CO₂) with similar thickness.'
    }
  ],
  finalExam: [
    {
      source: 'New · final',
      type: 'mcq',
      q: 'Mercury orbits the Sun in 88 Earth days and is locked in a 3-to-2 spin–orbit coupling. How long does Mercury take to rotate once relative to the stars (its sidereal rotation period)?',
      choices: ['29 Earth days', '44 Earth days', 'About 59 Earth days', '132 Earth days'],
      correct: 2,
      difficulty: 'H',
      explanation: 'Three rotations take exactly as long as two orbits: 2 × 88 = 176 days. One rotation = 176 ÷ 3 ≈ 58.7 days (the vital-statistics figure lists 58.6 days).\n• "29 days" — 88 ÷ 3; that would be three spins per ONE orbit.\n• "44 days" — 88 ÷ 2; that inverts the ratio (two spins per orbit).\n• "132 days" — 88 × 1.5; that would be 2 spins per 3 orbits — the ratio upside-down.',
      takeaway: 'For a p-to-q resonance (p spins per q orbits), rotation period = (q × orbital period) ÷ p. Mercury: (2 × 88) ÷ 3 ≈ 58.7 d; the solar day (176 d) is a separate, longer quantity.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'A planet has a surface temperature of about 750 K on both its day and night sides, a 92-atm atmosphere of carbon dioxide, clouds of sulfuric acid, and a rotation opposite to its orbital direction. Which planet is it?',
      choices: ['Mercury', 'Mars', 'Earth', 'Venus'],
      correct: 3,
      difficulty: 'E',
      explanation: 'Every clue points to Venus: runaway CO₂ greenhouse (≈ 750 K everywhere), 92-atm surface pressure, sulfuric-acid clouds, and retrograde rotation (Sun rises in the west).\n• "Mercury" — no atmosphere; 700 K by day but 100 K at night.\n• "Mars" — CO₂ atmosphere, but only 0.006 atm; cold (120–310 K); rotates like Earth.\n• "Earth" — N₂/O₂ atmosphere at 1 atm, water clouds, prograde rotation.',
      takeaway: 'Build a “clue list” for each planet. Venus’s signature: hottest, thick CO₂, acid clouds, backward spin, no magnetic field, no moons.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'Where is most of the water on Mars found today?',
      choices: [
        'In large surface lakes in the northern lowlands',
        'Frozen as ice in the polar caps and in permafrost beneath the regolith',
        'As thick water-vapor clouds that cover the planet',
        'In the sulfuric-acid clouds high in the atmosphere'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'With a surface pressure under 0.01 atm and mostly sub-freezing temperatures, Mars can’t keep liquid water on its surface. Its remaining water is frozen in the permanent polar caps, in craters that keep ice year-round, and as permafrost under the regolith. Much of the rest was lost to space as the atmosphere thinned.\n• "Surface lakes" — dry lakebeds exist, but liquid lakes can’t last at Mars’s pressure.\n• "Thick water-vapor clouds" — Mars’s air is only about 0.03% water vapor; its clouds are thin.\n• "Sulfuric-acid clouds" — that’s Venus.',
      takeaway: 'Mars: liquid water in the past (channels, sediments, hematite), ice in the present (caps, permafrost). Thin air is the reason it can’t flow now.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'Which two terrestrial planets have global (planetwide) magnetic fields?',
      choices: ['Mercury and Earth', 'Venus and Earth', 'Mars and Earth', 'Venus and Mars'],
      correct: 0,
      difficulty: 'M',
      explanation: 'Earth has a strong global field from its liquid outer core and fast rotation. Mercury has a weak global field (≈ 1% of Earth’s), discovered by Mariner 10, which means part of its huge iron core is still molten.\n• "Venus and Earth" — Venus has no planetwide field, only a transient one created by lightning.\n• "Mars and Earth" — Mars has only local fields from magnetized crustal rock, not a global field.\n• "Venus and Mars" — neither has a global field.',
      takeaway: 'Global field = working dynamo (a churning molten iron core). Earth: strong; Mercury: weak; Venus: none; Mars: local fossil fields only.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'How can water ice survive on Mercury, the planet closest to the Sun?',
      choices: [
        'Mercury’s thick clouds shade its whole surface.',
        'The ice is constantly replaced by the solar wind.',
        'One hemisphere of Mercury permanently faces away from the Sun.',
        'The ice lies on the floors of polar craters that never receive direct sunlight, because Mercury’s axis is barely tilted.'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'Mercury’s rotation axis is tilted only about half a degree, so the Sun always skims the horizon at the poles. The floors of deep polar craters stay in permanent shadow and remain cold enough to preserve ice — probably delivered by comet impacts — for billions of years. MESSENGER mapped these deposits.\n• "Thick clouds" — Mercury has no clouds and essentially no atmosphere.\n• "Solar wind replaces the ice" — the solar wind is mostly hydrogen and helium ions; it doesn’t deliver water ice.\n• "One hemisphere faces away" — false; with 3-to-2 spin–orbit coupling, every part of Mercury gets daylight.',
      takeaway: 'Tiny axial tilt + deep polar craters = permanent shadow = cold traps for ice (on Mercury and on the Moon). “Closest to the Sun” doesn’t mean “hot everywhere.”'
    }
  ]
};
