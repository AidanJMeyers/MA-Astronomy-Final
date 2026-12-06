import React from 'react';
import { Callout, Table, Eq, Figure, ExamTip, Mnemonic, AnchorImage } from '../components/Visual.jsx';

// ---------------------------------------------------------------------------
// Small inline diagrams for this chapter
// ---------------------------------------------------------------------------

const AX = '#334155';

/** Layers of Earth's atmosphere with the zig-zag temperature profile (slide values). */
function AtmosphereLayers({ maxWidth = 560 }) {
  const W = 560, H = 320, x0 = 60, x1 = 290;
  const Y = (km) => 290 - km * (260 / 120);
  const T = (k) => x0 + ((k - 180) / 125) * (x1 - x0);
  const prof = [[0, 288], [11, 218], [50, 285], [80, 200], [100, 245], [120, 300]];
  const bands = [
    ['Troposphere', 0, 11, '#bae6fd', '#0c4a6e'],
    ['Stratosphere', 11, 50, '#93c5fd', '#1e3a8a'],
    ['Mesosphere', 50, 80, '#a5b4fc', '#312e81'],
    ['Ionosphere (thermosphere)', 80, 120, '#312e81', '#ffffff']
  ];
  const notes = [
    [5.5, '0–11 km: ALL weather', 'temperature falls to 218 K'],
    [30, '11–50 km: OZONE layer', 'ozone absorbs UV → warms to ~285 K'],
    [65, '50–80 km: temperature falls', 'to ~200 K (coldest) at ~80 km'],
    [100, 'above 80 km: Sun’s UV ionizes', 'atoms; reflects radio; auroras']
  ];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth }} role="img" aria-label="Layers of Earth's atmosphere with temperature profile">
      {bands.map(([n, a, b, fill, tc], i) => (
        <g key={n}>
          <rect x={x0} y={Y(b)} width={x1 - x0} height={Y(a) - Y(b)} fill={fill} />
          {i < 3
            ? <text x={x0 + 8} y={(Y(a) + Y(b)) / 2 + 4} fontSize="11" fontWeight="700" fill={tc}>{n}</text>
            : <text x={x1 - 6} y={Y(a + 5)} fontSize="10" fontWeight="700" textAnchor="end" fill={tc}>{n}</text>}
        </g>
      ))}
      <polyline points={prof.map(([km, k]) => `${T(k).toFixed(1)},${Y(km).toFixed(1)}`).join(' ')} fill="none" stroke="#dc2626" strokeWidth="2.5" />
      <line x1={x0} x2={x0} y1={Y(0)} y2={Y(120)} stroke={AX} strokeWidth="1.5" />
      {[0, 11, 50, 80, 120].map((km) => (
        <g key={km}>
          <line x1={x0 - 5} x2={x0} y1={Y(km)} y2={Y(km)} stroke={AX} />
          <text x={x0 - 8} y={Y(km) + 4} fontSize="10" textAnchor="end" fill={AX}>{km}</text>
        </g>
      ))}
      <text x={16} y={Y(60)} fontSize="11" textAnchor="middle" fill={AX} transform={`rotate(-90 16 ${Y(60)})`}>altitude (km)</text>
      {notes.map(([km, a, b]) => (
        <g key={a}>
          <text x={x1 + 10} y={Y(km) - 2} fontSize="10" fontWeight="600" fill={AX}>{a}</text>
          <text x={x1 + 10} y={Y(km) + 11} fontSize="10" fill="#64748b">{b}</text>
        </g>
      ))}
      <text x={(x0 + x1) / 2} y={310} fontSize="10" textAnchor="middle" fill="#64748b">red line = temperature: falls, rises, falls, rises</text>
    </svg>
  );
}

/** The three kinds of plate boundary. */
function PlateBoundaries({ maxWidth = 620 }) {
  const W = 620, H = 215;
  const plate = '#a8a29e';
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth }} role="img" aria-label="Divergent, convergent and transform plate boundaries">
      <defs>
        <marker id="pb-arrow" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill="#0f172a" />
        </marker>
      </defs>
      {/* divergent */}
      <rect x={15} y={95} width={78} height={22} fill={plate} />
      <rect x={107} y={95} width={78} height={22} fill={plate} />
      <path d="M100,160 C 96,140 104,125 100,100" stroke="#dc2626" strokeWidth="5" fill="none" />
      <circle cx={100} cy={97} r={5} fill="#dc2626" />
      <line x1={70} y1={85} x2={30} y2={85} stroke="#0f172a" strokeWidth="2" markerEnd="url(#pb-arrow)" />
      <line x1={130} y1={85} x2={170} y2={85} stroke="#0f172a" strokeWidth="2" markerEnd="url(#pb-arrow)" />
      <text x={100} y={30} fontSize="12" fontWeight="700" textAnchor="middle" fill={AX}>DIVERGENT</text>
      <text x={100} y={46} fontSize="10" textAnchor="middle" fill={AX}>plates move apart; magma rises</text>
      <text x={100} y={185} fontSize="10" textAnchor="middle" fill="#64748b">new crust: seafloor spreading</text>
      <text x={100} y={199} fontSize="10" textAnchor="middle" fill="#64748b">Mid-Atlantic Ridge, Red Sea</text>
      {/* convergent */}
      <polygon points="215,95 300,95 300,117 215,117" fill={plate} />
      <polygon points="300,95 395,95 395,117 318,117" fill={plate} />
      <polygon points="300,117 318,117 285,165 268,160" fill={plate} />
      <polygon points="330,95 350,62 372,95" fill="#78716c" />
      <line x1={225} y1={85} x2={280} y2={85} stroke="#0f172a" strokeWidth="2" markerEnd="url(#pb-arrow)" />
      <line x1={392} y1={85} x2={378} y2={85} stroke="#0f172a" strokeWidth="2" markerEnd="url(#pb-arrow)" />
      <text x={305} y={30} fontSize="12" fontWeight="700" textAnchor="middle" fill={AX}>CONVERGENT</text>
      <text x={305} y={46} fontSize="10" textAnchor="middle" fill={AX}>plates collide; one may sink (subduct)</text>
      <text x={305} y={185} fontSize="10" textAnchor="middle" fill="#64748b">mountains, trenches, volcanoes</text>
      <text x={305} y={199} fontSize="10" textAnchor="middle" fill="#64748b">Himalayas (India + China plates)</text>
      {/* transform (map view) */}
      <rect x={430} y={60} width={70} height={100} fill={plate} />
      <rect x={502} y={60} width={70} height={100} fill="#d6d3d1" />
      <line x1={501} x2={501} y1={55} y2={165} stroke="#dc2626" strokeWidth="2" strokeDasharray="5 3" />
      <line x1={465} y1={145} x2={465} y2={80} stroke="#0f172a" strokeWidth="2" markerEnd="url(#pb-arrow)" />
      <line x1={537} y1={80} x2={537} y2={145} stroke="#0f172a" strokeWidth="2" markerEnd="url(#pb-arrow)" />
      <text x={501} y={30} fontSize="12" fontWeight="700" textAnchor="middle" fill={AX}>TRANSFORM</text>
      <text x={501} y={46} fontSize="10" textAnchor="middle" fill={AX}>plates grind past each other</text>
      <text x={501} y={185} fontSize="10" textAnchor="middle" fill="#64748b">earthquakes (seen from above)</text>
      <text x={501} y={199} fontSize="10" textAnchor="middle" fill="#64748b">San Andreas fault</text>
    </svg>
  );
}

/** Spring tides (Sun, Earth, Moon aligned) vs neap tides (right angle). Not to scale. */
function SpringNeap({ maxWidth = 620 }) {
  const W = 620, H = 235;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth }} role="img" aria-label="Spring tides when Sun, Earth and Moon are aligned; neap tides when they form a right angle">
      {/* spring */}
      <circle cx={30} cy={110} r={22} fill="#fbbf24" />
      <text x={30} y={150} fontSize="10" textAnchor="middle" fill={AX}>Sun</text>
      <line x1={58} y1={110} x2={110} y2={110} stroke="#f59e0b" strokeDasharray="4 4" />
      <ellipse cx={190} cy={110} rx={46} ry={28} fill="#7dd3fc" opacity="0.8" />
      <circle cx={190} cy={110} r={24} fill="#16a34a" />
      <text x={190} y={114} fontSize="10" textAnchor="middle" fill="white">Earth</text>
      <circle cx={275} cy={110} r={9} fill="#cbd5e1" stroke="#475569" />
      <text x={275} y={135} fontSize="9" textAnchor="middle" fill={AX}>new Moon</text>
      <circle cx={112} cy={110} r={9} fill="#cbd5e1" stroke="#475569" strokeDasharray="2 2" />
      <text x={112} y={135} fontSize="9" textAnchor="middle" fill={AX}>or full</text>
      <text x={155} y={30} fontSize="12" fontWeight="700" textAnchor="middle" fill={AX}>SPRING TIDES (biggest)</text>
      <text x={155} y={46} fontSize="10" textAnchor="middle" fill={AX}>Sun, Earth and Moon in a line</text>
      <text x={155} y={190} fontSize="10" textAnchor="middle" fill="#64748b">Sun’s and Moon’s bulges add up</text>
      <text x={155} y={204} fontSize="10" textAnchor="middle" fill="#64748b">(new Moon and full Moon)</text>
      {/* neap */}
      <circle cx={340} cy={130} r={22} fill="#fbbf24" />
      <text x={340} y={170} fontSize="10" textAnchor="middle" fill={AX}>Sun</text>
      <line x1={368} y1={130} x2={430} y2={130} stroke="#f59e0b" strokeDasharray="4 4" />
      <ellipse cx={500} cy={130} rx={34} ry={22} fill="#bae6fd" opacity="0.8" />
      <ellipse cx={500} cy={130} rx={27} ry={40} fill="#7dd3fc" opacity="0.8" />
      <circle cx={500} cy={130} r={24} fill="#16a34a" />
      <text x={500} y={134} fontSize="10" textAnchor="middle" fill="white">Earth</text>
      <circle cx={500} cy={68} r={9} fill="#cbd5e1" stroke="#475569" />
      <text x={522} y={66} fontSize="9" fill={AX}>quarter Moon</text>
      <text x={470} y={30} fontSize="12" fontWeight="700" textAnchor="middle" fill={AX}>NEAP TIDES (smallest)</text>
      <text x={470} y={46} fontSize="10" textAnchor="middle" fill={AX}>Sun and Moon at a right angle</text>
      <text x={470} y={204} fontSize="10" textAnchor="middle" fill="#64748b">bulges partly cancel (first/third quarter)</text>
      <text x={W / 2} y={228} fontSize="9" textAnchor="middle" fill="#94a3b8">Not to scale. The Moon’s bulge is the bigger one; the Sun’s is weaker but the same shape.</text>
    </svg>
  );
}

const IMG = 'ch07_earth_moon/';

