import React from 'react';
import { Callout, Table, Eq, Figure, ExamTip, Mnemonic, AnchorImage } from '../components/Visual.jsx';

// ---------------------------------------------------------------------------
// Local diagrams for Chapter 11
// ---------------------------------------------------------------------------

const AX = '#334155';
const MUTED = '#64748b';
const KEY = '#e11d48';

/** The Sun from the center out: interior to scale (by radius), atmosphere not to scale. */
function SunLayers({ maxWidth = 660 }) {
  const W = 670, H = 240, y0 = 76, h = 80;
  const X = (r) => 20 + r * 360;
  const walk = [[120, 128], [134, 104], [146, 140], [160, 112], [171, 135], [186, 102], [198, 130], [213, 108], [224, 142], [239, 115], [251, 133], [266, 106]];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth }} role="img" aria-label="Layers of the Sun from core to corona">
      <defs>
        <linearGradient id="sl-corona" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#c7d2fe" stopOpacity="1" />
          <stop offset="1" stopColor="#eef2ff" stopOpacity="0.2" />
        </linearGradient>
        <marker id="sl-arrow" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 z" fill={AX} />
        </marker>
      </defs>
      {/* interior */}
      <rect x={X(0)} y={y0} width={X(0.25) - X(0)} height={h} fill="#fde047" stroke="#ca8a04" />
      <rect x={X(0.25)} y={y0} width={X(0.71) - X(0.25)} height={h} fill="#fdba74" stroke="#ea580c" />
      <rect x={X(0.71)} y={y0} width={X(1) - X(0.71)} height={h} fill="#fb923c" stroke="#c2410c" />
      {/* atmosphere (not to scale) */}
      <rect x={380} y={y0} width={30} height={h} fill="#f97316" stroke="#9a3412" />
      <rect x={410} y={y0} width={60} height={h} fill="#f9a8d4" stroke="#be185d" />
      <rect x={470} y={y0} width={20} height={h} fill="#c4b5fd" stroke="#6d28d9" />
      <rect x={490} y={y0} width={170} height={h} fill="url(#sl-corona)" />
      {/* names */}
      <text x={65} y={y0 + 18} fontSize="11" textAnchor="middle" fill={AX} fontWeight="700">CORE</text>
      <text x={65} y={y0 + 50} fontSize="11" textAnchor="middle" fill={AX}>4 ¹H → ⁴He</text>
      <text x={193} y={y0 + 18} fontSize="11" textAnchor="middle" fill={AX} fontWeight="700">RADIATIVE ZONE</text>
      <polyline points={walk.map((p) => p.join(',')).join(' ')} fill="none" stroke="#b45309" strokeWidth="1.4" markerEnd="url(#sl-arrow)" />
      <text x={328} y={y0 + 18} fontSize="10" textAnchor="middle" fill={AX} fontWeight="700">CONVECTIVE ZONE</text>
      <ellipse cx={305} cy={y0 + 50} rx={13} ry={20} fill="none" stroke="#7c2d12" strokeWidth="1.4" />
      <ellipse cx={352} cy={y0 + 50} rx={13} ry={20} fill="none" stroke="#7c2d12" strokeWidth="1.4" />
      <path d={`M305,${y0 + 30} l6,-3 l-1,6 z`} fill="#7c2d12" />
      <path d={`M352,${y0 + 30} l6,-3 l-1,6 z`} fill="#7c2d12" />
      <text x={395} y={y0 + h / 2} fontSize="9" textAnchor="middle" fill="white" fontWeight="700" transform={`rotate(-90 395 ${y0 + h / 2})`} dy="3">PHOTOSPHERE</text>
      <text x={440} y={y0 + h / 2} fontSize="9" textAnchor="middle" fill="#831843" fontWeight="700" transform={`rotate(-90 440 ${y0 + h / 2})`} dy="3">CHROMOSPHERE</text>
      <text x={480} y={y0 + h / 2} fontSize="8.5" textAnchor="middle" fill="#3b0764" fontWeight="700" transform={`rotate(-90 480 ${y0 + h / 2})`} dy="3">TRANSITION</text>
      <text x={570} y={y0 + 36} fontSize="11" textAnchor="middle" fill="#3730a3" fontWeight="700">CORONA</text>
      <text x={570} y={y0 + 52} fontSize="9.5" textAnchor="middle" fill="#3730a3">very hot, very thin</text>
      {/* temperatures */}
      <text x={65} y={y0 - 12} fontSize="10" textAnchor="middle" fill={KEY} fontWeight="600">15.5 million K</text>
      <text x={193} y={y0 - 12} fontSize="10" textAnchor="middle" fill={KEY}>millions of K, falling</text>
      <text x={326} y={y0 - 12} fontSize="10" textAnchor="middle" fill={KEY}>2 million → 5800 K</text>
      <text x={395} y={y0 - 26} fontSize="10" textAnchor="middle" fill={KEY} fontWeight="600">5800 K</text>
      <text x={440} y={y0 - 12} fontSize="9.5" textAnchor="middle" fill={KEY}>4000→10⁴ K</text>
      <text x={490} y={y0 - 40} fontSize="9.5" textAnchor="middle" fill={KEY}>10⁴ → 10⁶ K</text>
      <line x1={480} y1={y0 - 36} x2={480} y2={y0} stroke={KEY} strokeWidth="0.8" />
      <text x={575} y={y0 - 12} fontSize="10" textAnchor="middle" fill={KEY} fontWeight="600">1–2 million K</text>
      {/* how energy moves */}
      <text x={65} y={y0 + h + 16} fontSize="10" textAnchor="middle" fill={AX} fontWeight="700">FUSION</text>
      <text x={65} y={y0 + h + 29} fontSize="9.5" textAnchor="middle" fill={MUTED}>E = mc²</text>
      <text x={193} y={y0 + h + 16} fontSize="10" textAnchor="middle" fill={AX} fontWeight="700">RADIATION</text>
      <text x={193} y={y0 + h + 29} fontSize="9.5" textAnchor="middle" fill={MUTED}>photons random-walk out</text>
      <text x={328} y={y0 + h + 16} fontSize="10" textAnchor="middle" fill={AX} fontWeight="700">CONVECTION</text>
      <text x={328} y={y0 + h + 29} fontSize="9.5" textAnchor="middle" fill={MUTED}>hot rises, cool sinks</text>
      <text x={435} y={y0 + h + 16} fontSize="10" textAnchor="middle" fill={AX} fontWeight="700">LIGHT ESCAPES</text>
      <text x={435} y={y0 + h + 29} fontSize="9.5" textAnchor="middle" fill={MUTED}>8.3 min to Earth</text>
      <text x={575} y={y0 + h + 16} fontSize="10" textAnchor="middle" fill={AX} fontWeight="700">→ SOLAR WIND</text>
      {/* radius ticks */}
      {[[0, '0'], [0.25, '0.25'], [0.71, '0.71'], [1, '1 R☉']].map(([r, t]) => (
        <g key={t}>
          <line x1={X(r)} x2={X(r)} y1={y0 + h + 38} y2={y0 + h + 44} stroke={AX} />
          <text x={X(r)} y={y0 + h + 56} fontSize="9.5" textAnchor="middle" fill={MUTED}>{t}</text>
        </g>
      ))}
      <line x1={X(0)} x2={X(1)} y1={y0 + h + 41} y2={y0 + h + 41} stroke={AX} />
      <text x={200} y={H - 2} fontSize="9.5" textAnchor="middle" fill={MUTED}>interior drawn to scale (fraction of the Sun’s radius)</text>
      <text x={525} y={H - 2} fontSize="9.5" textAnchor="middle" fill={MUTED}>atmosphere NOT to scale</text>
    </svg>
  );
}

/** Sunspot number (11-yr cycle) and the magnetic polarity that flips at each maximum (22-yr cycle). */
function SolarCycle({ maxWidth = 600 }) {
  const W = 600, H = 220, base = 150;
  const X = (t) => 50 + t * 11;
  const pts = [];
  for (let t = 0; t <= 44.001; t += 0.25) pts.push(`${X(t).toFixed(1)},${(base - 88 * Math.pow(Math.sin((Math.PI * t) / 11), 2)).toFixed(1)}`);
  const peaks = [5.5, 16.5, 27.5, 38.5];
  const segs = [[0, 5.5, 'A'], [5.5, 16.5, 'B'], [16.5, 27.5, 'A'], [27.5, 38.5, 'B'], [38.5, 44, 'A']];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth }} role="img" aria-label="Sunspot cycle and magnetic cycle">
      <line x1={X(0)} y1={base} x2={X(44)} y2={base} stroke={AX} strokeWidth="1.3" />
      <polyline points={pts.join(' ')} fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
      {peaks.map((p) => (
        <g key={p}>
          <line x1={X(p)} x2={X(p)} y1={56} y2={base + 22} stroke={KEY} strokeDasharray="3 3" />
          <text x={X(p)} y={52} fontSize="9.5" textAnchor="middle" fill={KEY}>max: field flips</text>
        </g>
      ))}
      {segs.map(([a, b, o], i) => (
        <g key={i}>
          <rect x={X(a)} y={base + 6} width={X(b) - X(a)} height={14} fill={o === 'A' ? '#bfdbfe' : '#fecaca'} />
          <text x={(X(a) + X(b)) / 2} y={base + 17} fontSize="9.5" textAnchor="middle" fill={AX}>{o === 'A' ? 'field ↑' : 'field ↓'}</text>
        </g>
      ))}
      {[0, 11, 22, 33, 44].map((t) => (
        <text key={t} x={X(t)} y={base + 34} fontSize="9.5" textAnchor="middle" fill={MUTED}>{t} yr</text>
      ))}
      <line x1={X(0)} y1={24} x2={X(11)} y2={24} stroke="#d97706" strokeWidth="2" />
      <line x1={X(0)} y1={19} x2={X(0)} y2={29} stroke="#d97706" strokeWidth="2" />
      <line x1={X(11)} y1={19} x2={X(11)} y2={29} stroke="#d97706" strokeWidth="2" />
      <text x={X(5.5)} y={14} fontSize="10.5" textAnchor="middle" fill="#b45309" fontWeight="700">≈ 11-yr sunspot cycle</text>
      <line x1={X(5.5)} y1={base + 46} x2={X(27.5)} y2={base + 46} stroke={KEY} strokeWidth="2" />
      <line x1={X(5.5)} y1={base + 41} x2={X(5.5)} y2={base + 51} stroke={KEY} strokeWidth="2" />
      <line x1={X(27.5)} y1={base + 41} x2={X(27.5)} y2={base + 51} stroke={KEY} strokeWidth="2" />
      <text x={X(16.5)} y={base + 64} fontSize="10.5" textAnchor="middle" fill={KEY} fontWeight="700">22-yr magnetic (solar) cycle: field back to the same orientation</text>
      <text x={14} y={105} fontSize="10" textAnchor="middle" fill={AX} transform="rotate(-90 14 105)">sunspot number</text>
    </svg>
  );
}

const IMG = 'ch11_sun/';

// ---------------------------------------------------------------------------
// Chapter module
// ---------------------------------------------------------------------------

