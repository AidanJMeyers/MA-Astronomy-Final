import React from 'react';
import { Callout, Table, Eq, Worked, Figure, ExamTip, Mnemonic, AnchorImage } from '../components/Visual.jsx';

// ---------------------------------------------------------------------------
// Local diagram for Chapter 20
// ---------------------------------------------------------------------------

const AX = '#334155';

/** Variable with a subscript, e.g. f with subscript p (Drake-equation factors). */
function Sub({ b, s }) {
  return <span>{b}<sub>{s}</sub></span>;
}

/** The Sun's habitable zone drawn to a linear scale (conservative ≈ 0.95–1.4 au, plus a wider modern estimate). */
function HabitableZone({ maxWidth = 560 }) {
  const W = 560, H = 175, x0 = 40, x1 = 540, y = 80;
  const X = (au) => x0 + (au / 2) * (x1 - x0);
  const planets = [
    { n: 'Mercury', a: 0.39, r: 4, c: '#9ca3af' },
    { n: 'Venus', a: 0.72, r: 7, c: '#e8c27a' },
    { n: 'Earth', a: 1.0, r: 7, c: '#3b82f6' },
    { n: 'Mars', a: 1.52, r: 5, c: '#d9653b' }
  ];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth }} role="img" aria-label="The Sun's habitable zone with Venus too hot, Earth inside, and Mars too cold">
      <rect x={X(1.37)} y={34} width={X(1.7) - X(1.37)} height={98} fill="#bbf7d0" opacity="0.6" stroke="#16a34a" strokeDasharray="4 3" />
      <rect x={X(0.95)} y={34} width={X(1.37) - X(0.95)} height={98} fill="#86efac" opacity="0.75" />
      <text x={(X(0.95) + X(1.37)) / 2} y={26} fontSize="11" fontWeight="600" textAnchor="middle" fill="#166534">habitable zone</text>
      <text x={(X(0.95) + X(1.37)) / 2} y={126} fontSize="9" textAnchor="middle" fill="#166534">liquid water possible</text>
      <text x={(X(1.37) + X(1.7)) / 2} y={126} fontSize="8" textAnchor="middle" fill="#166534">wider newer estimate</text>
      <text x={X(0.45)} y={40} fontSize="11" textAnchor="middle" fill="#b91c1c" fontWeight="600">too hot</text>
      <text x={X(1.86)} y={40} fontSize="11" textAnchor="middle" fill="#1d4ed8" fontWeight="600">too cold</text>
      <circle cx={x0} cy={y} r="18" fill="#facc15" stroke="#ca8a04" />
      <text x={x0} y={y + 34} fontSize="10" textAnchor="middle" fill={AX}>Sun</text>
      {planets.map((p) => (
        <g key={p.n}>
          <circle cx={X(p.a)} cy={y} r={p.r} fill={p.c} stroke={AX} />
          <text x={X(p.a)} y={y + 24} fontSize="10" textAnchor="middle" fill={AX}>{p.n}</text>
        </g>
      ))}
      <line x1={x0} y1={148} x2={x1} y2={148} stroke={AX} strokeWidth="1.2" />
      {[0, 0.5, 1, 1.5, 2].map((a) => (
        <g key={a}>
          <line x1={X(a)} y1={148} x2={X(a)} y2={153} stroke={AX} />
          <text x={X(a)} y={166} fontSize="10" textAnchor="middle" fill={AX}>{a} au</text>
        </g>
      ))}
    </svg>
  );
}

const IMG = 'ch20_astrobiology/';