export default {
  id: 7,
  label: 'Ch 7',
  longLabel: 'Chapter 7',
  title: 'Earth and the Moon',
  subtitle: 'Earth’s three atmospheres, atmospheric layers, ozone and the greenhouse effect, plate tectonics, the layered interior, the magnetic field and auroras; the Moon’s craters, maria and highlands, lunar rocks and interior, the giant-impact origin, tides and synchronous rotation',
  objective:
    'Chapter 7 compares a living, restless planet with its dead, battered satellite. For Earth you need the atmosphere (≈78% N₂, 21% O₂; three atmospheres; troposphere → stratosphere with ozone → mesosphere → ionosphere), the greenhouse effect, plate tectonics and its three boundary types, the differentiated interior (solid iron inner core, liquid iron outer core, mantle, crust) and the magnetic field, magnetosphere and Van Allen belts. For the Moon you need craters, the young dark lava-filled maria versus the old bright cratered highlands, lunar rocks and regolith, why the far side differs, the giant-impact origin, tides, synchronous rotation and the slowly receding Moon. The past quiz covered only Earth, so expect fresh Moon and tide questions on the final.',
  blocks: [
    // -----------------------------------------------------------------------
    {
      id: 'earth-atmospheres',
      title: 'Earth’s vital statistics and its three atmospheres',
      subtitle: 'A water world with a 4-to-1 nitrogen–oxygen atmosphere: how the first two atmospheres were lost or transformed',
      images: [
        { src: IMG + 'ch07_s001_1.jpg', alt: 'Earth, blue with white cloud swirls over South America, next to the dark gray Moon, seen from space', caption: 'Slide 1 — Earth and the Moon from space: a bright, cloudy water world beside a dark, airless, cratered satellite. That contrast is the whole chapter.' },
        { src: IMG + 'ch07_s004_1.jpg', alt: 'Table of Earth’s vital statistics beside a photo of Earth showing North America', caption: 'Slide 4 — Fig 7-1: Earth’s vital statistics: 1 au from the Sun, 12,756 km across, density 5520 kg/m³, 23.5° tilt, air 78.08% N₂ and 20.95% O₂.' }
      ],
      content: (
        <>
          <p>
            Earth is the largest and densest of the terrestrial planets (diameter 12,756 km, average density 5520 kg/m³), orbits at 1 au on
            a nearly circular path (eccentricity 0.017), and its rotation axis is tilted 23.5° to its orbit. What really sets it apart
            is visible from space: <strong>liquid water</strong>. Nearly three-quarters of the surface is ocean, and one whole
            hemisphere (centered on the Pacific) is almost all water. No other object in the solar system has liquid water on its
            surface.
          </p>
          <AnchorImage src={IMG + 'ch07_s008_1.jpg'} alt="Earth with a small blue sphere representing all its water and a tiny sphere representing all its fresh water" caption="Slide 8 — Fig 7-2: If all of Earth’s water were collected into a ball it would be only ~1385 km across; all the fresh water would make a ball just ~56 km across." />
          <p>
            <strong>The air we breathe</strong> is about a 4-to-1 mixture of nitrogen to oxygen (78.08% N₂, 20.95% O₂, about 1% water
            vapor and only ~0.035% CO₂). Both nitrogen and oxygen are found only in small amounts in other planets’ atmospheres; Venus
            and Mars have atmospheres of mostly carbon dioxide. Today’s air is actually Earth’s <strong>third atmosphere</strong>:
          </p>
          <Table
            headers={['Atmosphere', 'Made of', 'Where it came from', 'What happened to it']}
            rows={[
              ['1st (primordial)', 'Hydrogen and helium', 'Trace leftovers from the solar nebula', 'Light, fast-moving atoms escaped Earth’s gravity into space'],
              ['2nd', 'Mostly CO₂ and water vapor, some N₂', 'Vented from Earth’s interior through volcanoes and cracks (outgassing)', 'Water rained out to form oceans; oceans absorbed about half the CO₂ (→ limestone, shells, coral); plants removed most of the rest'],
              ['3rd (today)', '≈ 78% N₂, 21% O₂', 'Nitrogen left over; oxygen made by plant life (photosynthesis)', 'Oxygen began building up about 2 billion years ago, once surface minerals could absorb no more']
            ]}
          />
          <p>
            <strong>Why the first atmosphere vanished.</strong> At a given temperature, light atoms move much faster than heavy ones.
            Many hydrogen and helium atoms reached Earth’s escape speed (11.2 km/s) and simply leaked away into space. Helium, which
            does not react chemically with anything, proves the point: the only way to lose it is escape.
          </p>
          <p>
            <strong>Oceans and the second atmosphere.</strong> Oceans began forming when water vapor condensed and rained out of the
            second atmosphere, helped by impacts of water-rich comet nuclei and some asteroids within about 300 million years of
            Earth’s formation (the Ch 6 “where did Earth’s water come from?” question). Rain dissolved CO₂ and carried it into the
            oceans, where it combined with calcium and silicon compounds to make clays, shells and coral, which settled and were
            compressed into rock such as limestone. So most of Earth’s CO₂ is now locked in rocks, not in the air (unlike Venus).
          </p>
          <p>
            <strong>Life finished the job.</strong> Early plants in the oceans, and later on land, converted most of the remaining CO₂
            into oxygen and organic molecules. At first the oxygen combined with surface minerals (rusting rocks). About{' '}
            <strong>2 billion years ago</strong>, once those minerals were saturated, oxygen began to accumulate in the air, giving
            the nitrogen–oxygen mixture we breathe.
          </p>
          <Callout kind="warn" title="Don’t flip the numbers">
            Nitrogen is the big one (≈ 78%), oxygen second (≈ 21%). A favorite distractor swaps them (“77% oxygen, 21% nitrogen”);
            another offers “95% carbon dioxide,” which is Venus or Mars. The quiz key’s “77%” is just rounding of the slides’ 78.08%.
          </Callout>
          <Mnemonic title="Earth’s three marriages" means="1st atmosphere H + He (escaped) → 2nd CO₂ + H₂O + some N₂ from volcanoes → 3rd N₂ + O₂ (oceans absorbed CO₂, plants made O₂ ~2 billion years ago).">
            Earth has been married three times: first a lightweight hydrogen–helium fling that ran off into space; then a gassy
            volcanic belcher full of CO₂ and steam; and finally the keeper, nitrogen and oxygen, after the oceans swallowed the CO₂ and
            the plants farted out oxygen.
          </Mnemonic>
          <Mnemonic title="78 / 21: the 4-to-1 cocktail" means="Air ≈ 78% nitrogen, 21% oxygen (about 4 : 1).">
            Earth’s air is a 4-to-1 cocktail: four shots of nitrogen for every shot of oxygen. If a quiz swaps them, it’s trying to get
            you drunk.
          </Mnemonic>
          <ExamTip>
            Quiz 6 #1–#2 asked what a visitor would notice (lots of liquid water; one hemisphere almost all ocean), #3–#4 the
            composition (nitrogen; 77–78% N₂ and 21% O₂), and #5–#7 the first atmosphere (hydrogen and helium; escaped because the
            light molecules moved too fast for Earth’s gravity). Likely variants: where the second atmosphere came from (volcanic
            outgassing of CO₂ and water vapor) and what produced the oxygen (plant life).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'atmosphere-layers-greenhouse',
      title: 'Layers of the atmosphere, ozone and the greenhouse effect',
      subtitle: 'Troposphere, stratosphere, mesosphere, ionosphere; why temperature zig-zags with height; pressure; how greenhouse gases trap infrared',
      images: [
        { src: IMG + 'ch07_s010_1.jpg', alt: 'Graph of altitude versus temperature showing troposphere, stratosphere, mesosphere and ionosphere bands with a zig-zag temperature curve', caption: 'Slide 10 — Fig 7-3: Temperature profile of Earth’s atmosphere. Temperature falls, rises, falls, then rises again with height.' },
        { src: IMG + 'ch07_s015_1.jpg', alt: 'Diagram of sunlight warming Earth’s surface, the surface radiating infrared, and atmospheric CO₂ and water absorbing it', caption: 'Slide 15 — Fig 7-5a: The greenhouse effect. Sunlight warms the surface, the surface radiates infrared, and CO₂ and water vapor absorb much of it, warming the air.' }
      ],
      content: (
        <>
          <p>
            The atmosphere is layered because sunlight and heat from the ground interact with different gases at different heights.
            Going up from the surface:
          </p>
          <Table
            headers={['Layer', 'Altitude', 'Temperature trend', 'Key facts']}
            rows={[
              ['Troposphere', '0 to ~11 km', 'Falls with height, to 218 K (−67°F) at the top', 'ALL weather: clouds, rain, sleet, snow. Heated from below by the ground, so air churns.'],
              ['Stratosphere', '11 to 50 km (7 to 31 mi)', 'Rises with height, to ~285 K (50°F) at the top', 'Home of the ozone layer. Ozone absorbs the Sun’s ultraviolet (UV) light and stores that heat.'],
              ['Mesosphere', '50 to ~80 km', 'Falls again, to ~200 K (−103°F) at ~80 km', 'The coldest point of the atmosphere marks its top.'],
              ['Ionosphere (also called thermosphere)', 'Above ~80 km', 'Rises', 'Solar UV heats and ionizes atoms; the charged particles reflect radio waves. Auroras glow here (100–400 km).']
            ]}
          />
          <Figure caption="Bottom to top: troposphere (weather) → stratosphere (ozone, warms) → mesosphere (coldest) → ionosphere/thermosphere (ionized, reflects radio).">
            <AtmosphereLayers />
          </Figure>
          <p>
            <strong>Ozone.</strong> Ozone (O₃) molecules in the stratosphere absorb solar ultraviolet radiation and keep it from
            reaching the ground, which is why ozone is vital for life (UV damages DNA). Absorbing UV is also why the stratosphere gets
            warmer as you go up. <strong>Ozone holes</strong> are regions of lower-than-normal ozone concentration that develop over
            the poles (worst over Antarctica), caused largely by human-made chlorofluorocarbons (CFCs), which destroy ozone.
          </p>
          <p>
            <strong>Pressure</strong> is force divided by the area it acts on (P = F/A). Air pressure is the weight of all the air
            above you pressing on each square meter, so it is greatest at the surface and drops with altitude, which is why most of
            the atmosphere’s mass (and nearly all its water vapor) sits in the troposphere.
          </p>
          <Eq label="pressure" note="The same force spread over a smaller area gives a higher pressure (a stiletto heel vs a snowshoe).">
            pressure = force ÷ area
          </Eq>
          <AnchorImage src={IMG + 'ch07_s013_1.jpg'} alt="Car parked in sunlight with its windows closed" caption="Slide 13 — Fig 7-4: The greenhouse effect in a car. Glass lets visible light in but blocks the infrared the hot interior gives off, so the inside gets hotter than the outside air." />
          <p>
            <strong>The greenhouse effect.</strong> Sunlight (mostly visible light) passes through the air and warms the surface. The
            warm surface (plus a little heat from Earth’s interior) radiates energy back out, mostly as <strong>infrared</strong>.
            Carbon dioxide and water vapor absorb much of that infrared, heating the air, which in turn warms the surface even more.
            In equilibrium Earth radiates as much energy as it receives, just at a higher temperature than it would have with no
            greenhouse gases (Earth’s mean surface temperature is about 287 K, 14°C). A car on a sunny day works the same way: the
            windows let visible light in but trap the infrared.
          </p>
          <AnchorImage src={IMG + 'ch07_s017_1.jpg'} alt="Graph of atmospheric carbon dioxide concentration since 1000 CE, rising sharply after 1800" caption="Slide 17 — Fig 7-5b: Atmospheric CO₂ since 1000 C.E. The rise since about 1800, from burning fossil fuels and deforestation, has caused a dramatic temperature increase." />
          <Callout kind="warn" title="Greenhouse effect ≠ ozone hole">
            The greenhouse effect is about <strong>infrared</strong> being trapped by CO₂ and water vapor (warming). The ozone layer
            is about <strong>ultraviolet</strong> being blocked in the stratosphere (protection). Greenhouse gases do not block
            incoming sunlight; they block outgoing infrared. And the ionosphere, not the ozone layer, reflects radio waves.
          </Callout>
          <Mnemonic title="Layer order: Toss, Stroke, Moan, Ignite" means="Troposphere → Stratosphere → Mesosphere → Ionosphere/thermosphere; temperature falls, rises, falls, rises.">
            From the ground up it’s foreplay escalation: Toss (troposphere, where all the weather tosses and turns), Stroke
            (stratosphere, wearing its ozone sunscreen), Moan (mesosphere, the coldest, most awkward moment), Ignite (ionosphere, where
            the Sun’s UV sets atoms on fire and the auroras happen). Temperature goes cold-hot-cold-hot, like your partner’s mood.
          </Mnemonic>
          <ExamTip>
            Quiz 6 #8–#12 came from here: ozone holes (thinner ozone over the poles), the ozone layer is in the stratosphere, it shields
            us from solar UV, the troposphere is the lowest layer and the one with weather. #13 asked what pressure is (force divided
            by area). Variants: why the stratosphere warms with height (ozone absorbs UV), which layer reflects radio waves
            (ionosphere), and how greenhouse gases warm Earth (they absorb outgoing infrared).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'plate-tectonics',
      title: 'Plate tectonics: a restless surface',
      subtitle: 'Seven major plates, the Mid-Atlantic Ridge and seafloor spreading, Pangaea, three kinds of plate boundaries, and why Earth has so few craters',
      images: [
        { src: IMG + 'ch07_s025_1.jpg', alt: 'World map of the major tectonic plates with arrows showing whether plates are separating, colliding or sliding past each other, and dots marking earthquakes and volcanoes', caption: 'Slide 25 — Fig 7-8a: Earth’s seven major and many minor plates. Earthquakes, volcanoes, rising mountains and sinking seafloors cluster along the boundaries.' },
        { src: IMG + 'ch07_s020_1.jpg', alt: 'Artist’s rendering of the North Atlantic seafloor showing a mountain range running down the middle of the ocean', caption: 'Slide 20 — Fig 7-6: The Mid-Atlantic Ridge, an undersea mountain range built by lava seeping up along a rift from Iceland to Antarctica. Dots mark earthquakes.' }
      ],
      content: (
        <>
          <p>
            Earth’s outer layer, the <strong>crust</strong>, is broken into seven major and many minor rigid slabs called{' '}
            <strong>tectonic plates</strong> that move relative to one another, typically a few centimeters per year. The continents
            are regions of the crust made of relatively low-density rock, so they ride high like rafts. The motion of the plates,{' '}
            <strong>plate tectonics</strong>, is responsible for most of Earth’s major surface features: mountain ranges, volcanoes,
            and the shapes of the continents and oceans.
          </p>
          <p>
            <strong>Seafloor spreading.</strong> Down the middle of the Atlantic Ocean runs the <strong>Mid-Atlantic Ridge</strong>,
            a mountain range made by molten rock welling up along a crack (rift) where two plates are pulling apart. The new rock
            spreads away from the ridge on both sides, so the Atlantic is slowly widening. This upwelling along cracks in the ocean
            floor is called <strong>seafloor spreading</strong>.
          </p>
          <p>
            <strong>Pangaea.</strong> Fit today’s continents together like puzzle pieces and they form one giant landmass. The idea
            that continents move (<strong>continental drift</strong>) was proposed by Alfred Wegener early in the 1900s, and he named
            the supercontinent <strong>Pangaea</strong>. It first split into two smaller supercontinents, <strong>Laurasia</strong>{' '}
            (which became North America and Eurasia) and <strong>Gondwana</strong> (which became Africa, South America, Australia and
            Antarctica). Pangaea was not the first supercontinent; plates have assembled and broken up several supercontinents since
            Earth’s crust solidified, and Pangaea (a few hundred million years ago) is just the most recent.
          </p>
          <div className="grid md:grid-cols-3 gap-2">
            <AnchorImage src={IMG + 'ch07_s022_1.jpg'} alt="Map of the single supercontinent Pangaea" caption="Slide 22 — Fig 7-7a: Pangaea." />
            <AnchorImage src={IMG + 'ch07_s023_1.jpg'} alt="Map showing Pangaea split into Laurasia in the north and Gondwana in the south" caption="Slide 23 — Fig 7-7b: Laurasia and Gondwana." />
            <AnchorImage src={IMG + 'ch07_s024_1.jpg'} alt="Map of the continents drifting toward their present positions" caption="Slide 24 — Fig 7-7c: Toward today’s continents." />
          </div>
          <p>
            <strong>Plate boundaries</strong> are where the action is. Earthquakes and volcanoes cluster there, and the three kinds
            of boundary are named for how the plates move:
          </p>
          <Figure caption="The three kinds of plate boundary. Divergent: plates separate and new crust forms. Convergent: plates collide, building mountains or sinking one plate (subduction). Transform: plates slide past each other.">
            <PlateBoundaries />
          </Figure>
          <Table
            headers={['Boundary', 'Plates are…', 'What it makes', 'Example from the slides']}
            rows={[
              ['Divergent', 'moving apart', 'Rifts, new crust from rising magma, mid-ocean ridges', 'Red Sea (Egypt and Saudi Arabia separating); Mid-Atlantic Ridge'],
              ['Convergent', 'colliding', 'Mountain ranges, deep ocean trenches, crust sinking back into the interior (subduction)', 'Himalayas and Mount Everest (India and China plates)'],
              ['Transform fault', 'grinding sideways past each other', 'Earthquakes along the fault', 'San Andreas fault (Pacific Plate moving northwest along the North American Plate)']
            ]}
          />
          <div className="grid md:grid-cols-3 gap-2">
            <AnchorImage src={IMG + 'ch07_s027_1.jpg'} alt="Aerial photo of the San Andreas fault cutting across dry land" caption="Slide 27 — Fig 7-8b: Transform: the San Andreas fault." />
            <AnchorImage src={IMG + 'ch07_s028_1.jpg'} alt="Gemini 12 photo of the Red Sea between Egypt and Saudi Arabia" caption="Slide 28 — Fig 7-8c: Divergent: the Red Sea." />
            <AnchorImage src={IMG + 'ch07_s029_1.jpg'} alt="Apollo 7 photo of the snow-covered Himalayas" caption="Slide 29 — Fig 7-8d: Convergent: the Himalayas." />
          </div>
          <p>
            <strong>Why Earth has so few craters.</strong> Earth has been hit just as often as the Moon, yet only about{' '}
            <strong>190</strong> impact craters are known, and only the youngest remain visible. Plate tectonics and weathering erase
            them. Craters on the ocean floor ride their plates to a convergent boundary and are subducted (drawn underground). Craters
            on land are worn down by wind and water and buried by river silt. The Moon has no plate tectonics, no air and no water,
            so its craters last billions of years.
          </p>
          <Mnemonic title="Plate boundaries: Divorce, Collision, Grind" means="Divergent = plates separate (new crust, ridges, Red Sea); convergent = plates collide (mountains, trenches, subduction, Himalayas); transform = plates slide past (earthquakes, San Andreas).">
            Divergent is a divorce: the plates split up and hot magma oozes out of the gap (Mid-Atlantic Ridge, Red Sea). Convergent is
            a head-on collision: something gets pushed up (the Himalayas) or one partner gets shoved under (subduction). Transform is
            two plates dry-humping sideways past each other until something snaps: earthquakes on the San Andreas.
          </Mnemonic>
          <ExamTip>
            Quiz 6 #14 asked what Pangaea was: the most RECENT of several supercontinents, not the original one. New questions will
            likely ask you to match a feature to a boundary type (Himalayas → convergent, Red Sea or Mid-Atlantic Ridge → divergent,
            San Andreas → transform) or why Earth has far fewer craters than the Moon (plate tectonics plus erosion).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'earth-interior',
      title: 'Earth’s interior: differentiation, layers and convection',
      subtitle: 'Molten early Earth sorted itself by density into core, mantle and crust; seismic waves reveal the layers; convection drives the plates',
      images: [
        { src: IMG + 'ch07_s035_1.jpg', alt: 'Two cutaway drawings: early molten Earth with dense material sinking and light material rising, and today’s Earth with crust, mantle, liquid iron outer core and solid iron inner core', caption: 'Slide 35 — Fig 7-9: (a) In the molten young Earth, iron sank and lighter material rose. (b) Result: solid iron inner core, liquid iron outer core, mantle and thin crust.' },
        { src: IMG + 'ch07_s038_1.jpg', alt: 'A pot of water on a burner with convection arrows, and a cross-section of the mantle with convection cells pushing plates apart at a rift and down at a subduction zone under a mountain range', caption: 'Slides 38–40 — Fig 7-10: (a, b) Convection: water heated from below expands, rises, cools at the top and sinks. (c) Mantle convection does the same, very slowly: plates separate at rifts, and crust sinks (subducts) where plates collide.' }
      ],
      content: (
        <>
          <p>
            <strong>A molten beginning.</strong> Soon after it formed 4.6 billion years ago, Earth was composed entirely of liquid
            rock and metal. Three heat sources melted it and kept it molten: the violent impacts of space debris, the compression of
            the interior by the weight of the material above it, and the energy released by radioactive decay of unstable elements.
          </p>
          <p>
            <strong>Planetary differentiation.</strong> In a liquid planet, dense things sink and light things float, just as a stone
            sinks in water. Most of the iron and other dense elements sank toward the center; less dense minerals formed a mantle
            around it; and the lightest material rose to the top to form a thin crust. This density sorting is called{' '}
            <strong>planetary differentiation</strong>, and it is why every terrestrial planet has a dense iron core. (It was not
            fusion, not magnetism, and not heavy elements arriving first.) Earth’s average density, 5520 kg/m³, is far higher than
            that of surface rocks (about 3000 kg/m³), which is how we know a dense iron core must be hidden inside.
          </p>
          <Table
            headers={['Layer (center outward)', 'State', 'Made of', 'Notes']}
            rows={[
              ['Inner core', 'SOLID', 'Mostly iron', 'Hottest part, but the pressure is so high it squeezes the iron into a solid.'],
              ['Outer core', 'LIQUID', 'Mostly iron', 'Moving molten iron (plus Earth’s rotation) generates the magnetic field.'],
              ['Mantle', 'Solid rock that slowly flows (like Silly Putty)', 'Dense, iron-rich minerals', 'Thickest layer; its slow convection pushes the plates around.'],
              ['Crust', 'Solid', 'Light, low-density rock', 'Thin outer skin we live on; broken into plates.']
            ]}
          />
          <p>
            <strong>How do we know?</strong> Nobody has drilled more than a tiny way into the crust. The layers are revealed by{' '}
            <strong>seismic waves</strong>, vibrations produced by earthquakes that travel through Earth and are recorded by{' '}
            <strong>seismographs</strong> around the world. Seismic waves bend and change speed at the boundaries between layers, and
            some kinds of seismic waves cannot travel through liquid at all. The pattern of where those waves do and do not arrive
            shows that Earth has a small solid inner core inside a liquid outer core.
          </p>
          <p>
            <strong>Convection drives the plates.</strong> The interior is still hot, and that heat leaks upward by{' '}
            <strong>convection</strong>: material heated from below expands, becomes less dense and buoyant, rises and carries its
            heat with it; at the top it gives up its heat, cools, becomes denser and sinks back down. Slow convection currents in the
            mantle push the rigid plates around. New crust forms at oceanic rifts where magma oozes up between separating plates;
            mountains and trenches form where plates collide and crust sinks back into the interior; and some plates just scrape past
            each other.
          </p>
          <Callout kind="warn" title="Watch the “-sphere” and “-core” traps">
            The <strong>mantle</strong> is between the core and the crust (not part of the atmosphere). The{' '}
            <strong>mesosphere</strong> is an atmosphere layer; the <strong>magnetosphere</strong> is the magnetic bubble around
            Earth. And the inner core is solid while the outer core is liquid, not the other way round.
          </Callout>
          <Mnemonic title="Earth’s layers, outside in" means="Crust (thin, light) → mantle (solid but flows like putty) → outer core (LIQUID iron) → inner core (SOLID iron, squeezed by pressure).">
            Earth is built like a horny guy: a crusty outer skin, a thick mantle of slow-moving putty, wet (liquid) in the outer core,
            and rock-hard in the inner core, because the pressure down there is so intense it can’t help staying solid.
          </Mnemonic>
          <Mnemonic title="Differentiation = heavy stuff sinks" means="In the molten young Earth, dense iron sank to form the core and light rock floated up to form the crust.">
            The young molten Earth was a clogged toilet: the heavy iron turds sank straight to the bottom (core) and the light scummy
            froth floated to the top (crust). That’s planetary differentiation.
          </Mnemonic>
          <ExamTip>
            Quiz 6 #15–#18 lived here: why terrestrial planets have iron cores (planetary differentiation), where the mantle is
            (between core and crust), the full structure (solid iron inner core, molten iron outer core, rocky mantle, light crust) and
            what the core is made of (almost pure iron). Expect variants on how we know the outer core is liquid (seismic waves) and
            what drives the plates (mantle convection).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'magnetic-field',
      title: 'Earth’s magnetic field, the magnetosphere, Van Allen belts and auroras',
      subtitle: 'A dynamo in the liquid outer core makes a field that deflects the solar wind; trapped particles and auroras',
      images: [
        { src: IMG + 'ch07_s041_1.jpg', alt: 'Iron filings around a bar magnet beside a drawing of Earth’s magnetic field lines, tilted relative to the rotation axis', caption: 'Slide 41 — Fig 7-11: (a) Iron filings trace a bar magnet’s field. (b) Earth’s rotation plus moving charges in its liquid outer core make an equivalent field, tilted from the rotation axis.' },
        { src: IMG + 'ch07_s044_1.jpg', alt: 'Diagram of the solar wind streaming past Earth’s magnetosphere, with two doughnut-shaped Van Allen belts in red around Earth', caption: 'Slide 44 — Fig 7-12: The magnetosphere carves a cavity in the solar wind; trapped particles form the two doughnut-shaped Van Allen belts (red).' }
      ],
      content: (
        <>
          <p>
            Earth behaves as if it had a giant bar magnet inside, but it doesn’t. Its field comes from a <strong>dynamo</strong>:
            Earth’s <strong>rotation</strong>, combined with <strong>moving electric charges in the liquid iron outer core</strong>,
            creates a magnetic field equivalent to a bar magnet’s (<strong>dynamo theory</strong>). A solid magnet could not work
            anyway: iron loses its magnetism at the high temperatures inside Earth. The field is not perfectly lined up with the
            rotation axis, and it is not constant: it drifts, and over geologic time it has flipped direction many times.
          </p>
          <Callout kind="info" title="A magnetic naming quirk">
            By convention the magnetic pole near Earth’s north rotation pole is called the <strong>north magnetic pole</strong>, even
            though it is actually the <em>south</em> pole of the equivalent magnet (that is why a compass needle’s north end is
            attracted to it: opposites attract). Other planets show similar tilted and flipped fields (Ch 8–9).
          </Callout>
          <p>
            <strong>The magnetosphere.</strong> The Sun constantly blows out a stream of charged particles, the{' '}
            <strong>solar wind</strong>. Earth’s magnetic field surrounds the planet and carves out a cavity in space, the{' '}
            <strong>magnetosphere</strong>, that deflects most of those particles around Earth through a turbulent boundary region.
            This protects the atmosphere and life at the surface from the full blast of the solar wind.
          </p>
          <p>
            <strong>Van Allen radiation belts.</strong> Because Earth’s field is strong, it traps some of the solar-wind particles that
            get through, holding them in two huge, doughnut-shaped rings of charged particles around Earth: the{' '}
            <strong>Van Allen belts</strong>.
          </p>
          <AnchorImage src={IMG + 'ch07_s046_1.jpg'} alt="Satellite view of an auroral oval around the north polar region, colored by intensity" caption="Slide 46 — Fig 7-13a: An auroral oval seen by the Polar spacecraft; blue to red = lowest to highest activity. Auroras occur 100 to 400 km up." />
          <p>
            <strong>Auroras.</strong> When the Sun releases a deluge of charged particles (from a solar flare or coronal mass
            ejection), they can overload the Van Allen belts and cascade down toward Earth, mostly near the magnetic poles. The
            particles slam into atoms in the upper atmosphere (100–400 km up) and make them glow: the{' '}
            <strong>northern lights (aurora borealis)</strong> and <strong>southern lights (aurora australis)</strong>. The common
            green glow is emitted by oxygen atoms. Strong events push auroras to much lower latitudes than usual.
          </p>
          <div className="grid md:grid-cols-2 gap-2">
            <AnchorImage src={IMG + 'ch07_s048_1.jpg'} alt="Aurora seen from the International Space Station over the northern United States and Canada" caption="Slide 48 — Fig 7-13b: Aurora over the north-central U.S. and southern Canada, seen from the ISS." />
            <AnchorImage src={IMG + 'ch07_s049_1.jpg'} alt="Green aurora curtains over Alaska" caption="Slide 49 — Fig 7-13c: Aurora borealis in Alaska, green from oxygen atoms." />
          </div>
          <Table
            headers={['Shield', 'Where', 'Protects us from / does']}
            rows={[
              ['Ozone layer', 'Stratosphere (11–50 km)', 'Absorbs solar ultraviolet (UV) light'],
              ['Ionosphere', 'Above ~80 km', 'Its charged particles reflect radio waves (long-distance radio)'],
              ['Magnetosphere', 'Far out in space around Earth', 'Deflects the solar wind’s charged particles; Van Allen belts trap some of them']
            ]}
          />
          <Mnemonic title="Earth wears protection" means="Magnetosphere deflects the solar wind; Van Allen belts trap leaked particles; overflow near the poles → auroras. Ozone blocks UV.">
            The magnetosphere is Earth’s giant condom against the Sun’s solar wind. The Van Allen belts are the two doughnut-shaped
            reservoir tips that catch whatever gets through. When the Sun blows an extra-huge load (a coronal mass ejection), the
            tips overflow near the poles and the sky lights up green: auroras. Ozone is the sunscreen for UV.
          </Mnemonic>
          <ExamTip>
            Quiz 6 #19 asked what the magnetic field is related to (Earth’s rotation; it is not constant, not aligned with the
            geographic poles, and not unique), and #20 defined the magnetosphere (the region beyond the atmosphere where the field
            protects us from the solar wind). Expect new questions on the Van Allen belts (trapped charged particles), the source of
            the field (liquid iron outer core + rotation) and what causes auroras.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'moon-surface',
      title: 'The Moon’s face: craters, maria and highlands',
      subtitle: 'Impact craters and how they form, dark young lava-filled maria vs bright old cratered highlands, and the very different far side',
      images: [
        { src: IMG + 'ch07_s050_1.jpg', alt: 'Table of the Moon’s vital statistics beside a photo of the Moon showing near side and far side halves', caption: 'Slide 50 — Fig 7-14: The Moon’s vital statistics: 3476 km across (0.27 Earth), 0.012 Earth masses, density 3340 kg/m³, 384,400 km away, gravity 0.17 of Earth’s.' },
        { src: IMG + 'ch07_s063_1.jpg', alt: 'Photo of dark, smooth Mare Imbrium ringed by light, rugged, cratered highlands and mountains', caption: 'Slide 63 — Fig 7-19: Mare Imbrium, the largest of the 14 dark plains on the near side, ringed by bright, cratered highlands.' }
      ],
      content: (
        <>
          <p>
            The Moon is one of seven large satellites in the solar system: 3476 km across (about a quarter of Earth’s diameter, a bit
            less than New York to San Francisco), with 1.2% of Earth’s mass and an average density of 3340 kg/m³, much lower than
            Earth’s 5520 (it has only a small iron core). Its surface gravity is about one-sixth of Earth’s. It averages 384,400 km
            away. It is darker than it looks: its albedo is only 0.12, about the reflectivity of worn asphalt. The side always facing
            us is the <strong>near side</strong>; the side we never see from Earth is the <strong>far side</strong> (it is not
            permanently dark; it gets sunlight during new Moon).
          </p>
          <p>
            <strong>Craters.</strong> Some 30,000 craters from 1 km to more than 100 km across are visible through Earth-based
            telescopes. Nearly all lunar craters are the result of <strong>impacts</strong> of meteoritic material (not volcanoes),
            and nearly all are circular. An incoming meteoroid hits at such high speed that it is pulverized and the surface explodes
            outward and downward. The ground then rebounds, often creating a <strong>central peak</strong> and causing the crater
            walls to slump into terraces. Pulverized rock thrown out of the crater blankets the surroundings (the{' '}
            <strong>ejecta blanket</strong>), and chunks of debris make smaller <strong>secondary craters</strong>.
          </p>
          <AnchorImage src={IMG + 'ch07_s057_1.jpg'} alt="Photo of crater Aristillus with central peaks, terraced walls and ejecta, plus three drawings of crater formation" caption="Slide 57 — Fig 7-15: Crater Aristillus: central peaks, collapsed terraced walls, ejecta blanket and secondary craters. Drawings: meteoroid → explosion outward and downward → rebound with central peak." />
          <p>
            Because each impact is really an explosion, even a very low-angle hit makes a round crater; only the ejecta pattern
            reveals the direction. With no atmosphere to burn up small particles, even dust-sized grains hit the surface, leaving
            microscopic “zap pits” on Moon rocks. And craters are still forming: a new 12 m crater appeared between October 2012 and
            October 2013. Radio images can even tell crater ages apart: young craters are smooth and look bright, while older ones
            have been roughened by the solar wind and cosmic rays.
          </p>
          <div className="grid md:grid-cols-2 gap-2">
            <AnchorImage src={IMG + 'ch07_s060_1.jpg'} alt="Circular crater in Mare Nubium with ejecta missing on one side" caption="Slide 60 — Fig 7-16: A very low-angle impact in Mare Nubium. The crater is still circular; the missing ejecta shows where the impactor came from." />
            <AnchorImage src={IMG + 'ch07_s061_1.jpg'} alt="Microscope photo of a tiny pit on a lunar rock" caption="Slide 61 — Fig 7-17: A zap pit, a microcrater less than 1 mm across on a Moon rock." />
            <AnchorImage src={IMG + 'ch07_s062_1.jpg'} alt="Radio image of part of the Moon in which some craters appear bright" caption="Slide 62 — Fig 7-18: In radio images, younger (smoother) craters look brighter." />
            <AnchorImage src={IMG + 'ch07_s099_1.jpg'} alt="Before and after orbital images showing a new small crater with a bright ejecta pattern" caption="Slide 99 — Fig 7-36: A new 12 m crater that formed between Oct 2012 and Oct 2013, with a wide ejecta blanket." />
          </div>
          <p>
            <strong>Maria vs highlands.</strong> The large, dark gray plains you can see with the naked eye are <strong>maria</strong>{' '}
            (singular <strong>mare</strong>, Latin for “sea”; early observers thought they were seas). They are huge impact basins
            that were later flooded with dark lava (mare basalt), perhaps during the Late Heavy Bombardment. Up close they still
            contain small craters, lunar domes and winding channels called rilles. The maria cover only 17% of the Moon. The other
            83% is <strong>highlands</strong>: light gray, heavily cratered, mountainous terrain covered with a bright rock called
            anorthosite. Lunar mountains were not built by plate tectonics as Earth’s were; they are mostly the rims and debris of
            giant impacts, and some features up to 2 km high may be shield volcanoes.
          </p>
          <Table
            headers={['', 'Maria (seas)', 'Highlands']}
            rows={[
              ['Look', 'Dark gray, smooth, flat, low-lying', 'Light gray, rugged, mountainous'],
              ['Craters', 'Relatively few', 'Heavily cratered (saturated)'],
              ['Rock', 'Dark mare basalt (solidified lava)', 'Bright anorthosite (original crust)'],
              ['Age of rocks', 'Younger: 3.1–3.8 billion years', 'Older: 4.0–4.3 billion years'],
              ['Share of surface', '17%', '83%'],
              ['Where', 'Mostly on the near side (14 large maria)', 'Everywhere; the far side is almost entirely highlands']
            ]}
          />
          <AnchorImage src={IMG + 'ch07_s067_1.jpg'} alt="Image of the far side of the Moon: bright, heavily cratered highlands with almost no dark maria" caption="Slide 67 — Fig 7-22: The far side has only a few small maria; it is almost entirely highlands." />
          <Callout kind="warn" title="Fewer craters = younger surface">
            Craters pile up over time, so a heavily cratered surface is old and a smooth one is young. The maria have fewer craters
            because their lava flooded in <em>after</em> most of the heavy bombardment, wiping out the earlier craters. That is why
            the dark maria are younger than the bright highlands, even though both are billions of years old.
          </Callout>
          <Mnemonic title="Maria vs highlands" means="Maria: dark, smooth, younger (3.1–3.8 billion yr), lava-filled basins, mostly on the near side (17%). Highlands: bright, cratered, older (4.0–4.3 billion yr) anorthosite, 83%, almost all of the far side.">
            The Moon has been mooning us forever: the side facing Earth shows its dark, smooth cheeks (the maria, younger lava
            fillings), while the pale, zit-covered old skin (the highlands, heavily cratered and older) covers everything else,
            especially the far side it never turns toward us.
          </Mnemonic>
          <ExamTip>
            No past quiz question covered the Moon, so the final is likely to use test-bank items like: what the maria are (younger,
            dark, lava-filled basins, mostly on the near side), how the highlands differ (older, lighter, heavily cratered), what made
            the craters (impacts, not volcanoes), and why the far side looks different (few maria).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'lunar-lava-tectonics',
      title: 'Lava and stress on the Moon: rilles, domes, scarps, graben and wrinkle ridges',
      subtitle: 'Volcanic features of the maria and the cracks, cliffs and ridges made as the Moon’s crust was stretched, squeezed and shrank',
      images: [
        { src: IMG + 'ch07_s064_1.jpg', alt: 'Four images: a meandering rille in Posidonius crater, a Hawaiian lava tube, Hadley Rille, and astronaut David Scott beside Hadley Rille', caption: 'Slide 64 — Fig 7-20: Rilles. (a) Posidonius crater, (b) a drained lava tube in Hawaii for comparison, (c) Hadley Rille near the Apollo 15 site, (d) astronaut David Scott at Hadley Rille.' },
        { src: IMG + 'ch07_s070_1.jpg', alt: 'Three views of Oceanus Procellarum: visible image, elevation map, and gravity map with rift valleys outlined', caption: 'Slide 70 — Fig 7-24: The Ocean of Storms: dark basalt, low-lying, and (from GRAIL gravity data) fed by rift valleys through which lava flowed.' }
      ],
      content: (
        <>
          <p>
            The maria are frozen lava lakes, and they carry many signs of how that lava flowed. <strong>Rilles</strong> are long,
            winding (or sometimes straight) valleys. The meandering ones are channels cut by flowing lava or collapsed{' '}
            <strong>lava tubes</strong>: tunnels that form when the surface of a lava flow crusts over, the molten lava inside drains
            out, and the empty tube’s roof later caves in (Hawaii has the same structures). Hadley Rille, visited by Apollo 15, is a
            famous example. Orbiters have imaged lava-tube openings in the Marius Hills and natural bridges over collapsed tubes.
          </p>
          <AnchorImage src={IMG + 'ch07_s066_1.jpg'} alt="Two orbital images: a dark pit that is a lava tube outlet in the Marius Hills, and a natural bridge near King Crater" caption="Slide 66 — Fig 7-21: (a) A lava-tube opening in the Marius Hills (Lunar Reconnaissance Orbiter). (b) A natural bridge near King Crater; sunlight from the lower right shows through to the upper left pit." />
          <p>
            <strong>Lunar domes</strong> are small, gentle swellings on the maria built by slowly emerging lava flows. The{' '}
            <strong>Ocean of Storms</strong> (Oceanus Procellarum), the largest dark region on the near side, is relatively
            crater-free, covered with basalt, and lower than the rest of the surface. Gravity measurements by the GRAIL spacecraft
            (different minerals pull with slightly different gravity) revealed buried rift valleys through which lava flowed up to
            fill it. Such dense buried concentrations of mass that tug on orbiting spacecraft are called{' '}
            <strong>mascons</strong> (mass concentrations). The deck also stresses that lava has flowed on the Moon relatively
            recently, even though the surface has changed very little over the past 3 billion years.
          </p>
          <AnchorImage src={IMG + 'ch07_s068_1.jpg'} alt="Three images: a low lunar dome, a map of lunar dome locations, and a close-up of a dome with boulders" caption="Slide 68 — Fig 7-23: Lunar domes made by slowly emerging lava, a map of where they occur, and a close-up showing boulders on a dome." />
          <p>
            <strong>Stretching, squeezing and shrinking.</strong> The Moon has no plate tectonics, but its crust has still been
            stressed:
          </p>
          <Table
            headers={['Feature', 'What it looks like', 'What made it']}
            rows={[
              ['Rille', 'Long winding (or straight) valley', 'Flowing lava channels and collapsed lava tubes'],
              ['Lunar dome', 'Low, rounded hill on a mare', 'Slowly emerging lava'],
              ['Scarp', 'Long line of cliffs', 'The Moon’s interior shrank (cooled), and the surface settled unevenly'],
              ['Graben', 'Long, flat-floored trough', 'Land pulled apart (stretched) so a block dropped down between two cracks'],
              ['Wrinkle ridge', 'Low, snaking ridges on the maria', 'Mare lava squeezed and buckled as it cooled and settled']
            ]}
          />
          <div className="grid md:grid-cols-3 gap-2">
            <AnchorImage src={IMG + 'ch07_s081_1.jpg'} alt="Orbital image of a long cliff (scarp) on the Moon" caption="Slide 81 — Fig 7-31a: A scarp, formed as the shrinking interior let the surface settle." />
            <AnchorImage src={IMG + 'ch07_s089_1.jpg'} alt="Diagram of a graben plus a photo of the long trough Rima Ariadaeus" caption="Slide 89 — Fig 7-32: Graben form when land is pulled apart; Rima Ariadaeus in Mare Vaporum." />
            <AnchorImage src={IMG + 'ch07_s091_1.jpg'} alt="Apollo 15 orbital image of Mare Imbrium showing wrinkle ridges and rilles" caption="Slide 91 — Fig 7-33: Wrinkle ridges (bottom) and rilles (right) in Mare Imbrium, from Apollo 15." />
          </div>
          <Callout kind="warn" title="Rilles are not riverbeds">
            Rilles look like dry rivers, but the Moon never had liquid water flowing on its surface. They are lava features. Likewise,
            lunar mountains and cliffs are not from plate tectonics; they come from impacts, lava and the cooling, shrinking interior.
          </Callout>
          <Mnemonic title="Scarps shrink, graben gape, ridges wrinkle" means="Scarps: interior shrank. Graben: crust pulled apart. Wrinkle ridges: mare lava compressed. Rilles: lava channels/collapsed tubes.">
            As the Moon got old and cold it shriveled up like a guy jumping into a cold pool: the skin sagged into cliffs (scarps).
            Where the crust got stretched too far it gaped open (graben); where the lava got squeezed it wrinkled (wrinkle ridges);
            and the lava that once gushed out carved snaking rilles.
          </Mnemonic>
          <ExamTip>
            This block had no past quiz questions. Likely tests: what rilles are (lava channels or collapsed lava tubes, not water),
            what made scarps (the shrinking interior), and that graben come from stretching. These details are lower priority than
            maria vs highlands, but they are fair game on a cumulative final.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'moon-rocks-interior',
      title: 'Moon rocks, regolith, Apollo and the Moon’s interior',
      subtitle: 'Mare basalt, anorthosite and impact breccias; regolith; a near-vacuum atmosphere; water ice at the poles; crust, mantle and a small core',
      images: [
        { src: IMG + 'ch07_s074_1.jpg', alt: 'Two photos: powdery gray lunar soil with small rocks, and an astronaut bootprint pressed sharply into it', caption: 'Slide 74 — Fig 7-26: The regolith: powdered and broken rock made by billions of years of impacts. It holds a bootprint like wet sand (Apollo 11).' },
        { src: IMG + 'ch07_s083_1.jpg', alt: 'Cutaway of the Moon showing mantle, partial melt zone, fluid outer core and solid inner core, with radio images of the polar regions above and below', caption: 'Slide 83 — Fig 7-31b: The Moon’s interior (crust, mantle, small core ~330 km in radius) from Apollo seismometers and Lunar Prospector; insets show permanently shadowed polar regions that contain water ice.' }
      ],
      content: (
        <>
          <p>
            <strong>Apollo.</strong> Six Apollo missions landed astronauts on the Moon between 1969 and 1972 and brought back rocks,
            set up seismometers (to record moonquakes), and left laser retroreflectors that are still used to measure the Earth–Moon
            distance. Apollo 11 landed in the Sea of Tranquility (Armstrong and Aldrin). Apollo 17, the last mission, landed in the
            rugged Taurus-Littrow valley. The Lunar Reconnaissance Orbiter (LRO) has since photographed the landing sites, hardware
            and all.
          </p>
          <div className="grid md:grid-cols-3 gap-2">
            <AnchorImage src={IMG + 'ch07_s079_1.jpg'} alt="Buzz Aldrin beside the seismic experiment at the Apollo 11 site, and an LRO image of the site" caption="Slide 79 — Fig 7-30: Apollo 11 in the Sea of Tranquility: seismometer and laser retroreflector (LRRR), and the site from LRO." />
            <AnchorImage src={IMG + 'ch07_s072_1.jpg'} alt="Astronaut Harrison Schmitt next to a huge split boulder in the Taurus-Littrow valley" caption="Slide 72 — Fig 7-25a: Apollo 17’s Harrison Schmitt beside a huge boulder that slid down a mountain." />
            <AnchorImage src={IMG + 'ch07_s073_1.jpg'} alt="LRO image of the Apollo 17 landing site with the descent stage and experiment package labeled" caption="Slide 73 — Fig 7-25b: The Apollo 17 landing site imaged by LRO; ALSEP = surface experiments package." />
          </div>
          <p>
            <strong>Regolith.</strong> The Moon has no wind or water, so its only real “weathering” is impacts. Billions of years of
            bombardment by space debris, large and microscopic, pulverized the surface into a layer of powdered rock and small rock
            fragments called <strong>regolith</strong>. It sticks together like wet sand, which is why Apollo bootprints are so crisp.
          </p>
          <Table
            headers={['Lunar rock', 'What it is', 'Where / age', 'Clue it gives']}
            rows={[
              ['Mare basalt', 'Dark solidified lava, often full of gas-bubble holes', 'Maria; 3.1–3.8 billion years old', 'Lava erupted onto the airless surface; dissolved gas bubbled out as the pressure dropped'],
              ['Anorthosite', 'Light-colored (white to gray) rock; original crust', 'Highlands; 4.0–4.3 billion years old', 'Floated to the top of a molten early Moon as low-density “magma ocean” scum'],
              ['Impact breccia', 'Shattered rock fragments fused together', 'Everywhere impacts occurred', 'Formed under the high temperature and pressure right after an impact']
            ]}
          />
          <div className="grid md:grid-cols-3 gap-2">
            <AnchorImage src={IMG + 'ch07_s076_1.jpg'} alt="Dark basalt rock with many small gas-bubble holes" caption="Slide 76 — Fig 7-27: Mare basalt (Apollo 15, 1.53 kg). Holes cover a third of it: frozen gas bubbles." />
            <AnchorImage src={IMG + 'ch07_s077_1.jpg'} alt="Medium gray anorthosite rock sample" caption="Slide 77 — Fig 7-28: Anorthosite (Apollo 16), the ancient original crust of the highlands." />
            <AnchorImage src={IMG + 'ch07_s078_1.jpg'} alt="Rock made of angular fragments cemented together" caption="Slide 78 — Fig 7-29: Impact breccia: shattered debris fused by an impact." />
          </div>
          <p>
            Many lunar rocks are solidified lava made of minerals also found on Earth. Lunar rocks contain only traces of water and
            are <strong>depleted in volatile elements</strong> (substances that evaporate easily), a clue that the Moon’s material
            was once very hot (see the giant-impact block below). When powdered into regolith, highland anorthosite is brighter than
            powdered mare basalt, which is why the highlands look light and the maria dark. The Moon was molten early on: its
            anorthosite crust solidified from low-density magma that floated to the top, and the mare basins were filled later by
            lava from the interior. The surface has changed very little in the past 3 billion years.
          </p>
          <p>
            <strong>Inside the Moon.</strong> Apollo seismometers and the Lunar Prospector orbiter show that the Moon, like Earth, has
            a crust, a mantle and a core, but in very different proportions. The crust and solid upper mantle extend about 800 km
            down to a non-rigid inner mantle, and the core is small, only about 330 km in radius. The near-side crust averages 34–43
            km thick, while the far-side crust is about <strong>15 km thicker</strong>, which helps explain why lava reached the
            surface to make maria mostly on the near side. The near side also hosts the <strong>KREEP</strong> terrane, rich in
            potassium (K), rare-earth elements (REE) and phosphorus (P). The Clementine spacecraft found a huge basin near the far
            side’s south pole where an impact apparently stripped the crust away.
          </p>
          <AnchorImage src={IMG + 'ch07_s086_1.jpg'} alt="Two color-coded maps of lunar crustal thickness: thinner crust on the near side around the Procellarum KREEP terrane, thicker crust on the far side, with a thin-crust basin near the far side south pole" caption="Slide 86 — Fig 7-31c: Crustal thickness: thinner on the near side (Procellarum KREEP terrane), thicker on the far side, with the giant south-polar impact basin (bottom right)." />
          <p>
            <strong>Water ice and a near-vacuum atmosphere.</strong> Ice exists just below the surface in many places, especially in
            craters near the poles where the Sun never shines; it was confirmed by LCROSS, India’s Chandrayaan-1 and Lunar
            Prospector. The Moon’s “atmosphere” of helium, argon, sodium and potassium is so thin it counts as an excellent vacuum.
            With only about one-sixth of Earth’s gravity (escape speed 2.4 km/s vs Earth’s 11.2), the Moon cannot hold onto gas; its
            trace atmosphere survives only because sunlight keeps releasing new atoms from the rocks. With no air to hold heat, the
            surface swings from about 403 K (130°C) in the day to 93 K (−180°C) at night.
          </p>
          <Mnemonic title="Moon rock trio" means="Anorthosite = bright, old highland crust (4.0–4.3 billion yr); mare basalt = dark, bubbly, younger lava (3.1–3.8 billion yr); breccia = impact-welded fragments.">
            Anorthosite is the Moon’s pale, ancient butt-skin (highlands, oldest). Basalt is the dark, bubbly lava it leaked later (the
            maria), full of holes like it farted while it cooled. Breccia is what you get when an impact smashes everything together
            into one big welded mess.
          </Mnemonic>
          <ExamTip>
            Nothing on Quiz 6 came from here, so expect fresh items: what regolith is (rock pulverized by impacts), which rock covers
            the highlands (anorthosite) vs the maria (basalt) and which is older, why the Moon has almost no atmosphere (weak gravity),
            where the Moon’s water ice is (permanently shadowed polar craters), and that the far-side crust is thicker.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'moon-origin',
      title: 'Where the Moon came from: the giant impact',
      subtitle: 'Capture, fission, cocreation and the favored collision-ejection (giant impact) theory with Theia; what the impact explains',
      images: [
        { src: IMG + 'ch07_s095_1.jpg', alt: 'Six frames of a computer simulation: a large body strikes the young Earth, material splashes out, and a ring of debris forms around Earth', caption: 'Slide 95 — Fig 7-34: Simulation of the giant impact: impact, splash, and a ring of debris that will quickly coalesce into the Moon. Most of the ejected iron falls back onto Earth.' },
        { src: IMG + 'ch07_s097_1.jpg', alt: 'Diagram of Theia striking Earth and Earth’s rotation axis tipped to 23.5 degrees', caption: 'Slide 97 — Fig 7-35: The same collision could have knocked Earth’s axis over to its 23½° tilt, giving us seasons.' }
      ],
      content: (
        <>
          <p>
            Astronomers have proposed several ways to get a Moon. Each makes predictions that can be checked against Moon rocks, the
            Moon’s density and the Earth–Moon orbit.
          </p>
          <Table
            headers={['Theory', 'Idea', 'Problem / status']}
            rows={[
              ['Capture theory', 'The Moon formed elsewhere in the solar system and was later drawn into orbit by Earth’s gravity', 'Capturing a large body into a near-circular orbit is extremely unlikely, and Moon rocks are chemically very similar to Earth’s mantle'],
              ['Fission theory', 'A rapidly spinning young Earth flung off a blob that became the Moon', 'Earth could not have spun fast enough'],
              ['Cocreation theory', 'Earth and Moon formed side by side from the same debris at the same time', 'Then they should have similar iron content, but the Moon has a tiny core and much lower density (3340 vs 5520 kg/m³)'],
              ['Collision-ejection (giant impact) theory — FAVORED', 'When Earth was 80–90% formed, a Mars-sized planetesimal, Theia, struck it at an angle; ejected debris formed a ring that coalesced into the Moon', 'Best-developed theory (first proposed in 1975); explains the small iron core, the Earth-like rock and the lack of volatiles'],
              ['Variants', 'Theia formed nearby from Earth-like debris; or several smaller impacts splashed out debris that made small moons which merged; or two early moons spiraled together (making the near-side maria)', 'Still being tested']
            ]}
          />
          <p>
            <strong>What the giant impact explains.</strong> In the computer simulations, the impact blasts out both mantle and core
            material, but most of the dense iron falls back onto Earth, while lighter rocky material forms a ring of debris that
            quickly clumps into the Moon. That neatly explains why the Moon is made of Earth-like rock but has only a small iron
            core and a low average density. The enormous heat of the impact drove off volatile elements, which is why Moon rocks
            are depleted in them. The newborn Moon orbited roughly 10 times closer to Earth than it does today and has been
            spiraling outward ever since (see the next block). The collision may also have knocked Earth’s rotation axis over to its
            23½° tilt, which is what gives us seasons.
          </p>
          <Callout kind="tip" title="One line to remember">
            Collision-ejection (giant impact): Mars-sized Theia hit the young Earth (80–90% formed) at an angle; the iron fell back;
            the rocky splash made a ring; the ring made the Moon.
          </Callout>
          <Mnemonic title="How the Moon was conceived" means="Not capture, not fission, not cocreation: the favored theory is collision-ejection, a Mars-sized Theia hitting the young Earth; the Moon formed from the splatter (iron fell back to Earth).">
            The Moon wasn’t picked up at a bar (capture), wasn’t squeezed out of Earth’s own body (fission), and isn’t Earth’s twin from
            the same womb (cocreation). Earth got rammed at an angle by Theia, a Mars-sized side piece; the heavy iron dribbled back
            onto Earth and the rocky splatter pulled itself together into the Moon. The bump also knocked Earth crooked (23½°), so
            thank Theia for summer.
          </Mnemonic>
          <ExamTip>
            The giant-impact origin is a standard test-bank question even though Quiz 6 never asked it. Know the name
            (collision-ejection / giant impact), the impactor (Theia, about Mars-sized), when (Earth 80–90% formed), and the evidence
            (small iron core and low density, Earth-like rock, depleted volatiles). Be able to reject capture, fission and
            cocreation.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'tides-synchronous',
      title: 'Tides, synchronous rotation and the receding Moon',
      subtitle: 'Why there are two tidal bulges, spring vs neap tides, why we always see the same face, lunar laser ranging, and the Moon slowly moving away',
      images: [
        { src: IMG + 'ch07_s101_1.jpg', alt: 'Diagram of tidal forces on Earth from the Moon, with arrows showing stretching toward and away from the Moon, and Earth’s oceans bulging on both sides', caption: 'Slide 101 — Fig GD7-1: Tidal forces. (a) The tidal force at each point is the difference between the Moon’s gravity there and the “outward” effect of orbiting the barycenter. (b) Result: two bulges, one toward and one away from the Moon.' },
        { src: IMG + 'ch07_s100_1.jpg', alt: 'Diagram of the Moon at several points in its orbit around Earth, always with the same side facing Earth', caption: 'Slide 100 — Fig 7-37: Synchronous rotation: to keep the same side facing Earth, the Moon rotates once on its axis for every orbit.' }
      ],
      content: (
        <>
          <p>
            <strong>Why two bulges?</strong> The Moon’s gravity weakens with distance, so it pulls hardest on the side of Earth
            facing it, less on Earth’s center, and least on the far side. That <em>difference</em> in pull is the{' '}
            <strong>tidal force</strong>: it stretches Earth along the Earth–Moon line. (The slides describe it as the difference at
            each point between the Moon’s gravitational force and the “outward” force from Earth and Moon orbiting their common center
            of mass, the barycenter.) The oceans slide into two bulges: one facing the Moon and one on the opposite side. As Earth
            rotates once a day it carries each coastline through both bulges, so most places get <strong>two high tides and two low
            tides a day</strong>. Because Earth spins so quickly, friction drags the near-side bulge slightly ahead of the Moon, by
            about 10°.
          </p>
          <p>
            <strong>Spring and neap tides.</strong> The Sun raises tides too, with the same shape but a weaker effect (less than half
            the Moon’s, because the Sun is so far away). When the Sun, Earth and Moon line up (Sun and Moon on the same side at new
            Moon, or on opposite sides at full Moon), the two sets of bulges add up to the greatest tidal range:{' '}
            <strong>spring tides</strong> (nothing to do with the season). When the Sun and Moon form a right angle as seen from Earth
            (first and third quarter Moon), their bulges partly cancel, giving the smallest range: <strong>neap tides</strong>.
          </p>
          <Figure caption="Spring tides: Sun, Earth and Moon aligned (new or full Moon). Neap tides: Sun and Moon at right angles (quarter Moons).">
            <SpringNeap />
          </Figure>
          <AnchorImage src={IMG + 'ch07_s103_1.jpg'} alt="Two diagrams of Earth with ocean bulges: aligned Sun and Moon giving large bulges (spring tides) and a right-angle arrangement giving small bulges (neap tides)" caption="Slide 103 — Fig GD7-2: (a) Spring tides when Sun, Earth and Moon are aligned. (b) Neap tides at a right angle. The high tide leads the Moon by about 10° because Earth rotates." />
          <p>
            <strong>Synchronous rotation.</strong> We always see the same face of the Moon. That does not mean the Moon doesn’t spin:
            it rotates on its axis exactly once for each trip around Earth (about 27.3 days relative to the stars), so the same
            hemisphere always faces us. This <strong>synchronous rotation</strong> was produced by tides: Earth raised bulges on the
            young Moon, and Earth’s gravity tugging on those bulges slowed the Moon’s spin until it was locked to its orbit.
          </p>
          <p>
            <strong>The Moon is moving away.</strong> The same tidal interaction is still at work on Earth. Earth’s bulge, dragged
            ahead of the Moon, pulls the Moon forward in its orbit, so it slowly spirals outward, while the Moon’s pull on that bulge
            acts as a brake on Earth’s spin. Result: the Moon is receding from Earth (by a few centimeters per year, about 3.8 cm/yr,
            the figure test banks use) and <strong>Earth’s rotation is slowing</strong>, so days are gradually getting longer.
          </p>
          <AnchorImage src={IMG + 'ch07_s105_1.jpg'} alt="Green laser beams fired into the night sky from telescopes at an observatory in France" caption="Slide 105 — Fig 7-38: Lunar ranging. Lasers fired at the retroreflectors left by Apollo astronauts bounce back; the round-trip time gives the Moon’s distance to within a few millimeters." />
          <p>
            <strong>Lunar ranging.</strong> How do we know it’s moving away? Observatories (such as the Observatoire de la Côte
            d’Azur in France) fire laser pulses at the Laser Ranging RetroReflectors (LRRR) that Apollo astronauts left on the Moon.
            Timing how long the light takes to go there and back (distance = speed of light × time ÷ 2) gives the Earth–Moon
            distance to within a few millimeters, precise enough to watch the Moon creep away year after year.
          </p>
          <Callout kind="warn" title="Classic tide and rotation traps">
            “The Moon doesn’t rotate” is wrong: it rotates once per orbit. The “far side” is not the “dark side”: it gets as much
            sunlight as the near side. Spring tides happen every new and full Moon, all year round. And the Moon is moving AWAY, not
            closer.
          </Callout>
          <Mnemonic title="Spring vs neap" means="Spring tides: Sun, Earth, Moon in a straight line (new or full Moon) → biggest tides. Neap tides: right angle (quarter Moons) → smallest tides.">
            Spring tides are a threesome all lined up in a row (new or full Moon) and everybody gets soaked. Neap tides are the
            awkward 90° position (quarter Moon): somebody’s off to the side and barely anyone gets wet.
          </Mnemonic>
          <Mnemonic title="The shy, departing Moon" means="Synchronous rotation: one rotation per orbit, so the same face always points at Earth (tidal locking). The Moon recedes a few cm per year and Earth’s spin slows.">
            The Moon is shy: it spins exactly once per orbit so it never shows Earth its backside (the far side). But it’s slowly
            pulling out, a few centimeters a year, and Earth is getting sluggish in bed: its spin keeps slowing and the days keep
            getting longer.
          </Mnemonic>
          <ExamTip>
            Quiz 6 skipped tides, but the test bank loves them: why there are two high tides a day (two bulges: toward and away from
            the Moon), when spring vs neap tides occur, why we always see the same side (synchronous rotation, one rotation per
            orbit, caused by tides), and the receding Moon (a few cm per year; Earth’s rotation slowing), measured by lunar laser
            ranging.
          </ExamTip>
        </>
      )
    }
  ],
  keyReview: {
    highYield: [
      <>Earth is the only solar-system world with <strong>liquid water on its surface</strong> (about three-quarters of it is ocean).</>,
      <>Air ≈ <strong>78% nitrogen, 21% oxygen</strong> (4 : 1). This is Earth’s <strong>third</strong> atmosphere: 1st H + He (light gases <strong>escaped</strong>), 2nd CO₂ + H₂O + some N₂ from <strong>volcanoes</strong>, 3rd N₂ + O₂ (oceans absorbed CO₂; <strong>plants made the oxygen</strong>, accumulating ~2 billion years ago).</>,
      <>Layers from the ground up: <strong>troposphere</strong> (all weather) → <strong>stratosphere</strong> (ozone layer; absorbs UV, warms with height) → <strong>mesosphere</strong> (coldest) → <strong>ionosphere/thermosphere</strong> (ionized; reflects radio; auroras).</>,
      <><strong>Ozone</strong> in the stratosphere shields us from solar <strong>UV</strong>; <strong>ozone holes</strong> are thinned ozone over the poles (CFCs). The <strong>greenhouse effect</strong>: CO₂ and water vapor absorb the <strong>infrared</strong> radiated by the warm surface.</>,
      <><strong>Pressure = force ÷ area.</strong></>,
      <><strong>Plate tectonics</strong>: 7 major plates driven by <strong>mantle convection</strong>. Divergent (Red Sea, Mid-Atlantic Ridge, seafloor spreading), convergent (Himalayas, subduction), transform (San Andreas). <strong>Pangaea</strong> was the most recent supercontinent.</>,
      <>Earth has only ~190 known impact craters because <strong>plate tectonics and erosion erase them</strong>.</>,
      <><strong>Planetary differentiation</strong> (molten Earth; dense iron sank) gave Earth a <strong>solid iron inner core, liquid iron outer core, rocky mantle, thin light crust</strong>, revealed by <strong>seismic waves</strong>.</>,
      <>The magnetic field comes from a <strong>dynamo</strong>: Earth’s rotation + moving charges in the <strong>liquid iron outer core</strong>. The <strong>magnetosphere</strong> deflects the solar wind; the <strong>Van Allen belts</strong> are two doughnuts of trapped charged particles; overflow near the poles makes <strong>auroras</strong> (green = oxygen).</>,
      <>Nearly all lunar craters come from <strong>impacts</strong>. <strong>Maria</strong> = dark, smooth, <strong>younger</strong> (3.1–3.8 billion yr) lava-flooded basins, 17% of the surface, mostly on the <strong>near side</strong>. <strong>Highlands</strong> = bright anorthosite, <strong>older</strong> (4.0–4.3 billion yr), heavily cratered, 83%.</>,
      <>The far side has few maria (its crust is ~15 km thicker). The Moon has a small core (~330 km radius), density 3340 kg/m³, gravity 1/6 of Earth’s, virtually <strong>no atmosphere</strong>, regolith from impacts, and <strong>water ice</strong> in shadowed polar craters.</>,
      <>Moon origin: <strong>collision-ejection (giant impact)</strong>: Mars-sized <strong>Theia</strong> struck Earth when it was 80–90% formed; iron fell back, rocky debris ring → Moon. It may have tilted Earth to 23½°.</>,
      <><strong>Tides</strong>: the Moon’s differential gravity makes <strong>two bulges</strong> (toward and away from the Moon) → two high tides a day. <strong>Spring tides</strong> when Sun–Earth–Moon are aligned (new/full Moon); <strong>neap tides</strong> at right angles (quarter Moons).</>,
      <><strong>Synchronous rotation</strong>: the Moon rotates once per orbit, so the same side always faces Earth (tidal locking). The Moon is <strong>receding a few cm per year</strong> and <strong>Earth’s rotation is slowing</strong>; lunar laser ranging measures the distance to millimeters.</>
    ],
    vocab: [
      { term: 'Troposphere', def: 'Lowest atmospheric layer (0–11 km); all weather; temperature falls with height.', tag: 'atmosphere', tagColor: 'sky' },
      { term: 'Stratosphere', def: '11–50 km; contains the ozone layer; temperature rises with height.', tag: 'atmosphere', tagColor: 'sky' },
      { term: 'Mesosphere', def: '50–80 km; temperature falls to ~200 K, the coldest point.', tag: 'atmosphere', tagColor: 'sky' },
      { term: 'Ionosphere (thermosphere)', def: 'Above ~80 km; solar UV ionizes atoms; reflects radio waves.', tag: 'atmosphere', tagColor: 'sky' },
      { term: 'Ozone layer', def: 'O₃ in the stratosphere that absorbs solar ultraviolet radiation.', tag: 'atmosphere', tagColor: 'sky' },
      { term: 'Greenhouse effect', def: 'Warming because CO₂ and water vapor absorb the infrared radiated by Earth’s surface.' },
      { term: 'Plate tectonics', def: 'Movement of Earth’s rigid crustal plates, driven by mantle convection.', tag: 'geology', tagColor: 'amber' },
      { term: 'Continental drift / Pangaea', def: 'The idea that continents move; Pangaea was the most recent supercontinent (split into Laurasia and Gondwana).', tag: 'geology', tagColor: 'amber' },
      { term: 'Seafloor spreading', def: 'Molten rock welling up along ocean-floor rifts (e.g. the Mid-Atlantic Ridge), making new crust.', tag: 'geology', tagColor: 'amber' },
      { term: 'Convection', def: 'Heat transport by rising hot (less dense) material and sinking cool (denser) material.' },
      { term: 'Crust / mantle / core', def: 'Thin light outer rock / thick iron-rich rock that slowly flows / iron center (liquid outer core, solid inner core).', tag: 'interior', tagColor: 'red' },
      { term: 'Planetary differentiation', def: 'Sorting by density in a molten planet: iron sinks to the core, light rock rises to the crust.', tag: 'interior', tagColor: 'red' },
      { term: 'Seismic waves / seismograph', def: 'Vibrations from earthquakes that reveal Earth’s interior / the instrument that records them.', tag: 'interior', tagColor: 'red' },
      { term: 'Dynamo theory', def: 'Planetary magnetic fields come from rotation plus moving electric charges in a liquid conducting layer (Earth’s outer core).' },
      { term: 'Magnetosphere', def: 'The region around Earth controlled by its magnetic field, which deflects the solar wind.' },
      { term: 'Van Allen radiation belts', def: 'Two doughnut-shaped regions of charged particles trapped by Earth’s magnetic field.' },
      { term: 'Northern / southern lights', def: 'Aurora borealis / aurora australis: upper-atmosphere atoms glowing when hit by solar charged particles.' },
      { term: 'Near side / far side', def: 'The hemisphere of the Moon that always faces Earth / the one we never see (not permanently dark).', tag: 'Moon', tagColor: 'violet' },
      { term: 'Mare (plural maria)', def: 'Dark, smooth, low-lying lava-flooded basins; younger; mostly on the near side; 17% of the surface.', tag: 'Moon', tagColor: 'violet' },
      { term: 'Highlands', def: 'Light-colored, heavily cratered, older mountainous terrain of anorthosite; 83% of the surface.', tag: 'Moon', tagColor: 'violet' },
      { term: 'Ejecta blanket', def: 'Pulverized rock thrown out of a crater, covering the surrounding surface.', tag: 'Moon', tagColor: 'violet' },
      { term: 'Regolith', def: 'Layer of powdered and broken rock made by billions of years of impacts.', tag: 'Moon', tagColor: 'violet' },
      { term: 'Mare basalt / anorthosite', def: 'Dark, bubbly solidified lava of the maria / bright ancient crust rock of the highlands.', tag: 'Moon', tagColor: 'violet' },
      { term: 'Impact breccias', def: 'Rocks of shattered fragments fused together by the heat and pressure of impacts.', tag: 'Moon', tagColor: 'violet' },
      { term: 'Rille', def: 'Long winding (or straight) valley on the Moon: a lava channel or collapsed lava tube.', tag: 'Moon', tagColor: 'violet' },
      { term: 'Lunar domes', def: 'Small rounded hills on the maria built by slowly emerging lava.', tag: 'Moon', tagColor: 'violet' },
      { term: 'Scarps / graben / wrinkle ridges', def: 'Cliffs from the shrinking interior / troughs from crust pulled apart / ridges from compressed mare lava.', tag: 'Moon', tagColor: 'violet' },
      { term: 'Mascons', def: '“Mass concentrations”: dense regions under the lunar surface whose extra gravity tugs on orbiting spacecraft.', tag: 'Moon', tagColor: 'violet' },
      { term: 'Capture / fission / cocreation theories', def: 'Rejected Moon origins: captured by Earth’s gravity / flung off a fast-spinning Earth / formed alongside Earth from the same debris.', tag: 'origin', tagColor: 'slate' },
      { term: 'Collision-ejection (giant impact) theory', def: 'Favored origin: a Mars-sized body (Theia) hit the young Earth and ejected debris formed the Moon.', tag: 'origin', tagColor: 'slate' },
      { term: 'Synchronous rotation', def: 'Rotating once per orbit, so the same side always faces the parent body (the Moon toward Earth).', tag: 'tides', tagColor: 'green' },
      { term: 'Spring tide / neap tide', def: 'Largest tidal range when Sun, Earth and Moon are aligned (new/full Moon) / smallest at a right angle (quarter Moons).', tag: 'tides', tagColor: 'green' },
      { term: 'Tidal force', def: 'The difference in a body’s gravitational pull across another body, which stretches it into two bulges.', tag: 'tides', tagColor: 'green' }
    ],
    laws: [
      { name: 'Earth’s air (Fig 7-1)', desc: '78.08% N₂, 20.95% O₂, ~1% water vapor, 0.035% CO₂; nitrogen : oxygen ≈ 4 : 1' },
      { name: 'Atmosphere timeline', desc: 'Oceans forming within ~300 million years of Earth’s birth; oxygen accumulates from ~2 billion years ago' },
      { name: 'Atmosphere layers (slides)', desc: 'Troposphere 0–11 km (218 K at top); stratosphere 11–50 km (warms to ~285 K); mesosphere to ~80 km (~200 K); ionosphere/thermosphere above ~80 km' },
      { name: 'Pressure', desc: 'P = force ÷ area' },
      { name: 'Earth’s water', desc: '~¾ of the surface; all water would make a sphere ~1385 km across, fresh water only ~56 km' },
      { name: 'Earth vitals', desc: 'Diameter 12,756 km; density 5520 kg/m³; tilt 23.5°; escape speed 11.2 km/s; albedo 0.31; mean 287 K (14°C)' },
      { name: 'Plates and craters', desc: '7 major plates; ~190 known impact craters on Earth' },
      { name: 'Earth’s interior', desc: 'Solid iron inner core, liquid iron outer core, iron-rich rocky mantle (flows slowly), thin low-density crust' },
      { name: 'Auroras', desc: '100–400 km altitude; green glow from oxygen atoms' },
      { name: 'Moon vitals (Fig 7-14)', desc: 'Diameter 3476 km (0.27 Earth); mass 0.012 Earth; density 3340 kg/m³; gravity 0.17 (≈ 1/6); escape speed 2.4 km/s; albedo 0.12; 384,400 km away; sidereal 27.32 d, synodic 29.53 d' },
      { name: 'Lunar surface', desc: 'Maria 17%, highlands 83%; 14 large maria on the near side; ~30,000 craters visible from Earth' },
      { name: 'Lunar rock ages', desc: 'Highland anorthosite 4.0–4.3 billion yr; mare basalt 3.1–3.8 billion yr; little change in the last 3 billion yr' },
      { name: 'Lunar interior', desc: 'Crust + rigid upper mantle to ~800 km; core radius ~330 km; near-side crust 34–43 km, far side ~15 km thicker' },
      { name: 'Giant impact', desc: 'Theia ≈ Mars-sized; Earth 80–90% formed; theory proposed 1975; new Moon ~10× closer than today' },
      { name: 'Tides', desc: 'Two bulges; high tide leads the Moon by ~10°; Sun’s effect weaker (less than half the Moon’s)' },
      { name: 'Receding Moon', desc: 'A few cm per year (≈ 3.8 cm/yr; not on the slides) while Earth’s rotation slows; lunar ranging precise to a few mm' }
    ],
    methods: [
      { name: 'Earth’s three atmospheres', expand: 'H/He → volcanic CO₂ + H₂O → N₂ + O₂', desc: '1st: hydrogen and helium leftovers, escaped (too light, too fast). 2nd: outgassed by volcanoes, mostly CO₂ and water vapor; water rained out into oceans, which absorbed CO₂ into rock. 3rd: plants turned CO₂ into O₂; oxygen built up ~2 billion years ago.' },
      { name: 'Which shield does what', expand: 'ozone · ionosphere · magnetosphere · greenhouse gases', desc: 'Ozone (stratosphere) blocks UV. Ionosphere reflects radio waves. Magnetosphere deflects the solar wind (Van Allen belts trap some). Greenhouse gases (CO₂, H₂O) trap outgoing infrared and warm the surface.' },
      { name: 'Plate boundary types', expand: 'apart · together · sideways', desc: 'Divergent (apart): rifts, new crust, Red Sea, Mid-Atlantic Ridge. Convergent (together): mountains, trenches, subduction, Himalayas. Transform (sideways): earthquakes, San Andreas.' },
      { name: 'Earth’s interior from the center', expand: 'solid → liquid → slow-flowing rock → thin rock', desc: 'Inner core: solid iron (huge pressure). Outer core: liquid iron (magnetic field). Mantle: iron-rich rock that flows slowly (convection drives plates). Crust: thin, low-density rock. Known from seismic waves and Earth’s high average density.' },
      { name: 'Maria vs highlands', expand: 'dark/young/smooth vs bright/old/cratered', desc: 'Maria: dark mare basalt, smooth, fewer craters, younger (3.1–3.8 billion yr), 17%, mostly near side. Highlands: bright anorthosite, heavily cratered, older (4.0–4.3 billion yr), 83%, almost all of the far side.' },
      { name: 'Why Earth has few craters but the Moon has many', expand: 'erasers vs no erasers', desc: 'Earth: plate tectonics subducts ocean-floor craters; wind, water and silt erode and bury land craters; the atmosphere burns up small bodies. Moon: no plates, no air, no water, so craters survive billions of years.' },
      { name: 'Judging Moon-origin theories', expand: 'check iron, chemistry, volatiles', desc: 'Capture: unlikely orbit, Earth-like chemistry. Fission: Earth never spun fast enough. Cocreation: predicts Earth-like iron, but the Moon has a small core. Giant impact: iron falls back to Earth (small core), rocky debris (Earth-like rock), intense heat (volatiles lost).' },
      { name: 'Predicting the tide', expand: 'phase → alignment → tide size', desc: 'New or full Moon → Sun, Earth, Moon aligned → spring tide (largest range). First or third quarter → right angle → neap tide (smallest range). Every place gets two highs a day because Earth rotates through two bulges.' },
      { name: 'Synchronous rotation logic', expand: 'rotation period = orbital period', desc: 'The Moon spins once per orbit (≈ 27.3 days), so one face always points at Earth. Tides caused the lock. It still rotates, and its far side gets sunlight.' }
    ],
    mnemonics: [
      { name: 'Atmosphere layers', mnemonic: 'Toss, Stroke, Moan, Ignite: all the weather tosses in the troposphere, the stratosphere wears ozone sunscreen, the mesosphere is the cold awkward moan, and the ionosphere ignites.', means: 'Troposphere → stratosphere → mesosphere → ionosphere/thermosphere; temperature falls, rises, falls, rises.' },
      { name: 'Air composition', mnemonic: 'A 4-to-1 cocktail: four shots of nitrogen for every shot of oxygen. If a quiz swaps them, it’s trying to get you drunk.', means: '≈ 78% N₂, 21% O₂.' },
      { name: 'Three atmospheres', mnemonic: 'Earth’s three marriages: a lightweight H/He fling that ran off into space, a gassy volcanic belcher (CO₂ + steam), then the N₂/O₂ keeper after the oceans swallowed the CO₂ and plants farted out oxygen.', means: '1st H + He (escaped) → 2nd volcanic CO₂ + H₂O → 3rd N₂ + O₂.' },
      { name: 'Earth’s interior', mnemonic: 'Built like a horny guy: crusty skin, a thick mantle of slow putty, wet (liquid) outer core, rock-hard (solid) inner core from all that pressure.', means: 'Crust → mantle → liquid iron outer core → solid iron inner core.' },
      { name: 'Differentiation', mnemonic: 'The molten young Earth was a clogged toilet: heavy iron turds sank to the bottom (core), light froth floated to the top (crust).', means: 'Planetary differentiation: dense iron sank, light rock rose.' },
      { name: 'Plate boundaries', mnemonic: 'Divorce (divergent: split up, magma oozes out), Collision (convergent: something gets pushed up or shoved under), Grinding (transform: sideways dry-humping until it snaps).', means: 'Divergent: Red Sea/Mid-Atlantic Ridge; convergent: Himalayas/subduction; transform: San Andreas.' },
      { name: 'Magnetic protection', mnemonic: 'The magnetosphere is Earth’s condom against the solar wind; the Van Allen belts are the two reservoir tips; a coronal mass ejection overflows them near the poles and the sky turns green.', means: 'Magnetosphere deflects the solar wind; Van Allen belts trap particles; auroras near the poles (green = oxygen).' },
      { name: 'Maria vs highlands', mnemonic: 'The Moon moons us with its dark, smooth cheeks (maria: younger lava, near side) and hides its pale, zit-covered old skin (highlands: older, cratered) mostly on the far side.', means: 'Maria: dark, smooth, younger, near side. Highlands: bright, cratered, older, 83%.' },
      { name: 'Moon rocks', mnemonic: 'Anorthosite = pale ancient butt-skin (highlands, oldest); basalt = dark lava that farted bubbles as it cooled (maria); breccia = everything smashed and welded by an impact.', means: 'Anorthosite 4.0–4.3 billion yr (highlands); mare basalt 3.1–3.8 billion yr (maria); impact breccia.' },
      { name: 'Moon origin', mnemonic: 'Not picked up at a bar (capture), not squeezed out of Earth (fission), not a twin from the same womb (cocreation): Earth got rammed by Mars-sized Theia and the Moon formed from the splatter.', means: 'Collision-ejection (giant impact) theory with Theia; iron fell back to Earth.' },
      { name: 'Spring vs neap tides', mnemonic: 'Spring tides: a threesome lined up in a row (new/full Moon), everybody gets soaked. Neap tides: the awkward 90° position (quarter Moon), barely anyone gets wet.', means: 'Aligned → spring (largest); right angle → neap (smallest).' },
      { name: 'Synchronous rotation and recession', mnemonic: 'The shy Moon spins once per orbit so it never shows Earth its backside, but it’s slowly pulling out (a few cm a year) and Earth’s spin is getting sluggish.', means: 'Rotation period = orbital period; Moon recedes a few cm/yr; Earth’s day lengthens.' }
    ],
    diagrams: [
      { title: 'Atmosphere layers', visual: <AtmosphereLayers maxWidth={500} />, caption: 'Troposphere (weather) → stratosphere (ozone) → mesosphere (coldest) → ionosphere (ionized, radio, auroras).' },
      { title: 'Plate boundaries', visual: <PlateBoundaries maxWidth={560} />, caption: 'Divergent (apart), convergent (together), transform (sideways).' },
      { title: 'Spring vs neap tides', visual: <SpringNeap maxWidth={560} />, caption: 'Aligned → spring tides; right angle → neap tides.' }
    ]
  },
  questions: [
    // ===================== Past quiz questions (Quiz 6 = this chapter in the older edition) =====================
    {
      source: 'Quiz 6 #1',
      type: 'mcq',
      q: 'What would be perhaps the most striking feature that a visiting traveler from outer space would notice on approaching Earth, having examined the rest of the solar system?',
      choices: ['distinctive and impressive mountain ranges', 'large quantity of liquid water on the surface', 'earthquakes occurring on the solid parts of the surface', 'evidence of volcanoes and lava flow'],
      correct: 1,
      difficulty: 'E',
      explanation: 'Earth is the only object in the solar system with liquid water on its surface, and nearly three-quarters of the surface is ocean. A visitor who had seen every other world would find that unique.\n• "distinctive and impressive mountain ranges" — Other worlds have mountains too; Mars’ Olympus Mons is more than twice the height of Everest.\n• "earthquakes occurring on the solid parts of the surface" — Hard to see from space, and not unique (the Moon has moonquakes).\n• "evidence of volcanoes and lava flow" — Venus, Mars, the Moon’s maria and Jupiter’s moon Io all show volcanism.',
      takeaway: 'What makes Earth unique in the solar system is surface liquid water (and the life and oxygen it supports), not geology. Mountains, volcanoes and quakes all exist elsewhere.'
    },
    {
      source: 'Quiz 6 #2',
      type: 'mcq',
      q: 'Which of the following significant features would be noticed by space travelers approaching Earth for the first time?',
      choices: [
        'One hemisphere of Earth is almost entirely covered with water.',
        'The oceans of water appear to occupy a small fraction of the total area of Earth.',
        'The major oceans of Earth (the Pacific, the Atlantic, the Indian, and the Antarctic) are all about the same size.',
        "Large fractions of Earth's oceans appear to be frozen during the appropriate winter periods."
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'Viewed from above the central Pacific, Earth looks almost entirely blue: that “water hemisphere” is nearly all ocean. Overall, oceans cover about three-quarters of the surface.\n• "The oceans… occupy a small fraction…" — The opposite: water covers nearly 75% of Earth.\n• "The major oceans… are all about the same size." — The Pacific is far larger than the others (bigger than all the land combined).\n• "Large fractions… frozen…" — Only polar sea ice freezes seasonally; nearly all the ocean stays liquid year-round.',
      takeaway: 'Earth is a water world: about three-quarters ocean, with one hemisphere (centered on the Pacific) nearly all water. Yet that water is a thin film: all of it would make a ball only ~1385 km across.'
    },
    {
      source: 'Quiz 6 #3',
      type: 'mcq',
      q: "Which is the most abundant gas in Earth's atmosphere?",
      choices: ['oxygen', 'nitrogen', 'hydrogen', 'carbon dioxide'],
      correct: 1,
      difficulty: 'E',
      explanation: 'Nitrogen (N₂) makes up about 78% of the air, roughly four times as much as oxygen.\n• "oxygen" — Second place at about 21%; it is vital to us, which is why people over-rank it.\n• "hydrogen" — Earth lost its hydrogen-helium first atmosphere to space; only traces remain.\n• "carbon dioxide" — Only about 0.035–0.04% today; most of Earth’s CO₂ is locked in rocks such as limestone. CO₂ dominates on Venus and Mars, not Earth.',
      takeaway: 'Earth’s air is about 4 parts nitrogen to 1 part oxygen. CO₂-dominated atmospheres belong to Venus and Mars; hydrogen-dominated ones belong to the giant planets.'
    },
    {
      source: 'Quiz 6 #4',
      type: 'mcq',
      q: "The major constituents of Earth's atmosphere are",
      choices: ['95% carbon dioxide and some water vapor.', 'about equal amounts of methane, ammonia, water vapor, and carbon dioxide.', '77% oxygen and 21% nitrogen.', '77% nitrogen and 21% oxygen.'],
      correct: 3,
      difficulty: 'E',
      explanation: 'The slides give 78.08% nitrogen and 20.95% oxygen (the quiz rounds nitrogen to 77%). Nitrogen is always the larger number.\n• "95% carbon dioxide and some water vapor." — That describes Venus or Mars.\n• "about equal amounts of methane, ammonia, water vapor, and carbon dioxide." — Nothing like Earth’s air; methane and ammonia are giant-planet gases.\n• "77% oxygen and 21% nitrogen." — The numbers are swapped.',
      takeaway: 'Watch for swapped numbers: nitrogen ≈ 78%, oxygen ≈ 21%. “Mostly CO₂” is Venus or Mars, and “methane and ammonia” points to the giant planets.'
    },
    {
      source: 'Quiz 6 #5',
      type: 'mcq',
      q: "What were the dominant gases in Earth's earliest atmosphere after it first formed?",
      choices: ['methane and ammonia', 'hydrogen and helium', 'nitrogen and oxygen', 'carbon dioxide and nitrogen'],
      correct: 1,
      difficulty: 'E',
      explanation: 'Earth’s first atmosphere was trace hydrogen and helium left over from the solar nebula, the same gases that make up most of the nebula and the Sun.\n• "methane and ammonia" — Those are giant-planet gases; they are not what the slides describe for early Earth.\n• "nitrogen and oxygen" — That is today’s third atmosphere; oxygen only built up about 2 billion years ago.\n• "carbon dioxide and nitrogen" — Close to the SECOND atmosphere (CO₂, water vapor and some nitrogen, vented by volcanoes), not the first.',
      takeaway: 'Earth’s three atmospheres in order: (1) H + He from the nebula, lost to space; (2) CO₂ + H₂O + some N₂ from volcanoes; (3) N₂ + O₂ after oceans and plants removed the CO₂.'
    },
    {
      source: 'Quiz 6 #6',
      type: 'mcq',
      q: "What happened to Earth's primordial atmosphere?",
      choices: [
        'It remains part of our present atmosphere, although it has been mixed with nitrogen and oxygen.',
        'It was blown away by an early flare-up of the evolving Sun.',
        "Its molecules were moving too rapidly to be held by Earth's gravitational pull.",
        'It dissolved in the oceans as soon as these were formed.'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'At a given temperature, the lightest atoms move fastest. Many hydrogen and helium atoms moved fast enough to exceed Earth’s escape speed (11.2 km/s) and leaked away; the slides say that, being so light, these gases quickly drifted into space.\n• "It remains part of our present atmosphere…" — Today’s air has almost no hydrogen or helium.\n• "It was blown away by an early flare-up of the evolving Sun." — A strong early solar wind may have helped, and some books mention it, but this test bank and your slides explain the loss by the gases’ high speed versus Earth’s gravity. Pick the escape answer.\n• "It dissolved in the oceans…" — Hydrogen and helium barely dissolve in water, and the oceans formed later, from the second atmosphere.',
      takeaway: 'A planet keeps a gas only if the gas molecules move well below the escape speed. Light gases (H, He) + modest gravity + warm temperatures = the gas escapes. Heavier, slower molecules (N₂, O₂, CO₂) stay.'
    },
    {
      source: 'Quiz 6 #7',
      type: 'mcq',
      q: "Why did Earth's earliest atmosphere, composed primarily of hydrogen and helium, not last long?",
      choices: [
        "Hydrogen is highly reactive, and it soon became bound into chemical compounds in Earth's rocks.",
        'Hydrogen and helium are light gases, and they soon escaped into space.',
        'Biological activity very quickly combined the hydrogen with oxygen to form water.',
        "The hydrogen soon became dissolved in Earth's oceans."
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'Hydrogen and helium are the lightest gases, so their atoms move fastest and Earth’s gravity could not hold them; they escaped into space.\n• "Hydrogen is highly reactive… bound into… rocks." — Even if some hydrogen reacted, helium is chemically inert and would have stayed; its absence shows the gas escaped.\n• "Biological activity…" — Life appeared much later, and nothing biological can remove helium.\n• "…dissolved in Earth’s oceans." — There were no oceans yet, and these gases barely dissolve in water.',
      takeaway: 'Helium is the tell: it reacts with nothing, so the only way to lose it is escape to space. Light gases escape small, warm planets; that is why only the cold, massive giants kept their hydrogen and helium.'
    },
    {
      source: 'Quiz 6 #8',
      type: 'mcq',
      q: 'What are ozone holes?',
      choices: [
        "small voids on Earth's ozone layer that occur randomly over the entire planet",
        'regions of larger-than-normal ozone concentration that appear over the poles',
        'regions of smaller-than-normal ozone concentration that appear over the poles',
        'seasonal drops in ozone density scattered around the equator'
      ],
      correct: 2,
      difficulty: 'E',
      explanation: 'An ozone hole is not an empty hole but a region where stratospheric ozone is much thinner than normal. They develop over the poles (the biggest over Antarctica each southern spring), mainly because chlorine from human-made CFCs destroys ozone. Less ozone lets more UV reach the ground.\n• "small voids… randomly over the entire planet" — They are not random; they form over the poles.\n• "larger-than-normal ozone concentration…" — The opposite of a hole.\n• "…around the equator" — Wrong location.',
      takeaway: 'Ozone hole = thinned stratospheric ozone over the poles (worst over Antarctica), caused by CFCs; the danger is extra ultraviolet radiation at the surface.'
    },
    {
      source: 'Quiz 6 #9',
      type: 'mcq',
      q: "In which layer of Earth's atmosphere is the ozone layer located?",
      choices: ['mesosphere', 'stratosphere', 'thermosphere', 'troposphere'],
      correct: 1,
      difficulty: 'E',
      explanation: 'The ozone layer lies in the stratosphere, 11 to 50 km up. Because ozone absorbs solar UV and stores the heat, the stratosphere gets warmer with height.\n• "mesosphere" — Above the stratosphere (50–80 km); its temperature falls to the atmosphere’s coldest point.\n• "thermosphere" — The ionosphere, above ~80 km, where solar UV ionizes atoms.\n• "troposphere" — The lowest layer, where weather happens; temperature falls with height there.',
      takeaway: 'Ozone ↔ stratosphere. Whenever a question mentions a layer that warms with height because it absorbs UV, the answer is the stratosphere.'
    },
    {
      source: 'Quiz 6 #10',
      type: 'mcq',
      q: 'What is the most important reason for Earth\'s need of the ozone layer?',
      choices: [
        'The ozone layer protects Earth from the solar wind.',
        "The ozone layer allows long-distance radio communication by reflecting radio waves to Earth's surface.",
        'The ozone layer shields Earth from harmful solar ultraviolet radiation.',
        'The ozone layer provides a convenient dumping site for chlorofluorocarbon chemicals, which are harmful to life.'
      ],
      correct: 2,
      difficulty: 'E',
      explanation: 'Ozone absorbs the Sun’s ultraviolet radiation, which would otherwise damage living cells (UV breaks DNA). That is its life-protecting job.\n• "protects Earth from the solar wind" — That is the magnetosphere’s job (Earth’s magnetic field).\n• "…reflecting radio waves…" — That is the ionosphere, above ~80 km.\n• "…dumping site for chlorofluorocarbon chemicals…" — CFCs DESTROY ozone; they cause the ozone holes.',
      takeaway: 'Match each shield to its threat: ozone (stratosphere) → UV; magnetosphere → solar wind; ionosphere → reflects radio. Mixing these up is the most common trap in this chapter.'
    },
    {
      source: 'Quiz 6 #11',
      type: 'mcq',
      q: "Which is the lowest layer in Earth's atmosphere?",
      choices: ['thermosphere', 'magnetosphere', 'troposphere', 'stratosphere'],
      correct: 2,
      difficulty: 'E',
      explanation: 'The troposphere starts at the ground and reaches about 11 km. It contains most of the air’s mass and essentially all of its water vapor and weather.\n• "thermosphere" — The highest layer (the ionosphere), above ~80 km.\n• "magnetosphere" — Not an atmospheric layer at all; it is the magnetic bubble around Earth far out in space.\n• "stratosphere" — The second layer up (11–50 km), home of the ozone layer.',
      takeaway: 'From the ground up: troposphere → stratosphere → mesosphere → ionosphere (thermosphere). The magnetosphere is a magnetic region, not a layer of air.'
    },
    {
      source: 'Quiz 6 #12',
      type: 'mcq',
      q: "In which layer of Earth's atmosphere does weather occur?",
      choices: ['stratosphere', 'mesosphere', 'thermosphere', 'troposphere'],
      correct: 3,
      difficulty: 'E',
      explanation: 'All of Earth’s weather (clouds, rain, sleet, snow) occurs in the troposphere. It is heated from below by the ground, so warm air rises and churns, and it holds almost all of the atmosphere’s water vapor.\n• "stratosphere" — Calm and dry; it warms with height (an inversion), so air does not churn much.\n• "mesosphere" — Too thin and cold for ordinary weather.\n• "thermosphere" — Extremely thin, ionized gas; auroras, not weather.',
      takeaway: 'Weather needs water vapor and churning air, and both are found in the lowest layer: the troposphere.'
    },
    {
      source: 'Quiz 6 #13',
      type: 'mcq',
      q: 'What is pressure?',
      choices: ['force times the area over which the force acts', 'force times the distance over which the force acts', 'same as force but expressed in different units', 'force divided by the area over which the force acts'],
      correct: 3,
      difficulty: 'E',
      explanation: 'Pressure is force spread over an area: P = F ÷ A. Air pressure is the weight of the air above pressing on each square meter, which is why it falls as you climb.\n• "force times the area…" — Wrong operation; a bigger area spreads the force out and LOWERS the pressure.\n• "force times the distance…" — That is work (energy), not pressure.\n• "same as force but… different units" — No: the same force on a smaller area makes a larger pressure (a stiletto heel vs a snowshoe).',
      takeaway: 'Pressure = force ÷ area. The same push concentrated on a smaller area gives more pressure. In astronomy, gas pressure is what holds clouds, stars and atmospheres up against gravity.'
    },
    {
      source: 'Quiz 6 #14',
      type: 'mcq',
      q: 'What is (or was) Pangaea?',
      choices: [
        "the original supercontinent that was formed when Earth's surface solidified",
        "the most recent of a number of supercontinents that have formed since Earth's surface solidified",
        'the name we give to the future supercontinent that will form if the continental plates continue to follow their present paths',
        'the site of the international conference at which Wegener presented his theory'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'Pangaea was a supercontinent that existed a few hundred million years ago and then split into Laurasia and Gondwana and eventually today’s continents. Plate motions have assembled and broken up supercontinents several times over Earth’s history; Pangaea is simply the latest.\n• "the original supercontinent…" — Earth’s crust is billions of years old and earlier supercontinents came before Pangaea.\n• "the future supercontinent…" — Pangaea is in the past (a future supercontinent may form, but it has other names).\n• "the site of the international conference…" — Pangaea is the name Wegener gave the supercontinent in his continental-drift theory, not a place.',
      takeaway: 'Plate tectonics runs in cycles: continents repeatedly merge into supercontinents and rift apart. Pangaea is the most recent one, and its breakup made today’s continents.'
    },
    {
      source: 'Quiz 6 #15',
      type: 'mcq',
      q: 'Why is it that terrestrial planets are thought to have dense iron cores?',
      choices: [
        'Thermonuclear reactions produced iron as a fusion product in the earlier phases of planetary evolution (thermonuclear accretion).',
        'During the formation of the planets, heavy elements accumulated first, followed by the accretion of lighter elements onto them (bimodal accretion).',
        'The planets were molten early in their life, and the heavy elements sank and lighter materials floated to the surface (planetary differentiation).',
        'Magnetism in the iron was sufficiently powerful to pull iron atoms to the center as the planet formed (magnetic sorting).'
      ],
      correct: 2,
      difficulty: 'E',
      explanation: 'The young terrestrial planets were melted by impacts, compression and radioactive decay. In a liquid planet, dense iron sinks and light rock floats, so iron collected at the center (planetary differentiation), producing core, mantle and crust.\n• "Thermonuclear reactions produced iron…" — Planets never get hot enough for fusion; the iron was made in earlier stars.\n• "heavy elements accumulated first…" — Accretion mixed everything together; Fig 7-9 shows early Earth as a uniform mixture that sorted itself only after melting.\n• "Magnetism… pulled iron atoms to the center" — Hot iron loses its magnetism, and magnetic forces could not sort a whole planet.',
      takeaway: 'Differentiation = density sorting in a molten body: dense material sinks, light material rises. It explains layered interiors in every terrestrial planet and in the Moon.'
    },
    {
      source: 'Quiz 6 #16',
      type: 'mcq',
      q: 'Where is the mantle of Earth located?',
      choices: [
        'outside but in contact with the crust, that is, the oceans and the atmosphere',
        'between the core and the crust',
        'between the stratosphere and the thermosphere',
        "in the outermost atmosphere and beyond, where the planet's magnetic field captures solar wind particles"
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'The mantle is the thick layer of dense, iron-rich rock between the core and the crust. It is solid but flows very slowly (like Silly Putty), and its convection drives the plates.\n• "…the oceans and the atmosphere" — Those lie on top of the crust; they are not the mantle.\n• "between the stratosphere and the thermosphere" — That is the mesosphere, an atmosphere layer with a similar-sounding name.\n• "…where the planet’s magnetic field captures solar wind particles" — That describes the magnetosphere and Van Allen belts.',
      takeaway: 'Interior order from the center: inner core → outer core → mantle → crust. Don’t let the similar names mesosphere and magnetosphere pull you away from the mantle.'
    },
    {
      source: 'Quiz 6 #17',
      type: 'mcq',
      q: "What is the basic structure of Earth's interior?",
      choices: [
        'solid iron inner core, molten iron outer core, rocky mantle, lighter rocky crust',
        'molten iron inner core, molten rocky outer core, solid rocky mantle, lighter rocky crust',
        'molten iron core, molten rocky mantle, solid rocky crust',
        'molten iron inner core, solid iron outer core, rocky mantle, lighter rocky crust'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'Seismic waves show a solid iron inner core inside a liquid iron outer core, surrounded by a thick rocky mantle and a thin, low-density crust. The inner core is the hottest region but stays solid because the pressure there is so enormous.\n• "molten iron inner core, molten rocky outer core…" — The inner core is solid, and both cores are iron, not rock.\n• "molten iron core, molten rocky mantle…" — The mantle is solid rock (it flows only very slowly), and the core has two parts.\n• "molten iron inner core, solid iron outer core…" — Swapped: solid inside, liquid outside.',
      takeaway: 'Remember “solid–liquid–rock–crust” from the center out. High pressure keeps the inner core solid; the liquid outer core is where the magnetic field is generated.'
    },
    {
      source: 'Quiz 6 #18',
      type: 'mcq',
      q: 'The chemical makeup of the central core of Earth is considered to be',
      choices: ['sulfur-rich minerals compressed to a high density.', 'rocky minerals rich in iron.', 'almost pure iron.', 'very close to the chemical makeup of the surface: silicon-rich rocks and minerals.'],
      correct: 2,
      difficulty: 'E',
      explanation: 'Earth’s inner and outer cores are composed primarily of iron (with some nickel). The iron sank there during differentiation. Earth’s average density (5520 kg/m³) is far above that of surface rock (about 3000), which demands a dense metal core.\n• "sulfur-rich minerals…" — Some light elements may be mixed in, but sulfur minerals are not the main ingredient.\n• "rocky minerals rich in iron." — That describes the MANTLE.\n• "…the chemical makeup of the surface…" — Then Earth’s average density would be close to 3000 kg/m³, not 5520.',
      takeaway: 'Core = iron; mantle = iron-rich rock; crust = light silicate rock. A planet’s average density compared with its surface rocks tells you whether it hides a dense metal core.'
    },
    {
      source: 'Quiz 6 #19',
      type: 'mcq',
      q: 'The magnetic field of Earth',
      choices: [
        'is related to its rotation around its axis.',
        'has been almost constant throughout history.',
        'is associated with magnetic poles that are at the same locations as the geographic poles.',
        'is unique: it is the only planetwide magnetic field in the solar system.'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'By dynamo theory, Earth’s field is generated by its rotation combined with moving electric charges (flowing liquid iron) in the outer core.\n• "has been almost constant throughout history." — The field drifts, changes strength, and has reversed direction many times (recorded in magnetized rocks on the seafloor).\n• "…poles at the same locations as the geographic poles." — The magnetic axis is tilted away from the rotation axis (Fig 7-11b).\n• "is unique…" — Mercury, Jupiter, Saturn, Uranus and Neptune all have planetwide magnetic fields.',
      takeaway: 'A planetary magnetic field needs a dynamo: rotation plus a moving, electrically conducting fluid inside (Earth’s liquid iron outer core). Expect that field to be tilted and to change over time.'
    },
    {
      source: 'Quiz 6 #20',
      type: 'mcq',
      q: "Earth's magnetosphere is the",
      choices: [
        "region beyond Earth's atmosphere where Earth's magnetic field protects us from the solar wind.",
        "region in Earth's crust near each magnetic pole.",
        'molten core of Earth, whose motions produce the magnetic field.',
        'atmospheric layer between the stratosphere and thermosphere where motions are governed by Earth\'s magnetic field.'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'The magnetosphere is the region of space around Earth dominated by its magnetic field. It carves a cavity in the solar wind and deflects most of the Sun’s charged particles around the planet; some are trapped in the Van Allen belts.\n• "region in Earth’s crust near each magnetic pole." — The magnetosphere extends far out into space, not into the crust.\n• "molten core of Earth…" — The liquid outer core is the SOURCE of the field, not the magnetosphere itself.\n• "atmospheric layer between the stratosphere and thermosphere…" — That is the mesosphere, an ordinary air layer.',
      takeaway: 'Magnetosphere = the magnetic bubble that shields Earth from the solar wind. Source of the field: liquid outer core. Inside the bubble: the Van Allen belts. Leaks near the poles: auroras.'
    },
    // ===================== New questions (block order) =====================
    {
      source: 'New · Earth’s vital statistics and its three atmospheres',
      type: 'mcq',
      q: 'Where did the gases of Earth’s second atmosphere come from, and what was it mostly made of?',
      choices: [
        'They were left over from the solar nebula; mostly hydrogen and helium.',
        'They were released by early plant life; mostly oxygen.',
        'They were vented from Earth’s interior through volcanoes and cracks; mostly carbon dioxide and water vapor, with some nitrogen.',
        'They were captured from the solar wind; mostly nitrogen and oxygen.'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'After the hydrogen and helium escaped, gases trapped inside Earth were released by volcanoes and through cracks (outgassing). That second atmosphere was mostly CO₂ and water vapor plus some nitrogen. The water rained out into oceans, which then absorbed much of the CO₂.\n• "left over from the solar nebula; mostly hydrogen and helium" — That was the FIRST atmosphere, which escaped.\n• "released by early plant life; mostly oxygen" — Plants built up oxygen much later, creating the THIRD atmosphere.\n• "captured from the solar wind" — The solar wind is mostly protons and electrons, and the magnetosphere deflects it; it is not a source of N₂ or O₂.',
      takeaway: 'Sequence matters: nebula leftovers (H, He) → volcanic outgassing (CO₂, H₂O, some N₂) → biological oxygen (N₂ + O₂). If a question says “from inside Earth,” think volcanoes and the second atmosphere.'
    },
    {
      source: 'New · Layers of the atmosphere, ozone and the greenhouse effect',
      type: 'mcq',
      q: 'How does the greenhouse effect warm Earth?',
      choices: [
        'Gases such as carbon dioxide and water vapor absorb the infrared radiation emitted by the warm surface, heating the air, which further warms the surface.',
        'The ozone layer focuses sunlight onto the surface like a magnifying glass.',
        'Greenhouse gases block incoming visible sunlight and trap heat from Earth’s core instead.',
        'Carbon dioxide reflects ultraviolet light back down toward the ground.'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'Visible sunlight passes through the air and warms the ground. The warm ground radiates mostly infrared, which CO₂ and water vapor absorb, heating the atmosphere; the warmer air in turn warms the surface further, until Earth radiates as much as it receives at a higher temperature. A car with closed windows on a sunny day works the same way.\n• "The ozone layer focuses sunlight…" — Ozone absorbs UV; it does not focus anything.\n• "…block incoming visible sunlight…" — Greenhouse gases are transparent to most visible light; they block OUTGOING infrared.\n• "Carbon dioxide reflects ultraviolet…" — CO₂ absorbs infrared, not UV; UV is handled by ozone.',
      takeaway: 'Greenhouse effect: visible light in, infrared out, and greenhouse gases (CO₂, H₂O) intercept the infrared. More CO₂ (as since 1800) means a warmer planet.'
    },
    {
      source: 'New · Plate tectonics: a restless surface',
      type: 'mcq',
      q: 'The Himalayas, including Mount Everest, are being pushed upward because',
      choices: [
        'two plates are moving apart there, letting magma rise between them (a divergent boundary).',
        'the Pacific Plate is sliding sideways past the North American Plate (a transform boundary).',
        'the ground rebounded after a giant impact, forming a central peak.',
        'the plates carrying India and China are colliding (a convergent boundary).'
      ],
      correct: 3,
      difficulty: 'E',
      explanation: 'Where two plates collide (a convergent boundary), the crust crumples and is thrust upward into mountain ranges, or one plate sinks beneath the other. The India and China plates are colliding, raising the Himalayas.\n• "two plates are moving apart…" — Divergent boundaries make rifts and new crust (Red Sea, Mid-Atlantic Ridge), not giant mountain ranges on land.\n• "the Pacific Plate is sliding sideways…" — That is the San Andreas fault, a transform boundary that makes earthquakes.\n• "rebounded after a giant impact…" — Central peaks form inside impact craters (common on the Moon); Earth’s great mountain ranges come from plate collisions.',
      takeaway: 'Feature → boundary: big young mountain ranges and trenches → convergent; rifts and mid-ocean ridges → divergent; long faults with frequent earthquakes → transform.'
    },
    {
      source: 'New · Plate tectonics: a restless surface',
      type: 'mcq',
      q: 'Earth has only about 190 known impact craters, while tens of thousands are visible on the Moon. What is the main reason?',
      choices: [
        'Earth’s atmosphere burns up every incoming object, so Earth has hardly ever been hit.',
        'Plate tectonics and weathering erase Earth’s craters: seafloor craters are subducted, and wind and water erode craters on land.',
        'The Moon is much closer to the asteroid belt than Earth is.',
        'Earth’s magnetic field deflects incoming asteroids.'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'Earth and the Moon have been bombarded at similar rates, but Earth erases its scars. Craters on the ocean floor ride their plates to convergent boundaries and are subducted; craters on land are eroded by wind and water and buried by silt. Only the youngest craters remain visible. The Moon has no plates, air or water, so its craters survive.\n• "atmosphere burns up every incoming object…" — Air burns up small meteoroids, but large bodies still reach the ground (that is where the 190 craters came from).\n• "The Moon is much closer to the asteroid belt…" — The Moon is only 384,400 km from Earth; both are essentially the same distance from the asteroid belt.\n• "magnetic field deflects incoming asteroids" — Magnetic fields deflect charged particles, not rocks.',
      takeaway: 'Crater counts measure surface age only where nothing erases them. Active worlds (plate tectonics, erosion) have young, lightly cratered surfaces; dead, airless worlds keep their craters.'
    },
    {
      source: 'New · Earth’s interior: differentiation, layers and convection',
      type: 'mcq',
      q: 'What drives the slow motion of Earth’s tectonic plates?',
      choices: [
        'The gravitational pull of the Moon on the continents',
        'Earth’s rotation flinging the continents outward',
        'Convection currents in the mantle, powered by heat from Earth’s interior',
        'Impacts of asteroids pushing the plates around'
      ],
      correct: 2,
      difficulty: 'E',
      explanation: 'Earth’s interior is still hot. That heat moves upward by convection: hot mantle rock expands, becomes buoyant and rises; cooler rock sinks. These slow currents push the rigid plates around, opening rifts where they rise and dragging crust down where plates collide.\n• "The gravitational pull of the Moon…" — The Moon raises tides but does not drive plate motion.\n• "Earth’s rotation flinging the continents outward" — Rotation does not push continents around.\n• "Impacts of asteroids…" — Impacts are rare, brief events; plates move steadily over millions of years.',
      takeaway: 'Plate tectonics is a heat engine: internal heat → mantle convection → moving plates. Small bodies like the Moon cooled off long ago, which is why they have no plate tectonics.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'What are the Van Allen radiation belts?',
      choices: [
        'Two huge doughnut-shaped regions of charged particles from the solar wind trapped by Earth’s magnetic field',
        'The layers of ozone in the stratosphere that absorb ultraviolet radiation',
        'Bands of radiation produced by radioactive elements in Earth’s crust',
        'The glowing curtains of light seen near the poles'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'Earth’s magnetic field deflects most of the solar wind, but some charged particles get through and are trapped by the field in two enormous, doughnut-shaped rings around Earth: the Van Allen belts.\n• "The layers of ozone…" — Ozone absorbs UV in the stratosphere; it has nothing to do with trapped particles.\n• "…radioactive elements in Earth’s crust" — Radioactive decay heats Earth’s interior but does not form belts in space.\n• "The glowing curtains of light…" — Those are auroras, which happen when particles overflow from the belts into the upper atmosphere.',
      takeaway: 'Magnetosphere (deflects the solar wind) → Van Allen belts (trap some particles) → auroras (when the belts overflow near the poles). Know the sequence.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'Earth’s magnetic field is generated by',
      choices: [
        'a giant permanent bar magnet of solid iron at Earth’s center.',
        'magnetized rocks in Earth’s crust.',
        'the solar wind pressing on Earth’s atmosphere.',
        'Earth’s rotation combined with moving electric charges in its liquid iron outer core (a dynamo).'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'According to dynamo theory, the flowing, electrically conducting liquid iron of the outer core, organized by Earth’s rotation, generates the field. The result looks like a bar magnet’s field, but there is no actual magnet inside.\n• "a giant permanent bar magnet…" — The core is far too hot for iron to stay permanently magnetized, and a permanent magnet could not reverse direction as Earth’s field has.\n• "magnetized rocks in Earth’s crust" — Crustal rocks record the field (that is how reversals were found) but do not generate it.\n• "the solar wind…" — The solar wind distorts the field into the magnetosphere’s shape; it does not create it.',
      takeaway: 'Magnetic field = dynamo = rotation + moving conductive fluid. Earth’s fluid is liquid iron in the outer core; planets without such a layer (or with very slow rotation) have weak or no fields.'
    },
    {
      source: 'New · Earth’s magnetic field, the magnetosphere, Van Allen belts and auroras',
      type: 'mcq',
      q: 'What causes the aurora borealis (northern lights)?',
      choices: [
        'Sunlight reflecting off polar ice and clouds',
        'Charged particles from the Sun cascading into the upper atmosphere and making atoms such as oxygen glow',
        'Lightning in the stratosphere',
        'Ozone absorbing ultraviolet light and re-emitting it as visible light'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'A deluge of charged particles from the Sun (from a solar flare or coronal mass ejection) can overload the Van Allen belts and cascade down along the magnetic field near the poles. The particles strike atoms 100–400 km up and make them glow; the common green color comes from oxygen atoms.\n• "Sunlight reflecting off polar ice…" — Auroras are seen at night and are emitted light, not reflected sunlight.\n• "Lightning in the stratosphere" — Lightning is a weather (troposphere) phenomenon and is not the aurora.\n• "Ozone absorbing ultraviolet…" — Ozone absorbs UV and turns it into heat in the stratosphere; auroras are far higher.',
      takeaway: 'Auroras = solar charged particles + Earth’s magnetic field funneling them toward the poles + upper-atmosphere atoms glowing (oxygen → green). Bigger solar outbursts → auroras farther from the poles.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'The lunar maria are',
      choices: [
        'old, light-colored mountainous regions covered with craters.',
        'ancient seas of liquid water that have since dried up.',
        'younger, dark, low-lying basins that were flooded with lava, found mostly on the near side.',
        'regions of extra-thick crust found mostly on the far side.'
      ],
      correct: 2,
      difficulty: 'E',
      explanation: 'Maria (“seas”) are huge impact basins that were later filled with dark basaltic lava. Because the lava covered the older craters, maria are smoother and younger (3.1–3.8 billion years) than the highlands. They cover 17% of the Moon, almost all on the near side.\n• "old, light-colored mountainous regions…" — That describes the highlands.\n• "ancient seas of liquid water…" — Early observers thought so (hence the name), but they are solidified lava.\n• "…extra-thick crust… far side" — The far side has thick crust and FEW maria; thick crust kept lava from reaching the surface.',
      takeaway: 'Maria = dark + smooth + younger + lava + near side. Fewer craters always means a younger surface.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'Compared with the maria, the lunar highlands are',
      choices: [
        'older, lighter in color, and much more heavily cratered.',
        'younger and smoother.',
        'made of dark basalt that erupted recently.',
        'found only on the near side of the Moon.'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'The highlands are the Moon’s original crust of bright anorthosite (4.0–4.3 billion years old), saturated with craters from the heavy bombardment. They cover 83% of the surface, including almost all of the far side.\n• "younger and smoother" — That describes the maria.\n• "made of dark basalt…" — Basalt is the mare rock; highlands are light anorthosite.\n• "found only on the near side" — Highlands are everywhere and dominate the far side.',
      takeaway: 'Highlands = bright + rugged + heavily cratered + older + anorthosite + 83% of the Moon. In any surface-age question, more craters = older.'
    },
    {
      source: 'New · The Moon’s face: craters, maria and highlands',
      type: 'mcq',
      q: 'Nearly all of the craters on the Moon were formed by',
      choices: [
        'ancient volcanic eruptions.',
        'collapsing lava tubes.',
        'impacts of meteoritic material from space.',
        'moonquakes caused by lunar plate tectonics.'
      ],
      correct: 2,
      difficulty: 'E',
      explanation: 'Nearly all lunar craters that have been examined are impact craters: a meteoroid hits at enormous speed, is pulverized, and the surface explodes outward and downward, leaving a circular crater, an ejecta blanket and often a central peak.\n• "ancient volcanic eruptions" — Volcanic craters are rare on the Moon; volcanism mostly flooded basins with lava instead.\n• "collapsing lava tubes" — These make long rilles and pits, not the round craters that cover the Moon.\n• "moonquakes… plate tectonics" — The Moon has no plate tectonics.',
      takeaway: 'Round crater + ejecta blanket + central peak = impact. Impacts are the dominant force shaping airless bodies, and they still happen (a new 12 m lunar crater formed in 2012–2013).'
    },
    {
      source: 'New · Lava and stress on the Moon: rilles, domes, scarps, graben and wrinkle ridges',
      type: 'mcq',
      q: 'Long, winding valleys on the Moon such as Hadley Rille are best explained as',
      choices: [
        'dried riverbeds carved by ancient flowing water.',
        'channels and collapsed lava tubes formed by flowing lava.',
        'cracks along the boundaries of lunar tectonic plates.',
        'trenches gouged by boulders rolling downhill.'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'Meandering rilles are lava features: channels cut by flowing lava, or lava tubes whose roofs collapsed after the molten lava drained out (Hawaii has the same structures). Orbiters have even photographed lava-tube openings and natural bridges.\n• "dried riverbeds…" — The Moon never had liquid water flowing on its surface.\n• "cracks along… lunar tectonic plates" — The Moon has no plate tectonics (straight troughs called graben come from stretching, but not plates).\n• "trenches gouged by boulders…" — Boulders leave small tracks, not kilometers-long valleys.',
      takeaway: 'On the Moon, winding valleys = lava (rilles), cliffs = shrinking interior (scarps), troughs = stretching (graben), ridges on maria = compression (wrinkle ridges). Water and plate tectonics are never the answer for the Moon.'
    },
    {
      source: 'New · Moon rocks, regolith, Apollo and the Moon’s interior',
      type: 'mcq',
      q: 'The Moon’s regolith is',
      choices: [
        'a layer of water ice just below the surface.',
        'the Moon’s small iron core.',
        'the Moon’s thin atmosphere of helium, argon, sodium and potassium.',
        'a layer of powdered and broken rock created by billions of years of impacts.'
      ],
      correct: 3,
      difficulty: 'E',
      explanation: 'With no wind or water, impacts are the Moon’s only significant “weathering.” Billions of years of bombardment, from big impactors down to microscopic grains, pulverized the surface into powdered rock and small fragments: the regolith. It packs like wet sand, which is why Apollo bootprints are so sharp.\n• "a layer of water ice…" — Ice does exist below the surface in places (mainly shadowed polar craters), but that is not regolith.\n• "the Moon’s small iron core" — The core is deep inside, about 330 km in radius.\n• "the Moon’s thin atmosphere…" — That is the Moon’s near-vacuum atmosphere, not its soil.',
      takeaway: 'Regolith = impact-pulverized surface rock. On an airless world, impacts do the job that wind, water and ice do on Earth.'
    },
    {
      source: 'New · Moon rocks, regolith, Apollo and the Moon’s interior',
      type: 'mcq',
      q: 'Why does the Moon have virtually no atmosphere?',
      choices: [
        'Its gravity, about one-sixth of Earth’s, is too weak to hold onto gas.',
        'It has never had any volcanic activity to release gases.',
        'Earth’s gravity pulled the Moon’s atmosphere away.',
        'The Moon is too cold for any substance to exist as a gas.'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'The Moon’s surface gravity is only about 1/6 of Earth’s (escape speed 2.4 km/s vs 11.2 km/s), and its daytime surface reaches about 400 K. Gas atoms easily move fast enough to escape. Its trace atmosphere of helium, argon, sodium and potassium exists only because sunlight keeps releasing atoms from the rocks.\n• "never had any volcanic activity…" — The maria prove the Moon had plenty of volcanism; any gas it released escaped.\n• "Earth’s gravity pulled the Moon’s atmosphere away" — The problem is the Moon’s own weak gravity, not Earth stealing gas.\n• "too cold for any substance to exist as a gas" — The sunlit surface is hotter than boiling water (about 130°C).',
      takeaway: 'Keeping an atmosphere = strong enough gravity (high escape speed) + low enough temperature. Small, warm bodies like the Moon and Mercury lose their gases.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'Which theory of the Moon’s origin is currently favored by astronomers?',
      choices: [
        'Capture theory: the Moon formed elsewhere in the solar system and was later captured by Earth’s gravity.',
        'Fission theory: the Moon spun off from a rapidly rotating young Earth.',
        'Collision-ejection (giant impact) theory: a Mars-sized body struck the young Earth, and the ejected debris coalesced into the Moon.',
        'Cocreation theory: Earth and the Moon formed side by side at the same time from the same cloud of debris.'
      ],
      correct: 2,
      difficulty: 'E',
      explanation: 'The best-developed theory (first proposed in 1975) is that when Earth was 80–90% formed, a Mars-sized planetesimal called Theia struck it at an angle. Ejected debris formed a ring around Earth that quickly clumped into the Moon. It explains the Moon’s Earth-like rock, small iron core and lack of volatile elements.\n• "Capture theory…" — Capturing a large body into a near-circular orbit is extremely unlikely, and Moon rock is chemically too similar to Earth’s mantle.\n• "Fission theory…" — Earth could never have spun fast enough to fling off a Moon.\n• "Cocreation theory…" — Bodies formed from the same debris should have similar iron content, but the Moon is far less dense (3340 vs 5520 kg/m³).',
      takeaway: 'Moon origin = giant impact (collision-ejection) with Theia. Know why the alternatives fail: capture (unlikely orbit), fission (not enough spin), cocreation (wrong iron content).'
    },
    {
      source: 'New · Where the Moon came from: the giant impact',
      type: 'mcq',
      q: 'In simulations of the giant impact that formed the Moon, why does the Moon end up with only a small iron core?',
      choices: [
        'Most of the dense iron thrown out by the impact fell back onto Earth, while lighter rocky material formed the debris ring that became the Moon.',
        'The Moon formed beyond the snow line, where there was no iron.',
        'The Sun’s heat boiled the iron away from the young Moon.',
        'Theia was made entirely of ice, so it carried no iron.'
      ],
      correct: 0,
      difficulty: 'H',
      explanation: 'The impact ejected both mantle and core material, but most of the heavy iron fell back onto Earth. The surviving debris ring was mostly rock from the outer layers, so the Moon that formed from it has an Earth-mantle-like composition, a small core (about 330 km in radius) and a low average density (3340 kg/m³).\n• "formed beyond the snow line…" — The Moon formed right next to Earth, about 1 au from the Sun, well inside the snow line.\n• "The Sun’s heat boiled the iron away" — Iron does not boil away at the Moon’s distance; the impact’s heat drove off only volatile substances.\n• "Theia was made entirely of ice" — Theia was a rocky, Mars-sized planetesimal from the inner solar system.',
      takeaway: 'A good theory explains specific facts. The giant impact explains the Moon’s small iron core and low density (iron fell back), its Earth-like rock (made from Earth’s outer layers) and its missing volatiles (intense heat).'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'Why do most coastal locations on Earth have two high tides a day rather than one?',
      choices: [
        'The Sun raises one high tide and the Moon raises the other.',
        'The Moon’s pull is stronger on Earth’s near side than on its far side, stretching Earth into two bulges (toward and away from the Moon), and Earth rotates through both each day.',
        'The Moon orbits Earth twice each day.',
        'Winds push the oceans back and forth twice a day.'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'Tides come from the DIFFERENCE in the Moon’s pull across Earth: strongest on the near side, weaker at the center, weakest on the far side. That stretches Earth along the Earth–Moon line into two ocean bulges, one facing the Moon and one on the opposite side. As Earth spins once a day, each location passes through both bulges.\n• "The Sun raises one… and the Moon the other" — The Sun and the Moon each raise TWO bulges; the Sun’s are weaker and they combine to make spring and neap tides.\n• "The Moon orbits Earth twice each day" — The Moon takes about 27 days to orbit Earth.\n• "Winds push the oceans…" — Winds make waves, not the regular twice-daily tides.',
      takeaway: 'Tidal force = difference in gravity across a body, so it always produces two bulges (near side and far side). Two bulges + one rotation per day = two high tides per day.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'We always see the same side of the Moon from Earth because',
      choices: [
        'the Moon does not rotate at all.',
        'the far side is always in darkness.',
        'the Moon rotates exactly once on its axis for each orbit around Earth, a lock produced by tidal forces.',
        'Earth’s magnetic field holds the Moon in a fixed orientation.'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'This is synchronous rotation: the Moon’s rotation period equals its orbital period (about 27.3 days), so the same hemisphere always faces Earth. Earth’s tidal pull on bulges raised in the young Moon slowed its spin until it locked into this state.\n• "the Moon does not rotate at all" — A non-rotating Moon would show us all of its sides over the course of each orbit (see Fig 7-37).\n• "the far side is always in darkness" — The far side gets sunlight; it is fully lit at new Moon. “Far side” is not “dark side.”\n• "Earth’s magnetic field…" — Magnetism has nothing to do with it; the Moon has no global magnetic field to grab.',
      takeaway: 'Synchronous rotation = rotation period equals orbital period, caused by tidal locking. It is common for moons that orbit close to their planets.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'Lunar laser ranging shows that the distance between Earth and the Moon is slowly changing. What is happening?',
      choices: [
        'The Moon is spiraling inward by several meters per year and will eventually hit Earth.',
        'The distance is perfectly constant; only the measurements are changing.',
        'The Moon is moving away by about 1 kilometer per year.',
        'The Moon is moving away by a few centimeters per year, while Earth’s rotation slows down.'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'Tidal interactions transfer spin from Earth to the Moon’s orbit. Earth’s tidal bulge, carried slightly ahead of the Moon by Earth’s rotation, tugs the Moon forward so it spirals outward (about 3.8 cm per year, the figure test banks use), while the Moon’s pull on the bulge brakes Earth’s rotation, so days slowly lengthen. Laser pulses bounced off the Apollo retroreflectors measure the distance to within millimeters.\n• "spiraling inward…" — The Moon is receding, not approaching; it formed about 10 times closer than it is today.\n• "perfectly constant…" — The change has been measured directly by laser ranging.\n• "about 1 kilometer per year" — Far too fast; at that rate the Moon would have moved millions of kilometers over billions of years.',
      takeaway: 'Tides slowly trade Earth’s spin for the Moon’s distance: the Moon recedes (a few cm/yr) and Earth’s day lengthens. Laser ranging to Apollo reflectors is how we know.'
    },
    {
      source: 'New · Tides, synchronous rotation and the receding Moon',
      type: 'mcq',
      q: 'Spring tides (the greatest difference between high and low tide) occur when',
      choices: [
        'the Sun, Earth and Moon form a right angle, at first and third quarter Moon.',
        'Earth is closest to the Sun, in early January.',
        'it is springtime in the Northern Hemisphere.',
        'the Sun, Earth and Moon are lined up, at new Moon and full Moon.'
      ],
      correct: 3,
      difficulty: 'E',
      explanation: 'When the Sun, Earth and Moon line up (Sun and Moon on the same side at new Moon, or on opposite sides at full Moon), the Sun’s tidal bulges add to the Moon’s, giving the largest tidal range: spring tides. This happens twice a month, all year round.\n• "…a right angle, at first and third quarter Moon" — That produces NEAP tides, the smallest range, because the bulges partly cancel.\n• "Earth is closest to the Sun…" — Perihelion has only a minor effect; alignment is what matters.\n• "springtime…" — “Spring” here means the water springs up; it has nothing to do with the season.',
      takeaway: 'Lined up (new/full Moon) → spring tides, largest. Right angle (quarter Moons) → neap tides, smallest. Both happen twice every month.'
    }
  ],
  finalExam: [
    {
      source: 'New · final',
      type: 'mcq',
      q: 'Starting at the ground and going up, which list gives Earth’s atmospheric layers in the correct order?',
      choices: [
        'stratosphere, troposphere, ionosphere, mesosphere',
        'troposphere, stratosphere, mesosphere, ionosphere (thermosphere)',
        'troposphere, mesosphere, stratosphere, ionosphere',
        'ionosphere, mesosphere, stratosphere, troposphere'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'The troposphere (0–11 km, all weather) is at the bottom, then the stratosphere (11–50 km, ozone layer), the mesosphere (50–80 km, coldest), and the ionosphere or thermosphere (above ~80 km, ionized gas that reflects radio waves).\n• "stratosphere, troposphere, ionosphere, mesosphere" — Scrambled; the troposphere is the lowest layer.\n• "troposphere, mesosphere, stratosphere, ionosphere" — Swaps the middle two; the ozone-bearing stratosphere comes before the mesosphere.\n• "ionosphere, mesosphere, stratosphere, troposphere" — The correct layers but listed from the top down.',
      takeaway: 'Ground up: troposphere → stratosphere → mesosphere → ionosphere/thermosphere (“Toss, Stroke, Moan, Ignite”). Temperature falls, rises, falls, then rises again.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'How do geologists know that Earth’s outer core is liquid?',
      choices: [
        'Deep drilling has reached the outer core.',
        'Volcanoes erupt liquid iron from the outer core.',
        'From the way seismic waves (vibrations from earthquakes) travel through Earth, as recorded by seismographs around the world.',
        'Earth’s average density is lower than that of surface rock.'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'Earthquakes send seismic waves through the planet. Their speeds change at layer boundaries, and some kinds cannot pass through liquid at all, so the pattern of where waves do and do not arrive (recorded by seismographs worldwide) shows a liquid outer core around a solid inner core.\n• "Deep drilling…" — Drilling has penetrated only a small part of the crust; the core is about 2900 km down.\n• "Volcanoes erupt liquid iron…" — Lava is molten rock from the upper mantle or crust, not core iron.\n• "average density is lower…" — Backwards: Earth’s average density (5520 kg/m³) is HIGHER than surface rock, which tells us there is a dense core, but not that it is liquid.',
      takeaway: 'We “see” Earth’s interior with seismic waves; density tells us a dense core exists, and seismic waves tell us its structure (solid inner core, liquid outer core).'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'Why does the Moon’s far side have so few maria compared with the near side?',
      choices: [
        'Earth shielded the far side from impacts, so no basins formed there.',
        'The far side’s crust is about 15 km thicker, so lava from the interior had a harder time reaching the surface to flood the basins.',
        'The far side never receives sunlight, so lava froze before it could flow.',
        'The far side is younger, and its lava has not erupted yet.'
      ],
      correct: 1,
      difficulty: 'H',
      explanation: 'Maria formed when lava from the interior rose and flooded big impact basins. The near-side crust averages about 34–43 km thick, while the far-side crust is about 15 km thicker, so on the far side the lava rarely made it to the surface. Basins exist on the far side too (including a giant one near the south pole), but most were never flooded.\n• "Earth shielded the far side from impacts" — The far side is actually MORE heavily cratered; Earth is a tiny target in the sky and blocks almost nothing.\n• "The far side never receives sunlight" — It gets as much sunlight as the near side (it is fully lit at new Moon).\n• "The far side is younger…" — Its heavily cratered highlands are among the oldest surfaces on the Moon.',
      takeaway: 'Near side vs far side: same impacts, different crust. Thinner near-side crust let lava flood basins (maria); thicker far-side crust kept it highland. And “far side” never means “dark side.”'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'Which statement about the ages of lunar rocks is correct?',
      choices: [
        'Highland anorthosite (about 4.0–4.3 billion years old) is older than mare basalt (about 3.1–3.8 billion years old).',
        'Mare basalt is older than the highland rocks, because the maria formed first.',
        'All Moon rocks are less than 1 billion years old.',
        'Highland and mare rocks formed at the same time, about 4.6 billion years ago.'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'The Moon’s original crust of anorthosite solidified first, 4.0–4.3 billion years ago, from low-density material that floated on the molten young Moon. Later, lava from the interior flooded big impact basins, solidifying as mare basalt 3.1–3.8 billion years ago. Little has changed in the past 3 billion years.\n• "Mare basalt is older…" — Backwards; the maria have fewer craters precisely because they are younger.\n• "All Moon rocks are less than 1 billion years old" — The Moon has been geologically quiet for about 3 billion years; its rocks are very old.\n• "…formed at the same time, about 4.6 billion years ago" — 4.6 billion years is the age of the solar system; the two rock types formed at different times.',
      takeaway: 'Lunar timeline: magma-ocean crust (highland anorthosite, ~4.0–4.3 billion yr) → heavy bombardment → lava flooding of basins (mare basalt, ~3.1–3.8 billion yr) → quiet ever since.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'How do astronomers measure the distance between Earth and the Moon to within a few millimeters?',
      choices: [
        'By timing radar echoes bounced off the Sun',
        'By measuring the Moon’s parallax from two observatories',
        'By measuring the Moon’s angular size and comparing it with its known diameter',
        'By timing laser pulses reflected back by retroreflectors that Apollo astronauts left on the Moon'
      ],
      correct: 3,
      difficulty: 'E',
      explanation: 'Observatories fire laser pulses at the Laser Ranging RetroReflectors placed on the Moon by Apollo astronauts. The round-trip travel time of the light, multiplied by the speed of light and halved, gives the distance to within a few millimeters, precise enough to detect the Moon receding a few centimeters per year.\n• "radar echoes bounced off the Sun" — The Sun has no surface to bounce radar from, and it says nothing about the Moon’s distance.\n• "parallax from two observatories" — Parallax works, but it is far less precise than millimeters.\n• "angular size…" — Gives only a rough distance.',
      takeaway: 'Distance = speed of light × round-trip time ÷ 2. Timing light (radar, lasers) is the most precise way to measure distances within the solar system.'
    }
  ]
};