export default {
  id: 11,
  label: 'Ch 11',
  longLabel: 'Chapter 11',
  title: 'The Sun: Our Extraordinary Ordinary Star',
  subtitle: 'Photosphere, granulation & limb darkening · chromosphere, transition region & corona · solar wind · sunspots and the 11-/22-year cycle · helioseismology & the magnetic dynamo · prominences, flares & CMEs · hydrogen fusion, E = mc² · the solar model · solar neutrinos',
  objective:
    'The Sun is a typical star: a ball of hot hydrogen–helium plasma powered by fusing hydrogen into helium in its core. Know the layers from the core out (core → radiative zone → convective zone → photosphere → chromosphere → transition region → corona), how energy moves through each, and the key temperatures. Expect the final to ask about sunspots (why cooler, the 11-year count cycle vs the 22-year magnetic cycle), flares, prominences, CMEs and the solar wind, the proton–proton chain and E = mc², hydrostatic equilibrium, and how the solar neutrino problem was solved.',
  blocks: [
    // -----------------------------------------------------------------------
    {
      id: 'sun-photosphere',
      title: 'Our star and its photosphere',
      subtitle: 'Vital statistics, the “surface” that isn’t solid, limb darkening and granulation',
      images: [
        { src: IMG + 'ch11_s003_1.jpg', alt: 'The Sun’s disk with a few sunspots beside a table of its vital statistics', caption: 'Slides 3–4 — Fig 11-1: The Sun’s vital statistics (1.989 × 10³⁰ kg = 333,000 Earths, 109 Earth diameters, L☉ = 3.827 × 10²⁶ W, surface 5800 K, center 1.55 × 10⁷ K).' },
        { src: IMG + 'ch11_s007_1.jpg', alt: 'High-resolution image of solar granulation with a diagram of rising and sinking gas', caption: 'Slides 7–8 — Fig 11-3: Granulation — ~1000-km convection cells; hot gas rises in bright centers, cooler gas sinks along dark edges.' },
        { src: IMG + 'ch11_s009_1.jpg', alt: 'Diagram showing why the edge of the Sun looks darker: sight lines at the limb reach only higher, cooler gas', caption: 'Slides 9–10 — Fig 11-2: Limb darkening — at the edge we see only the higher, cooler, dimmer part of the photosphere.' }
      ],
      content: (
        <>
          <p>
            The Sun is an <strong>ordinary star</strong> — middle-of-the-road in mass, temperature and brightness — that happens to be close
            enough to study in detail. It holds 99.8% of the solar system’s mass: 1.989 × 10³⁰ kg, or 333,000 Earths, in a ball 109 Earth
            diameters across. It is made of hot, ionized gas — <strong>plasma</strong> — that is 71.5% hydrogen and 27% helium by mass (91%
            and 9% by number of atoms). Its average density, 1408 kg/m³, is about the same as Jupiter’s. It puts out 3.827 × 10²⁶ watts (one
            <strong> solar luminosity</strong>, L☉), and its light takes 8.3 minutes to reach us.
          </p>
          <Figure caption="Map of the Sun from the center out. Interior widths are to scale; the atmosphere is stretched so you can see it. Red = temperature; bottom = how energy moves.">
            <SunLayers />
          </Figure>
          <Table
            headers={['Sun fact (Fig 11-1)', 'Value']}
            rows={[
              ['Mass', '1.989 × 10³⁰ kg = 333,000 Earth masses'],
              ['Diameter · radius', '1.392 × 10⁶ km = 109 Earth diameters · R☉ = 696,000 km'],
              ['Luminosity (L☉)', '3.827 × 10²⁶ W'],
              ['Mean density', '1408 kg/m³ (≈ Jupiter’s 1330)'],
              ['Temperatures', 'Surface (photosphere) 5800 K · center 1.55 × 10⁷ K'],
              ['Composition by mass', '71.5% H, 27% He, 1.5% everything else'],
              ['Rotation', '25 days at the equator, 35 days near the poles'],
              ['Distance · light travel time', '1 au = 1.496 × 10⁸ km · 8.32 min']
            ]}
          />
          <p>
            <strong>The photosphere — the “surface” that isn’t.</strong> The Sun has no solid or liquid surface. It <em>looks</em> like it has
            a sharp edge because most of its visible light comes from one thin layer of gas, about 400 km thick, called the
            <strong> photosphere</strong> (“sphere of light”). Below it the gas is opaque — we can’t see through it — so everything deeper
            counts as the Sun’s <em>interior</em>. Above it, the chromosphere and corona are nearly transparent to visible light, so we look
            straight through them. The photosphere is the <strong>innermost of the Sun’s three atmospheric layers</strong>, and it glows almost
            like a blackbody at an average of <strong>5800 K</strong>. Light from its deeper, hotter gas passes through its cooler upper layers,
            where atoms absorb specific wavelengths — that is where the Sun’s <strong>dark absorption lines</strong> come from (Ch 4).
          </p>
          <Callout kind="danger" title="Never look at the Sun directly">
            Astronomers view the Sun only through extremely dark solar filters or by projecting its image onto a screen. Even a few seconds
            through binoculars or a telescope can permanently damage your eyes.
          </Callout>
          <p>
            <strong>Limb darkening.</strong> The edge of the Sun’s disk (its <strong>limb</strong>) looks darker and more orange than the
            center. We can only see a certain distance into the glowing gas. At the center of the disk that distance points straight down into
            deeper, hotter gas; at the limb our line of sight slants through the photosphere and only reaches its <em>higher, cooler</em>
            layers, which glow dimmer and redder. So limb darkening is direct evidence that the photosphere gets cooler with height.
          </p>
          <p>
            <strong>Granulation.</strong> Close up, the photosphere is mottled with bright <strong>granules</strong> about 1000 km across,
            outlined by dark lanes. Each granule is the top of a <strong>convection cell</strong>: hot gas rises in the bright center, spreads
            out, cools, and sinks along the darker, cooler edges — like boiling oatmeal. Near the limb you can see the granules bulge upward in
            the middle. Granules last only minutes; they are the visible signature of the convective zone just below.
          </p>
          <Mnemonic title="Cock Rings Can Pinch, Causing Terrible Chafing" means="The Sun from the center out: Core → Radiative zone → Convective zone → Photosphere → Chromosphere → Transition region → Corona.">
            <strong>C</strong>ock <strong>R</strong>ings <strong>C</strong>an <strong>P</strong>inch, <strong>C</strong>ausing
            <strong> T</strong>errible <strong>C</strong>hafing = <strong>C</strong>ore, <strong>R</strong>adiative zone,
            <strong> C</strong>onvective zone, <strong>P</strong>hotosphere, <strong>C</strong>hromosphere, <strong>T</strong>ransition region,
            <strong> C</strong>orona. The first three are the guts (interior); the “P” is the part everyone sees; the last three are the
            atmosphere, getting thinner and (weirdly) hotter as you go out.
          </Mnemonic>
          <ExamTip>
            Quiz 10 #1–#4: the photosphere is the visible “surface”; its temperature is 5800 K (1 million K = corona, 10,000 K = top of the
            chromosphere, 4300 K ≈ sunspot); the Sun’s average density is about the same as Jupiter’s; and absorption lines form in the
            photosphere. The test bank also asks what granules are (tops of convection cells) and why the limb is darker.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'chromosphere-corona',
      title: 'Chromosphere, transition region & corona',
      subtitle: 'Spicules and supergranules, a temperature that drops then skyrockets, and a million-degree halo',
      images: [
        { src: IMG + 'ch11_s013_1.jpg', alt: 'Hα image of the chromosphere with spicules and a schematic of the photosphere, chromosphere, spicule and corona heights', caption: 'Slides 13–15 — Fig 11-5: Spicules surround supergranules; photosphere ≈ 400 km thick, chromosphere to ≈ 2000 km, spicules to ≈ 10,000 km, corona millions of km.' },
        { src: IMG + 'ch11_s018_1.jpg', alt: 'Total solar eclipse photograph showing the white corona with long streamers', caption: 'Slide 18 — Fig 11-6a: The corona during the total eclipse of July 11, 1991, with streamers extending millions of km.' },
        { src: IMG + 'ch11_s020_1.jpg', alt: 'Graph of temperature versus height above the photosphere through the chromosphere, transition region and corona', caption: 'Slide 20 — Fig 11-6c: Temperature vs height — a dip in the chromosphere, then a ~100× jump in the narrow transition region to the million-degree corona.' }
      ],
      content: (
        <>
          <p>
            <strong>The chromosphere</strong> (“sphere of color”) sits right above the photosphere: a dim, less dense layer about 2000 km thick.
            Despite its name it is not what we normally see — for centuries it was visible only during a total solar eclipse, as a thin pinkish
            ring when the Moon blocked the photosphere. Its color comes from the red <strong>Hα</strong> line of hydrogen (Ch 4), and today
            astronomers study it with filters that pass only Hα (or other wavelengths the chromosphere emits strongly) or with UV telescopes.
          </p>
          <p>
            High-resolution images show the chromosphere bristling with <strong>spicules</strong> — jets of gas that shoot up to nearly
            10,000 km above the photosphere. Spicules line the edges of <strong>supergranules</strong>, huge cells of rising and falling gas in
            the chromosphere, each one sitting above hundreds of photospheric granules.
          </p>
          <AnchorImage src={IMG + 'ch11_s012_1.jpg'} alt="Hinode image of the chromosphere with dark granule tops and bright spicules at the limb" caption="Slide 12 — Fig 11-4: The chromosphere from Hinode — dark bumps are granule tops; bright regions are hot gas in spicules, seen jutting up at the limb." />
          <p>
            <strong>A backwards temperature profile.</strong> You’d expect gas to get cooler as you move away from a hot object. It does — at
            first. Starting at 5800 K in the photosphere, the temperature drops to about <strong>4000 K</strong> in the lower chromosphere,
            then begins to climb, reaching about <strong>10,000 K</strong> at the top of the chromosphere. Then, in a narrow
            <strong> transition region (transition zone)</strong>, it skyrockets by a factor of about 100 to roughly <strong>1 million K</strong>.
            Above that is the <strong>corona</strong>, the outermost layer, at <strong>1–2 million K</strong>, extending millions of
            kilometers into space. What heats the corona is still being researched; the Sun’s magnetic fields are the prime suspect.
          </p>
          <Table
            headers={['Layer', 'Thickness / extent', 'Temperature', 'How we see it']}
            rows={[
              ['Photosphere', '≈ 400 km', '≈ 5800 K (cooler at the top)', 'Ordinary white light (with a solar filter)'],
              ['Chromosphere', 'to ≈ 2000 km (spicules to ≈ 10,000 km)', '≈ 4000 K at the bottom → ≈ 10,000 K at the top', 'Total eclipse (pink flash), Hα filters, UV'],
              ['Transition region', 'thin layer above the chromosphere', '≈ 10⁴ K → ≈ 10⁶ K', 'UV'],
              ['Corona', 'millions of km; becomes the solar wind', '1–2 million K', 'Total eclipse, coronagraphs, UV and X-rays']
            ]}
          />
          <Callout kind="warn" title="Hot ≠ bright">
            The corona is millions of degrees, yet it is extremely faint in visible light because it is incredibly thin — about 10 trillion
            times less dense than the air at sea level. So little gas means little light. We see it when the photosphere is blocked (a total
            eclipse or a coronagraph) or at wavelengths where the corona outshines everything below it — <strong>ultraviolet and X-rays</strong>.
            And don’t confuse “hottest part of the atmosphere” (corona, 1–2 million K) with “hottest part of the Sun” (core, 15.5 million K).
          </Callout>
          <AnchorImage src={IMG + 'ch11_s019_1.jpg'} alt="Solar Dynamics Observatory ultraviolet image of the corona with bright loops and a dark filament" caption="Slide 19 — Fig 11-6b: The corona in ultraviolet (SDO, 2015) — gas at about 1.5 million K, with a long dark filament across the disk." />
          <Mnemonic title="The Sun’s atmosphere is a guy who gets hotter the farther he gets from home" means="Photosphere 5800 K → lower chromosphere ≈ 4000 K (minimum) → top of chromosphere ≈ 10,000 K → transition region → corona 1–2 million K, but extremely thin.">
            At home (photosphere) he’s a steady 5800. Step out the door (lower chromosphere) and he cools off to 4000; by the bar (top of the
            chromosphere) he’s warmed up to 10,000; then he hits the strip club (transition region) and goes to a <em>million</em> degrees in
            the corona. But he’s such a thin, wispy little guy up there (10 trillion times thinner than air) that you’d barely notice him
            unless the main act is blocked — a total eclipse.
          </Mnemonic>
          <ExamTip>
            Quiz 10 #5 asked where the highest temperatures are: the <strong>solar interior</strong> (core 15.5 million K), not the corona. The
            test bank also asks the corona’s temperature (1–2 million K) and when you can see it (total solar eclipse, or in X-rays/UV).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'solar-wind',
      title: 'The solar wind & the heliosphere',
      subtitle: 'A million tons a second, escaping through coronal holes, out to the heliopause',
      images: [
        { src: IMG + 'ch11_s023_1.jpg', alt: 'Artist’s view of the heliosphere bubble around the solar system plowing through interstellar space', caption: 'Slides 23–24 — Fig 11-7: The heliosphere — the bubble the solar wind blows in the flow of particles from other stars; it is not spherical.' },
        { src: IMG + 'ch11_s049_1.jpg', alt: 'SOHO X-ray image of the corona with a large dark coronal hole', caption: 'Slides 49–50 — Fig 11-17: A huge dark coronal hole in X-rays; bright regions are over sunspot groups. Coronal holes are where the fast solar wind escapes.' }
      ],
      content: (
        <>
          <p>
            The Sun’s gravity holds most of its gas, but some of the hot coronal gas moves fast enough — around a million kilometers per
            hour — to escape forever. This outflow of charged particles (mostly protons and electrons) is the <strong>solar wind</strong>. The
            Sun loses about <strong>a million tons of matter per second</strong> this way, yet over its whole lifetime that adds up to only a
            few tenths of a percent of its mass.
          </p>
          <p>
            <strong>Where it escapes: coronal holes.</strong> Over most of the Sun, magnetic field lines loop out of the surface and back in,
            trapping hot gas — those loops glow brightly in X-rays (especially above sunspot groups). In a <strong>coronal hole</strong> the field
            lines open out into space, so gas can stream away. With less hot gas left behind, coronal holes look <em>dark</em> in X-ray images.
            They are the main source of the fast solar wind.
          </p>
          <p>
            <strong>The heliosphere.</strong> Other stars blow their own <strong>stellar winds</strong>. At roughly <strong>115 au</strong> from
            the Sun, the solar wind runs into this interstellar flow. Inside that boundary the solar wind keeps out most stellar-wind particles
            and galactic cosmic rays, creating a bubble called the <strong>heliosphere</strong>; its edge is the <strong>heliopause</strong>
            (Voyager 1 crossed it in 2012). Because the solar system moves through the interstellar gas, the bubble is swept back like steam from
            a moving locomotive — the “helio<em>sphere</em>” isn’t spherical at all.
          </p>
          <Callout kind="info" title="The solar wind reaches Earth">
            The solar wind constantly buffets Earth’s magnetosphere (Ch 7) and pushes comet tails away from the Sun (Ch 6). Bursts from flares
            and coronal mass ejections (later block) make it gusty — that “space weather” is what causes strong aurorae.
          </Callout>
          <ExamTip>
            Quiz 10 #10: the solar wind is ionized gas <strong>escaping through coronal holes</strong> (not from X-ray-bright regions, which are
            closed, gas-trapping loops; and not flung out by rotation). Expect “what is the heliopause/heliosphere” and the ~115 au distance.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'sunspots',
      title: 'Sunspots, solar rotation & the 11-year cycle',
      subtitle: 'Cool magnetic spots, Zeeman splitting, Galileo’s rotation measurement and the butterfly diagram',
      images: [
        { src: IMG + 'ch11_s026_1.jpg', alt: 'Close-up of a single sunspot with dark umbra and lighter penumbra surrounded by granulation', caption: 'Slide 26 — Fig 11-8a: A typical isolated sunspot — dark center (umbra), lighter filamentary penumbra, granulation all around.' },
        { src: IMG + 'ch11_s028_1.jpg', alt: 'Graph of sunspot numbers over time showing an 11-year cycle, with images of the Sun at maximum and minimum', caption: 'Slides 28–29 — Fig 11-9: The sunspot cycle (~11 years); the Sun at an active maximum (1979) and a spotless minimum (1986).' },
        { src: IMG + 'ch11_s033_1.jpg', alt: 'A sunspot with a spectrograph slit line and the resulting spectrum showing a line split into three', caption: 'Slides 33–34 — Fig 11-12: Zeeman splitting — a sunspot’s magnetic field splits one spectral line into three; sunspot fields are ~5000× Earth’s.' }
      ],
      content: (
        <>
          <p>
            Granules, supergranules, spicules and the solar wind happen all the time. On top of that steady background, the Sun’s magnetic
            fields periodically stir things up, producing a set of phenomena called the <strong>active Sun</strong>. The most obvious are
            <strong> sunspots</strong>: patches of the photosphere that look dark because they are cooler than their surroundings. A sunspot
            has a dark center (<strong>umbra</strong>, about 4300 K) and a lighter rim (<strong>penumbra</strong>), and spots often appear in
            groups.
          </p>
          <AnchorImage src={IMG + 'ch11_s027_1.jpg'} alt="High-resolution image of a large group of overlapping sunspots" caption="Slide 27 — Fig 11-8b: A sunspot group in which several spots overlap." />
          <p>
            <strong>Why sunspots are cool.</strong> Spectra of sunspots show the <strong>Zeeman effect</strong>: a strong magnetic field splits a
            single spectral line into several components, and the size of the split gives the field’s strength. Typical sunspot fields are
            some <strong>5000 times stronger than Earth’s</strong>. Those concentrated fields poke up through the photosphere and
            <strong> block the convection</strong> that normally carries hot gas up from below. Less heat arrives, so the gas cools and looks
            dark — but only by contrast. A 4300-K umbra emits about a third as much light per square meter as the 5800-K photosphere (brightness
            goes as T⁴), so on its own it would still be dazzling.
          </p>
          <Callout kind="warn" title="Sunspots are not holes, shadows or clouds">
            They are cooler, magnetized regions <em>in</em> the photosphere itself. And “dark” on the Sun always means “cooler,” never “no
            light.”
          </Callout>
          <p>
            <strong>The Sun rotates — differentially.</strong> By watching sunspots move across the disk day after day, <strong>Galileo</strong>
            found that the Sun rotates about once every 4 weeks. Sunspots also show that the Sun, a ball of gas, rotates
            <strong> differentially</strong>: about <strong>25 days at the equator</strong> but about <strong>35 days near the poles</strong>
            (just like Jupiter’s clouds, Ch 9).
          </p>
          <AnchorImage src={IMG + 'ch11_s030_1.jpg'} alt="Series of photographs of the Sun showing a sunspot group moving across the disk over several days" caption="Slide 30 — Fig 11-10: The same sunspot group tracked over one-third of a solar rotation (1999) — how Galileo measured the Sun’s ~4-week spin." />
          <p>
            <strong>The sunspot cycle.</strong> The number of sunspots rises and falls in a fairly regular cycle of about <strong>11 years</strong>
            — from a <strong>sunspot minimum</strong> (sometimes no spots at all) to a <strong>sunspot maximum</strong> (well over 100) and back.
            The slides’ most recent maximum was 2013 and minimum 2007–2010; the next peak came around 2024–25. Cycles vary in length and
            strength, so it is “about 11 years,” not a precise clock. Where the spots appear changes too: the <strong>butterfly diagram</strong>
            shows that early in a cycle spots form at middle latitudes (around 30° north and south), and as the cycle proceeds they form closer
            and closer to the equator.
          </p>
          <AnchorImage src={IMG + 'ch11_s031_1.jpg'} alt="Butterfly diagram plotting sunspot latitude versus time, forming wing shapes each cycle" caption="Slides 31–32 — Fig 11-11: The butterfly diagram — sunspot latitudes shift during each cycle (yellow = most common, black = least)." />
          <Mnemonic title="Sunspots: where the magnetic field cockblocks convection" means="Sunspots are cooler (≈ 4300 K vs 5800 K) because strong magnetic fields (≈ 5000× Earth’s, measured by Zeeman splitting) block convection; they look dark only by contrast.">
            A sunspot is the Sun’s magnetic field cockblocking the convection — the hot gas never gets up to the surface, so that patch cools
            off to ~4300 K and looks dark. It’s only dark next to its hotter neighbors; on its own it would still blind you. You measure how
            hard the field is blocking by how much it splits the spectral lines (Zeeman).
          </Mnemonic>
          <ExamTip>
            Quiz 10 #6–#8: sunspots are <strong>cooler, darker regions</strong> of the surface; their number varies <strong>relatively
            regularly with a ~11-year period</strong> (not “precisely 11.1,” and not “11 up + 11 down”); <strong>Galileo</strong> first saw the
            Sun rotate by tracking sunspots. Test-bank variant: <em>why</em> they are cooler — magnetic fields block convection.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'dynamo-cycle',
      title: 'Helioseismology, the magnetic dynamo & the 22-year solar cycle',
      subtitle: 'Listening to the Sun ring, winding up its magnetic field, and why the full cycle is 22 years',
      images: [
        { src: IMG + 'ch11_s035_1.jpg', alt: 'Computer model of the Sun vibrating and a cutaway showing rotation speed varying with depth and latitude', caption: 'Slides 35–36 — Fig 11-13: Helioseismology — sound waves make the Sun vibrate; a cutaway shows rotation from 25 days (equator) to 35 days (poles) persisting deep into the convective zone.' },
        { src: IMG + 'ch11_s037_1.jpg', alt: 'Diagrams of differential rotation wrapping the Sun’s magnetic field and ultraviolet images of coronal loops', caption: 'Slides 37–41 — Fig 11-14: Babcock’s magnetic dynamo — differential rotation winds the field up; convection tangles it; buoyant loops break through to make sunspot pairs. Insets: coronal loops up to 160,000 km high.' }
      ],
      content: (
        <>
          <p>
            <strong>Helioseismology</strong> is the study of the Sun’s vibrations. Sound waves bounce around inside the Sun, and some resonate,
            making the whole surface move up and down in millions of overlapping patterns (Fig 11-13a). Just as geologists use earthquake waves
            to map Earth’s interior, solar astronomers use these oscillations to probe the Sun’s interior: the depth of the convective zone, the
            temperature and density inside, and how the rotation changes with depth. Helioseismology shows the differential rotation (25 days at
            the equator, 35 near the poles) persists at least 19,000 km down through the convective zone, while the radiative zone and core
            rotate more like a solid body. Sunspots tend to form along the boundaries between regions rotating at different speeds, and jet
            streams like Earth’s have been found too.
          </p>
          <p>
            <strong>Babcock’s magnetic dynamo.</strong> A plausible (partial) explanation of the sunspot cycle:
          </p>
          <ol className="list-decimal ml-6 space-y-1 text-sm">
            <li><strong>Wind it up.</strong> Because the equator rotates faster than the poles, <strong>differential rotation</strong> drags the Sun’s magnetic field lines around and around, wrapping them under the surface like thread on a spool.</li>
            <li><strong>Tangle it.</strong> <strong>Convection</strong> twists and knots the wrapped field, concentrating it into ropes.</li>
            <li><strong>Pop it up.</strong> The concentrated field is buoyant; loops rise through the photosphere. Where a loop breaks the surface you get a <strong>pair (or group) of sunspots</strong> of opposite magnetic polarity — one where the field comes out, one where it goes back in.</li>
            <li><strong>Pattern.</strong> In each group, the leading spot (the one that comes first as the Sun rotates) has the same polarity as the Sun’s pole in that hemisphere, and the pattern is opposite in the two hemispheres.</li>
          </ol>
          <p>
            The field shows itself in the gas it traps: ultraviolet images show <strong>coronal loops</strong> up to 160,000 km high with gas
            racing along the field lines at about 100 km/s. Astronomers also trace the field through its effect on comets plunging into the Sun.
          </p>
          <Figure caption="The count of sunspots peaks about every 11 years, but the Sun’s overall magnetic field reverses at each peak — so it takes two sunspot cycles (22 years) to return to the same orientation.">
            <SolarCycle />
          </Figure>
          <p>
            <strong>The 22-year solar cycle.</strong> At each sunspot maximum the Sun’s entire magnetic field reverses: the north magnetic pole
            becomes a south magnetic pole and vice versa. After another 11-year cycle it flips back. So the <strong>sunspot cycle</strong> is
            about 11 years, but the complete <strong>solar (magnetic) cycle</strong> is about <strong>22 years</strong>. The reversal is often
            piecemeal and messy.
          </p>
          <p>
            <strong>The Maunder minimum.</strong> Sometimes the cycle seems to switch off. Virtually no sunspots appeared from
            <strong> 1645 to 1715</strong>; this <strong>Maunder minimum</strong> coincided with the coldest stretch of Europe’s
            <strong> “Little Ice Age”</strong> and with severe drought in western North America — a hint that solar activity affects Earth’s
            climate.
          </p>
          <Mnemonic title="11 years to break out, 22 to get back in position" means="Sunspot NUMBER cycle ≈ 11 years; the Sun’s magnetic field flips at each sunspot maximum, so the full MAGNETIC (solar) cycle = 22 years.">
            Sunspots break out like zits about every <strong>11</strong> years. At every breakout peak the Sun’s magnetic poles swap
            positions — whoever was on top goes on the bottom. So it takes two rounds, <strong>22</strong> years, to get back to the original
            position. 11 = zits; 22 = the full flip-flop.
          </Mnemonic>
          <Mnemonic title="Maunder minimum: the Sun went limp" means="1645–1715: almost no sunspots; matched Europe’s Little Ice Age.">
            From 1645 to 1715 the Sun went limp — 70 years with basically no spots — and Europe froze its balls off in the Little Ice Age.
          </Mnemonic>
          <ExamTip>
            Quiz 10 #20 asked how the Sun rotates: differential rotation extends only part way in; the core rotates as a rigid body
            (helioseismology). Test-bank favorites: 11-year sunspot cycle vs 22-year magnetic cycle, what helioseismology is, and what the
            Maunder minimum was.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'active-sun',
      title: 'Plages, filaments, prominences, flares & coronal mass ejections',
      subtitle: 'Magnetic storms on the Sun and the space weather they send to Earth',
      images: [
        { src: IMG + 'ch11_s044_1.jpg', alt: 'Hα image of the active Sun at solar maximum with sunspots, dark snakelike filaments, bright plages and limb prominences', caption: 'Slides 44–46 — Fig 11-15: The active Sun in Hα at solar maximum — sunspots, dark filaments, bright plages, and prominences at the limb.' },
        { src: IMG + 'ch11_s051_1.jpg', alt: 'Solar Dynamics Observatory image of a bright solar flare', caption: 'Slides 51–52 — Fig 11-18: A solar flare (SDO, 2014) — a sudden, violent release of energy near a sunspot group.' },
        { src: IMG + 'ch11_s057_1.jpg', alt: 'X-ray image of a coronal mass ejection and a diagram of its particles reaching Earth’s magnetic field', caption: 'Slides 57–58 — Fig 11-21: A coronal mass ejection; 2–4 days later its fastest gas reaches 1 au, and particles leaking past Earth’s magnetic field cause aurorae and damage.' }
      ],
      content: (
        <>
          <p>
            During sunspot maximum the chromosphere and corona fill with features that hardly appear at minimum. Seen through an
            <strong> Hα filter</strong> (Fig 11-15), the active Sun shows bright patches called <strong>plages</strong> (hot, bright regions of
            the chromosphere near sunspots), dark snakelike <strong>filaments</strong>, and glowing arches at the limb called
            <strong> prominences</strong>.
          </p>
          <p>
            <strong>Prominences and filaments are the same thing.</strong> A prominence is a cloud of gas lifted into the corona and held up by
            magnetic field loops. Seen at the edge of the Sun against dark space it glows; seen from above, against the brighter disk, the same
            cooler gas looks like a dark <strong>filament</strong>. Prominences can hang there for days or months. Some are huge — the one in Fig
            11-16a glows in light from ionized helium at about 50,000 K — and some <strong>erupt</strong>, breaking free of the magnetic fields
            that confined them.
          </p>
          <AnchorImage src={IMG + 'ch11_s001_1.jpg'} alt="Ultraviolet SDO image of a prominence looping above the Sun’s surface" caption="Slide 1 — An ultraviolet SDO image (2010) of a prominence: magnetic fields carry gas in a loop hundreds of thousands of km above the surface." />
          <AnchorImage src={IMG + 'ch11_s047_1.jpg'} alt="SOHO ultraviolet image of a huge prominence arching above the Sun" caption="Slide 47 — Fig 11-16a: A huge prominence (SOHO, 2001) imaged in ionized helium at 30.4 nm (≈ 50,000 K)." />
          <AnchorImage src={IMG + 'ch11_s048_1.jpg'} alt="SOHO image of an eruptive prominence with Earth shown to scale" caption="Slide 48 — Fig 11-16b: An eruptive prominence (1999) that broke free of its magnetic fields; Earth is shown for scale." />
          <p>
            <strong>Solar flares</strong> are brief (minutes to hours) but violent eruptions associated with sunspot groups. When magnetic fields
            are twisted and squeezed — for example when a new sunspot pushes into an existing one (Fig 11-19) — they suddenly release stored
            energy, heating gas to millions of degrees and blasting out radiation across the spectrum (radio to X-rays) and high-energy
            particles.
          </p>
          <AnchorImage src={IMG + 'ch11_s053_1.jpg'} alt="Hinode image of a developing sunspot colliding with an existing sunspot, producing a flare" caption="Slides 53–54 — Fig 11-19: Origin of a flare — a developing sunspot collides with an older one; the interacting fields funnel hot gas outward." />
          <p>
            <strong>Mapping the field in space.</strong> Particles from a flare follow the Sun’s magnetic field out into the solar system and
            emit radio waves as they go, so astronomers can trace the field. The Ulysses spacecraft (1994), the first to explore high above the
            plane of the ecliptic, collected such data (Fig 11-20).
          </p>
          <AnchorImage src={IMG + 'ch11_s055_1.jpg'} alt="Ulysses map of radio emission tracing the Sun’s magnetic field into interplanetary space" caption="Slides 55–56 — Fig 11-20: A snapshot of the Sun’s global magnetic field, traced by flare particles (Ulysses, 1994)." />
          <p>
            <strong>Coronal mass ejections (CMEs)</strong> are the biggest eruptions: billions of tons of coronal gas blasted into space. The
            fastest gas reaches Earth’s distance (1 au) in <strong>2 to 4 days</strong>. Earth’s magnetic field deflects most of it, but some
            particles leak in, causing <strong>aurorae</strong>, disrupting radio communication and electric power grids, damaging satellites,
            and even stripping a little of our upper atmosphere into space.
          </p>
          <Table
            headers={['Feature', 'What it is', 'Time scale']}
            rows={[
              ['Sunspot', 'Cool (≈ 4300 K), dark, strongly magnetic patch of photosphere', 'Days to weeks'],
              ['Plage', 'Bright, hot patch in the chromosphere near sunspots', 'Days to weeks'],
              ['Prominence / filament', 'Gas held up in the corona by magnetic loops; bright at the limb, dark (filament) against the disk', 'Days to months (some erupt)'],
              ['Solar flare', 'Sudden, violent eruption near a sunspot group: radiation + energetic particles', 'Minutes to hours'],
              ['Coronal mass ejection', 'Billions of tons of coronal gas launched into space', 'Hours to leave; 2–4 days to reach Earth'],
              ['Coronal hole', 'Region of open field lines, dark in X-rays; source of the fast solar wind', 'Weeks to months']
            ]}
          />
          <Mnemonic title="Boner, premature ejaculation, full load" means="Prominence = gas held up in a magnetic loop (lasts days–months); flare = sudden, violent, brief eruption at a sunspot group; CME = billions of tons of gas launched into space, reaching Earth in 2–4 days (aurorae, power/satellite damage).">
            A <strong>prominence</strong> is the Sun’s magnetic boner — a loop of gas held up for days or months (and when you see it face-on
            against the disk it just looks like a dark noodle, a filament). A <strong>flare</strong> is premature ejaculation: sudden, violent,
            over in minutes. A <strong>CME</strong> is the full billion-ton load, and if it’s aimed at Earth it lands 2–4 days later and messes
            up satellites, radios and power grids — plus a nice aurora afterglow.
          </Mnemonic>
          <ExamTip>
            Quiz 10 #9: a sudden, highly energetic eruptive surge = <strong>flare</strong> (not prominence, sunspot or plage). Expect: prominence
            vs filament, what CMEs do to Earth and how long they take (2–4 days), and the vocabulary in the table above.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'fusion',
      title: 'What powers the Sun: hydrogen fusion & E = mc²',
      subtitle: 'The proton–proton chain, positrons and neutrinos, the 10-million-K threshold and a 10-billion-year lifetime',
      images: [
        { src: IMG + 'ch11_s064_1.jpg', alt: 'Graphs of the Sun’s luminosity, mass, temperature and density versus distance from the center', caption: 'Slides 64–65 — Fig 11-23b: Luminosity climbs to 100% within about 0.25 R☉ — all of the Sun’s energy is made in the core, where the temperature (≈ 16 million K) and density (160,000 kg/m³) peak.' }
      ],
      content: (
        <>
          <p>
            <strong>The energy source.</strong> The Sun shines by converting matter into energy. Its core is about
            <strong> 15.5 million K</strong> (1.55 × 10⁷ K). Above roughly <strong>10 million K</strong> (10⁷ K), hydrogen nuclei — bare protons —
            move fast enough to overcome their electric repulsion and stick together. Fusing nuclei this way, driven by extreme temperature, is
            called <strong>thermonuclear fusion</strong>; in the Sun it is <strong>hydrogen fusion</strong>, which turns four hydrogen nuclei
            into one helium nucleus. Enough fusion happens in the core to account for <em>all</em> of the Sun’s energy output — the luminosity
            graph (Fig 11-23b) reaches 100% by about a quarter of the way out.
          </p>
          <p>
            <strong>The proton–proton chain</strong> (simplified):
          </p>
          <Eq label="step 1 (twice)">¹H + ¹H → ²H + e⁺ + ν</Eq>
          <Eq label="step 2 (twice)">²H + ¹H → ³He + γ</Eq>
          <Eq label="step 3">³He + ³He → ⁴He + ¹H + ¹H</Eq>
          <Eq label="net" note="e⁺ = positron · ν = neutrino · γ = gamma-ray photon">4 ¹H → ⁴He + 2 e⁺ + 2 ν + energy (γ rays)</Eq>
          <p>
            In step 1, one of the protons turns into a neutron. To balance the charge it spits out a <strong>positron</strong> (e⁺ — a
            “positive electron,” the antimatter twin of the electron) and a <strong>neutrino</strong> (ν — a particle with no charge and almost
            no mass). <strong>For every proton that changes into a neutron, one neutrino is released</strong>, so each helium nucleus made
            releases two. The positron soon meets an electron and the two annihilate into gamma rays.
          </p>
          <p>
            <strong>Where the energy comes from: E = mc².</strong> One helium-4 nucleus has about <strong>0.7% less mass</strong> than the four
            protons that built it. That missing mass becomes energy, mostly gamma rays, following Einstein’s <strong>E = mc²</strong>. Because c²
            is enormous (9 × 10¹⁶ m²/s²), a tiny bit of mass gives a huge amount of energy.
          </p>
          <Eq label="Einstein" note="E = energy (J), m = mass converted (kg), c = 3 × 10⁸ m/s">E = mc²</Eq>
          <Callout kind="info" title="The numbers behind sunlight">
            To produce L☉ = 3.8 × 10²⁶ W, the Sun must convert about 4 million metric tons of mass into energy every second
            (3.8 × 10²⁶ W ÷ c² ≈ 4 × 10⁹ kg/s). Since only 0.7% of the fused mass disappears, that means fusing roughly 600 million tons of
            hydrogen into helium each second. The Sun is so massive that it can keep this up for about <strong>10 billion years</strong>. It is
            4.6 billion years old, so it is roughly halfway through. As helium builds up, the core slowly contracts and heats, so the Sun has
            brightened by about <strong>30%</strong> since it formed.
          </Callout>
          <Callout kind="warn" title="Why not something else?">
            Chemical burning (even of the best fuel) would run the Sun for only thousands of years, and gravitational contraction for only tens of
            millions of years — but rocks and meteorites show the solar system is 4.6 billion years old. Radioactive decay is far too weak.
            Fission (splitting heavy nuclei) needs uranium-type elements the Sun barely has. Only hydrogen fusion fits. (Contraction does power
            newborn stars and Jupiter’s excess heat — Ch 9.)
          </Callout>
          <Table
            headers={['Process', 'What happens', 'Where it matters']}
            rows={[
              ['Fusion', 'Light nuclei join into a heavier one (4 H → He)', 'Powers the Sun and all main-sequence stars'],
              ['Fission', 'A heavy nucleus splits into lighter ones', 'Nuclear power plants; not stars'],
              ['Radioactive decay', 'An unstable nucleus emits particles (e.g. an electron + neutrino in beta decay)', 'Heats planetary interiors; not the Sun'],
              ['Ionization', 'Electrons stripped from atoms', 'Makes the Sun’s gas a plasma; no nuclear energy']
            ]}
          />
          <Mnemonic title="The hydrogen foursome" means="Net p–p chain: 4 ¹H → ⁴He + 2 positrons + 2 neutrinos + gamma rays; 0.7% of the mass becomes energy (E = mc²).">
            The proton–proton chain is a hydrogen <strong>foursome</strong>: four protons go in, one helium baby comes out. Along the way two
            protons have to switch teams (become neutrons), and each time one does, a positron and a neutrino squirt out. About 0.7% of the
            mass goes missing — that’s the energy, E = mc², and it’s the whole reason you get a sunburn.
          </Mnemonic>
          <Mnemonic title="10⁷ to get it up; 1.55 × 10⁷ in the core" means="Fusion threshold ≈ 10⁷ K (10 million K); the Sun’s core is 1.55 × 10⁷ K (15.5 million K).">
            Hydrogen needs <strong>10 million K</strong> (10⁷) just to get it up — that’s the fusion threshold. The Sun’s core runs at
            <strong> 15.5 million</strong> (1.55 × 10⁷), comfortably above. If the question says “threshold/minimum,” it’s 10⁷; if it says
            “the Sun’s center,” it’s 1.55 × 10⁷.
          </Mnemonic>
          <Mnemonic title="Middle-aged Sun" means="Sun’s age ≈ 4.6 billion years; total hydrogen-fusing (main-sequence) lifetime ≈ 10 billion years; ~5 billion left.">
            The Sun is 4.6 billion years into a 10-billion-year shelf life — solidly middle-aged, with about 5 billion years left before its
            red-giant midlife crisis (Ch 13–14).
          </Mnemonic>
          <ExamTip>
            Quiz 10 #11–#17: fusion = <strong>two nuclei sticking together</strong>; the Sun’s energy source = <strong>thermonuclear fusion in
            the core</strong>; the process = <strong>hydrogen → helium</strong> (not He → C, not uranium); total fusing time ≈
            <strong> 10 billion years</strong>; threshold ≈ <strong>10⁷ K</strong> (1.55 × 10⁷ K is the core temperature — the trap); a
            positron is a <strong>positive electron</strong>. Test bank: fusion makes neutrinos.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'solar-interior',
      title: 'Inside the Sun: hydrostatic equilibrium & the solar model',
      subtitle: 'Gravity vs pressure, and how energy moves from the core to the photosphere',
      images: [
        { src: IMG + 'ch11_s063_1.jpg', alt: 'Cutaway of the Sun showing the core, radiative zone and convective zone with graphs of luminosity, mass, temperature and density', caption: 'Slide 63 — Fig 11-23a: The solar model — fusion core to 0.25 R☉, radiative zone to 0.7 R☉, convection in the outer layers.' },
        { src: IMG + 'ch11_s061_1.jpg', alt: 'Diagram of a gas layer inside the Sun with gravity pulling inward and pressure pushing outward in balance', caption: 'Slide 61 — Fig 11-22a: Hydrostatic equilibrium — at every depth the inward pull of gravity is balanced by outward pressure.' }
      ],
      content: (
        <>
          <p>
            <strong>Hydrostatic equilibrium.</strong> The Sun has looked the same for billions of years, so it can’t be collapsing or blowing
            apart. At every point inside, the <strong>inward pull of gravity</strong> (the weight of all the layers above) is exactly balanced by
            the <strong>outward push of gas pressure</strong> from the hot gas below. That balance is <strong>hydrostatic equilibrium</strong>.
            Deeper layers carry more weight, so they must be denser and hotter to push back — which is why the temperature and density climb
            toward the center (Fig 11-23b). The energy from fusion is what keeps the pressure up; it is like divers who neither sink nor rise
            because the forces on them balance.
          </p>
          <AnchorImage src={IMG + 'ch11_s062_1.jpg'} alt="Scuba divers hovering motionless underwater" caption="Slide 62 — Fig 11-22b: Divers in hydrostatic equilibrium neither sink nor rise." />
          <p>
            <strong>The solar model</strong> is a theoretical description of the interior, calculated from the laws of physics (gravity, gas
            pressure, energy flow and nuclear reaction rates) and checked against what we observe at the surface and through helioseismology and
            neutrinos. It divides the interior into three zones, each defined by how energy moves through it:
          </p>
          <Table
            headers={['Zone (from center)', 'Extent', 'How energy moves', 'Details']}
            rows={[
              ['Core', '0 → 0.25 R☉', 'Made by thermonuclear fusion', '15.5 million K; 160,000 kg/m³; all of the Sun’s luminosity is generated here'],
              ['Radiative zone', '0.25 → ≈ 0.7 R☉', 'Radiative diffusion', 'Photons are absorbed and re-emitted over and over, random-walking outward; the energy takes on the order of 100,000 years or more to get through'],
              ['Convective zone', '≈ 0.7 R☉ → surface', 'Convection', 'Gas is cooler and more opaque, so it churns: hot gas rises, cools at the top (granules), and sinks'],
              ['Photosphere', 'Top of the convective zone', 'Light escapes into space', '5800 K; ≈ 400 km thick; 8.3 minutes later the light reaches Earth']
            ]}
          />
          <p>
            Of the three ways energy can move — <strong>conduction</strong> (direct contact, important in solids), <strong>radiation</strong>
            (photons) and <strong>convection</strong> (bulk motion of hot fluid) — only <strong>radiation and convection</strong> matter in the
            Sun. Conduction is negligible in a gas.
          </p>
          <Mnemonic title="Orgy, drunk walk, hot tub, flash" means="Core: fusion → radiative zone: photons random-walk (radiation) → convective zone: hot gas rises, cool sinks (convection) → photosphere: light escapes.">
            In the <strong>core</strong> it’s a hydrogen orgy (fusion). Then the energy does the <strong>drunk walk home</strong> through the
            radiative zone — photons bouncing randomly off everything for 100,000+ years. Next is the <strong>hot tub</strong> (convective
            zone): hot stuff rises, cool stuff sinks, bubbles on top (granules). Finally the photosphere <strong>flashes</strong> everybody —
            visible light, 8.3 minutes to Earth. Conduction never got invited.
          </Mnemonic>
          <Mnemonic title="The perfect squeeze" means="Hydrostatic equilibrium: inward gravity balanced by outward gas pressure at every depth.">
            Gravity squeezes in, hot gas pressure pushes back out — perfectly balanced at every depth, so the Sun neither collapses nor
            explodes. Hydrostatic equilibrium is just a really, really steady squeeze.
          </Mnemonic>
          <ExamTip>
            Quiz 10 #18–#19: hydrostatic equilibrium balances <strong>gravity and outward gas pressure</strong>; the two energy-transport
            methods that matter are <strong>radiation and convection</strong>. Expect the order (radiation inside, convection outside) and the
            boundaries (core to 0.25 R☉, radiative zone to 0.7 R☉).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'neutrinos',
      title: 'Solar neutrinos & the solar neutrino problem',
      subtitle: 'Ghost particles straight from the core — and why a third of them seemed to be missing',
      images: [
        { src: IMG + 'ch11_s066_1.jpg', alt: 'Diagram of the IceCube Neutrino Observatory with strings of detectors buried deep in Antarctic ice', caption: 'Slides 66–67 — Fig 11-24: IceCube — 5160 light detectors on strings reaching 2500 m into the Antarctic ice catch the Cherenkov flashes made when neutrinos interact.' }
      ],
      content: (
        <>
          <p>
            <strong>Why neutrinos matter.</strong> Sunlight can’t show us the core directly: the energy that eventually becomes sunlight is
            absorbed and re-emitted countless times on its way out. <strong>Neutrinos</strong> are different. They interact with matter so
            weakly that they fly straight out of the core in about two seconds and reach Earth roughly 8 minutes after they are made — trillions
            pass through your body every second, day and night (they go right through Earth). Detecting them is a direct test of the fusion
            reactions in the core.
          </p>
          <p>
            <strong>How to catch a ghost.</strong> Because neutrinos so rarely interact, detectors must be huge and well shielded. The
            <strong> IceCube Neutrino Observatory</strong> uses a cubic kilometer of Antarctic ice: 5160 light sensors hang on strings that reach
            2500 m down. When a neutrino does hit a particle in the ice, it produces a fast charged particle that gives off a faint blue flash of
            <strong> Cherenkov radiation</strong> (Ch 3); the pattern of flashes reveals the neutrino’s direction. Other detectors sit deep
            underground or in giant tanks of water, shielded from other particles.
          </p>
          <p>
            <strong>The solar neutrino problem — solved.</strong> Fusion in the Sun makes <em>electron</em> neutrinos. For decades, detectors
            that could sense only electron neutrinos counted only about <strong>one-third</strong> of the number the solar model predicted.
            Either the solar model was wrong, or something was happening to the neutrinos. The answer: neutrinos were originally believed to be
            massless, but they actually have a tiny <strong>mass</strong>, and that lets them <strong>change type (“flavor”)</strong> as they
            travel. About <strong>two-thirds</strong> of the Sun’s electron neutrinos turn into other kinds (muon and tau neutrinos) before
            reaching Earth. Detectors that count all flavors find the full predicted number — so the solar model was right all along, and the
            Sun taught physicists something new about matter.
          </p>
          <Callout kind="tip" title="Two lessons in one">
            (1) The neutrino count confirms that hydrogen fusion in the core powers the Sun. (2) Neutrinos have mass — a discovery about particle
            physics that came from studying our ordinary star.
          </Callout>
          <Mnemonic title="Neutrinos are the ghosts that ghost you" means="Neutrinos come from fusion in the core, escape almost without interacting, and ≈ 2/3 change flavor (because they have mass) on the way to Earth — the solution to the solar neutrino problem.">
            Neutrinos are ghosts that ghost you: they bail out of the core instantly, go straight through the Sun, the Earth and you without
            touching anything, and two-thirds of them change their identity (flavor) on the way over — so the early detectors thought they’d
            been stood up. Turns out they just showed up as a different flavor. Catching one takes a cubic kilometer of ice and a lot of
            patience.
          </Mnemonic>
          <ExamTip>
            No past Quiz 10 question was on neutrinos, but the test bank asks: what process makes them (hydrogen fusion in the core, one per
            proton → neutron), and how the deficit was resolved (≈ 2/3 change flavor because neutrinos have mass). Know Cherenkov radiation and
            why detectors are huge and buried.
          </ExamTip>
        </>
      )
    }
  ],

  // -------------------------------------------------------------------------
  keyReview: {
    highYield: [
      <>Layers from the center out: <strong>core → radiative zone → convective zone → photosphere → chromosphere → transition region → corona</strong>.</>,
      <>The <strong>photosphere</strong> is the visible “surface” (≈ 400 km thick, <strong>5800 K</strong>), the lowest of three atmospheric layers; the Sun’s absorption lines form there.</>,
      <><strong>Granules</strong> (~1000 km) are the tops of convection cells: hot gas rises in the bright centers, cooler gas sinks at the dark edges. <strong>Limb darkening</strong> shows the upper photosphere is cooler.</>,
      <>Temperature above the photosphere: drops to ~4000 K (low chromosphere), rises to ~10,000 K, then jumps to ~10⁶ K in the transition region; the <strong>corona</strong> is <strong>1–2 million K</strong> but extremely thin, seen during total eclipses or in UV/X-rays.</>,
      <>The hottest place in the Sun is the <strong>core: 15.5 million K</strong> (1.55 × 10⁷ K) — hotter than the corona.</>,
      <>The <strong>solar wind</strong> (≈ 1 million tons/s) escapes mainly through <strong>coronal holes</strong>; it blows the heliosphere, whose edge (heliopause) is ≈ 115 au away.</>,
      <><strong>Sunspots</strong> are cooler (~4300 K), dark regions where strong magnetic fields (~5000× Earth’s, measured by the <strong>Zeeman effect</strong>) block convection.</>,
      <>Sunspot numbers follow an <strong>~11-year cycle</strong>; the magnetic field flips at each maximum, so the full <strong>solar (magnetic) cycle is 22 years</strong>. Maunder minimum: almost no spots 1645–1715 (Little Ice Age).</>,
      <><strong>Galileo</strong> found the Sun rotates (~4 weeks) by tracking sunspots; rotation is <strong>differential</strong> (25 days equator, 35 days poles) through the convective zone, while the core rotates rigidly (from <strong>helioseismology</strong>).</>,
      <>Prominences/filaments = gas held up by magnetic loops; <strong>flares</strong> = sudden violent eruptions at sunspot groups; <strong>CMEs</strong> = billions of tons of gas reaching Earth in 2–4 days (aurorae, power and satellite damage).</>,
      <>The Sun is powered by <strong>thermonuclear fusion of hydrogen into helium in the core</strong> (above ~10⁷ K): 4 ¹H → ⁴He, with 0.7% of the mass turned into energy via <strong>E = mc²</strong>.</>,
      <>Each proton → neutron conversion in fusion releases a <strong>positron</strong> (positive electron) and a <strong>neutrino</strong>.</>,
      <><strong>Hydrostatic equilibrium</strong>: gravity inward balances gas pressure outward at every depth.</>,
      <>Energy moves by <strong>radiation</strong> from the core to ~0.7 R☉, then by <strong>convection</strong> to the photosphere (conduction is negligible).</>,
      <>The <strong>solar neutrino problem</strong> was solved because neutrinos have mass: ≈ 2/3 of the Sun’s electron neutrinos change flavor en route. The Sun’s hydrogen-fusing lifetime ≈ <strong>10 billion years</strong> (it is 4.6 billion years old).</>
    ],
    vocab: [
      { term: 'Plasma', def: 'Ionized gas (atoms stripped of electrons) — what the Sun is made of.' },
      { term: 'Solar luminosity (L☉)', def: 'The Sun’s total power output, 3.827 × 10²⁶ W.' },
      { term: 'Photosphere', def: 'Thin (≈ 400 km) 5800-K layer that emits most of the Sun’s visible light; its “surface”; lowest atmospheric layer.', tag: 'atmosphere', tagColor: 'amber' },
      { term: 'Limb / limb darkening', def: 'The edge of the Sun’s disk / its darker, redder look because we see only the higher, cooler photosphere there.', tag: 'atmosphere', tagColor: 'amber' },
      { term: 'Granule', def: '~1000-km convection cell top in the photosphere: bright rising center, dark sinking edges.', tag: 'atmosphere', tagColor: 'amber' },
      { term: 'Chromosphere', def: 'Layer above the photosphere (to ~2000 km); ~4000 → 10,000 K; seen in Hα or during eclipses.', tag: 'atmosphere', tagColor: 'amber' },
      { term: 'Spicule', def: 'Jet of gas shooting up from the chromosphere (to ~10,000 km), along supergranule edges.', tag: 'atmosphere', tagColor: 'amber' },
      { term: 'Supergranule', def: 'Huge cell of rising and falling gas in the chromosphere, above hundreds of granules.', tag: 'atmosphere', tagColor: 'amber' },
      { term: 'Transition zone (region)', def: 'Thin layer between chromosphere and corona where temperature jumps ~100× to ~1 million K.', tag: 'atmosphere', tagColor: 'amber' },
      { term: 'Corona', def: 'Outermost atmosphere: 1–2 million K, extremely thin, millions of km; seen in eclipses, UV and X-rays.', tag: 'atmosphere', tagColor: 'amber' },
      { term: 'Coronal hole', def: 'Region of open magnetic field lines, dark in X-rays; the source of the fast solar wind.' },
      { term: 'Solar wind', def: 'Outflow of charged particles from the corona, ≈ 1 million tons per second.' },
      { term: 'Heliosphere / heliopause', def: 'Bubble blown by the solar wind / its boundary with the interstellar flow (≈ 115 au).' },
      { term: 'Sunspot', def: 'Cooler (~4300 K), dark, strongly magnetic region of the photosphere (umbra + penumbra).', tag: 'active Sun', tagColor: 'red' },
      { term: 'Sunspot maximum / minimum', def: 'Times of most / fewest sunspots in the ~11-year cycle.', tag: 'active Sun', tagColor: 'red' },
      { term: 'Zeeman effect', def: 'Splitting of a spectral line by a magnetic field; the amount of splitting gives the field strength.', tag: 'active Sun', tagColor: 'red' },
      { term: 'Differential rotation', def: 'Equator rotates faster (25 d) than the poles (35 d) — possible because the Sun is a fluid.' },
      { term: 'Helioseismology', def: 'Study of the Sun’s vibrations (sound waves) to probe its interior.' },
      { term: 'Magnetic dynamo (Babcock model)', def: 'Differential rotation winds up and convection tangles the field; loops rise to make sunspots and drive the cycle.' },
      { term: 'Solar cycle', def: 'The 22-year magnetic cycle (two 11-year sunspot cycles; the field flips at each maximum).', tag: 'active Sun', tagColor: 'red' },
      { term: 'Plage', def: 'Bright, hot region of the chromosphere near sunspots.', tag: 'active Sun', tagColor: 'red' },
      { term: 'Filament', def: 'A prominence seen from above against the bright disk — a dark, snakelike feature.', tag: 'active Sun', tagColor: 'red' },
      { term: 'Prominence', def: 'Gas lifted into the corona and held by magnetic loops; bright at the limb; can erupt.', tag: 'active Sun', tagColor: 'red' },
      { term: 'Solar flare', def: 'Brief, violent eruption of radiation and hot ionized gas from a sunspot group.', tag: 'active Sun', tagColor: 'red' },
      { term: 'Coronal mass ejection (CME)', def: 'Huge burst of coronal gas into space; reaches Earth in 2–4 days → aurorae, outages.', tag: 'active Sun', tagColor: 'red' },
      { term: 'Thermonuclear fusion / hydrogen fusion', def: 'Nuclei fusing at extreme temperatures; in the Sun, 4 H → He above ~10⁷ K.', tag: 'core', tagColor: 'violet' },
      { term: 'Positron', def: 'Positive electron (antimatter); released when a proton turns into a neutron.', tag: 'core', tagColor: 'violet' },
      { term: 'Neutrino', def: 'Chargeless, nearly massless particle released in fusion; barely interacts with matter.', tag: 'core', tagColor: 'violet' },
      { term: 'Core (of the Sun)', def: 'Central region to 0.25 R☉ where fusion occurs; 15.5 million K.', tag: 'interior', tagColor: 'blue' },
      { term: 'Radiative zone', def: '0.25 → ~0.7 R☉; energy moves by photons random-walking (radiative diffusion).', tag: 'interior', tagColor: 'blue' },
      { term: 'Convective zone', def: '~0.7 R☉ → surface; energy carried by rising hot gas and sinking cool gas.', tag: 'interior', tagColor: 'blue' },
      { term: 'Hydrostatic equilibrium', def: 'Balance between inward gravity and outward gas pressure at every depth.', tag: 'interior', tagColor: 'blue' },
      { term: 'Solar model', def: 'Theoretical description of the Sun’s interior calculated from the laws of physics.', tag: 'interior', tagColor: 'blue' },
      { term: 'Cherenkov radiation', def: 'Faint light flash from a charged particle moving faster than light travels in that medium; used to detect neutrinos.' }
    ],
    laws: [
      { name: 'Sun by the numbers', desc: 'M☉ = 1.989 × 10³⁰ kg (333,000 Earths) · diameter 109 Earths · R☉ = 696,000 km · L☉ = 3.827 × 10²⁶ W · mean density 1408 kg/m³' },
      { name: 'Temperatures', desc: 'Core 1.55 × 10⁷ K · photosphere 5800 K · sunspot umbra ≈ 4300 K · low chromosphere ≈ 4000 K · top of chromosphere ≈ 10,000 K · corona 1–2 × 10⁶ K' },
      { name: 'Fusion threshold', desc: 'Hydrogen fusion needs T ≳ 10⁷ K (10 million K)' },
      { name: 'Net hydrogen fusion (p–p chain)', desc: '4 ¹H → ⁴He + 2 e⁺ + 2 ν + γ; 0.7% of the mass becomes energy' },
      { name: 'Mass–energy equivalence', desc: 'E = mc² (c = 3 × 10⁸ m/s); the Sun converts ≈ 4 million tons of mass to energy each second' },
      { name: 'Solar model zones', desc: 'Core 0–0.25 R☉ (fusion) · radiative zone 0.25–0.7 R☉ (radiation) · convective zone 0.7–1 R☉ (convection)' },
      { name: 'Atmosphere thicknesses', desc: 'Photosphere ≈ 400 km · chromosphere to ≈ 2000 km · spicules to ≈ 10,000 km · corona millions of km' },
      { name: 'Cycles', desc: 'Sunspot cycle ≈ 11 yr · magnetic (solar) cycle ≈ 22 yr · Maunder minimum 1645–1715' },
      { name: 'Rotation', desc: '25 days at the equator, 35 days near the poles (differential); ≈ 4 weeks on average (Galileo)' },
      { name: 'Sunspot magnetic fields', desc: '≈ 5000× Earth’s field (Zeeman splitting)' },
      { name: 'Solar wind', desc: '≈ 1 million tons/s at ≈ 1 million km/h; heliopause ≈ 115 au' },
      { name: 'CME travel time', desc: 'Fastest gas reaches 1 au in 2–4 days (light takes 8.3 min)' },
      { name: 'Lifetime', desc: 'Age ≈ 4.6 billion yr · hydrogen-fusing lifetime ≈ 10 billion yr (10¹⁰) · luminosity up ≈ 30% since formation' },
      { name: 'Solar neutrino problem', desc: 'Electron-neutrino detectors saw ≈ 1/3 of the prediction; ≈ 2/3 change flavor (neutrinos have mass)' }
    ],
    methods: [
      { name: 'Hottest part of the Sun vs hottest part of its atmosphere', expand: 'core vs corona', desc: 'Whole Sun: the core (15.5 million K). Atmosphere: the corona (1–2 million K). The photosphere (5800 K) and low chromosphere (~4000 K) are the coolest layers.' },
      { name: 'How energy gets out of the Sun', expand: 'fusion → radiation → convection → light', desc: 'Core: fusion makes gamma rays (and neutrinos, which leave directly). Radiative zone: photons random-walk outward for ~100,000+ years. Convective zone: hot gas rises, cool gas sinks (granules on top). Photosphere: visible light escapes and reaches Earth in 8.3 minutes.' },
      { name: 'Sunspot cycle vs solar (magnetic) cycle', expand: '11 vs 22 years', desc: 'Sunspot number: min → max → min in ~11 years. Magnetic field flips at each maximum, so the field returns to its original orientation after 22 years.' },
      { name: 'Prominence vs filament vs flare vs CME', expand: 'loop / same loop face-on / explosion / ejection', desc: 'Prominence: gas held in a magnetic loop (bright at the limb). Filament: the same thing seen against the disk (dark). Flare: sudden, minutes-long eruption at a sunspot group. CME: billions of tons of gas launched into space, 2–4 days to Earth.' },
      { name: 'Coronal hole vs X-ray-bright region', expand: 'open vs closed field lines', desc: 'Open field lines let gas escape → less hot gas → dark in X-rays → solar wind source. Closed loops trap hot gas → bright in X-rays (over sunspot groups).' },
      { name: 'Why sunspots look dark', expand: 'cooler by contrast', desc: 'Magnetic fields block convection → less heat → ~4300 K vs 5800 K → about a third the brightness per area (∝ T⁴). Dark only by comparison; on its own it would be blindingly bright.' },
      { name: 'Fusion vs fission vs radioactive decay vs ionization', expand: 'join / split / decay / strip', desc: 'Fusion joins light nuclei (the Sun). Fission splits heavy nuclei (reactors). Radioactive decay: unstable nucleus emits particles. Ionization: strips electrons (makes plasma). Only fusion powers stars.' },
      { name: 'Threshold vs core temperature', expand: '10⁷ K vs 1.55 × 10⁷ K', desc: '“Minimum/threshold for hydrogen fusion” → ~10⁷ K. “Temperature at the Sun’s center” → 1.55 × 10⁷ K.' },
      { name: 'Hydrostatic equilibrium reasoning', expand: 'gravity in = pressure out', desc: 'At every depth, the weight of overlying layers is supported by gas pressure; deeper → more weight → hotter and denser. Energy from fusion keeps the pressure up, so the Sun stays a stable size.' },
      { name: 'Solving the solar neutrino problem', expand: 'missing 2/3 → flavor change', desc: 'Prediction from the solar model vs detection of electron neutrinos (only ~1/3). Not a wrong Sun: neutrinos have mass and oscillate into muon/tau flavors. Counting all flavors matches the prediction.' }
    ],
    mnemonics: [
      { name: 'Layers from the core out', mnemonic: 'Cock Rings Can Pinch, Causing Terrible Chafing.', means: 'Core, Radiative zone, Convective zone, Photosphere, Chromosphere, Transition region, Corona.' },
      { name: 'How energy moves', mnemonic: 'Orgy, drunk walk, hot tub, flash: a hydrogen orgy in the core, a 100,000-year drunk stumble through the radiative zone, a hot tub of convection (bubbles = granules), and the photosphere flashes everybody.', means: 'Core = fusion; radiative zone = radiation; convective zone = convection; photosphere = light escapes. No conduction.' },
      { name: 'Atmosphere temperatures', mnemonic: 'A guy who gets hotter the farther he gets from home: 5800 at home, cools to 4000 at the door, 10,000 at the bar, a million at the strip club (corona) — but so thin you barely notice him unless the main act is blocked (eclipse).', means: 'Photosphere 5800 K → chromosphere min ~4000 K → ~10,000 K → transition region → corona 1–2 million K, very thin.' },
      { name: 'Core vs corona', mnemonic: 'The corona is hot shit (2 million K) but the core is the real fire crotch at 15.5 million K.', means: 'Hottest part of the Sun = core; hottest part of the atmosphere = corona.' },
      { name: 'Sunspots', mnemonic: 'The magnetic field cockblocks convection — hot gas can’t get up, so the spot cools to ~4300 K and looks dark (but would still blind you).', means: 'Sunspots are cooler because strong fields (~5000× Earth’s, Zeeman) block convection.' },
      { name: '11 vs 22 years', mnemonic: 'Sunspots break out like zits every 11 years; at each breakout the magnetic poles swap who’s on top — 22 years to get back to the original position.', means: 'Sunspot cycle ≈ 11 yr; magnetic/solar cycle ≈ 22 yr.' },
      { name: 'Maunder minimum', mnemonic: 'The Sun went limp for 70 years (1645–1715) and Europe froze its balls off.', means: 'Almost no sunspots 1645–1715; Little Ice Age.' },
      { name: 'Prominence / flare / CME', mnemonic: 'Boner (gas held up in a magnetic loop for days), premature ejaculation (flare: sudden, violent, over in minutes), full load (CME: billions of tons, lands on Earth in 2–4 days).', means: 'Prominence = magnetic loop of gas (filament face-on); flare = brief eruption at sunspots; CME = mass ejection → aurorae and outages.' },
      { name: 'Proton–proton chain', mnemonic: 'Hydrogen foursome: 4 protons in, 1 helium baby out, 2 positrons and 2 neutrinos squirt out, 0.7% of the mass becomes energy (E = mc²).', means: '4 ¹H → ⁴He + 2e⁺ + 2ν + γ.' },
      { name: 'Fusion temperatures', mnemonic: '10⁷ K to get it up; the core runs at 1.55 × 10⁷.', means: 'Threshold ≈ 10 million K; Sun’s center ≈ 15.5 million K.' },
      { name: 'Neutrinos', mnemonic: 'Ghosts that ghost you: leave the core instantly, pass through everything, and 2/3 change flavor en route — so the first detectors thought they’d been stood up.', means: 'Neutrinos from fusion; deficit explained by flavor change (neutrinos have mass).' },
      { name: 'Sun’s lifetime', mnemonic: 'Middle-aged: 4.6 billion years into a 10-billion-year shelf life, ~5 billion left before the red-giant midlife crisis.', means: 'Main-sequence lifetime ≈ 10¹⁰ yr; age ≈ 4.6 × 10⁹ yr.' }
    ],
    diagrams: [
      { title: 'The Sun from core to corona', visual: <SunLayers maxWidth={620} />, caption: 'Core (fusion) → radiative zone (radiation) → convective zone (convection) → photosphere (5800 K) → chromosphere → transition region → corona (1–2 million K).' },
      { title: '11-year sunspot cycle vs 22-year magnetic cycle', visual: <SolarCycle maxWidth={560} />, caption: 'The field flips at every sunspot maximum, so it takes 22 years to return to the same orientation.' }
    ]
  },

  // -------------------------------------------------------------------------
  questions: [
    // ======================= Past quiz questions (Quiz 10) =======================
    {
      source: 'Quiz 10 #1',
      type: 'mcq',
      q: 'The photosphere of the Sun is the',
      choices: ['visible "surface" of the Sun.', "middle layer of the Sun's atmosphere.", 'region of convecting gases below the visible surface of the Sun.', 'core of the Sun, where the nuclear energy is generated.'],
      correct: 0,
      difficulty: 'E',
      explanation: 'The photosphere (“sphere of light”) is the thin (≈ 400 km) layer of gas that emits most of the Sun’s visible light. The Sun has no solid or liquid surface; the photosphere just looks like one because the gas below it is opaque and the layers above it are nearly transparent.\n• "middle layer of the atmosphere" — that’s the chromosphere; the photosphere is the LOWEST of the three atmospheric layers.\n• "region of convecting gases below the surface" — that’s the convective zone, part of the interior.\n• "core, where nuclear energy is generated" — the core is the inner quarter of the Sun’s radius, far below.',
      takeaway: 'Atmosphere from the bottom up: photosphere (the visible “surface,” 5800 K) → chromosphere → transition region → corona. Everything below the photosphere is interior: core → radiative zone → convective zone.'
    },
    {
      source: 'Quiz 10 #2',
      type: 'mcq',
      q: "The temperature of the Sun's photosphere is",
      choices: ['close to 1 million K.', 'about 10,000 K.', '5800 K.', '4300 K.'],
      correct: 2,
      difficulty: 'E',
      explanation: 'The photosphere’s spectrum matches a blackbody at an average of about 5800 K, peaking in visible light (which is why the Sun looks yellow-white).\n• "close to 1 million K" — that’s the corona (1–2 million K).\n• "about 10,000 K" — the top of the chromosphere.\n• "4300 K" — about the temperature of a sunspot’s dark umbra (and close to the ~4000 K minimum in the lower chromosphere).',
      takeaway: 'Sun temperature ladder: core 15.5 million K; photosphere 5800 K; sunspot umbra ≈ 4300 K; chromosphere ≈ 4000 → 10,000 K; corona 1–2 million K. Match each number to its layer.'
    },
    {
      source: 'Quiz 10 #3',
      type: 'mcq',
      q: 'How does the average density of the Sun compare with that of the planet Jupiter?',
      choices: ['It is not possible to specify an average density for an object as large as the Sun.', 'The Sun is many times denser than Jupiter.', 'The Sun is considerably less dense than Jupiter.', 'The Sun has approximately the same average density as Jupiter.'],
      correct: 3,
      difficulty: 'M',
      explanation: 'The Sun’s average density is 1408 kg/m³ and Jupiter’s is 1330 kg/m³ — nearly the same, both only about 1.4× water, because both are mostly hydrogen and helium. The Sun’s core is very dense (160,000 kg/m³), but its enormous, thin outer layers bring the average down.\n• "not possible to specify" — average density is just total mass ÷ total volume, which works for any object.\n• "many times denser" — the Sun has about 1000× Jupiter’s mass but also roughly 1000× its volume.\n• "considerably less dense" — 1408 vs 1330: the Sun is actually slightly denser.',
      takeaway: 'Average density = mass ÷ volume, and it reveals composition: hydrogen–helium bodies (Sun, Jupiter) ≈ 1.3–1.4 g/cm³; rocky planets ≈ 4–5.5 g/cm³.'
    },
    {
      source: 'Quiz 10 #4',
      type: 'mcq',
      q: 'A visible light spectrum of the Sun reveals many dark absorption lines. These lines are caused by photon absorption, which takes place in the',
      choices: ['corona.', 'photosphere.', 'sunspot groups.', 'solar interior.'],
      correct: 1,
      difficulty: 'M',
      explanation: 'Light from the deeper, hotter photosphere passes up through its cooler upper layers, where atoms absorb photons at their own particular wavelengths, leaving dark lines (Kirchhoff’s laws, Ch 4). The lines reveal the photosphere’s composition.\n• "corona" — so thin and hot that it makes faint EMISSION lines (seen in UV and X-rays), not the visible absorption spectrum.\n• "sunspot groups" — they cover a tiny fraction of the disk; the lines appear across the whole Sun.\n• "solar interior" — no light from below the photosphere reaches us directly; the interior is opaque.',
      takeaway: 'Hot, dense glow seen through cooler, thinner gas → absorption lines. For the Sun, the glow is the lower photosphere and the absorbing gas is the cooler upper photosphere.'
    },
    {
      source: 'Quiz 10 #5',
      type: 'mcq',
      q: 'The highest temperatures in the Sun are found in the',
      choices: ['corona.', 'chromosphere.', 'photosphere.', 'solar interior.'],
      correct: 3,
      difficulty: 'M',
      explanation: 'The core is about 15.5 million K (1.55 × 10⁷ K) — roughly ten times hotter than the corona’s 1–2 million K. Temperature falls from the center out to the photosphere (5800 K), then rises again in the upper atmosphere.\n• "corona" — the trap: the hottest part of the ATMOSPHERE, but about 10× cooler than the core.\n• "chromosphere" — only ≈ 4000–10,000 K.\n• "photosphere" — 5800 K.',
      takeaway: 'Hottest place in the Sun = the core (15.5 million K). Hottest part of the Sun’s atmosphere = the corona (1–2 million K). Read whether the question says “Sun” or “atmosphere.”'
    },
    {
      source: 'Quiz 10 #6',
      type: 'mcq',
      q: 'Sunspots are',
      choices: ["cooler, darker regions on the Sun's surface.", 'the shadows of cool, dark clouds of matter hanging above the solar surface.', "cooler regions of the Sun's high corona.", "hotter, deeper regions in the Sun's atmosphere."],
      correct: 0,
      difficulty: 'E',
      explanation: 'Sunspots are regions of the photosphere where strong magnetic fields poke through and block convection, so less heat arrives from below. The umbra is about 4300 K versus 5800 K around it, so it looks dark by contrast (on its own it would still be very bright).\n• "shadows of clouds" — the Sun has no clouds; sunspots are in the photosphere itself.\n• "cooler regions of the high corona" — they’re in the photosphere; the dark features of the corona are coronal holes.\n• "hotter, deeper regions" — backwards: they are cooler, and that’s why they look darker.',
      takeaway: 'Dark on the Sun means cooler (brightness ∝ T⁴). Sunspots are cooler because concentrated magnetic fields choke off convection.'
    },
    {
      source: 'Quiz 10 #7',
      type: 'mcq',
      q: 'How does the number of sunspots on the Sun vary with time?',
      choices: ['The number of sunspots varies relatively regularly, with a period of about 11 years.', 'The number of sunspots varies irregularly, with no periodicity.', 'The number of sunspots increases and decreases with a precise period of 11.1 years.', 'The number of sunspots increases for about 11 years and then decreases again over the next 11 years.'],
      correct: 0,
      difficulty: 'M',
      explanation: 'Sunspot counts rise and fall in a fairly regular cycle averaging about 11 years from one minimum to the next (individual cycles run roughly 9–14 years). The slides cite a maximum in 2013 and a minimum in 2007–2010; the cycle can even vanish for decades (the Maunder minimum).\n• "irregularly, with no periodicity" — centuries of records show a clear ~11-year cycle.\n• "precise period of 11.1 years" — cycle lengths vary; it is not a precise clock.\n• "increases for 11 years, then decreases over the next 11" — that would be a 22-year sunspot cycle; actually min → max → min takes about 11 years in total. (22 years is the MAGNETIC cycle.)',
      takeaway: 'Sunspot NUMBER cycle ≈ 11 years (min → max → min). Magnetic polarity cycle = 22 years (two sunspot cycles). “About 11 years” beats both “exactly 11.1” and “11 up + 11 down.”'
    },
    {
      source: 'Quiz 10 #8',
      type: 'mcq',
      q: 'Which of the following astronomers was the first to detect the rotation of the Sun by watching sunspot motions?',
      choices: ['Halley, while watching his comet', 'Copernicus', 'Galileo', 'Ptolemy'],
      correct: 2,
      difficulty: 'E',
      explanation: 'Galileo, among the first to aim a telescope at the Sun (about 1610–1612), tracked sunspots moving across the disk from day to day and concluded that the Sun rotates about once every 4 weeks.\n• "Halley" — famous for predicting his comet’s return, not solar rotation.\n• "Copernicus" — proposed the heliocentric model (1543), before telescopes existed.\n• "Ptolemy" — ancient geocentric model; no telescope.',
      takeaway: 'Galileo’s telescope firsts: Jupiter’s four big moons, the phases of Venus, mountains and craters on the Moon, and the Sun’s rotation from sunspots (~4 weeks; 25 days at the equator, 35 near the poles).'
    },
    {
      source: 'Quiz 10 #9',
      type: 'mcq',
      q: 'What is the name of a sudden, highly energetic, eruptive surge on the surface of the Sun?',
      choices: ['prominence', 'sunspot', 'plage', 'flare'],
      correct: 3,
      difficulty: 'E',
      explanation: 'A solar flare is a brief (minutes to hours), violent eruption near a sunspot group: tangled magnetic fields suddenly release stored energy, blasting out radiation from radio to X-rays plus high-energy particles.\n• "prominence" — gas held up in magnetic loops that can last days to months (some erupt, but “sudden, highly energetic surge” is the flare).\n• "sunspot" — a cool, dark magnetic patch; not an eruption.\n• "plage" — a bright patch in the chromosphere near sunspots; not an explosion.',
      takeaway: 'Active-Sun vocabulary: sunspot = cool magnetic spot; plage = bright chromospheric patch; prominence/filament = magnetic loop of gas; flare = sudden explosion; CME = billion-ton cloud of gas launched into space.'
    },
    {
      source: 'Quiz 10 #10',
      type: 'mcq',
      q: 'The solar wind is almost entirely ionized gas',
      choices: ['escaping through coronal holes.', 'escaping from X-ray-bright regions of the solar corona.', 'flung out from solar flares.', "flung out from the Sun's equatorial region by the centrifugal force due to the Sun's rotation."],
      correct: 0,
      difficulty: 'M',
      explanation: 'The solar wind is mostly protons and electrons streaming away at around a million km/h. The fastest, steadiest flows come from coronal holes — regions where the magnetic field lines open out into space instead of looping back, so hot coronal gas can escape. With less hot gas left behind, coronal holes look dark in X-ray images (Fig 11-17).\n• "X-ray-bright regions" — those are closed magnetic loops that TRAP hot gas (over sunspot groups), not where it escapes.\n• "flung out from solar flares" — flares add bursts of particles, but the solar wind blows all the time.\n• "centrifugal force from rotation" — the Sun spins far too slowly (25–35 days); gas escapes because it is hot enough to exceed escape speed.',
      takeaway: 'Closed magnetic loops trap gas (bright in X-rays); open field lines let it escape (coronal holes → solar wind). The solar wind carries off about a million tons per second.'
    },
    {
      source: 'Quiz 10 #11',
      type: 'mcq',
      q: 'What is nuclear fusion?',
      choices: ['nucleus transforming into a nucleus of a different element by emitting an electron and a neutrino', 'removal of electrons from atoms to form ions', 'two nuclei sticking together to form a new, heavier nucleus', 'heavy nucleus splitting apart to form two lighter nuclei'],
      correct: 2,
      difficulty: 'E',
      explanation: 'Fusion = light nuclei colliding fast enough (at millions of K) to overcome their electric repulsion and merge into a heavier nucleus, releasing energy. In the Sun, hydrogen nuclei (protons) fuse into helium.\n• "emitting an electron and a neutrino" — that is beta decay (radioactivity).\n• "removal of electrons to form ions" — that is ionization; it makes the plasma but releases no nuclear energy.\n• "heavy nucleus splitting apart" — that is fission (nuclear power plants).',
      takeaway: 'Fusion joins light nuclei (powers stars); fission splits heavy nuclei (powers reactors); radioactive decay emits particles; ionization strips electrons. Only fusion powers the Sun.'
    },
    {
      source: 'Quiz 10 #12',
      type: 'mcq',
      q: 'What is the energy source for the Sun?',
      choices: ['thermonuclear fusion in the core', 'radioactive decay of the nuclei of heavy elements', 'primordial heat, left behind from when the Sun first formed', 'heat released by gravitational contraction as the Sun slowly shrinks'],
      correct: 0,
      difficulty: 'E',
      explanation: 'Hydrogen fusing into helium in the core (above ~10⁷ K) releases enough energy to account for all of the Sun’s luminosity, and it can keep that up for about 10 billion years.\n• "radioactive decay" — far too weak; the Sun contains very few heavy radioactive nuclei.\n• "primordial heat" — leftover heat would have radiated away long ago.\n• "gravitational contraction" — could power the Sun for only tens of millions of years, but rocks and meteorites show the Sun is 4.6 billion years old. (Contraction does heat forming stars and Jupiter.)',
      takeaway: 'The Sun runs on thermonuclear fusion of hydrogen into helium in its core. Contraction powers forming stars and giant planets; radioactivity heats planet interiors — neither powers the Sun.'
    },
    {
      source: 'Quiz 10 #13',
      type: 'mcq',
      q: "What process provides the power to maintain the Sun's radiative output?",
      choices: ['fission of uranium to form lead', 'fusion of hydrogen into helium', 'decay of heavy elements in the solar core and the emission of neutrinos', 'fusion of helium into carbon'],
      correct: 1,
      difficulty: 'E',
      explanation: 'The Sun’s output is maintained by fusing hydrogen into helium (the proton–proton chain); each conversion turns about 0.7% of the mass into energy.\n• "fission of uranium to lead" — uranium → lead is a radioactive decay chain, not fission, and the Sun has almost no uranium.\n• "decay of heavy elements ... emission of neutrinos" — neutrinos ARE emitted, but by fusion, not by radioactive decay.\n• "fusion of helium into carbon" — that happens only after core hydrogen runs out, in red giants, at ~100 million K; the Sun’s core isn’t that hot now.',
      takeaway: 'Main-sequence stars like the Sun fuse hydrogen → helium. Helium → carbon comes later, in the red-giant stage, when the core is far hotter.'
    },
    {
      source: 'Quiz 10 #14',
      type: 'mcq',
      q: 'In the thermonuclear process that is thought to heat the Sun, the nuclei of which chemical elements are converted to other nuclei to produce the requisite energy?',
      choices: ['Helium is converted to hydrogen.', 'Iron is transformed to a series of lighter elements in chain reactions, leading eventually to hydrogen.', 'Hydrogen is converted to helium.', 'Uranium is converted to lead.'],
      correct: 2,
      difficulty: 'E',
      explanation: 'In the core, four hydrogen nuclei are converted into one helium nucleus; the helium has about 0.7% less mass, and that missing mass is released as energy (E = mc²).\n• "helium converted to hydrogen" — backwards; that would absorb energy, not release it.\n• "iron transformed to lighter elements" — iron is the end of the line; breaking it apart costs energy (Ch 14).\n• "uranium converted to lead" — radioactive decay of heavy elements, a minor heat source in planets, not stars.',
      takeaway: 'Stars build heavier nuclei from lighter ones (H → He → C …) up to iron. Any answer that turns heavy into light, or helium back into hydrogen, is backwards for a star.'
    },
    {
      source: 'Quiz 10 #15',
      type: 'mcq',
      q: 'The total time the Sun will spend converting hydrogen to helium in its core is',
      choices: ['about 4.5 million years.', 'about 1 million years.', 'at least 200 billion years (2 × 10¹¹ years).', 'about 10 billion years (10¹⁰ years).'],
      correct: 3,
      difficulty: 'E',
      explanation: 'The Sun has enough core hydrogen to fuse for about 10 billion (10¹⁰) years in total. It is about 4.6 billion years old, so it is roughly halfway through its hydrogen-fusing (main-sequence) life.\n• "4.5 million years" — mixes up the Sun’s age (4.6 BILLION years) and is off by 1000×.\n• "1 million years" — far too short; Earth alone has existed for billions of years.\n• "at least 200 billion years" — longer than the age of the universe (13.8 billion years); only small red dwarfs last that long.',
      takeaway: 'Sun: age ≈ 4.6 billion years, hydrogen-fusing lifetime ≈ 10 billion years, so ≈ 5 billion years remain. More massive stars burn out faster; less massive stars last longer.'
    },
    {
      source: 'Quiz 10 #16',
      type: 'mcq',
      q: 'What is the threshold temperature for the fusion of hydrogen to helium to occur?',
      choices: ['19,000 K', '153,000 K', '10⁷ K', '1.55 × 10⁷ K'],
      correct: 2,
      difficulty: 'M',
      explanation: 'Hydrogen fusion requires temperatures above about 10 million K (10 × 10⁶ K = 10⁷ K) so that protons collide fast enough to overcome their electric repulsion. The Sun’s core is hotter than that — about 15.5 million K — so fusion runs steadily.\n• "19,000 K" — far too cool; that’s a hot star’s surface temperature.\n• "153,000 K" — still about 65 times too cool.\n• "1.55 × 10⁷ K" — that is the Sun’s actual CENTRAL temperature, not the minimum needed. The trap: the core is above the threshold.',
      takeaway: 'Threshold for hydrogen fusion ≈ 10⁷ K (10 million K); the Sun’s core is 1.55 × 10⁷ K. “Threshold/minimum” → 10⁷; “Sun’s center” → 1.55 × 10⁷.'
    },
    {
      source: 'Quiz 10 #17',
      type: 'mcq',
      q: 'What is a positron?',
      choices: ['chargeless and almost massless particle', 'nucleus of a helium atom', 'positive electron', 'nucleus of a hydrogen atom'],
      correct: 2,
      difficulty: 'E',
      explanation: 'A positron is the antimatter partner of the electron: same mass, positive charge. In the proton–proton chain, when a proton turns into a neutron, a positron and a neutrino are released; the positron soon meets an electron and both annihilate into gamma rays.\n• "chargeless and almost massless" — that’s a neutrino.\n• "nucleus of a helium atom" — an alpha particle (2 protons + 2 neutrons).\n• "nucleus of a hydrogen atom" — a proton.',
      takeaway: 'Particles of fusion: proton (H nucleus), neutron, positron (e⁺, antimatter electron), neutrino (no charge, almost no mass, barely interacts), gamma ray (high-energy photon).'
    },
    {
      source: 'Quiz 10 #18',
      type: 'mcq',
      q: "The Sun has existed for a very long time without change in its appearance or behavior, so it must be in hydrostatic equilibrium. Under these conditions, which two parameters must be in balance at all points throughout the Sun's interior?",
      choices: ['chargeless and almost massless particle', 'force of gravity and outward gas pressure', 'positive electron', 'nucleus of a hydrogen atom'],
      correct: 1,
      difficulty: 'E',
      explanation: 'At every depth inside the Sun, the inward pull of gravity (the weight of all the layers above) is balanced by the outward push of hot gas pressure. That is hydrostatic equilibrium, and it is why the Sun neither collapses nor blows apart; the heat from fusion keeps the pressure up (the textbook compares it to divers who neither sink nor rise).\n• The other three choices — "chargeless and almost massless particle," "positive electron," "nucleus of a hydrogen atom" — were accidentally copied from the positron question in the Quizlet set. They are particle definitions (neutrino, positron, proton), not pairs of forces, so they can’t be the answer.',
      takeaway: 'Hydrostatic equilibrium = gravity in, gas pressure out, balanced at every point. Deeper layers support more weight, so they must be hotter and denser.'
    },
    {
      source: 'Quiz 10 #19',
      type: 'mcq',
      q: 'Of the three ways in which energy is transported in nature, which two are important in the Sun?',
      choices: ['radiation and conduction', 'convection and conduction', 'The question is wrong; all three ways in which energy is transported are equally important in the Sun.', 'radiation and convection'],
      correct: 3,
      difficulty: 'E',
      explanation: 'From the core to about 0.7 solar radius, energy moves by radiation: photons are absorbed and re-emitted countless times, random-walking outward. In the outer ~30% the gas is cooler and more opaque, so it churns instead — convection carries the energy up to the photosphere, where we see the tops of the cells as granules. Conduction is negligible in a gas.\n• "radiation and conduction" — conduction (heat passed by direct contact) matters in solids like Earth’s crust, not in the Sun’s gas.\n• "convection and conduction" — same problem.\n• "all three equally important" — conduction doesn’t matter in the Sun.',
      takeaway: 'Inside the Sun: core = fusion → radiative zone (0.25–0.7 R☉) = radiation → convective zone (0.7–1 R☉) = convection → photosphere = light escapes into space.'
    },
    {
      source: 'Quiz 10 #20',
      type: 'mcq',
      q: 'How do we describe the rotation of the Sun?',
      choices: ['The Sun rotates as a single rigid object, much like Earth.', 'The equatorial region of the Sun rotates faster than the polar regions, and this differential rotation extends all the way through the core.', 'The equatorial region of the Sun rotates more slowly than the polar regions, and this differential rotation extends all the way through the core.', 'Differential rotation extends only part way into the Sun. The core rotates as a rigid body.'],
      correct: 3,
      difficulty: 'H',
      explanation: 'Sunspots show the surface rotates differentially — about 25 days at the equator and 35 days near the poles. Helioseismology shows this pattern continues down through the convective zone (at least 19,000 km deep), but the radiative zone and core rotate more like a single solid body.\n• "single rigid object, like Earth" — sunspots at different latitudes clearly go around at different rates.\n• "equator faster ... all the way through the core" — the first half is right, but the differential rotation stops at the base of the convective zone.\n• "equator slower than the poles" — backwards: the equator is faster (25 vs 35 days).',
      takeaway: 'Sun’s rotation: equator 25 days, poles 35 days (differential) through the convective zone; the deep interior rotates rigidly. Differential rotation winds up the magnetic field, which drives sunspots and the solar cycle.'
    },

    // ======================= New questions (block order) =======================
    // Block: photosphere
    {
      source: 'New · Our star and its photosphere',
      type: 'mcq',
      q: 'The edge (limb) of the Sun’s disk looks darker and more orange than the center. Why?',
      choices: [
        'The Sun is cooler at its poles and edges because it rotates',
        'Near the limb our line of sight reaches only the higher, cooler layers of the photosphere',
        'Sunspots collect near the limb',
        'Earth’s atmosphere absorbs more of the light coming from the limb'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'We can see only a certain distance into the photosphere’s glowing gas. At the center of the disk that distance points straight down into deeper, hotter, brighter gas. At the limb our line of sight slants through the photosphere, so the same distance reaches only its higher, cooler layers — which glow dimmer and redder (Wien’s law, Ch 4).\n• "cooler at its poles and edges because it rotates" — the limb isn’t a fixed place on the Sun (it’s wherever the edge of our view is), and rotation doesn’t cool it.\n• "sunspots collect near the limb" — spots rotate across the whole disk; limb darkening is seen even with no spots at all.\n• "Earth’s atmosphere absorbs more" — light from the center and the limb crosses essentially the same air; limb darkening is seen from space too.',
      takeaway: 'Hotter gas looks brighter and bluer, cooler gas dimmer and redder. Limb darkening is evidence that the photosphere’s temperature decreases with height.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'High-resolution images show the photosphere covered with bright granules about 1000 km across, separated by darker lanes. What are the granules?',
      choices: [
        'Sunspots in an early stage of formation',
        'Clouds of hydrogen floating above the photosphere',
        'Places where fusion reactions break through to the surface',
        'The tops of convection cells: hot gas rising in the bright centers and cooler gas sinking along the dark edges'
      ],
      correct: 3,
      difficulty: 'E',
      explanation: 'Convection carries energy through the Sun’s outer ~30%, and granules are where those convection cells reach the photosphere. Hot (brighter) gas rises in the middle of each granule, spreads out, cools, and sinks along the darker, cooler boundaries — like boiling oatmeal. Seen near the limb, granules bulge upward in the center, and each lasts only minutes.\n• "early sunspots" — sunspots are magnetic, much larger, cooler and longer-lived.\n• "clouds of hydrogen" — the Sun has no clouds; all of its gas is hot plasma.\n• "fusion breaking through" — fusion happens only in the core, the inner quarter of the radius.',
      takeaway: 'Granulation is the visible signature of the convective zone. Bright = hot rising gas, dark = cooler sinking gas — the same “up is bright, down is dark” logic as Jupiter’s zones and belts.'
    },
    // Block: chromosphere & corona
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'Which statement about the Sun’s corona is correct?',
      choices: [
        'It is extremely hot (1–2 million K) but so thin that it gives off little visible light; we see it during total solar eclipses or in ultraviolet and X-rays',
        'It is the coolest layer of the Sun’s atmosphere, at about 4000 K',
        'It is the densest layer of the atmosphere, which is why it glows in X-rays',
        'It is the layer where the Sun’s dark absorption lines are formed'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'The corona is 1–2 million K, but it is about 10 trillion times less dense than air at sea level, so it emits little visible light and is swamped by the photosphere. It shows up when the photosphere is blocked — during a total solar eclipse or with a coronagraph — or at UV and X-ray wavelengths, where million-degree gas shines and the photosphere is dim.\n• "coolest layer, ~4000 K" — that’s the temperature minimum in the lower chromosphere.\n• "densest layer" — it is the THINNEST layer; it glows in X-rays because it is hot, not dense.\n• "where absorption lines form" — that is the photosphere.',
      takeaway: 'Corona = very hot (1–2 million K) + very thin → visible only in eclipses (or coronagraphs), bright in UV and X-rays. Temperature and brightness are different things when density is tiny.'
    },
    {
      source: 'New · Chromosphere, transition region & corona',
      type: 'mcq',
      q: 'Moving outward from the photosphere through the Sun’s atmosphere, how does the temperature change?',
      choices: [
        'It decreases steadily all the way out to the corona',
        'It stays at about 5800 K until the solar wind begins',
        'It dips to about 4000 K in the lower chromosphere, rises to about 10,000 K at the top of the chromosphere, then soars to about a million K in the transition region and corona',
        'It rises steadily from the photosphere to the corona with no minimum anywhere'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'Fig 11-6c: starting at 5800 K, the temperature falls to about 4000 K in the lower chromosphere, then climbs to about 10,000 K at its top. In the narrow transition region it jumps roughly 100-fold to about a million K, and the corona is 1–2 million K. Magnetic fields are the leading suspect for heating the upper atmosphere.\n• "decreases steadily" — true only for the first few hundred km; then it reverses.\n• "stays at 5800 K" — the atmosphere has a wide range of temperatures.\n• "rises steadily with no minimum" — misses the ~4000 K dip in the lower chromosphere.',
      takeaway: 'Atmosphere temperature profile: 5800 K → ~4000 K (minimum) → ~10,000 K → ~10⁶ K (transition region) → 1–2 million K (corona). The outer atmosphere is hotter than the surface, the opposite of what you’d expect.'
    },
    // Block: solar wind
    {
      source: 'New · The solar wind & the heliosphere',
      type: 'mcq',
      q: 'What is the heliosphere?',
      choices: [
        'The layer inside the Sun where helium is produced',
        'The bubble around the solar system blown by the solar wind, which keeps out most stellar-wind particles; its boundary, the heliopause, is roughly 115 au away',
        'The region of the corona directly above a coronal hole',
        'The part of Earth’s upper atmosphere where aurorae occur'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'The solar wind flows outward until, at roughly 115 au, it meets the flow of particles from other stars. Inside that boundary (the heliopause) the solar wind dominates and keeps most stellar-wind particles and galactic cosmic rays out. Because the solar system moves through interstellar gas, the bubble is swept back and not truly spherical. Voyager 1 crossed the heliopause in 2012.\n• "where helium is produced" — helium is made by fusion in the core; “helio” means Sun, not helium.\n• "above a coronal hole" — coronal holes are where the wind escapes, not the bubble it blows.\n• "Earth’s auroral zone" — aurorae occur in Earth’s upper atmosphere, deep inside the heliosphere.',
      takeaway: 'Solar wind → heliosphere (the Sun’s bubble) → heliopause (its edge, ≈ 115 au), where the solar wind meets the interstellar flow.'
    },
    // Block: sunspots
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'Why are sunspots cooler than the surrounding photosphere?',
      choices: [
        'Strong, concentrated magnetic fields inhibit the convection that normally carries hot gas up to the surface',
        'They are holes through which we see the Sun’s cooler interior',
        'They are shadows cast by prominences hanging above them',
        'Fusion temporarily stops in the part of the core beneath them'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'Zeeman splitting shows sunspots have magnetic fields about 5000× stronger than Earth’s. Those concentrated fields poke through the photosphere and resist the churning motion of the hot gas, so convection can’t bring up as much heat. The spot cools to about 4300 K and looks dark next to the 5800-K photosphere.\n• "holes into a cooler interior" — the interior is HOTTER, not cooler; sunspots are features of the photosphere itself.\n• "shadows of prominences" — prominences are transparent glowing gas; they don’t cast spots.\n• "fusion stops beneath them" — the core is far below and energy takes many thousands of years to get out; a spot reflects surface magnetism, not the core.',
      takeaway: 'Sunspot = magnetic field blocks convection → less heat delivered → cooler → darker. Strong magnetism is the root of nearly every active-Sun feature.'
    },
    {
      source: 'New · Sunspots, solar rotation & the 11-year cycle',
      type: 'mcq',
      q: 'How do astronomers measure the strength of the magnetic field in a sunspot?',
      choices: [
        'By timing how fast the sunspot crosses the Sun’s disk',
        'By measuring the sunspot’s temperature with Wien’s law',
        'By counting how many sunspots are in the group',
        'By measuring how far a spectral line is split into several components (the Zeeman effect)'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'A magnetic field splits a single spectral line into several closely spaced lines — the Zeeman effect. Aim a spectrograph slit across a sunspot (Fig 11-12) and one line becomes three; the wider the split, the stronger the field. Typical sunspot fields are about 5000× Earth’s.\n• "timing how fast it crosses the disk" — that measures the Sun’s rotation (Galileo’s method), not the field.\n• "temperature from Wien’s law" — gives temperature (~4300 K), not magnetic strength.\n• "counting spots" — tracks the cycle, not field strength.',
      takeaway: 'Spectra carry far more than color: line positions give composition and motion (Doppler, Ch 4); line SPLITTING gives magnetic field strength (Zeeman).'
    },
    {
      source: 'New · Sunspots, solar rotation & the 11-year cycle',
      type: 'mcq',
      q: 'The “butterfly diagram” plots where sunspots appear on the Sun during each cycle. What pattern does it show?',
      choices: [
        'Sunspots appear only near the poles',
        'Sunspots appear at random latitudes with no pattern',
        'Early in a cycle spots form at middle latitudes (around 30° north and south); as the cycle goes on they form closer and closer to the equator',
        'Spots start at the equator and migrate toward the poles over the cycle'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'Plotting each spot’s latitude against time makes a pair of “wings” for every cycle (Fig 11-11): a new cycle’s first spots appear at mid-latitudes, around 30° north and south, and later spots form progressively closer to the equator, where the cycle dies out as the next one starts at mid-latitudes again. The pattern reflects the magnetic field being wound up by differential rotation.\n• "only near the poles" — spots are rare near the poles.\n• "random latitudes" — the latitudes change systematically, which is the whole point of the diagram.\n• "equator to poles" — backwards.',
      takeaway: 'Sunspots follow a pattern in both number (11-year cycle) and latitude (mid-latitudes → equator through each cycle); both trace the Sun’s winding magnetic field.'
    },
    // Block: dynamo & cycle
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'The sunspot cycle is about 11 years long, yet astronomers say the full solar cycle is 22 years. Why?',
      choices: [
        'Every other sunspot cycle is too weak to be counted',
        'The Sun’s overall magnetic field reverses at each sunspot maximum, so it takes two 11-year cycles for the field to return to its original orientation',
        'The Sun takes 22 years to rotate once',
        'Sunspots take 11 years to form and another 11 years to fade away'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'At the peak of each sunspot cycle the Sun’s entire magnetic field flips: the north magnetic pole becomes a south magnetic pole and vice versa. After the next 11-year cycle it flips back. Sunspot NUMBER repeats every ~11 years, but the MAGNETIC configuration repeats every ~22 years — the solar cycle.\n• "every other cycle too weak" — both cycles are real; strengths vary, but none are skipped.\n• "22 years to rotate" — the Sun rotates in 25–35 days.\n• "11 years to form, 11 to fade" — a full rise-and-fall of the spot count takes ~11 years in total.',
      takeaway: '11 years = sunspot number cycle; 22 years = magnetic (solar) cycle, because the field reverses at each sunspot maximum.'
    },
    {
      source: 'New · Helioseismology, the magnetic dynamo & the 22-year solar cycle',
      type: 'mcq',
      q: 'What is helioseismology, and what has it revealed?',
      choices: [
        'The study of earthquakes on Earth triggered by solar flares; it showed flares cause quakes',
        'The measurement of the Sun’s magnetic field from split spectral lines; it showed sunspots are magnetic',
        'The study of sunspot records over the centuries; it revealed the Maunder minimum',
        'The study of the Sun’s vibrations caused by sound waves moving through it; it revealed how rotation varies with depth and latitude inside the Sun'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'Sound waves bouncing through the Sun make its surface ripple in countless patterns, detectable as tiny Doppler shifts. Like seismologists reading earthquake waves to map Earth’s interior, solar astronomers use these oscillations to probe the Sun: the depth of the convective zone, interior temperatures and densities, and the rotation inside — differential (25 d equator, 35 d poles) through the convective zone, nearly rigid in the radiative zone and core.\n• "earthquakes triggered by flares" — flares don’t shake Earth; “seismology” here means vibrations of the Sun.\n• "split spectral lines" — that’s the Zeeman effect.\n• "sunspot records" — historical counts revealed the Maunder minimum, not helioseismology.',
      takeaway: 'Ways to see inside the Sun without seeing light from inside: helioseismology (sound waves → structure and rotation) and neutrinos (→ the fusion reactions in the core).'
    },
    {
      source: 'New · Helioseismology, the magnetic dynamo & the 22-year solar cycle',
      type: 'mcq',
      q: 'What was the Maunder minimum?',
      choices: [
        'A period from about 1645 to 1715 when almost no sunspots appeared, which coincided with Europe’s “Little Ice Age”',
        'The lowest temperature in the Sun’s atmosphere, found in the lower chromosphere',
        'The minimum mass a star needs to fuse hydrogen',
        'The time near the end of each 11-year cycle when sunspots are fewest'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'Historical records show virtually no sunspots from 1645 through 1715. This Maunder minimum matches the coldest part of Europe’s Little Ice Age and severe drought in western North America, suggesting that long-term changes in solar activity can affect Earth’s climate.\n• "lowest temperature in the atmosphere" — that’s the ~4000 K temperature minimum in the lower chromosphere, not a named period.\n• "minimum mass for fusion" — about 0.08 solar masses (Ch 13); unrelated.\n• "each cycle’s low point" — that’s an ordinary sunspot minimum; the Maunder minimum lasted 70 years.',
      takeaway: 'The solar cycle is not perfectly regular: it can weaken or vanish for decades (Maunder minimum, 1645–1715), apparently with real effects on Earth’s climate.'
    },
    // Block: active Sun
    {
      source: 'New · Plages, filaments, prominences, flares & coronal mass ejections',
      type: 'mcq',
      q: 'In an Hα image of the active Sun, dark snakelike filaments wind across the disk, while glowing arches of gas loop above the limb. How are these features related?',
      choices: [
        'Filaments are sunspots seen edge-on',
        'Filaments are coronal holes that release the solar wind',
        'They are the same phenomenon: gas held up above the surface by magnetic fields — seen against the bright disk it looks like a dark filament, seen at the limb it glows as a prominence',
        'Prominences are cool gas falling in from comets, while filaments are cracks in the photosphere'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'A prominence is gas lifted into the corona and suspended by magnetic loops. At the Sun’s edge it glows against dark space. Seen from above, the same gas is cooler and thinner than the bright photosphere behind it, so it appears as a dark, snaking filament. Prominences can last days to months, and some erupt.\n• "sunspots seen edge-on" — sunspots are dark patches IN the photosphere, not suspended gas.\n• "coronal holes" — those are dark X-ray regions with open field lines, not Hα filaments.\n• "comet gas / cracks" — prominences are solar gas shaped by magnetic fields; the photosphere has no “cracks.”',
      takeaway: 'Viewing angle changes how the same feature looks: bright against a dark background, dark against a brighter one. Prominence (limb) = filament (disk).'
    },
    {
      source: 'New · Plages, filaments, prominences, flares & coronal mass ejections',
      type: 'mcq',
      q: 'A large coronal mass ejection (CME) is launched straight toward Earth. What is most likely to happen?',
      choices: [
        'Nothing, because a CME is just a burst of light that passes harmlessly by',
        'About 2–4 days later, charged particles that leak through Earth’s magnetic field cause bright aurorae and can disrupt radio communication, power grids and satellites',
        'Within about 8 minutes Earth’s oceans begin to warm noticeably',
        'Earth’s magnetic field permanently reverses'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'A CME is billions of tons of magnetized coronal gas, not light. Its fastest gas covers the 1 au to Earth in 2–4 days. Earth’s magnetic field deflects most of it, but particles that leak in light up aurorae, disrupt radio communications and power transmission, damage satellites, and even strip some of our upper atmosphere into space.\n• "just light" — light from the eruption arrives in 8.3 minutes; the damaging part is the slower gas.\n• "oceans warm within 8 minutes" — a CME’s energy goes into the magnetosphere and upper atmosphere, not the oceans.\n• "magnetic field permanently reverses" — Earth’s field reversals happen over thousands of years for internal reasons, not from a CME.',
      takeaway: 'Light from a solar event arrives in 8.3 minutes; particles from flares and CMEs arrive over hours to days and cause the “space weather” (aurorae, outages, satellite damage).'
    },
    // Block: fusion
    {
      source: 'New · What powers the Sun: hydrogen fusion & E = mc²',
      type: 'mcq',
      q: 'In the Sun’s core, four hydrogen nuclei fuse into one helium nucleus. Where does the released energy come from?',
      choices: [
        'The helium nucleus has about 0.7% less mass than the four hydrogen nuclei; the missing mass becomes energy according to E = mc²',
        'Chemical bonds between the hydrogen atoms break and release heat',
        'The helium nucleus has more mass than the hydrogen, and the extra mass stores the energy',
        'Gravity squeezes the new helium nucleus, heating it'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'Add up the masses: four protons weigh slightly more than one helium-4 nucleus. About 0.7% of the mass disappears, and that mass is converted into energy (mostly gamma rays) by E = mc². Because c² is huge, the Sun needs to convert only about 4 million tons of mass per second to shine at 3.8 × 10²⁶ W.\n• "chemical bonds" — chemistry involves only electrons and releases millions of times less energy per kilogram; it would burn out in thousands of years.\n• "helium has more mass" — backwards: the product is lighter; that is exactly where the energy comes from.\n• "gravity squeezes the helium" — gravity provides the core’s pressure and temperature, but the energy itself comes from the lost mass.',
      takeaway: 'Nuclear energy = mass defect × c². In fusion (light → heavier, up to iron) and fission (very heavy → lighter), the products weigh less than the reactants, and the difference is released as energy.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'Fusion in the Sun’s core produces enormous numbers of neutrinos. Where do they come from, and what happens to them?',
      choices: [
        'They are made when sunspots release magnetic energy, and they stay trapped in the corona',
        'They are electrons knocked out of atoms in the photosphere',
        'They come from the solar wind and are stopped by Earth’s magnetic field',
        'One is released each time a proton changes into a neutron during hydrogen fusion; they stream almost unhindered out of the Sun and through Earth'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'In the first step of the proton–proton chain, a proton turns into a neutron and emits a positron and a neutrino. Each helium nucleus made releases two neutrinos. With no charge and almost no mass, neutrinos barely interact with matter: they leave the core in seconds, reach Earth about 8 minutes later, and pass right through the planet (and you).\n• "made by sunspots, trapped in the corona" — neutrinos come from nuclear reactions in the core, and nothing traps them.\n• "electrons knocked out of atoms" — that is ionization; neutrinos are not electrons.\n• "from the solar wind, stopped by Earth’s field" — the solar wind is charged particles; neutrinos are neutral and ignore magnetic fields.',
      takeaway: 'Neutrinos are fusion’s fingerprint: made in the core (one per proton → neutron), they escape immediately, so detecting them tests the Sun’s energy source directly.'
    },
    {
      source: 'New · What powers the Sun: hydrogen fusion & E = mc²',
      type: 'mcq',
      q: 'Why can’t chemical burning or gravitational contraction be the Sun’s main power source?',
      choices: [
        'Both would make the Sun too hot for life on Earth',
        'Both would require the Sun to be made mostly of iron',
        'Both would produce far more energy than the Sun actually emits',
        'Neither could keep the Sun shining at its present rate for anything close to the 4.6 billion years that rocks and meteorites show it has existed'
      ],
      correct: 3,
      difficulty: 'H',
      explanation: 'Run the clock: a Sun made of the best chemical fuel would burn out in only thousands of years, and gravitational contraction could supply today’s luminosity for only tens of millions of years. But radioactive dating of Earth rocks and meteorites shows the solar system is about 4.6 billion years old. Only nuclear fusion releases enough energy per kilogram to last that long (≈ 10 billion years in total).\n• "too hot for life" — the problem is the opposite: those sources run out far too soon.\n• "made of iron" — neither process requires iron.\n• "far more energy than the Sun emits" — they provide far LESS total energy over time.',
      takeaway: 'A power source must explain both the Sun’s luminosity AND its age. Only fusion (≈ 0.7% of mass → energy) lasts billions of years; contraction powers stars only before fusion starts.'
    },
    // Block: interior
    {
      source: 'New · Inside the Sun: hydrostatic equilibrium & the solar model',
      type: 'mcq',
      q: 'Energy released in the Sun’s core reaches the photosphere by which route?',
      choices: [
        'Convection from the core out to about 0.7 solar radius, then radiation to the surface',
        'Conduction through a solid interior, then convection',
        'Radiation (photons random-walking outward) to about 0.7 solar radius, then convection through the outer ~30% to the photosphere',
        'Neutrinos carry nearly all of it straight to the surface'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'The solar model (Fig 11-23): fusion in the core (to 0.25 R☉) → a radiative zone (to ~0.7 R☉) where photons are absorbed and re-emitted again and again, slowly diffusing outward over roughly 100,000+ years → a convective zone where cooler, more opaque gas churns, carrying energy to the photosphere (granules are the tops of the cells).\n• "convection first, then radiation" — the order is reversed.\n• "conduction through a solid interior" — the Sun is entirely gas (plasma); conduction is negligible.\n• "neutrinos carry nearly all of it" — neutrinos carry only a small fraction of the energy; most comes out as light after the slow journey.',
      takeaway: 'Energy’s path out of the Sun: core (fusion) → radiative zone (radiation) → convective zone (convection) → photosphere (light escapes) → 8.3 minutes to Earth.'
    },
    {
      source: 'New · Inside the Sun: hydrostatic equilibrium & the solar model',
      type: 'mcq',
      q: 'According to the solar model, where in the Sun does hydrogen fusion take place?',
      choices: [
        'Throughout the entire Sun, right up to the photosphere',
        'Only in the core, out to about 0.25 solar radius — essentially all of the Sun’s luminosity is generated there',
        'Only in the convective zone, where the gas is well mixed',
        'Only in the corona, where the temperature reaches millions of K'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'Fusion needs temperatures above ~10⁷ K and high density, found only in the core. The luminosity curve (Fig 11-23b) climbs from 0 to 100% within about 0.25 R☉ and stays flat beyond that: no energy is added outside the core.\n• "throughout the entire Sun" — the outer layers are far too cool (the photosphere is only 5800 K).\n• "only in the convective zone" — its temperature is ~2 million K at most, too cool, and it only transports energy.\n• "only in the corona" — 1–2 million K is still below the ~10 million K threshold, and the corona is far too thin.',
      takeaway: 'Core = energy factory (0–0.25 R☉, 15.5 million K); everything outside it just transports the energy. Hot enough AND dense enough is required for fusion.'
    },
    // Block: neutrinos
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'Early solar-neutrino detectors caught only about one-third of the neutrinos the solar model predicted. How was this “solar neutrino problem” resolved?',
      choices: [
        'The Sun’s core turned out to be much cooler than predicted',
        'Fusion in the Sun’s core has temporarily shut down',
        'Neutrinos have a tiny mass, which lets about two-thirds of the Sun’s electron neutrinos change into other types (flavors) on the way to Earth; detectors that see all types find the full predicted number',
        'The missing neutrinos are absorbed by Earth’s atmosphere'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'Fusion makes electron neutrinos, and the early detectors could sense only that type. Because neutrinos actually have a small mass (they were thought to be massless), they oscillate between flavors as they travel; about two-thirds arrive as muon or tau neutrinos. Detectors sensitive to all flavors count the full number predicted — the solar model was right, and particle physics had to change.\n• "core much cooler" — helioseismology and the total neutrino count confirm the model’s core conditions.\n• "fusion has shut down" — neutrinos reach us within minutes, so a shutdown would show up as missing neutrinos of ALL types; the total is normal.\n• "absorbed by the atmosphere" — neutrinos pass through the entire Earth almost untouched.',
      takeaway: 'Solar neutrino problem: ~1/3 detected → solved because neutrinos have mass and ~2/3 change flavor en route. The Sun confirmed fusion and revealed new physics.'
    },
    {
      source: 'New · Solar neutrinos & the solar neutrino problem',
      type: 'mcq',
      q: 'Why are neutrino detectors such as IceCube built deep in Antarctic ice (or far underground) and made so enormous?',
      choices: [
        'Neutrinos interact with matter so rarely that a huge volume of ice or water is needed to catch a few, and burial shields out other particles; the rare interactions produce faint flashes of Cherenkov light',
        'Neutrinos can travel only through very cold ice',
        'The South Pole is the only place where the Sun is always directly overhead',
        'Neutrinos are a form of visible light, so the detectors must be shielded from daylight'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'Trillions of neutrinos pass through every square meter each second, but almost none interact. To catch a useful number you need an enormous target — IceCube instruments about a cubic kilometer of ice with 5160 light sensors down to 2500 m — and you bury it so cosmic rays and other particles don’t swamp the signal. When a neutrino does hit something, the fast charged particle it creates emits a faint blue Cherenkov flash.\n• "only through cold ice" — neutrinos pass through anything, including all of Earth.\n• "Sun always overhead at the South Pole" — the Sun is never high there; neutrinos arrive from every direction anyway, even up through the planet at night.\n• "visible light" — neutrinos are particles, not light; the detected flash is a secondary effect.',
      takeaway: 'The harder a particle is to stop, the bigger and better-shielded the detector must be. Neutrinos: huge volumes of ice or water, deep underground or under ice, watched for Cherenkov flashes.'
    }
  ],

  // -------------------------------------------------------------------------
  finalExam: [
    {
      source: 'New · final',
      type: 'mcq',
      q: 'Which list gives the Sun’s layers in order from the center outward?',
      choices: [
        'Core, convective zone, radiative zone, chromosphere, photosphere, corona',
        'Core, radiative zone, convective zone, corona, chromosphere, photosphere',
        'Core, radiative zone, convective zone, photosphere, chromosphere, transition region, corona',
        'Photosphere, core, radiative zone, convective zone, chromosphere, corona'
      ],
      correct: 2,
      difficulty: 'E',
      explanation: 'Interior: core (fusion, to 0.25 R☉) → radiative zone (to ~0.7 R☉) → convective zone (to the surface). Atmosphere: photosphere (visible surface) → chromosphere → transition region → corona.\n• "core, convective, radiative, chromosphere, photosphere, corona" — swaps both the interior zones and the two lowest atmospheric layers.\n• "core, radiative, convective, corona, chromosphere, photosphere" — puts the atmosphere upside down; the corona is outermost.\n• "photosphere, core, ..." — the photosphere is the surface, not the center.',
      takeaway: 'Cock Rings Can Pinch, Causing Terrible Chafing: Core, Radiative, Convective, Photosphere, Chromosphere, Transition region, Corona.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'The helium made in the Sun’s core each second has about 4 million tons less mass than the hydrogen that went in. What happens to that missing mass?',
      choices: [
        'It is converted into energy (E = mc²) that eventually leaves the Sun as light, plus a little carried off by neutrinos',
        'It is blown out of the Sun as the solar wind',
        'It falls to the center and forms a small black hole',
        'It is stored as extra helium in the convective zone'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'In hydrogen fusion about 0.7% of the mass disappears and becomes energy by E = mc². Converting ~4 × 10⁹ kg each second gives 4 × 10⁹ kg × (3 × 10⁸ m/s)² ≈ 3.8 × 10²⁶ W — exactly the Sun’s luminosity. That energy works its way out and leaves as sunlight, with a small share carried by neutrinos.\n• "blown out as the solar wind" — the solar wind (≈ 1 million tons/s) is ordinary coronal gas escaping; it is not the mass lost in fusion.\n• "forms a black hole" — the Sun will never make a black hole; it is far too low in mass.\n• "stored as extra helium" — the helium is already counted; the missing mass is no longer matter at all.',
      takeaway: 'Luminosity = (mass converted per second) × c². The Sun’s 3.8 × 10²⁶ W corresponds to about 4 million tons of mass turned into energy every second.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'A sunspot’s dark center (umbra) is about 4300 K. If you could cut it out and view it by itself against a dark sky, how would it look?',
      choices: [
        'Black, because it emits no light',
        'A dim dull red, like a dying ember, because it is cooler than any star',
        'Invisible, because sunspots are holes in the Sun',
        'Brilliantly bright — 4300-K gas still glows intensely; it only looks dark next to the hotter 5800-K photosphere'
      ],
      correct: 3,
      difficulty: 'H',
      explanation: 'Brightness per square meter goes as T⁴ (Stefan–Boltzmann, Ch 4): (4300/5800)⁴ ≈ 0.3, so the umbra gives off about 30% as much light per area as the photosphere — still enormously bright, about like the surface of a cool orange star. Next to the photosphere our eyes and cameras register it as dark. Contrast, not darkness.\n• "black, emits no light" — anything at 4300 K glows strongly.\n• "dim red, cooler than any star" — many stars have surfaces near or below 4300 K (orange and red dwarfs).\n• "holes in the Sun" — sunspots are cooler, magnetized regions of the photosphere, not holes.',
      takeaway: '“Dark” on the Sun means “cooler by comparison.” Use T⁴ to compare brightness: a modest temperature drop cuts the light a lot but never to zero.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'The Sun is about 30% more luminous today than when it formed. What is the best explanation?',
      choices: [
        'The Sun has gained mass by swallowing comets and asteroids',
        'As hydrogen is turned into helium, the core contracts and heats up, so fusion runs faster',
        'Sunspots have become less common, so less of the surface is dark',
        'Earth has moved closer to the Sun, so the Sun appears brighter'
      ],
      correct: 1,
      difficulty: 'H',
      explanation: 'Fusion turns four nuclei into one, so the core holds fewer particles over time and its pressure would drop. Gravity squeezes the core a little; squeezing heats it (hydrostatic equilibrium readjusting), and hotter gas fuses faster. So the Sun’s luminosity slowly climbs — about 30% since it formed — and it will keep brightening.\n• "gained mass from comets" — the mass of infalling comets is negligible; the Sun actually loses mass (fusion and solar wind).\n• "fewer sunspots" — sunspots come and go in 11-year cycles and cover a tiny area; they can’t make a 30% long-term change.\n• "Earth moved closer" — that would change how bright the Sun looks from Earth, not its luminosity (total power output).',
      takeaway: 'Luminosity is a star’s total power, independent of the observer. A star’s core slowly contracts and heats as helium builds up, so main-sequence stars brighten with age.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'Why do solar neutrinos give astronomers a more direct look at the Sun’s core than sunlight does?',
      choices: [
        'Neutrinos travel much faster than light',
        'Neutrinos are produced in the photosphere, which is easier to study',
        'Neutrinos stream out of the core almost without interacting, arriving about 8 minutes after they are made, while the energy that becomes sunlight is absorbed and re-emitted countless times on a journey lasting many thousands of years',
        'Neutrinos are much easier to detect than photons'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'Light we see comes from the photosphere; the energy that became that light left the core long ago and was scrambled on the way. Neutrinos are made directly by the fusion reactions and escape immediately, so counting them tests what is happening in the core right now.\n• "faster than light" — neutrinos travel at essentially (just under) the speed of light, not faster.\n• "produced in the photosphere" — they are made in the core by fusion.\n• "easier to detect" — they are extraordinarily hard to detect; that’s why detectors are enormous.',
      takeaway: 'To see the core today, use messengers that escape directly: neutrinos (current fusion rate) and sound waves via helioseismology (structure). Sunlight shows only the surface.'
    }
  ]
};