export default {
  id: 20,
  label: 'Ch 20',
  longLabel: 'Chapter 20',
  title: 'Astrobiology',
  subtitle: 'Carbon chemistry and water, organic molecules in space, the Miller–Urey experiment, habitable zones and exoplanets, extremophiles, where to look in the solar system, the Drake equation, SETI and the water hole, and messages we have sent',
  objective:
    'Astrobiology asks what life needs, where else it might exist, and how we would find it. The chapter explains why life as we know it is built on carbon and liquid water, shows that life’s chemical building blocks form naturally (in space and in the Miller–Urey experiment), defines the habitable zone around stars and in the Galaxy, and uses Earth’s extremophiles to justify searching Mars, Europa and Enceladus. It ends with the Drake equation, the radio search for extraterrestrial intelligence (SETI) in the quiet “water hole,” and the messages humans have sent into space. The final asks you to recall the Drake equation’s purpose and form, the classic Miller–Urey gases, why carbon and water, what the habitable zone is, why Europa is a target, and the fact that no extraterrestrial signal or life has ever been confirmed.',
  blocks: [
    // -----------------------------------------------------------------------
    {
      id: 'life-chemistry',
      title: 'What life needs: carbon, water & energy',
      subtitle: 'Why searches assume carbon chemistry, why not silicon, and what the Viking landers looked for',
      images: [
        { src: IMG + 'ch20_s005_1.jpg', alt: 'Diagram contrasting linear chains of two-bond atoms with branching chains of four-bond carbon, illustrated by glucose', caption: 'Slide 5 — Fig 20-2: atoms that bond to only two others make simple chains; carbon’s four bonds allow the complex, branching molecules life needs (e.g., glucose).' },
        { src: IMG + 'ch20_s008_1.jpg', alt: 'A puddle of silicone gel and a hard quartz crystal', caption: 'Slide 8 — Fig 20-3: silicon’s compounds are either too inert and soft (silicone gel) or too rigid (quartz).' }
      ],
      content: (
        <>
          <p><strong>Astrobiology</strong> is the study of the origin, evolution, distribution and future of life in the universe. Because we know of exactly one example of life — Earth’s — scientists start from what all Earth life shares: it is built from <strong>carbon-based (organic) molecules</strong>, it needs <strong>liquid water</strong>, and it runs on an <strong>energy source</strong> (sunlight or chemical energy). The search for life elsewhere is mostly a search for places that offer all three.</p>
          <p><strong>Why carbon?</strong> To build the long, complicated molecules that store information and run a cell (proteins, sugars, DNA), you need an atom that can link to <em>many</em> neighbors at once. Atoms that can bond strongly to only two others can only make straight chains or loops, and an atom that makes just one bond ends a chain (Fig 20-2a). <strong>Carbon can bond with four other atoms</strong>, so it forms branching chains, rings and three-dimensional frameworks — the backbone of every <strong>organic molecule</strong>. Glucose, a sugar many organisms use as food, is a nonlinear molecule of carbon, hydrogen and oxygen. Carbon is also <strong>abundant</strong>: it is one of the most common elements in the universe, made in stars. Abundant + versatile is why searches for life assume carbon chemistry.</p>
          <p><strong>Why not silicon?</strong> Silicon sits right below carbon in the periodic table and can also make four bonds, so science fiction loves silicon-based aliens. But any element other than carbon that makes three or more bonds produces compounds that are <strong>too soft, too hard, too reactive or too inert</strong> to support life. Silicon–oxygen chains (silicone) are <strong>too inert</strong> to react quickly and form gels or liquids; silicon–oxygen networks are <strong>rigid</strong>, like quartz. Note also that carbon’s oxide, CO₂, is a gas that organisms can easily breathe out, while silicon’s oxide, SiO₂, is solid sand.</p>
          <p><strong>Why liquid water?</strong> Water is an excellent <strong>solvent</strong>: it dissolves many substances, so molecules can move around, meet and react. It stays liquid over a wide range of temperatures, and its ice floats, insulating lakes and oceans beneath. That is why “follow the water” is the guiding rule, and why the habitable zone (block 3) is defined by liquid water.</p>
          <Callout kind="info" title="“Organic” does not mean “alive”">An <strong>organic molecule</strong> is simply a carbon-based molecule (usually with hydrogen). Organic molecules can be made without life — in interstellar clouds, meteorites and lab flasks (block 2). Finding organics somewhere is promising, but it is not evidence of life.</Callout>
          <p><strong>The first search on another planet.</strong> In 1976 NASA’s two <strong>Viking landers</strong> set down on Mars carrying experiments, several chosen with input from astronomer and science popularizer <strong>Carl Sagan</strong>, to test the soil for signs of metabolism (microbes eating nutrients and giving off gas). Some tests gave puzzling, active-looking results, but no organic molecules were detected in the soil, and most scientists concluded that the reactions came from <strong>non-biological soil chemistry</strong> (reactive oxidizing compounds). Viking found no convincing evidence of life — and no life has been confirmed beyond Earth since.</p>
          <AnchorImage src={IMG + 'ch20_s004_1.jpg'} alt="Carl Sagan posing next to a model of the Viking lander in Death Valley" caption="Slide 4 — Fig 20-1: Carl Sagan with a model of the Viking lander in Death Valley, California." />
          <Table
            headers={['Requirement', 'Why life needs it', 'What it means for the search']}
            rows={[
              ['Carbon-based (organic) molecules', 'Carbon’s 4 bonds build complex, branching molecules', 'Look for organic chemistry'],
              ['Liquid water', 'Solvent in which molecules dissolve, move and react', '“Follow the water”: habitable zones, subsurface oceans'],
              ['Energy source', 'Powers chemistry: sunlight, or chemical energy from rocks and vents', 'Even dark, ice-covered oceans can qualify if heated from inside']
            ]}
          />
          <Mnemonic title="Carbon gets around" means="Carbon bonds to 4 atoms at once → complex organic chains and rings; silicon’s compounds are too inert (silicone) or too rigid (quartz).">Carbon is the biggest slut on the periodic table: it hooks up with four partners at once and builds branching chains, rings and full-on molecular orgies — that’s why life is built on it. Silicon tries the same thing and ends up either a limp gel (silicone — yes, the implant stuff) or rock-hard quartz. Neither one can keep a party going.</Mnemonic>
          <ExamTip>Quiz 18–19 #11 asked why searches are based on carbon chemistry (carbon is abundant and versatile in forming complex, long-chain molecules). Variants: why silicon is a poor substitute, what an organic molecule is, why liquid water matters, and what the Viking landers found (no convincing evidence of life).</ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'building-blocks',
      title: 'Life’s building blocks: in space and in a flask',
      subtitle: 'Organic molecules in clouds, comets and meteorites; the Miller–Urey experiment',
      images: [
        { src: IMG + 'ch20_s011_1.jpg', alt: 'Diagram of the Miller–Urey apparatus: boiling water, a flask of primitive atmosphere gases with electrodes, a condenser, and a trap where organic molecules collect', caption: 'Slide 11 — Fig 20-5a: Miller–Urey experiment (updated version): boiling water, gases (H₂O, CO₂, N₂, H₂), electric sparks, condenser, organic molecules collecting.' },
        { src: IMG + 'ch20_s010_1.jpg', alt: 'Cut slice of the dark Allende carbonaceous chondrite meteorite with light-colored inclusions', caption: 'Slide 10 — Fig 20-4: a piece of the Allende meteorite, a carbonaceous chondrite that fell in Mexico in 1969.' }
      ],
      content: (
        <>
          <p><strong>The ingredients are everywhere.</strong> The chemical building blocks of life exist throughout the Milky Way. Radio astronomers have identified hundreds of molecules in cold <strong>interstellar clouds</strong>, many of them organic (formaldehyde, alcohols, and more), along with water ice. Organic molecules and water also show up in <strong>comets</strong>, in <strong>newly forming star and planet systems</strong>, and in certain <strong>meteorites</strong>.</p>
          <p><strong>Carbonaceous chondrites</strong> are stony meteorites that date back to the formation of the solar system, about 4.6 billion years ago. They contain a few percent carbon in the form of organic compounds — including <strong>amino acids</strong>, the building blocks of proteins — as well as water-bearing minerals. The Allende meteorite (Mexico, 1969) is a famous example; the Murchison meteorite, which fell in Australia the same year, contains dozens of amino acids. Comets and meteorites like these may have delivered organic molecules and water to the young Earth.</p>
          <p><strong>The Miller–Urey experiment.</strong> In 1953 Stanley Miller, a graduate student working with Harold Urey, tried to recreate the early Earth in a sealed glass apparatus. Water boiling in one flask played the <strong>ocean</strong>; a second flask held the gases then believed to make up Earth’s primitive atmosphere; <strong>electric sparks</strong> between electrodes played the role of <strong>lightning</strong>; and a condenser cooled the vapor so it “rained” back down. Within days the water turned brown with organic compounds, including several <strong>amino acids</strong>.</p>
          <Table
            headers={['Part of the apparatus', 'What it represents']}
            rows={[
              ['Boiling water', 'Early ocean (and evaporation)'],
              ['Flask of gases', 'Primitive atmosphere'],
              ['Electric sparks', 'Lightning (energy source)'],
              ['Condenser', 'Rain'],
              ['Trap where brown liquid collects', 'Organic molecules (amino acids) accumulating in the sea']
            ]}
          />
          <Callout kind="warn" title="Classic gases vs the updated version on your slide">The <strong>classic 1953 experiment</strong> used <strong>methane (CH₄), ammonia (NH₃), water (H₂O) and hydrogen (H₂)</strong>. Geologists now think the early atmosphere was mostly CO₂ and N₂, so <strong>modern versions</strong> — the one drawn in Fig 20-5 — use <strong>H₂O, CO₂, N₂ and H₂</strong>, and they still make many organic compounds. If a question says “classic” or “original” Miller–Urey, answer CH₄, NH₃, H₂O, H₂.</Callout>
          <AnchorImage src={IMG + 'ch20_s013_1.jpg'} alt="Harold Urey looking at the glass flasks and tubes of the experiment" caption="Slide 13 — Fig 20-5b: Harold Urey observing the experiment." />
          <p><strong>What it proved — and what it didn’t.</strong> The experiment, repeated in many modern versions, shows that numerous organic compounds important to life can be synthesized from simple gases plus energy. That supports the hypothesis that <strong>life on Earth arose through ordinary chemical reactions</strong>, with no special ingredient. It did <strong>not</strong> create life: going from amino acids to a self-copying cell is a huge, still-unsolved step. Put together with organics in meteorites and space, the lesson is that the raw materials for life are common and easy to make, so they were probably available on many young planets.</p>
          <Mnemonic title="Classic Miller–Urey recipe" means="Classic gases: CH₄ (methane), NH₃ (ammonia), H₂O, H₂ + electric sparks (lightning) → amino acids. Updated: H₂O, CO₂, N₂, H₂.">Life started as a fart-and-piss cocktail: take methane (fart gas), ammonia (the piss smell), water and hydrogen, zap it with lightning, and a week later the flask is full of brown amino-acid goo. The 1953 classic is the fart-and-piss version; the updated slide version swaps in CO₂ and N₂ (stale breath).</Mnemonic>
          <ExamTip>Quiz 18–19 #12 asked which gases were used in the classical Urey–Miller experiment (CH₄, NH₃, H₂O, H₂). Expect variants: what the sparks represented (lightning), what the experiment showed (organic molecules such as amino acids form from simple gases + energy, supporting a chemical origin of life), and where else organic molecules are found (interstellar clouds, comets, carbonaceous chondrites, planet-forming disks).</ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'habitable-zones',
      title: 'Habitable zones & the search for Earthlike planets',
      subtitle: 'The right star, the right distance, the right planet, the right part of the Galaxy',
      images: [
        { src: IMG + 'ch20_s015_1.jpg', alt: 'Textbook figure of the Milky Way’s galactic habitable zone and a star’s planetary habitable zone, with requirements for the star, the planet and the neighborhood', caption: 'Slide 15 — Fig 20-6: habitable zones for life — in the Galaxy and around a star — with requirements for the star, the planet and its neighbors.' }
      ],
      content: (
        <>
          <p><strong>The habitable zone.</strong> The <strong>habitable zone</strong> (circumstellar or planetary habitable zone) is the range of distances from a star within which a planet’s surface temperature would allow <strong>liquid water</strong>. Too close and water boils away; too far and it freezes. For our Sun, conservative estimates put it at roughly 0.95 to 1.4 au. <strong>Venus</strong> (0.72 au) is inside the inner edge, which is why it suffered a runaway greenhouse. <strong>Mars</strong> (1.52 au) is just beyond the outer edge. <strong>Only Earth</strong> lies inside it.</p>
          <Figure caption="The Sun’s habitable zone drawn to scale. Venus is too hot, Mars too cold; only Earth is inside the conservative zone. Some newer models stretch the outer edge toward ~1.7 au, but Mars is too small to hold the thick atmosphere it would need.">
            <HabitableZone />
          </Figure>
          <p><strong>The right kind of star</strong> (Fig 20-6):</p>
          <ul className="list-disc ml-6 space-y-1">
            <li><strong>Not too massive.</strong> A massive, hot star uses up its hydrogen so fast that it leaves the main sequence within millions of years, before life could evolve on any of its planets. On Earth, life took roughly a billion years to appear and billions more to become complex.</li>
            <li><strong>Not too small.</strong> A dim red dwarf’s habitable zone is so close to the star that a planet there would be locked in <strong>synchronous rotation</strong>, one side always facing the star. Water on the sunlit side would vaporize and end up frozen on the permanently dark side.</li>
          </ul>
          <p><strong>The right kind of planet:</strong> a <strong>terrestrial planet with a solid surface</strong>; <strong>enough mass</strong> for its gravity to hold an atmosphere and oceans (Mars fails here); a <strong>comfortable distance</strong> from its star so water can be liquid; and a <strong>stable, nearly circular orbit</strong>, since a very elliptical orbit would swing the temperature wildly. <strong>The right neighborhood:</strong> one or more large Jovian planets whose gravity clears away many comets and meteoroids, cutting down on catastrophic impacts.</p>
          <p><strong>The galactic habitable zone.</strong> Location within the Milky Way matters too. <strong>Too close to the center</strong>, stars are crowded, so close encounters can disrupt planetary systems, and frequent bursts of lethal radiation come from supernovae and the central supermassive black hole. <strong>Too far out</strong>, stars are deficient in elements heavier than hydrogen and helium, so they lack the materials to build Earthlike planets and the chemistry of life. The Sun sits in the in-between ring.</p>
          <p><strong>Searching for Earthlike planets.</strong> Since the 1990s astronomers have found thousands of <strong>exoplanets</strong> (planets orbiting other stars), mainly by two methods from Chapter 6. The <strong>transit method</strong> (used by the Kepler and TESS space telescopes) watches for the tiny, regular dimming when a planet passes in front of its star. The <strong>radial-velocity (Doppler) method</strong> detects the star’s small wobble as the planet tugs on it. These surveys show that most stars have planets and that rocky, Earth-sized planets in habitable zones are common: there are examples around the nearest star, Proxima Centauri, and around the red dwarf TRAPPIST-1. The next step is to analyze their atmospheres for <strong>biosignatures</strong>, gases such as oxygen or ozone together with methane, that are hard to keep in the air without living things constantly producing them. So far none has been confirmed.</p>
          <Table
            headers={['Requirement', 'Why', 'Failure example']}
            rows={[
              ['Star not too massive', 'Must stay on the main sequence long enough for life to evolve', 'O and B stars die in a few million years'],
              ['Star not too small', 'Habitable zone so close that the planet is tidally locked', 'Dim red dwarfs: one side bakes, the other freezes'],
              ['In the planetary habitable zone', 'Liquid water on the surface', 'Venus (too hot), Mars (too cold)'],
              ['Terrestrial, solid surface', 'Somewhere for oceans and land', 'Jovian planets'],
              ['Enough mass', 'Gravity to hold an atmosphere and oceans', 'Mars, the Moon, Mercury'],
              ['Stable, nearly circular orbit', 'Avoids extreme temperature swings', 'Highly eccentric orbits'],
              ['Jovian neighbor(s)', 'Clears out comets and meteoroids', 'Constant bombardment'],
              ['In the galactic habitable zone', 'Enough heavy elements, not too much radiation or crowding', 'Galactic center (dangerous) or far outskirts (metal-poor)']
            ]}
          />
          <Callout kind="warn" title="Habitable ≠ inhabited">Being in a habitable zone means liquid water is <em>possible</em> on the surface. It doesn’t mean the planet has water, an atmosphere or life. And the zone isn’t the only place water can exist: moons heated from inside (Europa, Enceladus) can hide liquid oceans far outside it (block 4).</Callout>
          <Mnemonic title="The Goldilocks zone" means="Habitable zone = distance range where surface water stays liquid; for the Sun only Earth is in it (Venus too hot, Mars too cold).">The habitable zone is the Goldilocks bed: Venus is the sweaty, overheated hookup, Mars is the frigid blue-balls tundra, and Earth is the one that’s juuust right — wet enough for the action to keep flowing (liquid water).</Mnemonic>
          <ExamTip>Quiz 18–19 #20 asked which planets the Sun’s habitable zone includes (only Earth), and #13 asked which solar-system object seems the only one able to foster an advanced civilization (Earth). Expect variants on the definition (liquid water on the surface), why very massive or very small stars are poor hosts, the galactic habitable zone, and how astronomers search for Earthlike exoplanets (transits, Doppler wobble, atmospheric biosignatures).</ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'extremophiles-targets',
      title: 'Extremophiles & where to look in our solar system',
      subtitle: 'Life in boiling springs and dark vents — so search under the ice of Europa and Enceladus, and below Mars’s surface',
      images: [
        { src: IMG + 'ch20_s017_1.jpg', alt: 'Colorful hot spring in Yellowstone with microbial mats, and a microscope inset of heat-loving microbes', caption: 'Slide 17 — Fig 20-7a: hyperthermophiles (heat-loving microbes) living in 80–100°C water at Yellowstone.' },
        { src: IMG + 'ch20_s019_1.jpg', alt: 'Tube worms with red plumes clustered around a deep-sea hydrothermal vent', caption: 'Slide 19 — Fig 20-7b: tube worms with hemoglobin-red plumes around black smokers more than 3 km under water.' }
      ],
      content: (
        <>
          <p><strong>Extremophiles</strong> are organisms that thrive in conditions that would kill most life. They have transformed ideas about where life could exist. <strong>Hyperthermophiles</strong> (“extreme heat lovers”) live in water between <strong>80°C and 100°C</strong> (176–212°F), such as the hot springs of Yellowstone. Microbes also live <strong>deep inside Earth’s crust</strong>, kilometers down in solid rock, in <strong>lakes sealed far beneath the Antarctic ice</strong>, and in extremely salty, acidic or radioactive environments. Life has been found in even the harshest environments on Earth that have liquid water.</p>
          <p><strong>Life without sunlight.</strong> On the ocean floor more than 3 km down, superheated, mineral-rich water gushes from vents called <strong>black smokers</strong>. Around them live dense communities — <strong>tube worms</strong> with red, hemoglobin-rich plumes, clams, shrimp — even though no sunlight reaches them. Their food chain starts with bacteria that get energy from <strong>chemicals</strong> (such as hydrogen sulfide) in the vent water instead of from light. This is the key insight for astrobiology: an ecosystem can run on <strong>liquid water + chemical energy from a planet’s interior</strong>, with no Sun required.</p>
          <p><strong>So where should we look?</strong> Most scientists are open to the possibility that <strong>primitive (microbial) life</strong> exists elsewhere in the solar system, in places with liquid water and energy:</p>
          <Table
            headers={['Target', 'Why it is interesting', 'Status']}
            rows={[
              ['Mars', 'Rivers and lakes in the past; water ice in caps and permafrost today; possible underground brines', 'Viking (1976) found no life; rovers found ancient lakebeds and organic molecules; samples being collected'],
              ['Europa (Jupiter)', 'Strong evidence for a salty liquid-water ocean beneath its ice shell, kept warm by tidal heating from Jupiter', 'Prime target; NASA’s Europa Clipper is on its way'],
              ['Enceladus (Saturn)', 'Geysers at its south pole spray water from an underground ocean into space; Cassini found salts, organics and signs of hot-water chemistry in them', 'Prime target'],
              ['Ganymede & Callisto (Jupiter)', 'Likely deep liquid-water layers between ice layers', 'Possible but less accessible'],
              ['Titan (Saturn)', 'Thick nitrogen atmosphere rich in organic molecules; lakes of liquid methane and ethane (too cold for liquid water at the surface)', 'Interesting prebiotic chemistry; a lander mission is planned']
            ]}
          />
          <p>The discovery of liquid water beneath the surfaces of moons like Europa and Ganymede was an important advance, because it multiplied the places where life could exist, far outside the Sun’s habitable zone. Even so, these would be dark, ice-covered oceans: at best they might hold microbes. <strong>Earth is the only object in the solar system that seems capable of fostering an advanced civilization</strong>, and <strong>no life of any kind has yet been confirmed beyond Earth</strong>.</p>
          <Callout kind="warn" title="What has NOT been found">No microbes on Mars, no signals from Europa, no vegetation anywhere, and no accepted microbial fossils in meteorites (ALH84001’s are disputed). Answers claiming “the discovery of life on …” are wrong.</Callout>
          <Mnemonic title="Tube worms & hot-tub microbes" means="Extremophiles: hyperthermophiles in 80–100°C water; tube worms at black smokers >3 km deep run on chemical energy, not sunlight → life needs water + energy, not necessarily the Sun.">Some microbes like it HOT — they live in 80–100°C hot tubs. And 3 km down in the pitch-black ocean, red-tipped tube worms (the most phallic animals on Earth) stand around black smokers getting off on chemical energy, no sunlight needed. Moral: if there’s water and a heat source, life will find a way to party.</Mnemonic>
          <Mnemonic title="Where to look for aliens" means="Europa: ocean under ice. Enceladus: geysers from an underground ocean. Mars: was wet, ice underground now. Titan: organic smog, methane lakes.">Europa is wet under the ice; Enceladus literally squirts its ocean out of its south pole; Mars used to be wet and still has ice under the sheets; Titan is a smoggy organic gas station with methane lakes. Wet and warm inside — that’s where we go looking.</Mnemonic>
          <ExamTip>Quiz 18–19 #14 (life has been found in even the harshest environments on Earth), #15 (Europa targeted because of strong evidence for liquid water beneath its ice), #10 (the discovery of liquid water on Europa, Ganymede and elsewhere was an important advance) and #13 (only Earth can foster an advanced civilization). Variants: why the tube-worm ecosystems matter (energy without sunlight), why Enceladus is a target (water geysers), and why Mars remains a target (past water, underground ice).</ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'drake-equation',
      title: 'The Drake equation',
      subtitle: 'Estimating how many communicating civilizations share our Galaxy',
      images: [
        { src: IMG + 'ch20_s001_1.jpg', alt: 'Artist’s view of the Milky Way with a small red circle around the Sun’s neighborhood', caption: 'Slide 1 — the red circle around the Sun marks the region of the Milky Way in which astronomers have searched for extraterrestrial intelligence — a tiny part of the Galaxy.' }
      ],
      content: (
        <>
          <p>In 1961 the radio astronomer <strong>Frank Drake</strong> wrote down a way to organize our ignorance about alien civilizations. The <strong>Drake equation</strong> estimates <strong>N</strong>, the number of <strong>technologically advanced civilizations in the Milky Way Galaxy</strong> whose radio transmissions we might detect right now. It does this by breaking the question into a chain of factors and <strong>multiplying</strong> them together:</p>
          <Eq label="Drake equation">N = R<sub>*</sub> × <Sub b="f" s="p" /> × <Sub b="n" s="e" /> × <Sub b="f" s="l" /> × <Sub b="f" s="i" /> × <Sub b="f" s="c" /> × L</Eq>
          <Table
            headers={['Factor', 'Meaning', 'How well we know it']}
            rows={[
              [<>R<sub>*</sub></>, 'Rate at which suitable (Sun-like) stars form in the Galaxy, per year', 'Fairly well known (a few per year)'],
              [<Sub b="f" s="p" />, 'Fraction of those stars that have planets', 'Now measured: most stars have planets'],
              [<Sub b="n" s="e" />, 'Number of planets per planetary system with an environment suitable for life (in the habitable zone)', 'Being measured by exoplanet surveys'],
              [<Sub b="f" s="l" />, 'Fraction of suitable planets on which life actually arises', 'Unknown (one example: Earth)'],
              [<Sub b="f" s="i" />, 'Fraction of life-bearing planets where intelligence evolves', 'Unknown'],
              [<Sub b="f" s="c" />, 'Fraction of intelligent species that develop technology and communicate (e.g., by radio)', 'Unknown'],
              ['L', 'Average lifetime of a technological, communicating civilization (years)', 'Completely unknown — the biggest wildcard']
            ]}
          />
          <p><strong>Why multiply?</strong> Each factor is a requirement that must be met, and each fraction trims the number down. Multiplying the probabilities gives the expected count; if <em>any</em> factor were zero, N would be zero. The first three factors are astronomy, and exoplanet discoveries are steadily pinning them down. The last four are biology and sociology, and nobody knows them. That is why <strong>estimates range from one (just us) to millions</strong>. The lifetime L matters enormously: a civilization that broadcasts for only a century before destroying itself or going quiet is very unlikely to overlap in time with ours.</p>
          <Worked
            title="Worked example — one set of guesses"
            given="R* = 1 per year, fp = 1, ne = 0.2, fl = 0.5, fi = 0.1, fc = 0.1, L = 10,000 years"
            steps={[
              'Multiply the fractions: 1 × 0.2 × 0.5 × 0.1 × 0.1 = 0.001.',
              'Multiply by the star-formation rate: 1 per year × 0.001 = 0.001 new communicating civilizations per year.',
              'Multiply by how long each one lasts: 0.001 per year × 10,000 years = 10.',
              'Change only L to 100 years and N drops to 0.1 — probably nobody else is on the air right now. Change L to 10 million years and N = 10,000.'
            ]}
            answer="N ≈ 10 communicating civilizations in the Milky Way (with these guesses)"
          />
          <Callout kind="warn" title="Common Drake-equation traps">It estimates civilizations in <strong>our Galaxy</strong>, not the whole universe. It counts <strong>technologically advanced (communicating)</strong> civilizations, not just habitable planets or primitive life. Its factors are <strong>multiplied</strong>, not added or subtracted. And it doesn’t prove anyone is out there; it organizes the guesses.</Callout>
          <p>The picture on this slide makes a sobering point: everywhere we have searched for signals so far lies within a small region around the Sun (red circle). Even if the Galaxy held thousands of civilizations, we may simply not have looked in the right place, at the right frequency, at the right time.</p>
          <Mnemonic title="Drake equation terms, in order" means="N = R* × fp × ne × fl × fi × fc × L: star-formation Rate, fraction with Planets, Number of habitable planets, fraction with Life, fraction Intelligent, fraction Communicating, Lifetime.">“<strong>R</strong>owdy <strong>P</strong>orn-stars <strong>N</strong>eed <strong>L</strong>ube, <strong>I</strong>ntimacy, <strong>C</strong>ondoms &amp; <strong>L</strong>ongevity” → Rate of star birth, fraction with Planets, Number habitable, fraction with Life, fraction Intelligent, fraction Communicating, Lifetime. And it’s a product: you need ALL of them at the same time — miss one (a zero anywhere) and nobody gets laid (N = 0).</Mnemonic>
          <ExamTip>Quiz 18–19 #18 asked what the Drake equation predicts (the number of technically advanced civilizations in the Milky Way), and #19 asked how it combines the factors (the product of all the probabilities). Variants: what L means (lifetime of a communicating civilization), why estimates range from one to millions (the biological factors are unknown), and which item is NOT one of the factors.</ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'seti',
      title: 'SETI: listening at the water hole',
      subtitle: 'Why radio, why 3–30 cm, the Arecibo telescope, and what we’ve heard (nothing)',
      images: [
        { src: IMG + 'ch20_s021_1.jpg', alt: 'Graph of background radio noise versus wavelength with a low-noise valley between about 3 and 30 cm marked by the H and OH lines', caption: 'Slide 21 — Fig 20-8: the “water hole,” a quiet band from about 3 to 30 cm between galactic noise and absorption by Earth’s atmosphere; the H and OH lines sit inside it.' },
        { src: IMG + 'ch20_s023_1.jpg', alt: 'Aerial view of the giant Arecibo radio dish set into a valley in Puerto Rico', caption: 'Slide 23 — Fig 20-9: the 305-m Arecibo radio telescope, Puerto Rico, used in SETI searches.' }
      ],
      content: (
        <>
          <p><strong>SETI</strong> stands for the <strong>Search for Extra-Terrestrial Intelligence</strong>: using radio telescopes to listen for signals from other technological, self-aware life in the Galaxy. Note what it is <em>not</em>: SETI doesn’t look for microbes (that’s the job of Mars rovers and Europa missions), and it isn’t about invaders or UFOs.</p>
          <p><strong>Why radio?</strong> Radio waves travel at the speed of light, pass easily through interstellar gas and dust that would block visible light, and are cheap to produce in large amounts. They are what our own civilization has used to broadcast for about a century. If other civilizations reason the same way, radio is the natural channel. SETI is mainly done at frequencies where radio waves pass most easily through the interstellar medium.</p>
          <p><strong>The water hole.</strong> The sky is noisy at most radio wavelengths. At long wavelengths, natural radio emission from our Galaxy drowns out weak signals; at short wavelengths, water vapor and oxygen in Earth’s atmosphere absorb and emit strongly. In between, from about <strong>3 to 30 cm</strong> (roughly 1–10 GHz), lies a valley of relatively <strong>little cosmic noise</strong> (Fig 20-8). Inside it are two natural landmarks every radio astronomer in the Galaxy would know: the <strong>21-cm line of hydrogen (H)</strong> and the <strong>18-cm lines of hydroxyl (OH)</strong>. Since H + OH = H₂O, this quiet band was nicknamed the <strong>water hole</strong>, a fitting place for water-based life forms to meet. Some scientists suggest it is well suited for interstellar communication.</p>
          <p><strong>The searches.</strong> The first SETI search, Drake’s Project Ozma in <strong>1960</strong>, listened to two nearby Sun-like stars and heard nothing. Later projects used the <strong>Arecibo Observatory</strong> in Puerto Rico, a <strong>305-m (1000-ft)</strong> dish that was for decades the world’s largest single radio telescope. Your slide calls it the “second largest” because China’s 500-m FAST telescope was completed in 2016. Arecibo was used in an all-sky survey with an antenna in California’s Mojave Desert, and an antenna in Canberra, Australia, joined the network in 1996. (Arecibo collapsed in 2020, after the textbook was written.) Modern searches, such as the Allen Telescope Array and the Breakthrough Listen project, monitor <strong>millions to billions of frequency channels</strong> at once with computers sifting for narrow-band signals that nature can’t make.</p>
          <p><strong>Results so far: nothing.</strong> <strong>No signal from an extraterrestrial civilization has ever been detected.</strong> A few intriguing one-time blips (such as the 1977 “Wow!” signal) never repeated, so they don’t count. Note also the imbalance: we <strong>listen</strong> in the water hole on many frequencies, but humanity has made <strong>no major, continuous effort to transmit</strong> there. Our deliberate messages (block 7) have been brief and few.</p>
          <Table
            headers={['Water hole fact', 'Value']}
            rows={[
              ['Wavelength range', '≈ 3–30 cm (≈ 1–10 GHz radio)'],
              ['Why quiet', 'Galactic radio noise rises at longer λ; atmospheric H₂O and O₂ absorption rises at shorter λ'],
              ['Landmark lines inside', 'H at 21 cm, OH at 18 cm → H + OH = H₂O → “water hole”'],
              ['Who listens', 'SETI programs (many frequencies at once)'],
              ['Who transmits', 'Almost nobody — only brief deliberate messages from Earth']
            ]}
          />
          <Mnemonic title="The water hole" means="Water hole = quiet radio band 3–30 cm between the H (21 cm) and OH (18 cm) lines; SETI listens there; nothing detected yet.">The water hole is the Galaxy’s glory hole: a quiet little gap in the radio noise, between H and OH, where you’d poke your signal through if you wanted someone on the other side to notice. SETI has had its ear pressed to it since 1960, and so far — nothing has come through.</Mnemonic>
          <Mnemonic title="SETI scorecard" means="SETI = Search for Extra-Terrestrial Intelligence; first search 1960 (Project Ozma); confirmed detections: zero.">SETI = Search for Extra-Terrestrial Intelligence (not “Invaders”). We’ve been sliding into the Galaxy’s DMs since 1960 and have been left on read every single time: confirmed detections = zero.</Mnemonic>
          <ExamTip>Quiz 18–19 #9 (what SETI stands for), #16 (water-hole frequencies are being monitored, but there has been no major effort to send continuous signals) and #17 (first successful detection — never; 1960 is when the first search began, not a detection). Variants: why radio, why the water hole (low noise; H and OH lines), and what the Arecibo telescope was used for.</ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'messages',
      title: 'Messages from Earth',
      subtitle: 'The Arecibo message, the Pioneer plaques, the Voyager Golden Records — and our radio “leakage”',
      images: [
        { src: IMG + 'ch20_s025_1.jpg', alt: 'Pixel-graphic rendering of the 1974 Arecibo radio message showing numbers, DNA, a human figure, the solar system and the telescope', caption: 'Slide 25 — Fig 20-10a: a visual version of the radio message sent from Arecibo in 1974 toward the globular cluster M13.' },
        { src: IMG + 'ch20_s027_1.jpg', alt: 'The Pioneer plaque showing a nude man and woman, a pulsar map, the solar system and the spacecraft outline', caption: 'Slide 27 — Fig 20-10b: the plaque carried by Pioneer 10 and 11 — where we are, what we look like, some of our science.' },
        { src: IMG + 'ch20_s029_1.jpg', alt: 'The gold-plated Voyager record cover engraved with playing instructions', caption: 'Slide 29 — Fig 20-10c: the Voyager Golden Record — images and sounds of Earth, with instructions for playing it.' }
      ],
      content: (
        <>
          <p>Besides listening, humans have sent a few deliberate messages into space, hoping some civilization might someday intercept them.</p>
          <p><strong>The Arecibo message (1974).</strong> The Arecibo radio telescope beamed a short, powerful radio message toward the globular cluster <strong>M13</strong>. It contained 1679 on–off pulses. Because 1679 = 23 × 73 (both prime numbers), a clever receiver could arrange the pulses into a 23 × 73 picture showing the numbers 1–10, the atomic numbers of the elements in DNA (hydrogen, carbon, nitrogen, oxygen, phosphorus), the DNA double helix, a human figure, our solar system and the telescope itself. M13 is about 25,000 light-years away, so the message will take about 25,000 years to arrive, and any reply would take another 25,000 years to come back. It was more of a demonstration than a serious attempt at conversation.</p>
          <p><strong>The Pioneer plaques.</strong> Pioneer 10 and Pioneer 11 (launched 1972–73), the first spacecraft to leave the inner solar system, each carry a gold-anodized plaque. It shows <strong>what we look like</strong> (a nude man and woman drawn to scale against the spacecraft), <strong>where we are</strong> (the Sun’s position relative to 14 pulsars, plus a diagram of the solar system with the craft leaving the third planet), and some of the science we know (the hydrogen atom as a unit of length and time).</p>
          <p><strong>The Voyager Golden Records.</strong> Voyager 1 and Voyager 2 (launched 1977) each carry a gold-plated copper <strong>phonograph record</strong> of images and sounds of Earth, with engraved <strong>instructions for playing it</strong>. It holds information about our biology, our technology and our knowledge, plus greetings in many languages, music, natural sounds and the <strong>sounds of children’s voices</strong>. Voyager 1 has since crossed into <strong>interstellar space</strong>, and Voyager 2 followed. These spacecraft are so slow on interstellar scales that it will take them tens of thousands of years to travel the distance to even the nearest stars, so it is only remotely possible that another race might ever find them.</p>
          <p><strong>Leakage.</strong> Our most powerful “message” is accidental. For about a century, <strong>everyday radio and television broadcasts</strong> and radar have been leaking off Earth and spreading outward at the speed of light. Along with intentional broadcasts, these signals might be detected by other life-forms within about 100 light-years — though they grow very weak with distance.</p>
          <Table
            headers={['Message', 'Year', 'Form', 'Destination / status']}
            rows={[
              ['Pioneer 10 & 11 plaques', '1972–73', 'Engraved metal plaque (people, pulsar map, solar system)', 'Drifting out of the solar system'],
              ['Arecibo message', '1974', '1679-bit radio broadcast (picture of numbers, DNA, human, solar system)', 'Globular cluster M13, ≈ 25,000 ly'],
              ['Voyager 1 & 2 Golden Records', '1977', 'Phonograph records of images & sounds, with playing instructions', 'Both now in interstellar space'],
              ['Radio/TV “leakage”', 'Since ~1920s', 'Accidental broadcasts', 'A bubble ≈ 100 ly in radius, growing at light speed']
            ]}
          />
          <Mnemonic title="What we’ve mailed to aliens" means="Pioneer plaques: nude humans + pulsar map; Voyager: Golden Records (sounds, images, children’s voices, playing instructions); Arecibo 1974 radio message → M13.">Humanity’s outreach plan: we literally mailed nudes into space (the Pioneer plaques: a naked man and woman plus a map to our house), then sent a mixtape with playing instructions (the Voyager Golden Records), then drunk-texted a 1679-bit picture to a star cluster 25,000 light-years away (Arecibo → M13, 1974). Still no reply.</Mnemonic>
          <ExamTip>Expect: where the 1974 Arecibo message was sent (M13), what the Pioneer plaques show (where we are, what we look like, some science), what the Voyager spacecraft carry (Golden Records with images, sounds and playing instructions), how long a reply from M13 would take (~50,000 years round trip), and the fact that everyday radio/TV leakage could also be detected.</ExamTip>
        </>
      )
    }
  ],
  keyReview: {
    highYield: [
      <><strong>Astrobiology</strong> studies the origin, evolution, distribution and future of life in the universe. Life as we know it needs <strong>liquid water, carbon-based (organic) molecules and an energy source</strong>.</>,
      <>Searches assume <strong>carbon chemistry</strong> because carbon is <strong>abundant and versatile</strong>: it bonds to four atoms at once, building complex, branching molecules. Silicon’s compounds are too inert (silicone) or too rigid (quartz).</>,
      <><strong>Organic molecules and water</strong> exist in interstellar clouds, comets, some meteorites (carbonaceous chondrites, with amino acids) and newly forming planetary systems — life’s building blocks are everywhere.</>,
      <>The <strong>classic Miller–Urey experiment</strong> (1953) sparked <strong>CH₄, NH₃, H₂O and H₂</strong> and made amino acids → life’s building blocks form by ordinary chemistry. (Updated versions on the slide: H₂O, CO₂, N₂, H₂.)</>,
      <>The <strong>habitable zone</strong> is the range of distances from a star where surface water can be liquid; around the Sun it contains <strong>only Earth</strong> (Venus too hot, Mars too cold).</>,
      <>Good hosts for life: a star <strong>not too massive</strong> (dies too fast) and <strong>not too small</strong> (tidally locked planet); a <strong>terrestrial</strong> planet massive enough to keep air and oceans, in a nearly circular orbit, with a <strong>Jovian neighbor</strong>, inside the <strong>galactic habitable zone</strong>.</>,
      <><strong>Extremophiles</strong>: life has been found in even the harshest places on Earth — 80–100°C hot springs (hyperthermophiles), deep crust, subglacial Antarctic lakes, and tube-worm communities at black smokers that run on chemical energy, without sunlight.</>,
      <><strong>Europa</strong> is a prime target because of strong evidence for a <strong>liquid-water ocean beneath its ice</strong>; Enceladus sprays its ocean out in geysers; Mars once had liquid water and still has ice.</>,
      <><strong>Earth</strong> is the only solar-system body that seems capable of fostering an advanced civilization; <strong>no extraterrestrial life has been confirmed</strong> anywhere.</>,
      <><strong>Drake equation</strong>: N = R* × fp × ne × fl × fi × fc × L estimates the number of <strong>technologically advanced civilizations in the Milky Way</strong>; it is a <strong>product</strong> of the factors; estimates range from one to millions.</>,
      <><strong>SETI</strong> = Search for Extra-Terrestrial Intelligence, done with <strong>radio telescopes</strong>, mostly in the <strong>water hole</strong> (≈ 3–30 cm, between the H 21-cm and OH 18-cm lines), where cosmic noise is low.</>,
      <><strong>No extraterrestrial signal has ever been detected.</strong> We monitor many water-hole frequencies but have made no major effort to transmit continuously.</>,
      <>Messages sent: the <strong>Arecibo message</strong> (1974) toward globular cluster <strong>M13</strong>; <strong>Pioneer 10/11 plaques</strong> (where we are, what we look like); <strong>Voyager Golden Records</strong> (images and sounds); plus everyday radio/TV leakage.</>,
      <>Exoplanet surveys (transit method — Kepler, TESS; Doppler wobble) show that most stars have planets and that Earth-sized planets in habitable zones are common; <strong>biosignature</strong> gases (O₂/O₃ with CH₄) are the next target.</>
    ],
    vocab: [
      { term: 'Astrobiology', def: 'The study of the origin, evolution, distribution and future of life in the universe.', tag: 'key term', tagColor: 'violet' },
      { term: 'Organic molecule', def: 'A carbon-based molecule (usually with hydrogen); can form without life.', tag: 'key term', tagColor: 'violet' },
      { term: 'Amino acids', def: 'Organic molecules that link together to form proteins; made in the Miller–Urey experiment and found in meteorites.' },
      { term: 'Carbonaceous chondrite', def: 'Primitive stony meteorite from the solar system’s formation containing organic compounds (e.g., Allende, Murchison).' },
      { term: 'Miller–Urey experiment', def: '1953 test: simple gases (classic CH₄, NH₃, H₂O, H₂) + electric sparks → amino acids and other organics.', tag: 'origin of life', tagColor: 'green' },
      { term: 'Viking landers', def: '1976 Mars landers whose experiments tested soil for life; no convincing evidence found.' },
      { term: 'Habitable zone', def: 'Range of distances from a star where a planet’s surface could have liquid water.', tag: 'key term', tagColor: 'violet' },
      { term: 'Galactic habitable zone', def: 'Ring of the Milky Way with enough heavy elements but not too much crowding or radiation for life-bearing planets.' },
      { term: 'Synchronous rotation', def: 'Same side always faces the star; the fate of planets in a dim red dwarf’s habitable zone.' },
      { term: 'Extremophile', def: 'Organism that thrives in extreme conditions (heat, cold, acid, salt, pressure, radiation).', tag: 'life on Earth', tagColor: 'green' },
      { term: 'Hyperthermophile', def: 'Heat-loving microbe living in water at about 80–100°C.', tag: 'life on Earth', tagColor: 'green' },
      { term: 'Black smoker', def: 'Deep-sea hydrothermal vent (>3 km down) supporting tube worms and microbes that run on chemical energy, not sunlight.', tag: 'life on Earth', tagColor: 'green' },
      { term: 'Europa', def: 'Moon of Jupiter with strong evidence of a liquid-water ocean beneath its ice; a prime target in the search for life.', tag: 'targets', tagColor: 'sky' },
      { term: 'Enceladus', def: 'Moon of Saturn whose south-pole geysers spray water from an underground ocean.', tag: 'targets', tagColor: 'sky' },
      { term: 'Titan', def: 'Saturn’s largest moon: thick N₂ atmosphere rich in organic molecules, lakes of liquid methane/ethane.', tag: 'targets', tagColor: 'sky' },
      { term: 'Exoplanet', def: 'A planet orbiting a star other than the Sun.' },
      { term: 'Transit method', def: 'Finding an exoplanet by the small, periodic dimming as it passes in front of its star (Kepler, TESS).' },
      { term: 'Biosignature', def: 'A sign of life detectable from afar, e.g., oxygen/ozone together with methane in a planet’s atmosphere.' },
      { term: 'Drake equation', def: 'N = R* × fp × ne × fl × fi × fc × L; estimates the number of communicating civilizations in the Milky Way.', tag: 'key term', tagColor: 'violet' },
      { term: 'SETI', def: 'Search for Extra-Terrestrial Intelligence: listening (mainly by radio) for signals from technological civilizations.', tag: 'key term', tagColor: 'violet' },
      { term: 'Water hole', def: 'Low-noise radio band, ≈ 3–30 cm, between the H (21 cm) and OH (18 cm) lines; favored for SETI.', tag: 'key term', tagColor: 'violet' },
      { term: 'Project Ozma', def: 'Frank Drake’s 1960 first SETI search of two nearby stars; nothing found.' },
      { term: 'Arecibo Observatory', def: '305-m (1000-ft) radio dish in Puerto Rico used for SETI and for the 1974 message (collapsed in 2020).' },
      { term: 'Arecibo message', def: '1974 radio broadcast of a 1679-bit picture aimed at globular cluster M13 (≈ 25,000 ly).', tag: 'messages', tagColor: 'amber' },
      { term: 'Pioneer plaque', def: 'Plaque on Pioneer 10 and 11 showing humans, Earth’s location (pulsar map), the solar system and some science.', tag: 'messages', tagColor: 'amber' },
      { term: 'Voyager Golden Record', def: 'Phonograph records on Voyager 1 and 2 with images and sounds of Earth and playing instructions.', tag: 'messages', tagColor: 'amber' }
    ],
    laws: [
      { name: 'Drake equation', desc: 'N = R* × fp × ne × fl × fi × fc × L — a product; any zero factor → N = 0; estimates from 1 to millions' },
      { name: 'Requirements for life as we know it', desc: 'Liquid water + carbon-based (organic) molecules + an energy source' },
      { name: 'Carbon’s bonds', desc: 'Carbon bonds with up to 4 other atoms → branching chains and rings' },
      { name: 'Classic Miller–Urey gases', desc: 'CH₄ (methane), NH₃ (ammonia), H₂O, H₂ + electric sparks → amino acids (updated: H₂O, CO₂, N₂, H₂)' },
      { name: 'Sun’s habitable zone', desc: '≈ 0.95–1.4 au (conservative): only Earth (Venus 0.72 au too hot; Mars 1.52 au too cold)' },
      { name: 'Hyperthermophiles', desc: 'Live in water at 80–100°C (176–212°F)' },
      { name: 'Black smokers', desc: 'Vents more than 3 km (2 mi) under water; ecosystems powered by chemical energy' },
      { name: 'Water hole', desc: '≈ 3–30 cm wavelength (≈ 1–10 GHz); H line 21 cm, OH lines 18 cm' },
      { name: 'Arecibo telescope', desc: '305 m (1000 ft) diameter; Puerto Rico; slide calls it 2nd-largest single dish (after China’s 500-m FAST)' },
      { name: 'Arecibo message', desc: '1974 → M13, ≈ 25,000 ly away → one-way ≈ 25,000 yr, reply ≈ 50,000 yr round trip' },
      { name: 'SETI detections to date', desc: 'Zero confirmed (first search: Project Ozma, 1960)' }
    ],
    methods: [
      { name: 'Why carbon and not silicon?', expand: 'abundant + 4 bonds vs too inert / too rigid', desc: 'Carbon is abundant and bonds to four atoms, making complex, flexible, reactive molecules. Silicon also makes four bonds, but Si–O chains (silicone) are too inert and gooey, and Si–O networks (quartz) are rigid; and SiO₂ is a solid, while CO₂ is a gas that can be exhaled.' },
      { name: 'Using the Drake equation', expand: 'multiply every factor', desc: 'Write N = R* × fp × ne × fl × fi × fc × L, plug in guesses, multiply. Astronomical factors (R*, fp, ne) are increasingly known; biological/social ones (fl, fi, fc, L) are guesses. Small L → few civilizations overlapping with us. Any zero → N = 0. It counts communicating civilizations in OUR Galaxy.' },
      { name: 'Checklist for a habitable world', expand: 'star · distance · planet · neighbors · galaxy', desc: 'Star neither too massive (short-lived) nor too small (tidal lock); planet in the habitable zone; terrestrial with a solid surface; massive enough to keep air and oceans; nearly circular orbit; a Jovian neighbor to clear debris; inside the galactic habitable zone.' },
      { name: 'Where to look in the solar system', expand: 'follow the water + energy', desc: 'Mars (ancient surface water, ice and possible brines now), Europa and Ganymede (subsurface oceans, tidal heating), Enceladus (water geysers with organics), Titan (organic chemistry, methane lakes). Expect microbes at most; only Earth hosts advanced life.' },
      { name: 'Why radio, and why the water hole?', expand: 'penetrating, cheap, quiet', desc: 'Radio crosses interstellar dust, is cheap to make and is what we use. The water hole (3–30 cm) has the least natural noise — galactic noise at longer λ, atmospheric absorption at shorter λ — and sits between the H and OH lines (H + OH = H₂O).' },
      { name: 'Finding Earthlike exoplanets', expand: 'transits + wobbles → atmospheres', desc: 'Transit method: periodic dimming as the planet crosses its star (gives size). Radial velocity: Doppler wobble of the star (gives mass). Then look for biosignatures in the planet’s atmosphere, such as O₂/O₃ together with CH₄.' },
      { name: 'What Miller–Urey did and didn’t show', expand: 'building blocks yes, life no', desc: 'Did: simple gases + energy → amino acids, supporting a chemical origin of life. Didn’t: create a living cell. Classic gases CH₄, NH₃, H₂O, H₂; modern versions with CO₂ and N₂ also work.' },
      { name: 'Habitable vs inhabited', expand: 'possible ≠ actual', desc: 'Being in a habitable zone only means surface liquid water is possible. Conversely, moons outside the zone (Europa, Enceladus) can hide oceans heated from within. No life has been confirmed anywhere beyond Earth.' }
    ],
    mnemonics: [
      { name: 'Drake equation terms', mnemonic: '“Rowdy Porn-stars Need Lube, Intimacy, Condoms & Longevity” → R* (star-birth rate), fp (planets), ne (number habitable), fl (life), fi (intelligence), fc (communication), L (lifetime).', means: 'N = R* × fp × ne × fl × fi × fc × L, in order.' },
      { name: 'Drake is a product', mnemonic: 'It’s an orgy, not a buffet: you need EVERY factor at the same time. Multiply them — one zero anywhere and nobody gets laid (N = 0).', means: 'The factors are multiplied (product of probabilities), not added.' },
      { name: 'Classic Miller–Urey gases', mnemonic: 'Life started as a fart-and-piss cocktail: methane (fart), ammonia (piss), water and hydrogen, zapped with lightning → amino-acid goo. The updated version swaps in CO₂ and N₂ (stale breath).', means: 'Classic: CH₄, NH₃, H₂O, H₂ + sparks → amino acids. Updated: H₂O, CO₂, N₂, H₂.' },
      { name: 'Carbon gets around', mnemonic: 'Carbon is the slut of the periodic table: four partners at once → chains, rings, molecular orgies. Silicon ends up a limp gel (silicone) or rock-hard quartz.', means: 'Carbon’s 4 bonds + abundance make it life’s backbone; silicon compounds are too inert or too rigid.' },
      { name: 'Goldilocks zone', mnemonic: 'Venus is the sweaty overheated hookup, Mars the frigid blue-balls tundra, Earth the one that’s juuust right — wet enough to keep things flowing.', means: 'Habitable zone = liquid-water distances; for the Sun, only Earth.' },
      { name: 'The water hole', mnemonic: 'The water hole is the Galaxy’s glory hole: a quiet gap in the radio noise between H (21 cm) and OH (18 cm) where you’d poke your signal through to get noticed.', means: 'Water hole ≈ 3–30 cm, low noise, between H and OH lines → H + OH = H₂O.' },
      { name: 'SETI scorecard', mnemonic: 'SETI = Search for Extra-Terrestrial INTELLIGENCE (not Invaders). We’ve slid into the Galaxy’s DMs since 1960 and been left on read every time: zero detections. And we mostly lurk — we listen, we don’t text.', means: 'No signal ever detected; first search 1960; we listen far more than we transmit.' },
      { name: 'Extremophiles', mnemonic: 'Some microbes like it HOT (80–100°C hot tubs), and 3 km down red-tipped tube worms — the most phallic animals alive — stand around black smokers getting off on chemical energy, no sunlight needed.', means: 'Life thrives in extreme places; vent ecosystems run on chemical energy → life needs water + energy, not necessarily sunlight.' },
      { name: 'Where to look', mnemonic: 'Europa is wet under the ice, Enceladus squirts its ocean out of its south pole, Mars used to be wet and still has ice under the sheets, Titan is a smoggy organic gas station.', means: 'Prime targets: Europa & Enceladus (subsurface oceans), Mars (past water, ice), Titan (organics).' },
      { name: 'Messages we sent', mnemonic: 'We mailed nudes into space (Pioneer plaques: naked couple + map to our house), sent a mixtape with instructions (Voyager Golden Records), and drunk-texted a 1679-bit picture to M13 in 1974 (Arecibo). Still no reply.', means: 'Pioneer plaques, Voyager Golden Records, Arecibo message → M13.' }
    ],
    diagrams: [
      { title: 'The Sun’s habitable zone', visual: <HabitableZone maxWidth={500} />, caption: 'Venus too hot, Mars too cold, only Earth inside (conservative estimate ≈ 0.95–1.4 au).' }
    ]
  },
  questions: [
    // ===================== Past quiz questions (combined Quiz 18–19 set) =====================
    {
      source: 'Quiz 18–19 #9',
      type: 'mcq',
      q: 'What do the letters SETI stand for?',
      choices: [
        'search for evidence of terrestrial-planet inhabitants',
        'search for extra-terrestrial intelligence',
        'search for extra-terrestrial invaders',
        'sourcebook of extrasensory transient incidents'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'SETI is the Search for Extra-Terrestrial Intelligence: radio (and some optical) telescopes listening for signals from technological civilizations elsewhere in the Galaxy.\n• "Search for evidence of terrestrial-planet inhabitants" — made up; SETI isn’t limited to terrestrial planets and looks for technology, not just inhabitants.\n• "Search for extra-terrestrial invaders" — a joke distractor; SETI is science, not UFO-watching.\n• "Sourcebook of extrasensory transient incidents" — pseudoscience; nothing to do with SETI.',
      takeaway: 'SETI looks for INTELLIGENCE (signals from technology). The search for microbes is a different effort: rovers and probes visiting Mars, Europa and Enceladus.'
    },
    {
      source: 'Quiz 18–19 #10',
      type: 'mcq',
      q: 'An important advance in the search for life elsewhere in the solar system was',
      choices: [
        'the discovery of primitive life forms on Mars.',
        'the replication in laboratories of silicon-based substitutes for the most important carbon-based life molecules.',
        'the discovery of liquid water on Europa, Ganymede, and various other places in the solar system.',
        'the discovery in meteorites of the remains of microbes.'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'Liquid water is the key requirement for life as we know it. Evidence of liquid-water oceans beneath the icy crusts of Europa and Ganymede (and Enceladus), kept warm by tidal heating, multiplied the places where life could exist, even far outside the Sun’s habitable zone.\n• "Primitive life on Mars" — never discovered; Viking found no convincing evidence of life.\n• "Silicon-based substitutes" — not achieved; silicon’s compounds are too inert or too rigid to replace carbon’s.\n• "Microbe remains in meteorites" — the ALH84001 “fossils” are disputed and not accepted as proof.',
      takeaway: '“Follow the water”: the big advances are discoveries of liquid water (subsurface oceans, ancient Martian rivers). Any answer claiming life has actually been found beyond Earth is wrong.'
    },
    {
      source: 'Quiz 18–19 #11',
      type: 'mcq',
      q: 'Why is the strategy of searches for extraterrestrial life usually based on carbon chemistry?',
      choices: [
        'Carbon dioxide is the main ingredient of planetary atmospheres, both terrestrial and Jovian.',
        'No other atom can combine easily with the abundant hydrogen and helium to form long molecules in interstellar gas.',
        'Most meteorites that reach Earth are composed of carbon.',
        'Carbon is abundant and is versatile in forming complex, long-chain molecules.'
      ],
      correct: 3,
      difficulty: 'E',
      explanation: 'Carbon can bond with four other atoms at once, so it builds the branching chains and rings that make up proteins, sugars and DNA. It is also one of the most abundant elements in the universe. Versatile + common = the best backbone for life.\n• "CO₂ is the main ingredient of all atmospheres" — only of Venus and Mars; Jovian atmospheres are hydrogen and helium.\n• "Only carbon combines with H and He in interstellar gas" — helium is chemically inert and combines with nothing; that is not carbon’s advantage.\n• "Most meteorites are carbon" — most are stony or iron; only carbonaceous chondrites contain a few percent carbon.',
      takeaway: 'Carbon = abundant + four bonds → complex, flexible molecules. That combination, not atmospheres or meteorites, is why life searches assume carbon chemistry.'
    },
    {
      source: 'Quiz 18–19 #12',
      type: 'mcq',
      q: 'The basic chemical molecules thought to have been present in abundance in the early planetary system, which were used in the classical Urey-Miller laboratory experiments in which complex compounds essential to life were formed by electric discharges, were',
      choices: [
        'CO₂ (carbon dioxide), H₂O (water), and H₂ (hydrogen).',
        'H₂ (hydrogen), O₂ (oxygen), and CO₂ (carbon dioxide).',
        'CH₄ (methane), NH₃ (ammonia), H₂O (water), and H₂ (hydrogen).',
        'H₂ (hydrogen), He (helium), Ar (argon), and Ne (neon).'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'In 1953 Miller and Urey filled their apparatus with methane, ammonia, water vapor and hydrogen — the hydrogen-rich mix then believed to be Earth’s early atmosphere — and added electric sparks as “lightning.” Within days, amino acids formed.\n• "CO₂, H₂O, H₂" — close to the UPDATED experiment drawn on slide 11 (H₂O, CO₂, N₂, H₂), not the classical one.\n• "H₂, O₂, CO₂" — free oxygen was absent from the early atmosphere (it came later from photosynthesis), and O₂ would destroy the organic products.\n• "H₂, He, Ar, Ne" — helium, argon and neon are noble gases that don’t react, so they can’t build organic molecules.',
      takeaway: 'Classic Miller–Urey = CH₄, NH₃, H₂O, H₂ + sparks → amino acids. The lesson: ordinary chemistry plus energy makes life’s building blocks (not life itself).',
      keyNote: 'The Quizlet key is correct for the CLASSICAL experiment. Heads-up: your 11th-edition slide (Fig 20-5a) shows the UPDATED version, labeled “Primitive atmosphere (H₂O, CO₂, N₂, H₂),” because the early atmosphere is now thought to have been mostly CO₂ and N₂. On the final: “classic/original/Urey–Miller” → CH₄, NH₃, H₂O, H₂. Only if a question explicitly describes the updated version should you pick a CO₂/N₂ mixture.'
    },
    {
      source: 'Quiz 18–19 #13',
      type: 'mcq',
      q: 'Which object in the solar system seems to be the only one capable of fostering an advanced civilization?',
      choices: ['Titan, a moon of Saturn', 'Europa, a moon of Jupiter', 'Callisto, a moon of Jupiter', 'Earth'],
      correct: 3,
      difficulty: 'E',
      explanation: 'Only Earth has had stable liquid water at its surface, a protective atmosphere, abundant energy and a stable climate for billions of years — enough time and resources for complex life and technology to evolve.\n• "Titan" — has rich organic chemistry, but its surface is about 94 K, with lakes of liquid methane, not water.\n• "Europa" — might host microbes in its dark ocean under kilometers of ice, but there is no plausible path to a technological civilization there.\n• "Callisto" — a frozen, heavily cratered moon, perhaps with a deep ocean; even less promising than Europa.',
      takeaway: 'Beyond Earth, the solar system’s best hopes are for MICROBIAL life (Europa, Enceladus, Mars underground). Advanced civilizations, if they exist, must be around other stars — hence SETI.'
    },
    {
      source: 'Quiz 18–19 #14',
      type: 'mcq',
      q: "In which of the following very harsh environments has life not been found on Earth?",
      choices: [
        "deep inside Earth's crust",
        'in a lake locked far under the Antarctic ice pack',
        'in the hot water within geothermal vents on the ocean floor',
        'Life has been found in even the harshest environments on Earth.'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'Extremophiles have been found in every listed place: microbes living kilometers down in crustal rock, microbes in lakes sealed beneath the Antarctic ice, and hyperthermophiles and tube-worm communities at hot ocean-floor vents. So the correct answer is that life has been found in all of them.\n• "Deep inside the crust" — microbes live in rock and water several kilometers down.\n• "Lake under the Antarctic ice" — microbes have been recovered from subglacial lakes.\n• "Hot water at geothermal vents" — hyperthermophiles and tube worms thrive there.',
      takeaway: 'Wherever Earth has liquid water and an energy source, life has moved in — even without sunlight. That’s why astrobiologists take ice-covered oceans and Martian underground water seriously.'
    },
    {
      source: 'Quiz 18–19 #15',
      type: 'mcq',
      q: "Scientists are now targeting Europa, one of Jupiter's moons, as a likely site for searching for elementary life-forms because",
      choices: [
        'radio signals that follow a recognizable pattern have been detected from this moon.',
        'there appears to be large amounts of dark organic material spread on its surface.',
        'changes seen in the dark lines crossing the icy surface have a spectral signature of vegetation.',
        'there is strong evidence for liquid water beneath the thick ice layer on its surface.'
      ],
      correct: 3,
      difficulty: 'E',
      explanation: 'Spacecraft data (Galileo’s magnetic measurements, the cracked and resurfaced ice) point to a salty liquid-water ocean beneath Europa’s ice shell, kept liquid by tidal heating from Jupiter. Liquid water + energy + likely chemistry from the rocky floor make it a prime place to look for microbes.\n• "Patterned radio signals" — none have ever been detected from Europa (or anywhere).\n• "Dark organic material on the surface" — the reddish-brown streaks are mostly salts and sulfur compounds; this is not the reason it is targeted.\n• "Spectral signature of vegetation" — no vegetation has been detected anywhere beyond Earth.',
      takeaway: 'Ice-covered moons (Europa, Enceladus, Ganymede) are targets because of liquid water beneath the ice, heated by tides from their giant planets — not because of any detected signals or life.'
    },
    {
      source: 'Quiz 18–19 #16',
      type: 'mcq',
      q: 'What is the current state of the search for extraterrestrial radio communications?',
      choices: [
        'Several extraterrestrial civilizations have been found, but they are not intelligent enough for us to bother with and the search is continuing.',
        'Occasional single-frequency searches have been made for extraterrestrial signals, but funds are still being sought for the first major continuous monitoring effort.',
        'A number of frequencies in the "water hole" are being monitored, but there has been no major effort as yet to send out continuous signals from Earth at these frequencies.',
        'Continuous transmissions are being sent out from Earth at several frequencies in the "water hole," and tens of millions of other frequencies are being monitored.'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'SETI programs (Arecibo-era surveys, the Allen Telescope Array, Breakthrough Listen) monitor huge numbers of frequency channels, especially in the quiet water hole. Humanity, though, transmits almost nothing on purpose; the 1974 Arecibo message lasted only minutes.\n• "Several civilizations found" — none has ever been found.\n• "Only occasional single-frequency searches; funds still sought for the first major effort" — large, multi-channel searches have run for decades.\n• "Continuous transmissions from Earth" — we do not broadcast continuously to the stars; we mostly listen.',
      takeaway: 'SETI listens, rarely sends: many water-hole frequencies are monitored, but Earth has made no major continuous transmission effort, and nothing has been heard.'
    },
    {
      source: 'Quiz 18–19 #17',
      type: 'mcq',
      q: 'The first successful detection of signals from extraterrestrial civilizations was accomplished in which year?',
      choices: ['1985', 'Never (no such signals have been detected yet).', '1999', '1960'],
      correct: 1,
      difficulty: 'E',
      explanation: 'No signal from an extraterrestrial civilization has ever been confirmed. A few one-time blips (like the 1977 “Wow!” signal) never repeated, so they don’t count as detections.\n• "1985" — around the time large multichannel searches began (e.g., META), but they found nothing.\n• "1999" — the year the SETI@home volunteer-computing project started; no detection.\n• "1960" — the year of Project Ozma, Frank Drake’s FIRST search, which heard nothing.',
      takeaway: 'Any answer claiming that alien signals or alien life have been detected is wrong. Dates like 1960 mark the start of searching, not success.'
    },
    {
      source: 'Quiz 18–19 #18',
      type: 'mcq',
      q: 'The Drake equation attempts to predict the',
      choices: [
        'number of inhabitable planets around stars in the Milky Way Galaxy.',
        'number of intelligent civilizations that exist in the whole universe.',
        'probability of primitive life existing elsewhere in the Milky Way Galaxy.',
        'number of technically advanced civilizations in the Milky Way Galaxy.'
      ],
      correct: 3,
      difficulty: 'E',
      explanation: 'The Drake equation, N = R* × fp × ne × fl × fi × fc × L, estimates N, the number of technologically advanced civilizations in our Galaxy whose radio transmissions we might detect.\n• "Number of inhabitable planets" — that is only one ingredient (ne, together with fp), not the final answer.\n• "Whole universe" — the equation is set up for the Milky Way, using our Galaxy’s star-formation rate.\n• "Probability of primitive life" — fl (fraction of planets where life arises) is one factor; the equation goes further, to communicating civilizations.',
      takeaway: 'Drake equation output = N = number of communicating (technologically advanced) civilizations in OUR Galaxy right now. Habitable planets and primitive life are only intermediate factors.'
    },
    {
      source: 'Quiz 18–19 #19',
      type: 'mcq',
      q: 'In what way does the Drake equation combine the various factors (e.g., fraction of stars with planets, fraction of planets that can support life) in an attempt to determine the number of technically advanced civilizations existing elsewhere in the Milky Way Galaxy?',
      choices: [
        'The product of all the probabilities is calculated.',
        'The sum of each of the factors is determined.',
        'The sum of three factors is divided by the sum of the other four factors.',
        'The sum of the last six factors is subtracted from the initial factor, the rate of solar-type star formation.'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'Each factor is a requirement that must ALSO be satisfied, so the probabilities are multiplied: start with the rate of suitable star formation, multiply by the fraction with planets, then by habitable planets per system, and so on, ending with the lifetime L.\n• "Sum of the factors" — adding fractions to a star-formation rate makes no physical sense; and a sum wouldn’t drop to zero if one requirement failed.\n• "Sum divided by sum" — invented; there is no division.\n• "Subtract six factors from the first" — invented; subtraction could even give negative civilizations.',
      takeaway: 'When several independent conditions must all be met, multiply their probabilities. In the Drake equation, a single zero factor makes N = 0.'
    },
    {
      source: 'Quiz 18–19 #20',
      type: 'mcq',
      q: 'The habitable zone around the Sun includes',
      choices: ['only Earth.', 'Earth and Mars.', 'Earth and Venus.', 'Earth, Mars, and Venus.'],
      correct: 0,
      difficulty: 'M',
      explanation: 'The habitable zone is the range of distances where a planet’s surface could hold liquid water. For the Sun it runs from roughly 0.95 au to about 1.4 au in conservative models. Venus (0.72 au) is too close — it suffered a runaway greenhouse — and Mars (1.52 au) is just beyond the outer edge. Only Earth (1 au) is inside.\n• "Earth and Mars" — Mars lies just outside; it is also too small to keep the thick atmosphere it would need for liquid water.\n• "Earth and Venus" — Venus is inside the inner edge; it lost its water.\n• "Earth, Mars and Venus" — combines both errors.',
      takeaway: 'The habitable zone is defined by liquid surface water. For the Sun only Earth is in it; the zone sits farther out and is wider for hotter, brighter stars, and is closer in and narrower for dim red dwarfs.',
      keyNote: 'The Quizlet key (only Earth) matches the textbook and the test bank — choose it on the final. For the curious: some newer climate models stretch the outer edge to about 1.7 au, which would technically include Mars’s orbit. Even then, Mars is too small to hold the thick atmosphere needed for liquid water today, so “only Earth” remains the best answer.'
    },
    // ===================== New questions (block order) =====================
    {
      source: 'New · What life needs: carbon, water & energy',
      type: 'mcq',
      q: 'Which property of carbon atoms makes the complex, branching molecules of life possible?',
      choices: [
        'Each carbon atom can bond with up to four other atoms at once.',
        'Carbon is the most abundant element in the universe.',
        'Carbon atoms are chemically inert, so the molecules last forever.',
        'Carbon atoms can form only long, straight chains.'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'Because carbon shares electrons with up to four other atoms, carbon chains can branch, form rings and build 3-D frameworks — the nonlinear architecture of sugars, proteins and DNA (Fig 20-2). Atoms that bond to only two others make straight chains or loops.\n• "Most abundant element" — hydrogen is the most abundant; carbon is common but not the most common.\n• "Chemically inert" — life needs molecules that react readily; inertness is exactly silicone’s problem.\n• "Only straight chains" — that describes two-bond atoms; carbon’s strength is branching.',
      takeaway: 'Bonding capacity determines molecular complexity: one bond ends a chain, two bonds make a line, four bonds (carbon) make branching networks. That is why life is carbon-based.'
    },
    {
      source: 'New · What life needs: carbon, water & energy',
      type: 'mcq',
      q: 'Why do most scientists doubt that silicon could replace carbon as the backbone of life?',
      choices: [
        'Silicon is extremely rare on rocky planets.',
        'Silicon cannot form chemical bonds with other atoms.',
        'Silicon’s compounds tend to be either too inert (gel-like silicones) or too rigid (quartz-like crystals) to support fast, flexible chemistry.',
        'Silicon is radioactive and would destroy complex molecules.'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'Silicon can make four bonds, but its compounds behave badly for life: silicon–oxygen chains (silicones) are too inert to react quickly and form gels or liquids, while silicon–oxygen networks are rigid crystals like quartz (Fig 20-3). Compounds that are too soft, too hard, too reactive or too inert can’t run a cell.\n• "Silicon is rare" — silicon is one of the most abundant elements in rocky planets’ crusts.\n• "Cannot form bonds" — it bonds readily, especially with oxygen; the problem is the properties of those compounds.\n• "Radioactive" — ordinary silicon is stable, not radioactive.',
      takeaway: 'Being able to make four bonds isn’t enough: life needs bonds that make flexible, reactive molecules. Carbon’s compounds have that balance; silicon’s are too inert or too rigid.'
    },
    {
      source: 'New · What life needs: carbon, water & energy',
      type: 'mcq',
      q: 'Which statement correctly describes an organic molecule?',
      choices: [
        'Any molecule that was produced by a living organism.',
        'A molecule built on a framework of carbon atoms, whether or not life made it.',
        'Any molecule that contains water.',
        'A molecule made only of silicon and oxygen.'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'In astronomy and chemistry, an organic molecule is a carbon-based molecule (usually containing hydrogen). Many form without life: in interstellar clouds, comets, carbonaceous meteorites and the Miller–Urey flask.\n• "Produced by a living organism" — confuses organic with biological; finding organics is NOT proof of life.\n• "Contains water" — water (H₂O) has no carbon and is not organic.\n• "Silicon and oxygen only" — that describes silicates such as quartz.',
      takeaway: 'Organic = carbon chemistry, not “made by life.” Organic molecules in a meteorite or on Mars are building blocks, not biosignatures.'
    },
    {
      source: 'New · What life needs: carbon, water & energy',
      type: 'mcq',
      q: 'Why is liquid water considered essential for life as we know it?',
      choices: [
        'It provides the carbon atoms that living things need.',
        'It is the most abundant gas in planetary atmospheres.',
        'It blocks all ultraviolet radiation from reaching a planet’s surface.',
        'It is an excellent solvent in which molecules can dissolve, move around and react with each other.'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'Life is chemistry, and chemistry needs molecules to meet. Liquid water dissolves a huge range of substances and lets them move and react; it stays liquid over a wide temperature range, and its floating ice insulates the water below. That’s why the habitable zone is defined by liquid water.\n• "Provides carbon" — water (H₂O) contains no carbon.\n• "Most abundant atmospheric gas" — no; for example, CO₂ dominates Venus and Mars, and N₂ dominates Earth.\n• "Blocks all UV" — water absorbs some UV but doesn’t block it all; Earth’s UV shield is the ozone layer.',
      takeaway: 'Liquid water = the solvent of life. “Follow the water” guides where astrobiologists look: habitable zones, subsurface oceans, ancient Martian rivers.'
    },
    {
      source: 'New · What life needs: carbon, water & energy',
      type: 'mcq',
      q: 'The two Viking landers (1976), whose experiments Carl Sagan helped choose, tested Martian soil for life. What did they find?',
      choices: [
        'Fossilized bacteria inside Martian rocks',
        'Living microbes that consumed the nutrients they were given',
        'No convincing evidence of life; the reactions they saw are best explained by non-biological soil chemistry',
        'Large amounts of complex organic molecules in the soil'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'Viking’s biology experiments fed nutrients to soil samples and watched for gases that microbes would release. Some reactions looked active, but no organic molecules were detected in the soil, and most scientists concluded that reactive (oxidizing) soil chemistry, not life, produced the results.\n• "Fossilized bacteria" — Viking didn’t find fossils; the disputed “fossils” claim concerns the ALH84001 meteorite.\n• "Living microbes" — not established; the results are explained without biology.\n• "Large amounts of organics" — Viking’s instrument found essentially none; later rovers found only small amounts.',
      takeaway: 'Ambiguous results aren’t discoveries. Viking set the pattern: no life has been confirmed beyond Earth, and claims require evidence that non-biological chemistry can’t explain.'
    },
    {
      source: 'New · Life’s building blocks: in space and in a flask',
      type: 'mcq',
      q: 'Carbonaceous chondrites such as the Allende meteorite are important to astrobiology because they',
      choices: [
        'are pieces of Mars that contain fossils.',
        'are primitive meteorites dating from the solar system’s formation that contain organic molecules such as amino acids.',
        'are the oldest rocks that formed on Earth.',
        'are made of nearly pure carbon in the form of diamond and graphite.'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'Carbonaceous chondrites are among the most primitive materials in the solar system, about 4.6 billion years old. They contain organic compounds, including amino acids, and water-bearing minerals, showing that life’s building blocks formed in space before Earth even existed, and could have been delivered to the young Earth.\n• "Pieces of Mars with fossils" — Martian meteorites are a different group (e.g., ALH84001); carbonaceous chondrites come from asteroids.\n• "Oldest Earth rocks" — they are extraterrestrial and older than any Earth rock.\n• "Nearly pure carbon" — they contain only a few percent carbon; most of their mass is rocky minerals.',
      takeaway: 'Organic molecules form naturally in space and arrive on planets via meteorites and comets, so the raw ingredients for life are widespread.'
    },
    {
      source: 'New · Life’s building blocks: in space and in a flask',
      type: 'mcq',
      q: 'What did the Miller–Urey experiment (and its modern versions) demonstrate?',
      choices: [
        'A living cell can assemble itself in a flask within a week.',
        'Earth’s early atmosphere was rich in free oxygen.',
        'Organic molecules can be made only by living things.',
        'Amino acids and other organic molecules important to life can form from simple gases plus an energy source such as electric sparks.'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'Sparks (lightning) passed through simple gases above warm water (the ocean) produced amino acids and other organics within days. That supports the hypothesis that life on Earth arose through ordinary chemical reactions.\n• "A living cell" — the experiment made building blocks, not life; the step from molecules to cells is still unsolved.\n• "Early atmosphere rich in oxygen" — the experiment used an oxygen-free mix; free O₂ appeared later (from photosynthesis) and would have destroyed the products.\n• "Organics only from life" — the experiment proves the opposite.',
      takeaway: 'Simple gases + energy → life’s building blocks. Miller–Urey supports a chemical origin of life but did not create life.'
    },
    {
      source: 'New · Life’s building blocks: in space and in a flask',
      type: 'mcq',
      q: 'Where have organic molecules and water been discovered beyond Earth?',
      choices: [
        'In interstellar clouds, comets, some meteorites and newly forming star and planet systems',
        'Only in meteorites that came from Mars',
        'Nowhere — they have been found only on Earth',
        'Only in the atmospheres of the Jovian planets'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'The chapter summary states that organic molecules and water have been discovered in interstellar clouds, in some meteorites, in comets, and in newly forming star and planet systems. The chemical building blocks of life exist throughout the Milky Way.\n• "Only Martian meteorites" — far too narrow; carbonaceous chondrites from asteroids carry organics too, and so do comets and gas clouds.\n• "Only on Earth" — radio astronomers have identified hundreds of molecules in space.\n• "Only Jovian atmospheres" — they contain methane and other compounds, but organics are far more widespread.',
      takeaway: 'Life’s ingredients are cosmic, not local: organic molecules and water are common across the Galaxy, so the question is whether they assemble into life, not whether the ingredients exist.'
    },
    {
      source: 'New · Habitable zones & the search for Earthlike planets',
      type: 'mcq',
      q: 'The habitable zone around a star is best defined as the',
      choices: [
        'range of distances from the star where a planet’s surface temperature would allow liquid water.',
        'region where planets are able to form.',
        'region that the star’s magnetic field protects from cosmic rays.',
        'zone beyond the snow line where ices can condense.'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'The (circumstellar) habitable zone is set by temperature: close enough to the star that water doesn’t freeze, far enough that it doesn’t boil away. Its location depends on the star’s luminosity.\n• "Where planets can form" — planets form at all distances in a disk; the habitable zone is about water, not formation.\n• "Protected by the star’s magnetic field" — not part of the definition.\n• "Beyond the snow line" — that is where ices condense into solids during planet formation (Ch 6), far too cold for liquid surface water.',
      takeaway: 'Habitable zone = liquid-water distance range. Brighter star → zone farther out and wider; dimmer star → closer in and narrower.'
    },
    {
      source: 'New · Habitable zones & the search for Earthlike planets',
      type: 'mcq',
      q: 'Why are planets orbiting very massive, hot (O- and B-type) stars considered poor places to look for life?',
      choices: [
        'These stars are too cold to warm any planet.',
        'These stars use up their hydrogen and leave the main sequence before life would have time to evolve on their planets.',
        'These stars have no habitable zones at all.',
        'These stars never form planets because they contain no heavy elements.'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'Massive stars burn their fuel extremely fast and leave the main sequence within a few million years, then die, often as supernovae. On Earth, life took roughly a billion years to appear and billions more to become complex, so a massive star’s planets wouldn’t get enough time.\n• "Too cold" — O and B stars are the hottest, most luminous stars.\n• "No habitable zones" — they have zones (far out, since they are so bright); the problem is time, not distance.\n• "No heavy elements" — heavy-element content depends on where and when a star formed, not on its mass.',
      takeaway: 'For life, a star must be long-lived (not too massive) yet not so dim that its habitable zone hugs the star. Sun-like (G, K) stars hit the sweet spot.'
    },
    {
      source: 'New · Habitable zones & the search for Earthlike planets',
      type: 'mcq',
      q: 'According to the galactic habitable zone idea, why are stars in the far outskirts of the Milky Way less likely to host Earthlike planets?',
      choices: [
        'Supernovae occur too frequently there.',
        'Stars are packed so closely there that encounters disrupt planetary systems.',
        'Radiation from the Galaxy’s central black hole is too intense there.',
        'Stars there are deficient in elements heavier than hydrogen and helium, so there is little material to build rocky planets and the chemistry of life.'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'Heavy elements (carbon, oxygen, silicon, iron…) are made in stars and spread by supernovae, so they are concentrated in the busy inner Galaxy and scarce in the outskirts. Without them you can’t build Earthlike planets or life’s chemistry.\n• "Frequent supernovae" — a danger of being too close to the CENTER, not too far out.\n• "Crowded stars" — also a problem near the center.\n• "Black-hole radiation" — again an inner-Galaxy hazard.',
      takeaway: 'Galactic habitable zone: too close to the center = crowding and lethal radiation; too far out = too few heavy elements. Habitability depends on location at every scale — star, planet and Galaxy.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'Space telescopes such as Kepler and TESS have discovered thousands of exoplanets, including Earth-sized planets in their stars’ habitable zones. How do they mainly find them?',
      choices: [
        'By photographing the planets’ surfaces directly',
        'By detecting radio signals broadcast from the planets',
        'By measuring the slight, regular dimming of a star when a planet passes in front of it (the transit method)',
        'By watching the planets’ shadows fall on Earth'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'When a planet crosses in front of its star as seen from Earth, it blocks a tiny fraction of the starlight. A repeating dip reveals the planet, the depth of the dip gives its size, and the time between dips gives its orbital period (and so its distance from the star — is it in the habitable zone?). The other major method, radial velocity, measures the star’s Doppler wobble.\n• "Photographing surfaces" — exoplanets are far too small and faint next to their stars to image surface details.\n• "Radio signals from the planets" — that is SETI, and it has detected nothing.\n• "Shadows on Earth" — a planet’s shadow doesn’t reach across light-years; we see the dimming of its star, not a shadow.',
      takeaway: 'Exoplanets are found indirectly by their effects on their stars: transits (dimming → size) and Doppler wobble (→ mass). Those surveys show Earth-sized planets in habitable zones are common.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'Astronomers studying the atmosphere of an Earth-sized exoplanet in its star’s habitable zone would consider which finding the strongest hint of life?',
      choices: [
        'A thick atmosphere made almost entirely of carbon dioxide',
        'Abundant oxygen (or ozone) together with methane — gases that destroy each other and must be continually replenished, as living things do on Earth',
        'An atmosphere of hydrogen and helium',
        'A surface temperature of about 750 K'
      ],
      correct: 1,
      difficulty: 'H',
      explanation: 'Oxygen and methane react with each other, so they can’t both stay abundant unless something keeps producing them. On Earth, that something is life (photosynthesis makes O₂; microbes make CH₄). Such a chemical imbalance is a candidate biosignature.\n• "Thick CO₂" — that is Venus or Mars; ordinary geology makes CO₂ atmospheres.\n• "Hydrogen and helium" — typical of gas giants, not a sign of life.\n• "750 K" — that is Venus-like; far too hot for liquid water.',
      takeaway: 'A biosignature is a sign that something is constantly rebuilding a chemical imbalance — e.g., O₂/O₃ plus CH₄. Any single gas that geology can make on its own (CO₂, H₂) is not enough.'
    },
    {
      source: 'New · Extremophiles & where to look in our solar system',
      type: 'mcq',
      q: 'Hyperthermophiles, like those living in Yellowstone’s hot springs, are organisms that',
      choices: [
        'thrive in water at about 80–100°C (176–212°F).',
        'can survive only when frozen in ice.',
        'require oxygen-rich air to live.',
        'live in the vacuum of space.'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: '“Hyper-thermo-phile” means extreme heat lover: these microbes live in water between about 80°C and 100°C, temperatures that would cook most organisms. They are one kind of extremophile.\n• "Only when frozen" — that would describe cold-loving organisms, and they too need some liquid water to be active.\n• "Require oxygen-rich air" — many extremophiles don’t use oxygen at all.\n• "Live in space" — no organism actively lives in space.',
      takeaway: 'Extremophiles stretch the range of conditions life can tolerate (heat, cold, salt, acid, pressure), which widens the places worth searching on other worlds.'
    },
    {
      source: 'New · Extremophiles & where to look in our solar system',
      type: 'mcq',
      q: 'Why are the tube-worm communities around “black smoker” vents more than 3 km under the ocean so important to astrobiology?',
      choices: [
        'They prove that life requires sunlight.',
        'They show that life began on land.',
        'They show that complex ecosystems can thrive without sunlight, powered by chemical energy from Earth’s interior.',
        'They show that life cannot survive at high pressure.'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'No sunlight reaches the deep ocean floor, yet tube worms, clams and shrimp flourish around the vents. Their food chain starts with bacteria that get energy from chemicals (such as hydrogen sulfide) in the hot vent water. Liquid water plus internal heat and chemistry is enough — exactly the conditions that may exist in Europa’s and Enceladus’s oceans.\n• "Life requires sunlight" — they prove the opposite.\n• "Life began on land" — vents are one leading candidate for where life began, and they are underwater.\n• "Can’t survive high pressure" — these communities live at crushing pressures.',
      takeaway: 'Life needs water + energy, not necessarily sunlight. That’s why dark, ice-covered oceans heated from within are serious places to search.'
    },
    {
      source: 'New · Extremophiles & where to look in our solar system',
      type: 'mcq',
      q: 'Saturn’s moon Enceladus has become a prime target in the search for life because',
      choices: [
        'it has a thick, oxygen-rich atmosphere.',
        'SETI telescopes detected patterned radio signals from it.',
        'it has lakes of liquid water on its sunlit surface.',
        'geysers at its south pole spray water from an underground ocean into space, carrying salts and organic molecules.'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'The Cassini spacecraft flew through the plumes erupting from cracks near Enceladus’s south pole and found water vapor and ice grains with salts, organic molecules and signs of hot-water chemistry — evidence of an underground ocean in contact with rock and heated by tides. Liquid water + energy + organics = a promising habitat.\n• "Oxygen-rich atmosphere" — Enceladus has essentially no atmosphere.\n• "Radio signals" — no signals have been detected from anywhere.\n• "Surface lakes of liquid water" — its surface is frozen; Titan has surface lakes, but of methane and ethane.',
      takeaway: 'Ocean moons (Europa, Enceladus) are targets because of subsurface liquid water kept warm by tidal heating; Enceladus conveniently sprays samples into space.'
    },
    {
      source: 'New · Extremophiles & where to look in our solar system',
      type: 'mcq',
      q: 'Why do many scientists still consider Mars a good place to search for evidence of primitive life?',
      choices: [
        'Mars once had liquid water on its surface, and it still has water ice and possibly salty liquid water underground.',
        'The Viking landers detected living microbes in its soil.',
        'Mars has a thick, oxygen-rich atmosphere.',
        'Lowell’s canals show that Martians once engineered water flow.'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'Dry riverbeds, lakebeds, sedimentary layers and water-formed minerals (Ch 8) show that Mars had liquid water long ago, and ice persists in its polar caps and permafrost today, possibly with briny water underground. Past or present microbes might have left traces, especially below the radiation-blasted surface.\n• "Viking detected microbes" — Viking found no convincing evidence of life.\n• "Thick, oxygen-rich atmosphere" — Mars’s atmosphere is thin (0.006 atm) and 95% CO₂.\n• "Lowell’s canals" — an optical illusion; no canals exist.',
      takeaway: 'Mars is a target because of its watery PAST and frozen water PRESENT — not because of any confirmed life. The search focuses on ancient lakebeds and the subsurface.'
    },
    {
      source: 'New · The Drake equation',
      type: 'mcq',
      q: 'In the Drake equation, what does the factor L represent?',
      choices: [
        'The luminosity of a typical Sun-like star',
        'The average lifetime of a technologically advanced, communicating civilization',
        'The number of light-years to the nearest civilization',
        'The fraction of habitable planets on which life arises'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'L is how long, on average, a civilization keeps broadcasting detectable signals. Because N counts civilizations communicating at the same time as us, L matters enormously: short-lived civilizations rarely overlap.\n• "Luminosity" — L means luminosity elsewhere in astronomy, but not in the Drake equation.\n• "Light-years to the nearest civilization" — distance isn’t a factor in the equation.\n• "Fraction with life" — that is fl.',
      takeaway: 'In the Drake equation, L = lifetime of a communicating civilization — the most uncertain factor, and often the one that dominates the answer.'
    },
    {
      source: 'New · The Drake equation',
      type: 'mcq',
      q: 'Why do estimates of N from the Drake equation range from about one to millions?',
      choices: [
        'The rate at which stars form in our Galaxy is completely unknown.',
        'The equation contains a mathematical error.',
        'Astronomers do not know how big the Milky Way is.',
        'The biological and social factors — the fractions that develop life, intelligence and communication, and the lifetime L — are unknown and must be guessed.'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'The astronomical factors (star-formation rate, fraction of stars with planets, number of habitable planets) are increasingly well measured. But we have only one example of life, so fl, fi, fc and L are pure guesses, and multiplying several guesses can swing the answer by many powers of ten.\n• "Star formation completely unknown" — it is reasonably well known (a few stars per year).\n• "A mathematical error" — the equation is just multiplication; the uncertainty is in the inputs.\n• "Size of the Milky Way unknown" — the Galaxy’s size is well measured and isn’t a factor.',
      takeaway: 'The Drake equation’s weakness is its inputs, not its math: astronomy is pinning down the first factors, but life, intelligence, communication and L remain guesses.'
    },
    {
      source: 'New · The Drake equation',
      type: 'mcq',
      q: 'Suppose every factor in the Drake equation were known except that the fraction of life-bearing planets that develop intelligence (fi) turned out to be exactly zero. What would N be?',
      choices: [
        'N = 0, because the factors are multiplied together.',
        'N would drop by one-seventh, because one of seven factors is gone.',
        'N would be unchanged, because the other factors make up for it.',
        'N would become infinite.'
      ],
      correct: 0,
      difficulty: 'H',
      explanation: 'The Drake equation is a product. Multiplying by zero gives zero, however large the other factors are: if intelligence never evolves, there are no communicating civilizations, no matter how many stars, planets or life-bearing worlds exist.\n• "Drops by one-seventh" — that would be true only if the factors were added, which they aren’t.\n• "Unchanged" — in a product, one factor can’t be compensated by the others when it is zero.\n• "Infinite" — that would require dividing by zero; there is no division in the equation.',
      takeaway: 'In any product of probabilities, every step is a bottleneck: a single zero (or tiny) factor collapses the whole answer.'
    },
    {
      source: 'New · SETI: listening at the water hole',
      type: 'mcq',
      q: 'Why is the radio “water hole” (about 3–30 cm) a favored range of wavelengths for SETI searches?',
      choices: [
        'Water molecules in space emit strongly there, making water worlds easy to find.',
        'It is the range in which visible light can pass through interstellar dust.',
        'It has relatively little natural background noise, and it lies between the hydrogen (21 cm) and hydroxyl (OH, 18 cm) lines.',
        'Earth’s atmosphere blocks every other radio wavelength.'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'At longer wavelengths, natural radio noise from the Galaxy swamps weak signals; at shorter wavelengths, water vapor and oxygen in Earth’s atmosphere absorb and emit. In between is a quiet valley, ideal for detecting faint artificial signals. It also contains two natural landmarks any radio astronomer would know: H (21 cm) and OH (18 cm), and H + OH = H₂O.\n• "Water molecules emit strongly there" — the name is symbolic (H + OH); the band is chosen for low noise.\n• "Visible light" — 3–30 cm is radio, not visible light.\n• "Atmosphere blocks every other radio wavelength" — Earth’s air is transparent to a broad range of radio; the water hole is chosen for low noise, not because it’s the only window.',
      takeaway: 'Choose the channel with the least static: the water hole is the quietest part of the radio spectrum, bracketed by the H and OH lines — a natural meeting place for water-based life.'
    },
    {
      source: 'New · SETI: listening at the water hole',
      type: 'mcq',
      q: 'Why do SETI searches mainly use radio telescopes rather than, say, optical telescopes?',
      choices: [
        'Radio waves travel faster than light.',
        'Radio waves pass easily through interstellar gas and dust and are cheap to produce in large amounts, making them a natural choice for interstellar communication.',
        'Visible light cannot travel through empty space.',
        'Astronomers know that alien civilizations use radio.'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'Radio passes through the interstellar medium with little absorption (dust blocks much visible light), and it takes relatively little energy to send a strong, narrow-band radio signal. It’s also the technology our own civilization has used for a century, so it is a reasonable guess for others.\n• "Faster than light" — radio IS light (electromagnetic radiation); all of it travels at the same speed, c.\n• "Visible light can’t cross space" — it can; starlight crosses space all the time, though dust absorbs some of it.\n• "We know aliens use radio" — we know nothing about alien technology; radio is an educated guess.',
      takeaway: 'SETI picks radio for physics reasons (penetrates dust, cheap, travels at c like all light) — not because aliens are known to use it.'
    },
    {
      source: 'New · Messages from Earth',
      type: 'mcq',
      q: 'In 1974 the Arecibo radio telescope beamed a pictorial message into space. Toward what target was it sent?',
      choices: ['The nearby star Alpha Centauri', 'The Andromeda Galaxy', 'The planet Mars', 'The globular cluster M13'],
      correct: 3,
      difficulty: 'E',
      explanation: 'The 1974 Arecibo message — 1679 on–off pulses forming a 23 × 73 picture of numbers, DNA’s elements and helix, a human, the solar system and the telescope — was aimed at the globular cluster M13, about 25,000 light-years away, which contains hundreds of thousands of stars.\n• "Alpha Centauri" — the nearest star system (≈ 4.4 ly), but not the target.\n• "Andromeda Galaxy" — about 2.5 million light-years away; not the target.\n• "Mars" — not a target for a message to aliens.',
      takeaway: 'Arecibo message → M13 (1974). Deliberate transmissions from Earth have been rare, brief and mostly symbolic.'
    },
    {
      source: 'New · Messages from Earth',
      type: 'mcq',
      q: 'What do the Voyager 1 and Voyager 2 spacecraft carry for any civilization that might find them?',
      choices: [
        'Only a small metal plaque showing a map of the solar system',
        'A continuously repeating radio greeting aimed at nearby stars',
        'Phonograph records of images and sounds of Earth, including children’s voices, with instructions for playing them',
        'Nothing; they carry only scientific instruments'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'Each Voyager carries a gold-plated “Golden Record” holding images and sounds of Earth — information about our biology, technology and knowledge, greetings, music, natural sounds and children’s voices — plus engraved instructions for playing it. Voyager 1 is now in interstellar space.\n• "Only a plaque" — that describes Pioneer 10 and 11.\n• "Repeating radio greeting" — the Voyagers radio data home to Earth; they don’t broadcast greetings to the stars.\n• "Nothing" — they carry the Golden Records.',
      takeaway: 'Match the message to the craft: Pioneer 10/11 = plaques; Voyager 1/2 = Golden Records; Arecibo (1974) = radio picture to M13.'
    },
    {
      source: 'New · Messages from Earth',
      type: 'mcq',
      q: 'The 1974 Arecibo message was aimed at M13, about 25,000 light-years away. If someone there received it and replied immediately by radio, roughly when would the reply reach Earth?',
      choices: [
        'About 25 years after 1974',
        'About 50,000 years after 1974',
        'About 25,000 years after 1974',
        'Almost instantly, because radio waves travel at infinite speed'
      ],
      correct: 1,
      difficulty: 'H',
      explanation: 'Radio waves travel at the speed of light, covering one light-year per year. The message needs about 25,000 years to reach M13, and the reply needs another 25,000 years to return: about 50,000 years round trip, around the year 52,000. (M13’s stars will also have moved by then.)\n• "25 years" — confuses light-years with years and drops three zeros.\n• "25,000 years" — counts only the one-way trip.\n• "Instantly" — radio is light; it travels at a finite speed, c.',
      takeaway: 'A light-year is a distance light covers in one year, so a two-way conversation over d light-years takes 2d years. Interstellar “conversation” is a message in a bottle.'
    }
  ],
  finalExam: [
    {
      source: 'New · final',
      type: 'mcq',
      q: 'An Earth-sized planet orbits a Sun-like star so far away that any water on its surface stays frozen all year. Where does this planet lie relative to its star’s habitable zone?',
      choices: [
        'Inside it, because the planet has water (even though it is frozen)',
        'Too close to the star, inside the zone’s inner edge',
        'Inside it, because the planet is Earth-sized',
        'Beyond the zone’s outer edge'
      ],
      correct: 3,
      difficulty: 'E',
      explanation: 'The habitable zone is defined by whether surface water can be LIQUID. Permanently frozen water means the planet is too far from its star — beyond the outer edge (like Mars, just outside the Sun’s zone).\n• "Inside, because it has water" — having water isn’t enough; it must be able to be liquid.\n• "Too close" — a planet too close would lose its water to boiling, not freeze it.\n• "Inside, because it is Earth-sized" — size helps hold an atmosphere, but the zone is set by distance and the star’s brightness.',
      takeaway: 'Habitable-zone logic: frozen → too far; boiled away → too close; liquid possible → inside. Size and atmosphere matter for habitability, but the zone itself is about distance.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'Which of the following is NOT one of the factors multiplied together in the Drake equation?',
      choices: [
        'The rate at which suitable stars form in the Galaxy',
        'The fraction of life-bearing planets on which intelligence evolves',
        'The distance from Earth to the nearest star',
        'The average lifetime of a communicating civilization'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'The Drake equation’s factors are: R* (rate of suitable star formation), fp (fraction with planets), ne (habitable planets per system), fl (fraction developing life), fi (fraction developing intelligence), fc (fraction communicating) and L (lifetime of communicating civilizations). Distance to the nearest star is not among them.\n• "Rate of suitable star formation" — that is R*, the first factor.\n• "Fraction developing intelligence" — that is fi.\n• "Average lifetime" — that is L, the last factor.',
      takeaway: 'Memorize the chain R* → fp → ne → fl → fi → fc → L (stars → planets → habitable → life → intelligence → communication → lifetime). Anything outside that chain is a distractor.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'According to the textbook, why might an Earth-sized planet in the habitable zone of a very dim, low-mass red dwarf star still be a poor home for life?',
      choices: [
        'It would orbit so close to the star that it would be locked in synchronous rotation: water would vaporize on the sunlit side and freeze on the permanently dark side.',
        'Red dwarfs burn out within a few million years.',
        'Red dwarfs contain no elements heavier than helium.',
        'Red dwarfs are too hot for liquid water anywhere around them.'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'A dim star’s habitable zone lies very close to it, where tidal forces lock a planet into synchronous rotation, one face always toward the star (like the Moon toward Earth). Fig 20-6: water on the star-lit side would vaporize and end up locked as ice on the permanently dark side.\n• "Burn out in millions of years" — that is the problem with MASSIVE stars; red dwarfs live for trillions of years.\n• "No heavy elements" — metal content depends on where and when a star formed, not on its mass.\n• "Too hot" — red dwarfs are the coolest, dimmest main-sequence stars.',
      takeaway: 'Too massive a star → too short-lived; too small a star → tidally locked planets. Mid-sized, long-lived stars like the Sun are the best hosts.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'Which combination best summarizes what life as we know it requires?',
      choices: [
        'Free oxygen, sunlight and a strong magnetic field',
        'Liquid water, carbon-based (organic) molecules and a source of energy',
        'Silicon compounds, ammonia and a thick atmosphere',
        'A Jupiter-like neighbor, a large moon and plate tectonics'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'All known life is built from carbon-based molecules, uses liquid water as its solvent, and runs on an energy source — sunlight for plants, chemical energy for the vent communities.\n• "Oxygen, sunlight, magnetic field" — many microbes need no oxygen, vent life needs no sunlight, and a magnetic field is helpful, not essential.\n• "Silicon, ammonia, thick atmosphere" — silicon is a poor substitute for carbon, and ammonia isn’t required.\n• "Jupiter neighbor, moon, plate tectonics" — these may help a planet stay habitable, but they aren’t what life itself is made of or needs directly.',
      takeaway: 'The core recipe is water + carbon chemistry + energy. Use it to judge any target: Europa and Enceladus have all three below their ice; the Moon lacks water and energy at its surface.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'The “water hole” used in SETI searches gets its name because it',
      choices: [
        'is the wavelength at which water vapor in Earth’s air absorbs most strongly.',
        'is where radio emission from Europa’s ocean is expected.',
        'was first explored by radio telescopes on ships.',
        'lies between the radio lines of hydrogen (H, 21 cm) and hydroxyl (OH, 18 cm), and H + OH = H₂O.'
      ],
      correct: 3,
      difficulty: 'H',
      explanation: 'The quiet band from about 3 to 30 cm contains the 21-cm line of neutral hydrogen and the 18-cm lines of the hydroxyl radical. Since H + OH make H₂O, the band was nicknamed the water hole — a symbolic meeting place for water-based life, and also the region with the least natural radio noise.\n• "Strongest water-vapor absorption" — the opposite: atmospheric water absorption rises at SHORTER wavelengths, outside the water hole, and is part of what bounds it.\n• "Radio emission from Europa’s ocean" — no such emission exists or is expected.\n• "Radio telescopes on ships" — made up.',
      takeaway: 'Water hole = low-noise radio band (≈ 3–30 cm) named for the H and OH lines inside it (H + OH = H₂O). Low noise is the practical reason; the name is the symbolic one.'
    }
  ]
};
