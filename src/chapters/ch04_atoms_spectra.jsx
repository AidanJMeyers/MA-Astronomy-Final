import React from 'react';
import { Callout, Table, Eq, Worked, Figure, ExamTip, Mnemonic, AnchorImage } from '../components/Visual.jsx';

// ---------------------------------------------------------------------------
// Chapter 4 — Atomic Physics and Spectra (Comins & Kaufmann, Discovering the Universe 11e)
// ---------------------------------------------------------------------------

const IMG = 'ch04_atoms_spectra/';
const AX = '#334155';
const MUTED = '#64748b';
const KEY = '#e11d48';

/** Planck blackbody curves for three temperatures with Wien peaks marked. */
function BlackbodyCurves({ maxWidth = 460 }) {
  const W = 460, H = 285, x0 = 52, x1 = 440, y0 = 232, y1 = 26;
  const lmax = 2000;
  const X = (l) => x0 + (l / lmax) * (x1 - x0);
  const planck = (l, T) => 1 / (Math.pow(l, 5) * (Math.exp(1.4388e7 / (l * T)) - 1));
  const temps = [
    { T: 7500, c: '#2563eb' },
    { T: 6000, c: '#ca8a04' },
    { T: 4500, c: '#dc2626' }
  ];
  const norm = planck(2.898e6 / 7500, 7500);
  const Y = (v) => y0 - (v / norm) * (y0 - y1);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth }} role="img" aria-label="Blackbody curves for 7500 K, 6000 K and 4500 K showing hotter curves higher with peaks at shorter wavelengths">
      <defs>
        <linearGradient id="bb4-vis" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#7c3aed" />
          <stop offset="0.3" stopColor="#3b82f6" />
          <stop offset="0.5" stopColor="#22c55e" />
          <stop offset="0.65" stopColor="#facc15" />
          <stop offset="0.8" stopColor="#f59e0b" />
          <stop offset="1" stopColor="#ef4444" />
        </linearGradient>
      </defs>
      <rect x={X(400)} y={y1} width={X(700) - X(400)} height={y0 - y1} fill="url(#bb4-vis)" opacity="0.18" />
      <text x={(X(400) + X(700)) / 2} y={y1 + 12} fontSize="10" textAnchor="middle" fill={MUTED}>visible</text>
      <line x1={x0} y1={y0} x2={x1} y2={y0} stroke={AX} strokeWidth="1.5" />
      <line x1={x0} y1={y0} x2={x0} y2={y1} stroke={AX} strokeWidth="1.5" />
      {[0, 500, 1000, 1500, 2000].map((l) => (
        <g key={'t' + l}>
          <line x1={X(l)} x2={X(l)} y1={y0} y2={y0 + 4} stroke={AX} />
          <text x={X(l)} y={y0 + 16} fontSize="10" textAnchor="middle" fill={AX}>{l}</text>
        </g>
      ))}
      <text x={(x0 + x1) / 2} y={y0 + 34} fontSize="11.5" textAnchor="middle" fill={AX}>wavelength (nm) →</text>
      <text x={18} y={(y0 + y1) / 2} fontSize="11.5" textAnchor="middle" fill={AX} transform={`rotate(-90 18 ${(y0 + y1) / 2})`}>intensity →</text>
      {temps.map(({ T, c }, i) => {
        const pts = [];
        for (let l = 60; l <= lmax; l += 10) pts.push(`${X(l).toFixed(1)},${Y(planck(l, T)).toFixed(1)}`);
        const lp = 2.898e6 / T;
        const yp = Y(planck(lp, T));
        return (
          <g key={T}>
            <polyline points={pts.join(' ')} fill="none" stroke={c} strokeWidth="2.4" />
            <line x1={X(lp)} x2={X(lp)} y1={y0} y2={yp} stroke={c} strokeDasharray="3 3" />
            <circle cx={X(lp)} cy={yp} r="3.5" fill={c} />
            <line x1={262} x2={282} y1={58 + i * 20} y2={58 + i * 20} stroke={c} strokeWidth="3" />
            <text x={288} y={62 + i * 20} fontSize="11" fontWeight="700" fill={c}>{`${T} K · peak ${Math.round(lp)} nm`}</text>
          </g>
        );
      })}
    </svg>
  );
}

/** Continuous, absorption and emission spectra as strips (hydrogen Balmer lines). */
function SpectrumStrips({ maxWidth = 460 }) {
  const W = 460, H = 250, sx = 30, sw = 400;
  const X = (l) => sx + ((l - 400) / 300) * sw;
  const lines = [
    { l: 410.2, c: '#8b5cf6' },
    { l: 434.0, c: '#6366f1' },
    { l: 486.1, c: '#06b6d4' },
    { l: 656.3, c: '#ef4444' }
  ];
  const rows = [
    { y: 30, title: '1 · Continuous: hot, dense source (solid, liquid, dense gas)', kind: 'cont' },
    { y: 100, title: '3 · Absorption: continuous light passing through cooler gas', kind: 'abs' },
    { y: 170, title: '2 · Emission: hot, thin gas against a dark background', kind: 'emi' }
  ];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth }} role="img" aria-label="Continuous spectrum, absorption line spectrum and emission line spectrum of hydrogen, with lines at the same wavelengths">
      <defs>
        <linearGradient id="ks4-rain" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#7c3aed" />
          <stop offset="0.2" stopColor="#3b82f6" />
          <stop offset="0.38" stopColor="#06b6d4" />
          <stop offset="0.5" stopColor="#22c55e" />
          <stop offset="0.65" stopColor="#facc15" />
          <stop offset="0.8" stopColor="#f59e0b" />
          <stop offset="1" stopColor="#ef4444" />
        </linearGradient>
      </defs>
      {rows.map((r) => (
        <g key={r.kind}>
          <text x={sx} y={r.y - 6} fontSize="11" fontWeight="700" fill={AX}>{r.title}</text>
          <rect x={sx} y={r.y} width={sw} height={30} fill={r.kind === 'emi' ? '#0f172a' : 'url(#ks4-rain)'} />
          {r.kind === 'abs' && lines.map((ln) => <rect key={ln.l} x={X(ln.l) - 1.5} y={r.y} width={3} height={30} fill="#0f172a" />)}
          {r.kind === 'emi' && lines.map((ln) => <rect key={ln.l} x={X(ln.l) - 1.5} y={r.y} width={3} height={30} fill={ln.c} />)}
        </g>
      ))}
      {[400, 500, 600, 700].map((l) => (
        <text key={l} x={X(l)} y={222} fontSize="10" textAnchor="middle" fill={MUTED}>{l} nm</text>
      ))}
      <text x={W / 2} y={242} fontSize="10.5" textAnchor="middle" fill={KEY}>Same gas → dark lines and bright lines at the SAME wavelengths (H: 410, 434, 486, 656 nm)</text>
    </svg>
  );
}

/** Hydrogen energy levels (energy measured up from the ground state, as in Fig 4-11). */
function HydrogenLevels({ maxWidth = 460 }) {
  const W = 460, H = 300, yb = 255, yt = 40;
  const E = { 1: 0, 2: 10.2, 3: 12.09, 4: 12.75, 5: 13.06, inf: 13.6 };
  const Y = (e) => yb - (e / 13.6) * (yb - yt);
  const arrow = (x, from, to, color, key) => (
    <line key={key} x1={x} y1={Y(E[from])} x2={x} y2={Y(E[to]) + (E[to] < E[from] ? -5 : 5)} stroke={color} strokeWidth="2" markerEnd="url(#hl4-arr)" />
  );
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth }} role="img" aria-label="Hydrogen energy level diagram with Lyman, Balmer and Paschen series">
      <defs>
        <marker id="hl4-arr" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 z" fill={AX} />
        </marker>
      </defs>
      {[['1', 'n = 1 (ground state)', '0 eV'], ['2', 'n = 2', '10.2 eV'], ['3', 'n = 3', '12.1 eV'], ['4', 'n = 4', '12.8 eV'], ['5', '', ''], ['inf', 'n = ∞ (ionized)', '13.6 eV']].map(([k, lab, en]) => (
        <g key={k}>
          <line x1={112} x2={400} y1={Y(E[k])} y2={Y(E[k])} stroke={k === 'inf' ? MUTED : '#0284c7'} strokeDasharray={k === 'inf' ? '4 3' : '0'} />
          {lab && <text x={108} y={Y(E[k]) + 3} fontSize="9.5" textAnchor="end" fill={AX}>{lab}</text>}
          {en && <text x={404} y={Y(E[k]) + 3} fontSize="9.5" fill={MUTED}>{en}</text>}
        </g>
      ))}
      {arrow(140, 2, 1, '#65a30d', 'l2')}
      {arrow(155, 3, 1, '#65a30d', 'l3')}
      {arrow(170, 4, 1, '#65a30d', 'l4')}
      {arrow(240, 3, 2, '#ef4444', 'b3')}
      {arrow(258, 4, 2, '#06b6d4', 'b4')}
      {arrow(276, 5, 2, '#6366f1', 'b5')}
      {arrow(350, 4, 3, '#b91c1c', 'p4')}
      {arrow(365, 5, 3, '#b91c1c', 'p5')}
      <text x={155} y={yb + 16} fontSize="10.5" fontWeight="700" textAnchor="middle" fill="#65a30d">Lyman → n = 1</text>
      <text x={155} y={yb + 29} fontSize="10" textAnchor="middle" fill="#65a30d">ultraviolet</text>
      <text x={290} y={Y(E[2]) + 16} fontSize="10.5" fontWeight="700" textAnchor="middle" fill={AX}>Balmer → n = 2</text>
      <text x={290} y={Y(E[2]) + 29} fontSize="10" textAnchor="middle" fill={AX}>visible (Hα 3→2 = 656.3 nm red)</text>
      <text x={372} y={Y(E[3]) + 18} fontSize="10.5" fontWeight="700" textAnchor="middle" fill="#b91c1c">Paschen → n = 3 (IR)</text>
      <text x={W / 2} y={22} fontSize="10.5" textAnchor="middle" fill={MUTED}>Down arrows = emission; the same jumps upward = absorption. Bigger jump → shorter λ.</text>
    </svg>
  );
}

/** Doppler effect: wave crests from a source moving left. */
function DopplerWaves({ maxWidth = 460 }) {
  const W = 460, H = 290, cy = 140;
  const crests = [{ x: 240, r: 120 }, { x: 228, r: 90 }, { x: 216, r: 60 }, { x: 204, r: 30 }];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth }} role="img" aria-label="Doppler effect: waves bunched in front of a moving source and stretched behind it">
      <defs>
        <marker id="dw4-arr" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill={AX} />
        </marker>
      </defs>
      {crests.map((c, i) => (
        <circle key={i} cx={c.x} cy={cy} r={c.r} fill="none" stroke="#64748b" strokeWidth="1.5" />
      ))}
      <circle cx={198} cy={cy} r={6} fill={AX} />
      <line x1={196} y1={cy + 18} x2={160} y2={cy + 18} stroke={AX} strokeWidth="2" markerEnd="url(#dw4-arr)" />
      <text x={200} y={cy + 34} fontSize="10" textAnchor="middle" fill={AX}>source moving ←</text>
      <circle cx={40} cy={cy} r={8} fill="#2563eb" />
      <text x={40} y={cy - 18} fontSize="11" fontWeight="700" textAnchor="middle" fill="#2563eb">approaching</text>
      <text x={40} y={cy + 26} fontSize="10" textAnchor="middle" fill="#2563eb">crests bunched</text>
      <text x={40} y={cy + 40} fontSize="11" fontWeight="700" textAnchor="middle" fill="#2563eb">BLUESHIFT</text>
      <circle cx={420} cy={cy} r={8} fill="#dc2626" />
      <text x={420} y={cy - 18} fontSize="11" fontWeight="700" textAnchor="middle" fill="#dc2626">receding</text>
      <text x={420} y={cy + 26} fontSize="10" textAnchor="middle" fill="#dc2626">crests stretched</text>
      <text x={420} y={cy + 40} fontSize="11" fontWeight="700" textAnchor="middle" fill="#dc2626">REDSHIFT</text>
      <text x={W / 2} y={H - 8} fontSize="10.5" textAnchor="middle" fill={MUTED}>Δλ / λ₀ = v / c · only motion along the line of sight (radial) shifts the lines</text>
    </svg>
  );
}

export default {
  id: 4,
  label: 'Ch 4',
  longLabel: 'Chapter 4',
  title: 'Atomic Physics and Spectra',
  subtitle: 'Blackbodies & temperature · Wien’s and Stefan–Boltzmann laws · why the sky is blue · spectroscopy & Kirchhoff’s laws · atoms, isotopes, radioactivity & the four forces · energy levels & hydrogen lines · Doppler shift & proper motion',
  objective:
    'Chapter 4 shows how astronomers read light. A star’s continuous (blackbody) spectrum gives its temperature (Wien’s law) and energy output (Stefan–Boltzmann). Its spectral lines, explained by electrons jumping between allowed orbits, reveal its composition (Kirchhoff’s laws), and the Doppler shift of those lines gives its motion toward or away from us. Expect final-exam questions on blackbodies, hotter = bluer, T⁴, the three kinds of spectra, atomic structure, the four forces, ionization, sky color, and redshift vs blueshift.',
  blocks: [
    // -----------------------------------------------------------------------
    {
      id: 'blackbody-temperature',
      title: 'Blackbody Radiation & Temperature',
      subtitle: 'Why hot things glow, what a blackbody is, and the Kelvin scale',
      images: [
        { src: IMG + 'ch04_s003_1.jpg', alt: 'An iron bar heated by a torch glowing red, then orange, then yellow-white, with matching photos of red, orange and yellow stars below', caption: 'Slide 3 — Fig 4-1: as iron heats up it gets brighter and its color shifts from red to orange to yellow-white; stars of the same temperatures have the same colors.' },
        { src: IMG + 'ch04_s006_1.jpg', alt: 'Three blackbody curves of intensity versus wavelength; the hottest curve is highest and peaks at the shortest wavelength', caption: 'Slide 6 — Fig 4-2: blackbody curves. A hotter body is brighter at every wavelength and peaks at a shorter wavelength.' }
      ],
      content: (
        <>
          <p>
            We can’t visit the stars, so <strong>almost everything we know about distant objects comes from the electromagnetic radiation
            they send us</strong>. Chapter 4 is about reading that light. The first lesson: <strong>everything warmer than absolute zero
            glows</strong>. Atoms and their charged particles are always jiggling, and jiggling charges emit electromagnetic radiation. The
            hotter the object, the faster the jiggling, the more radiation it gives off, and the more energetic its photons.
          </p>
          <p>
            Watch an iron bar in a torch flame (Fig 4-1). At first it glows a dull <strong>red</strong>. As it heats up it becomes{' '}
            <strong>orange</strong>, then <strong>yellow-white</strong>, and an object hot enough would turn <strong>blue-white</strong>.
            Two things change together: the bar gets <strong>brighter</strong> (more radiation at every wavelength), and its color shifts
            because the wavelength it emits most intensely gets <strong>shorter</strong>. Stars follow the same rule: red stars are cool,
            yellow-white stars like the Sun are medium, and blue-white stars are hot.
          </p>
          <p>
            <strong>Blackbodies.</strong> Physicists describe this glow with an idealized object called a <strong>blackbody</strong>: an
            object that <strong>absorbs all the electromagnetic radiation that strikes it</strong> and reflects none. “Black” describes what
            it does with incoming light, not how it looks. A hot blackbody glows brilliantly, and the Sun is a good approximation of one.
            The key property is that the spectrum a blackbody emits depends <strong>only on its temperature</strong>, not on its size or
            composition. Stars, molten rock and iron bars are all close approximations.
          </p>
          <p>
            A graph of a blackbody’s intensity versus wavelength is a <strong>blackbody curve</strong> (the exact shape is given by{' '}
            <strong>Planck’s law</strong>). It is a smooth hump with one peak. Compare curves for different temperatures (Fig 4-2): a hotter
            body’s curve is <strong>higher at every wavelength</strong>, and its <strong>peak sits at a shorter wavelength</strong>. Because
            the shape is set by temperature alone, the <em>ratio</em> of the intensities at any two wavelengths, which is what our eyes read
            as color, tells you the temperature.
          </p>
          <Figure caption="Blackbody curves computed from Planck’s law. The hotter curve is higher everywhere and peaks farther left (shorter λ).">
            <BlackbodyCurves maxWidth={460} />
          </Figure>
          <p>
            <strong>Temperature scales.</strong> Astronomers use the <strong>Kelvin scale</strong>, which starts at{' '}
            <strong>absolute zero (0 K = −273°C = −460°F)</strong>, the temperature at which particles have the least possible motion and an
            object would emit <strong>no radiation at all</strong>. A kelvin is the same size as a Celsius degree, so converting just means
            shifting by 273. (Kelvin temperatures are written without a degree sign.)
          </p>
          <Eq label="temperature conversions" note="K = kelvins, °C = Celsius, °F = Fahrenheit">K = °C + 273 &nbsp;&nbsp;|&nbsp;&nbsp; °C = (5/9)(°F − 32)</Eq>
          <Table
            headers={['Benchmark', 'Kelvin', 'Celsius', 'Fahrenheit']}
            rows={[
              ['Absolute zero (no radiation)', '0 K', '−273°C', '−460°F'],
              ['Outer space (cosmic background)', '≈ 3 K', '≈ −270°C', '≈ −454°F'],
              ['Water freezes', '273 K', '0°C', '32°F'],
              ['Human body', '310 K', '37°C', '98.6°F'],
              ['Water boils', '373 K', '100°C', '212°F'],
              ['Sun’s surface', '5800 K', '≈ 5500°C', '≈ 10,000°F']
            ]}
          />
          <Worked
            title="Worked example — converting and comparing temperatures (Quiz 4 #5, #6)"
            steps={[
              'A cool star at 3100°C: K = 3100 + 273 = 3373 K.',
              'Which is hottest: 100 K, 100°C or 100°F? Convert all to kelvins.',
              '100 K stays 100 K (−173°C, colder than Antarctica).',
              '100°C = 373 K. 100°F = (5/9)(100 − 32) = 37.8°C = 311 K.'
            ]}
            answer="3100°C = 3373 K · 100°C (373 K) is the hottest"
          />
          <Callout kind="warn" title="A blackbody isn’t black and isn’t a mirror">
            Test-bank distractors say a blackbody “reflects all radiation,” “always looks black,” or “emits the same spectrum at any
            temperature.” All three are wrong. A blackbody <strong>absorbs</strong> everything, <strong>glows</strong> when hot, and its
            spectrum <strong>changes with temperature</strong>. And only an object at 0 K would emit nothing. Space (≈ 3 K) and ice
            (273 K) both still radiate.
          </Callout>
          <Mnemonic title="Kelvin" means="K = °C + 273; 0 K = absolute zero, where nothing moves and nothing radiates.">
            Absolute zero is the ultimate limp: 0 K, no motion, no glow, nothing. Every degree above that and things start getting warmed
            up and radiating. To go from Celsius to Kelvin, add 273, and Kelvin is always the bigger number.
          </Mnemonic>
          <ExamTip>
            Quiz 4 #1 (our info comes from EM radiation), #2 (heated metal goes red → orange → white → blue), #3 (a blackbody absorbs all
            radiation), #4 (intensity ratios depend only on temperature), #5–#6 (Kelvin conversions) and #9 (only 0 K emits nothing) all
            come from this block.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'wien-stefan-boltzmann',
      title: 'Wien’s Law, the Stefan–Boltzmann Law & Luminosity',
      subtitle: 'Hotter = bluer, T⁴, energy flux vs luminosity',
      images: [
        { src: IMG + 'ch04_s007_1.jpg', alt: 'Graph comparing the measured intensity of sunlight from space with a 5800 K blackbody curve; the two nearly match, peaking around 500 nm', caption: 'Slide 7 — Fig 4-3: the Sun (measured from space) closely matches a 5800 K blackbody, peaking near 500 nm.' }
      ],
      content: (
        <>
          <p>
            Two laws turn the blackbody curve into numbers. <strong>Wien’s law</strong> says where the curve peaks.{' '}
            <strong>The Stefan–Boltzmann law</strong> says how much energy comes out in total.
          </p>
          <p>
            <strong>Wien’s law: the peak wavelength is inversely proportional to temperature.</strong> Double the temperature and the
            peak wavelength halves. Hotter means a shorter peak, which means bluer.
          </p>
          <Eq label="Wien’s law" note="λmax in meters, T in kelvins. Handy version: λmax (nm) = 2.9 × 10⁶ ÷ T">λmax = (2.9 × 10⁻³ m·K) ÷ T</Eq>
          <Worked
            title="Worked examples — Wien’s law"
            steps={[
              'The Sun, T = 5800 K: λmax = 2.9 × 10⁻³ ÷ 5800 = 5.0 × 10⁻⁷ m = 500 nm (blue-green, the middle of the visible band).',
              'A hot blue star, T = 29,000 K: λmax = 2.9 × 10⁻³ ÷ 29,000 = 1.0 × 10⁻⁷ m = 100 nm, in the ultraviolet. It still looks blue-white to us.',
              'A cool red star, T = 3000 K: λmax ≈ 9.7 × 10⁻⁷ m ≈ 970 nm, in the near-infrared. Its visible light is mostly red.',
              'You, T ≈ 310 K: λmax ≈ 9.4 × 10⁻⁶ m ≈ 9400 nm, infrared. That’s why thermal cameras see people in the dark.',
              'Reverse it: a star peaking at 400 nm has T = 2.9 × 10⁶ ÷ 400 ≈ 7250 K.'
            ]}
            answer="Shorter peak λ ⇔ hotter. 5× hotter → 5× shorter peak."
          />
          <p>
            Why are there no green stars? A star whose curve peaks in the green also pours out plenty of red and blue light on either side of
            the peak, and the mix looks white. That’s why the Sun, which peaks near 500 nm, looks white from space.
          </p>
          <p>
            <strong>Stefan–Boltzmann law: energy output rises as the fourth power of temperature.</strong> The{' '}
            <strong>energy flux (F)</strong> is the energy emitted each second from each square meter of an object’s surface:
          </p>
          <Eq label="Stefan–Boltzmann law" note="σ = 5.67 × 10⁻⁸ W/(m²·K⁴); T in kelvins">F = σT⁴</Eq>
          <p>
            The fourth power is brutal. Twice the temperature gives 2⁴ = <strong>16 times</strong> the energy per square meter, and three
            times the temperature gives 81 times. A hotter blackbody emits more radiation at <em>every</em> wavelength than a cooler one.
          </p>
          <p>
            <strong>Luminosity (L)</strong> is the <em>total</em> energy an entire object emits each second. For a sphere it is the flux
            times the surface area, 4πR². So there are two ways to be luminous: be <strong>hot</strong> or be <strong>big</strong>.
          </p>
          <Eq label="luminosity of a sphere" note="R = radius">L = F × 4πR² = 4πR²σT⁴</Eq>
          <Worked
            title="Worked examples — Stefan–Boltzmann ratios (no σ needed)"
            steps={[
              'Same size, temperature doubled: L ratio = 2⁴ = 16.',
              'Same temperature, radius tripled: L ratio = 3² = 9 (only the area changes).',
              'A star with half the Sun’s temperature but 4 times its radius: L ratio = 4² × (½)⁴ = 16 × 1/16 = 1. It is exactly as luminous as the Sun, but it’s a cool red giant.'
            ]}
            answer="L ∝ R² T⁴. Work in ratios, so the constants cancel."
          />
          <Callout kind="warn" title="Flux vs luminosity (Quiz 4 #8)">
            <strong>Flux</strong> = energy per second per square meter (σT⁴), which depends only on temperature.{' '}
            <strong>Luminosity</strong> = energy per second from the whole object (flux × area). Both include all wavelengths, not just
            visible light. Don’t swap them.
          </Callout>
          <Table
            headers={['Band (Table 4-1)', 'Wavelength (nm)', 'Photon energy (eV)', 'Blackbody that peaks here (K)']}
            rows={[
              ['Radio', '> 10⁷', '< 10⁻⁴', '< 0.03'],
              ['Microwave', '10⁷ to 4 × 10⁵', '10⁻⁴ to 3 × 10⁻³', '0.03 to 30'],
              ['Infrared', '4 × 10⁵ to 7 × 10²', '3 × 10⁻³ to 2', '30 to 4100'],
              ['Visible', '7 × 10² to 4 × 10²', '2 to 3', '4100 to 7300'],
              ['Ultraviolet', '4 × 10² to 10¹', '3 to 10³', '7300 to 3 × 10⁶'],
              ['X-ray', '10¹ to 10⁻²', '10³ to 10⁵', '3 × 10⁶ to 3 × 10⁸'],
              ['Gamma ray', '< 10⁻²', '> 10⁵', '> 3 × 10⁸']
            ]}
          />
          <p className="text-sm text-slate-600">
            Read the table as three rules: cool objects emit mainly long-wavelength, low-energy photons; hot objects emit mainly
            short-wavelength, high-energy photons; and hotter objects emit more photons at <em>all</em> wavelengths. (Band boundaries are
            fuzzy. This table and Fig 3-6 draw the microwave/radio line in slightly different places.)
          </p>
          <Mnemonic title="Wien’s law: the hotter the wiener, the shorter the wave" means="λmax = 2.9 × 10⁻³ m·K ÷ T: hotter → shorter peak wavelength → bluer.">
            Wien’s law: the hotter the wiener, the shorter (and bluer) it peaks. Cool stars are red and limp, peaking at long wavelengths.
            Blazing-hot stars peak short and blue. Peak wavelength × temperature is always the same 2.9 × 10⁻³.
          </Mnemonic>
          <Mnemonic title="Stefan–Boltzmann: the four-play law" means="F = σT⁴: double T → 16× the energy per m²; L = 4πR²σT⁴ (big or hot = bright).">
            Stefan–Boltzmann is all about four-play: F = σT⁴. Turn up the heat 2× and the output goes up 16×. And for luminosity, size
            matters too: multiply by the whole surface area (4πR²). Big and hot is the brightest combo.
          </Mnemonic>
          <ExamTip>
            Quiz 4 #7 described the peak shifting to shorter wavelengths as temperature rises (Wien’s law, not “Stephan’s”), and #8 asked
            luminosity vs flux. The test bank also asks you to pick the hottest star from its peak wavelength (shortest peak wins) and what
            happens to energy output when temperature doubles (×16).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'sky-color',
      title: 'Why the Sky Is Blue and Sunsets Are Red',
      subtitle: 'Scattering of short wavelengths by air molecules',
      images: [
        { src: IMG + 'ch04_s009_1.jpg', alt: 'The Sun seen through the atmosphere at midday, looking slightly yellowish against a blue sky', caption: 'Slide 9 (top): the Sun seen through the atmosphere.' },
        { src: IMG + 'ch04_s009_2.jpg', alt: 'A deep orange-red Sun near the horizon at sunset', caption: 'Slide 9 (middle): the Sun at sunrise or sunset.' },
        { src: IMG + 'ch04_s009_3.jpg', alt: 'The Sun photographed from space, appearing white against a black sky', caption: 'Slide 9 (bottom): the Sun seen from space, white on a black sky.' }
      ],
      content: (
        <>
          <p>
            Fig 4-3’s caption gives the key fact: <strong>Earth’s atmosphere scatters shorter-wavelength photons more than
            longer-wavelength ones</strong>. When sunlight hits air molecules (mostly N₂ and O₂), blue and violet light get bounced off in
            random directions far more often than red light. (This is called Rayleigh scattering.) Every sky-color question follows from
            that one fact.
          </p>
          <Table
            headers={['What you see', 'Why (scattering)']}
            rows={[
              [<strong key="b">Blue daytime sky</strong>, 'Blue light from the Sun is scattered all over the sky, so it reaches your eyes from every direction, not just from the Sun’s disk.'],
              [<strong key="y">Sun looks slightly yellow at midday</strong>, 'A little blue has been scattered out of the direct beam, so the light that comes straight from the Sun is tilted toward yellow.'],
              [<strong key="r">Red/orange Sun at sunrise and sunset</strong>, 'Near the horizon, sunlight passes through far more air. Most of the blue and green is scattered out of the direct beam, leaving mainly orange and red.'],
              [<strong key="w">White Sun, black sky from space or the Moon</strong>, 'No air means nothing scatters the light. You see the Sun’s true (white) color, and the sky between the stars is black.']
            ]}
          />
          <p>
            Why isn’t the sky <em>violet</em>, since violet scatters even more than blue? The Sun emits less violet than blue, some violet
            is absorbed high in the atmosphere, and our eyes are less sensitive to violet. Scattering also explains why Fig 4-3’s solar
            measurements were made from space: seen from the ground, scattering lowers the intensity of sunlight and shifts its apparent
            peak toward longer wavelengths.
          </p>
          <Callout kind="warn" title="It’s scattering, not absorption, and definitely not Doppler">
            The test bank offers “air absorbs red light,” “air absorbs blue light,” “air scatters red light more,” “the setting Sun is
            moving away (Doppler),” and “red is the Sun’s true color.” All wrong. Air <strong>scatters</strong> (redirects) short
            wavelengths more. The scattered blue makes the sky; the leftover red makes the sunset. The Sun’s true color is white (peak
            ≈ 500 nm).
          </Callout>
          <Mnemonic title="Blue gets passed around, red goes home with you" means="Air scatters short (blue) wavelengths far more than long (red) ones: blue sky by day, red Sun at sunset, black sky with no air.">
            Blue light is the party animal that gets passed around by every air molecule in the sky, so the whole sky is blue. At sunset
            the light has to push through so much air that all the blue has been taken, and only the red is left to come home with you.
            No air on the Moon means no party, so the sky is black.
          </Mnemonic>
          <ExamTip>
            Quiz 4 #10 (setting Sun is red because short wavelengths are scattered out, leaving red) and #11 (sky is blue because blue is
            scattered toward us from all directions) are classic test-bank items, and other students’ answer keys disagree on them. Trust
            the physics: scattering, short wavelengths most. Variants: the Moon’s black sky, and why the Sun looks white from space.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'spectroscopy',
      title: 'Spectroscopy: Light’s Fingerprints',
      subtitle: 'The solar spectrum, Kirchhoff & Bunsen’s spectroscope, iron in the Sun, diffraction gratings',
      images: [
        { src: IMG + 'ch04_s010_1.jpg', alt: 'The Sun’s spectrum sliced into many horizontal strips stacked on top of each other, crossed by thousands of dark absorption lines', caption: 'Slide 10 — Fig 4-4: the solar spectrum, sliced and stacked. Thousands of dark absorption lines cross the colors.' },
        { src: IMG + 'ch04_s011_1.jpg', alt: 'Diagram of an early spectroscope: light from a flame passes through a slit, lenses and a prism to spread into bright spectral lines', caption: 'Slide 11 — Fig 4-5: Kirchhoff and Bunsen’s spectroscope (1850s). Each heated element gives its own pattern of bright lines.' },
        { src: IMG + 'ch04_s012_1.jpg', alt: 'A section of the solar spectrum from 425 to 430 nm with dark lines, above the emission spectrum of vaporized iron whose bright lines line up with some of the dark solar lines', caption: 'Slide 12 — Fig 4-6: iron’s bright lab lines (bottom) match dark lines in the Sun’s spectrum (top), so the Sun’s atmosphere contains iron.' }
      ],
      content: (
        <>
          <p>
            Spread starlight into its colors and you get far more than a rainbow. The Sun’s spectrum (Fig 4-4) is crossed by{' '}
            <strong>thousands of dark lines</strong>. From spectra like this, astronomers learn a star’s <strong>surface temperature,
            chemical composition, mass, diameter, rotation rate, and motion toward or away from us</strong>. The study of spectra is{' '}
            <strong>spectroscopy</strong> (also called spectral analysis).
          </p>
          <p>
            <strong>Fingerprints of the elements.</strong> In the 1850s Gustav Kirchhoff and Robert Bunsen (of Bunsen-burner fame) heated
            chemicals in a flame and looked at the light with a <strong>spectroscope</strong>: a slit, lenses and a prism. A vaporized
            substance didn’t give a rainbow. It gave a handful of <strong>bright spectral lines</strong> at specific wavelengths. Sodium
            always gave the same yellow pair, and every other element gave its own pattern. Like human fingerprints,{' '}
            <strong>each chemical element and each molecule produces its own characteristic pattern of spectral lines</strong>. No two are
            alike.
          </p>
          <p>
            That makes chemistry at a distance possible. In Fig 4-6, the bright lines of vaporized iron measured in a lab line up exactly
            with some of the dark lines in the Sun’s spectrum, which proves the Sun’s atmosphere contains iron (a very small amount). Helium
            was found this way in the Sun’s spectrum in 1868, before it was ever found on Earth; its name comes from <em>helios</em>, the
            Greek for Sun. This is how the <strong>chemical makeup of a star’s surface</strong> is determined: by spectroscopy, not by
            probes or theory.
          </p>
          <AnchorImage src={IMG + 'ch04_s013_1.jpg'} alt="Diagram of a grating spectrograph: light enters, reflects off a diffraction grating that sends each color in a different direction, and the spectrum is recorded" caption="Slide 13 — Fig 4-7a: a grating spectrograph. A diffraction grating sends each color in a different direction." />
          <p>
            <strong>Spectroscopes and spectrographs.</strong> A spectroscope lets you <em>look</em> at a spectrum; a{' '}
            <strong>spectrograph</strong> <em>records</em> it, today with a CCD. Modern instruments separate colors with a{' '}
            <strong>diffraction grating</strong> instead of a prism. A grating is a surface with a huge number of closely spaced parallel
            lines, and light bouncing off those lines is sent off in a different direction for each wavelength. Nature and everyday objects
            make gratings too: the parallel rods of the protein melanin in a peacock feather, and the closely spaced tracks of a CD or DVD,
            which is why they shimmer with rainbow colors.
          </p>
          <AnchorImage src={IMG + 'ch04_s014_1.jpg'} alt="Close-up of an iridescent peacock feather" caption="Slide 14 — Fig 4-7b: a peacock feather’s melanin rods act as natural diffraction gratings." />
          <AnchorImage src={IMG + 'ch04_s015_1.jpg'} alt="A CD reflecting rainbow colors from its surface" caption="Slide 15 — Fig 4-7c: the closely spaced tracks on a CD or DVD act like a diffraction grating." />
          <Table
            headers={['From the spectrum…', '…astronomers learn']}
            rows={[
              ['Shape and peak of the continuous spectrum', 'Surface temperature (Wien’s law)'],
              ['Which lines are present, and at which wavelengths', 'Chemical composition (each element’s fingerprint)'],
              ['Shift of all lines to longer or shorter wavelengths', 'Motion toward or away from us (Doppler shift)'],
              ['Widened lines (one edge approaching, one receding)', 'Rotation rate'],
              ['Lines that periodically shift back and forth', 'Unseen companions (binary stars, planets)']
            ]}
          />
          <Mnemonic title="Every element sends its own unique dick pic" means="Each element and molecule has a unique pattern of spectral lines; identify it by matching the pattern to lab spectra.">
            Every element sends out its own unmistakable line pattern, like a uniquely identifiable dick pic. Spectroscopy is just holding
            the star’s pic up against the lab’s lineup until you get a match: “yep, that’s iron.”
          </Mnemonic>
          <ExamTip>
            Quiz 4 #12 (a heated element gives bright lines at wavelengths specific to that element), #13 (a star’s surface chemistry comes
            from spectroscopy) and #14 (spectral lines matter because each element has a characteristic line spectrum) all come from here.
            Variants: how iron was identified in the Sun, and what a diffraction grating does.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'kirchhoff',
      title: 'Kirchhoff’s Laws: Continuous, Emission & Absorption Spectra',
      subtitle: 'The three kinds of spectra and the conditions that make each one',
      images: [
        { src: IMG + 'ch04_s020_1.jpg', alt: 'Schematic: a hot glowing object gives a continuous spectrum; viewed through a cloud of cool gas it gives an absorption line spectrum; the gas cloud viewed against a dark background gives an emission line spectrum', caption: 'Slides 19–20 — Fig 4-9: the three kinds of spectra and how each is produced.' },
        { src: IMG + 'ch04_s017_1.jpg', alt: 'A hydrogen absorption spectrum recorded by a CCD and its graph of intensity versus wavelength, with the absorption lines showing as dips', caption: 'Slide 17 — Fig 4-8a,b: an absorption spectrum (light through hydrogen); lines are dips on the intensity graph.' },
        { src: IMG + 'ch04_s018_1.jpg', alt: 'A hydrogen emission spectrum of a few bright lines on black, and its graph of intensity versus wavelength with peaks at the lines', caption: 'Slide 18 — Fig 4-8c,d: hydrogen’s emission spectrum; bright lines become peaks.' }
      ],
      content: (
        <>
          <p>
            Kirchhoff summarized when you get a rainbow, bright lines or dark lines in three rules, <strong>Kirchhoff’s laws</strong>. They
            are the most-tested idea in this chapter.
          </p>
          <Table
            headers={['Law', 'Source', 'Spectrum you see', 'Astronomy example']}
            rows={[
              [<strong key="1">1 · Continuous</strong>, 'A hot solid, liquid, or dense gas', 'A complete rainbow with no lines: a continuous spectrum (continuum), i.e. a blackbody spectrum', 'A star’s dense interior; a light-bulb filament; red-hot iron'],
              [<strong key="2">2 · Emission</strong>, 'A hot, rarefied (thin, low-density) gas', 'A few bright lines on a dark background: an emission line spectrum', 'Glowing nebulae (Fig 4-14); neon signs; a flame with salt in it'],
              [<strong key="3">3 · Absorption</strong>, 'Continuous light passing through a cooler gas', 'A rainbow crossed by dark lines: an absorption line spectrum', 'Almost every star, whose cooler outer atmosphere absorbs light from the hotter layers below']
            ]}
          />
          <Figure caption="Kirchhoff’s three kinds of spectrum for hydrogen. The dark absorption lines and the bright emission lines fall at exactly the same wavelengths.">
            <SpectrumStrips maxWidth={460} />
          </Figure>
          <p>
            <strong>Why the same wavelengths?</strong> A gas absorbs exactly the wavelengths it can emit, because both come from electrons
            jumping between the same pairs of energy levels (next blocks). Fig 4-9 shows this. Look at a hot source through a cloud of cool
            gas and you see dark lines. Look at the same cloud from the side, against black space, and you see bright lines at the same
            positions: the cloud re-emits the light it absorbed, in all directions. On an intensity graph made from a CCD spectrum (Fig
            4-8), absorption lines are <strong>dips</strong> and emission lines are <strong>peaks</strong>.
          </p>
          <p>
            <strong>What each spectrum tells you.</strong> A continuous spectrum gives <em>temperature only</em>: its shape follows Wien’s
            law and doesn’t depend on composition. Lines, bright or dark, give <em>composition</em>. That is why star spectra are so
            useful: the continuum reveals temperature, and the absorption lines reveal what the star’s atmosphere is made of.
          </p>
          <Callout kind="warn" title="Classic mix-ups">
            “Thin hot gas gives a continuous spectrum whose shape depends on temperature” is wrong; that’s law 1 for <em>dense</em>{' '}
            objects. A thin hot gas gives <strong>bright lines</strong> (Quiz 4 #15). Emission lines aren’t limited to visible light and
            aren’t a single wavelength: every element has many lines across the spectrum. And dark lines mean cool gas{' '}
            <em>in front of</em> a hotter source, not “gaps” in the source.
          </Callout>
          <Mnemonic title="Kirchhoff’s three laws" means="Hot & dense → continuous; hot & thin gas → bright emission lines; cool gas in front of a hot source → dark absorption lines.">
            <strong>Continuous:</strong> a hot, dense body gives you the whole rainbow, the full experience.{' '}
            <strong>Emission:</strong> a thin hot gas in a dark room only flashes its bright bits.{' '}
            <strong>Absorption:</strong> cool gas standing in front of the hot body cockblocks specific colors, leaving dark lines exactly
            where it would have flashed.
          </Mnemonic>
          <ExamTip>
            Quiz 4 #15 asked what a thin, hot gas (like a neon sign) emits: specific wavelengths in a pattern set by the element. Expect
            “what kind of spectrum does X produce?” for a light bulb (continuous), a nebula (emission) and a star (absorption), plus “why
            are there dark lines in the Sun’s spectrum?”
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'atoms-forces',
      title: 'Atoms, Isotopes, Radioactivity & the Four Forces',
      subtitle: 'Rutherford’s nucleus, atomic number, isotopes, ions, half-lives, strong/EM/weak/gravity',
      images: [
        { src: IMG + 'ch04_s023_1.jpg', alt: 'Rutherford scattering: alpha particles fired at thin metal foil; most pass through with small deflections, a few bounce back off tiny dense nuclei', caption: 'Slide 23 — Fig 4-10: Rutherford scattering. A few alpha particles bounce back, revealing tiny, dense nuclei.' },
        { src: IMG + 'ch04_s025_1.jpg', alt: 'Graph of uranium decaying into lead over time: 1 kg of uranium halves every 4.5 billion years, leaving 0.125 kg after 13.5 billion years', caption: 'Slide 25: uranium decaying into lead. 1 kg → 0.5 → 0.25 → 0.125 kg after 13.5 billion years (three half-lives).' }
      ],
      content: (
        <>
          <p>
            To understand spectral lines we need to know what atoms are. An <strong>atom</strong> is the smallest particle of a chemical{' '}
            <strong>element</strong> that still has the properties of that element. At its center is a tiny, dense{' '}
            <strong>nucleus</strong> made of positively charged <strong>protons</strong> and uncharged <strong>neutrons</strong>. Around it
            orbit negatively charged <strong>electrons</strong>, which are much lighter. Atoms bonded together form{' '}
            <strong>molecules</strong> (H₂O, CO₂).
          </p>
          <p>
            <strong>How we know the nucleus is tiny.</strong> In Ernest Rutherford’s experiment (1910s), alpha particles (helium nuclei)
            were fired at a thin metal foil. Most passed through with only slight deflections, but a few bounced almost straight back. The
            only explanation was that each atom’s positive charge and nearly all its mass are packed into a very small, dense{' '}
            <strong>nucleus</strong>, and that the rest of the atom is mostly empty space. This overturned the older idea that atomic matter
            is spread evenly throughout the atom.
          </p>
          <Table
            headers={['Term', 'Meaning', 'Example']}
            rows={[
              ['Atomic number', 'Number of protons in the nucleus; it determines which element the atom is (its place in the periodic table)', 'Every carbon atom has 6 protons'],
              ['Isotope', 'A particular combination of protons and neutrons: same element (same protons), different numbers of neutrons', '¹²C (6 n), ¹³C (7 n), ¹⁴C (8 n)'],
              ['Ion', 'An atom with unequal numbers of protons and electrons, so it has a net charge', 'H⁺ (hydrogen that lost its electron)'],
              ['Ionization', 'Removing an electron from an atom', 'A photon over 13.6 eV ionizes ground-state hydrogen'],
              ['Radioactive', 'Having an unstable nucleus that spontaneously transforms into another element by emitting particles', 'Uranium → (eventually) lead']
            ]}
          />
          <p>
            <strong>Electric charge.</strong> Like charges repel (proton–proton, electron–electron) and opposite charges attract. That
            attraction holds electrons to the nucleus. A neutral atom has equal numbers of protons and electrons.
          </p>
          <p>
            <strong>Radioactivity and dating.</strong> Radioactive nuclei decay at a steady rate described by a <strong>half-life</strong>,
            the time for half of the sample to change. Uranium decays (through a chain of steps) into lead with a half-life of about 4.5
            billion years. Measuring how much parent uranium and daughter lead a rock contains tells you how many half-lives have passed,
            and so its age. Dating the oldest, unaltered meteorites this way gives the age of the solar system: <strong>4.56 billion
            years</strong>.
          </p>
          <Worked
            title="Worked example — half-lives (slide 25)"
            given="1 kg of uranium; half-life ≈ 4.5 billion years"
            steps={[
              'Number of half-lives n = elapsed time ÷ half-life = 13.5 ÷ 4.5 = 3.',
              'Each half-life halves what is left: 1 → 0.5 → 0.25 → 0.125 kg (fraction left = (½)ⁿ = ⅛).',
              'The other 0.875 kg has turned into lead. Reverse the logic to date a rock from its uranium-to-lead ratio.'
            ]}
            answer="0.125 kg of uranium remains after 13.5 billion years"
          />
          <p>
            <strong>The four fundamental forces.</strong> Every push and pull in nature comes from just four forces (Table 4-2). Friction,
            tension and contact forces are not fundamental; they are electromagnetic forces between atoms.
          </p>
          <Table
            headers={['Force (strongest → weakest)', 'Strength vs strong force', 'Range', 'What it does']}
            rows={[
              [<strong key="s">Strong nuclear</strong>, '1', 'Inside atomic nuclei', 'Holds protons and neutrons together in the nucleus, overcoming the protons’ electric repulsion'],
              [<strong key="e">Electromagnetic</strong>, '1/137', 'Throughout the universe', 'Holds electrons to nuclei; chemistry; light; friction'],
              [<strong key="w">Weak nuclear</strong>, '10⁻⁵', 'Inside atomic nuclei', 'Drives certain kinds of radioactive decay'],
              [<strong key="g">Gravitational</strong>, '6 × 10⁻³⁹', 'Throughout the universe', 'Weakest, but always attractive; dominates planets, stars, galaxies']
            ]}
          />
          <p>
            Why does the weakest force rule the cosmos? The two nuclear forces only reach across a nucleus. The electromagnetic force has
            unlimited range, but large objects contain equal amounts of positive and negative charge, so it cancels out. Gravity never
            cancels: every bit of mass attracts every other bit, so on large scales it wins.
          </p>
          <Mnemonic title="The four forces, strongest to weakest" means="Strong nuclear (1) > Electromagnetic (1/137) > Weak nuclear (10⁻⁵) > Gravity (6 × 10⁻³⁹). Strong & weak act inside nuclei; EM & gravity reach across the universe.">
            “<strong>S</strong>trong <strong>E</strong>rections <strong>W</strong>eaken <strong>G</strong>radually”: Strong, Electromagnetic,
            Weak, Gravity. The two nuclear ones only work up close (inside the nucleus). EM and gravity go long-distance, and gravity is the
            weakest but never quits.
          </Mnemonic>
          <ExamTip>
            Quiz 4 #16 (the strong nuclear force holds the nucleus together), #17 (friction is not one of the four forces), #18 (the solar
            system’s 4.56-billion-year age comes from radioactive dating of meteorites), #19 (ionization = removing an electron) and #20
            (electrons around a tiny, massive, positive nucleus) all live here. Variants: which force is weakest, what Rutherford’s
            experiment showed, isotopes vs elements, and half-life arithmetic.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'spectral-lines-origin',
      title: 'How Atoms Make Spectral Lines',
      subtitle: 'Allowed orbits, absorption & emission, hydrogen’s Balmer lines, photoionization, glowing nebulae',
      images: [
        { src: IMG + 'ch04_s027_1.jpg', alt: 'Hydrogen atom with its four lowest allowed orbits: (a) an electron absorbs a 656.3 nm photon and jumps from n = 2 to n = 3, making a dark line; (b) it drops from n = 3 to n = 2 and emits a 656.3 nm photon, making a bright line', caption: 'Slide 27 — Fig 4-12: absorbing an Hα photon (656.3 nm, red) lifts the electron from n = 2 to n = 3; dropping back emits the same photon.' },
        { src: IMG + 'ch04_s028_1.jpg', alt: 'Hydrogen energy level diagram with levels n = 1 (0 eV), 2 (10.2 eV), 3 (12.1 eV), 4 (12.8 eV) and infinity (13.6 eV), showing the Lyman series in the ultraviolet, Balmer series in the visible and ultraviolet, Paschen series in the infrared, plus absorption, emission and ionization arrows', caption: 'Slide 28 — Fig 4-11: hydrogen’s energy levels. Lyman (to n = 1, UV), Balmer (to n = 2, visible/UV), Paschen (to n = 3, IR); 13.6 eV ionizes.' },
        { src: IMG + 'ch04_s029_1.jpg', alt: 'A strip of the star Vega’s spectrum showing six dark Balmer absorption lines from H-alpha at 656.3 nm to H-zeta at 388.9 nm', caption: 'Slide 29 — Fig 4-13: six Balmer lines in Vega’s spectrum, from Hα (656.3 nm) to Hζ (388.9 nm).' }
      ],
      content: (
        <>
          <p>
            Why does each element make lines at only certain wavelengths? <strong>Quantum mechanics</strong>, the physics of very small
            particles, says that electrons in atoms can exist <strong>only in certain allowed orbits</strong>, each with a well-defined
            energy. Every element (and every ion, isotope and molecule) has its own unique set of allowed orbits. The lowest-energy orbit is
            the <strong>ground state</strong>; higher ones are <strong>excited states</strong>. A jump between orbits is a{' '}
            <strong>transition</strong>.
          </p>
          <ul className="list-disc ml-6 space-y-1 text-sm">
            <li><strong>Absorption:</strong> an electron can absorb only a photon whose energy <em>exactly</em> matches the gap up to a higher allowed orbit. Photons with other energies pass by. Removing those particular photons from a continuous spectrum leaves a dark <strong>absorption line</strong>.</li>
            <li><strong>Emission:</strong> excited electrons are unstable. They drop back to lower orbits, each time emitting a photon whose energy equals the difference between the starting and final orbits. Those photons form bright <strong>emission lines</strong>.</li>
            <li><strong>Same gap, same photon:</strong> going up and coming down between the same two orbits involves the same energy, so absorption and emission lines fall at the same wavelengths.</li>
            <li><strong>Photoionization:</strong> a photon with more than 13.6 eV hitting hydrogen in its ground state knocks the electron completely out of the atom. The atom becomes an <strong>ion</strong>.</li>
          </ul>
          <p>
            Because the pattern of allowed energies is unique to each element, so is the pattern of photon energies, and therefore of
            wavelengths. <em>That</em> is the physical reason spectral lines are fingerprints.
          </p>
          <Figure caption="Hydrogen’s energy levels (energies measured up from the ground state, as in Fig 4-11). Each arrow is one spectral line.">
            <HydrogenLevels maxWidth={460} />
          </Figure>
          <p>
            <strong>Hydrogen’s lines.</strong> The transition between n = 3 and n = 2 involves a photon of 656.3 nm, the red{' '}
            <strong>Hα</strong> line. Absorbing it lifts an electron from 2 to 3; dropping from 3 to 2 emits it. All transitions that start
            or end on <strong>n = 2</strong> form the <strong>Balmer series</strong> (Hα 656.3, Hβ 486, Hγ 434, Hδ 410 nm… down to Hζ at
            388.9 nm in Vega’s spectrum), which is hydrogen’s visible-light signature. Jumps to or from n = 1 (the <strong>Lyman
            series</strong>) have much bigger gaps, so they are ultraviolet. Jumps involving n = 3 (<strong>Paschen series</strong>) have
            smaller gaps, so they are infrared. A bigger energy jump always means a shorter wavelength.
          </p>
          <Worked
            title="Worked example — which line is bluer?"
            given="Hydrogen levels (Fig 4-11): n = 2 at 10.2 eV, n = 3 at 12.1 eV, n = 4 at 12.8 eV"
            steps={[
              'Hα (3 → 2): energy gap = 12.1 − 10.2 = 1.9 eV.',
              'Hβ (4 → 2): energy gap = 12.8 − 10.2 = 2.6 eV, a bigger gap.',
              'A bigger photon energy means a shorter wavelength (E = hc/λ), so Hβ (486 nm, blue-green) is bluer than Hα (656 nm, red).',
              'Lyman-α (2 → 1): gap = 10.2 eV, about 5× Hα’s energy, so its wavelength is about 5× shorter (122 nm, ultraviolet).'
            ]}
            answer="Bigger energy gap → shorter wavelength → bluer line"
          />
          <AnchorImage src={IMG + 'ch04_s030_1.jpg'} alt="Two glowing interstellar gas clouds: NGC 2363 glowing red from hydrogen, and NGC 604 glowing green from doubly ionized oxygen" caption="Slide 30 — Fig 4-14: emission nebulae. NGC 2363 glows red with hydrogen; NGC 604’s green is O III (doubly ionized oxygen) at 501 nm." />
          <p>
            <strong>Glowing gas clouds.</strong> Hot young stars inside interstellar clouds pour out ultraviolet light that excites and
            ionizes the gas. As electrons drop back down, the clouds glow in emission lines (Kirchhoff’s second law): the red of hydrogen’s
            Hα in NGC 2363, and the green 501-nm line of <strong>O III</strong> (oxygen missing two electrons) in NGC 604. In this notation
            the Roman numeral is one more than the number of electrons lost: O I is neutral oxygen, O II has lost one electron, and O III has
            lost two.
          </p>
          <Mnemonic title="Swallow a photon, get excited" means="Absorbing a photon of exactly the right energy lifts an electron up (excited state); dropping back down emits a photon with the same energy. Too much energy (over 13.6 eV for H) knocks it out: ionization.">
            An electron that swallows a photon gets excited and moves up, but only if the photon is exactly its size. When it comes back
            down it shoots out a photon of exactly the same energy. Get hit with way too much (over 13.6 eV for hydrogen) and the electron
            leaves the atom for good: that’s ionization.
          </Mnemonic>
          <Mnemonic title="Balmer = second base = the part you can see" means="Lyman → n = 1 (UV), Balmer → n = 2 (visible), Paschen → n = 3 (IR). Hα = 3 ↔ 2 = 656.3 nm red.">
            Lyman goes all the way down to the ground (n = 1) and it’s too intense to see (UV). Balmer only gets to second base (n = 2), and
            that’s the visible show, with Hα’s red 656.3 nm as the headliner. Paschen stalls at third (n = 3): you can only feel it
            (infrared).
          </Mnemonic>
          <ExamTip>
            Quiz 4 #19 asked what ionization is (removing an electron; it is not excitation, de-excitation or fission). Expect: what happens
            when an electron drops from n = 3 to n = 2 (emits Hα), why each element has unique lines (unique energy levels), which level the
            visible Balmer lines involve (n = 2), and why nebulae glow (emission lines from excited gas).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'doppler',
      title: 'The Doppler Shift, Radial Velocity & Proper Motion',
      subtitle: 'Redshift = receding, blueshift = approaching; sideways motion shows up only as proper motion',
      images: [
        { src: IMG + 'ch04_s031_1.jpg', alt: 'A moving light source drawn with four expanding wave-crest circles emitted at successive positions; the crests are bunched ahead of the source and spread out behind it', caption: 'Slide 31 — Fig 4-15: crests bunch up ahead of a moving source (blueshift) and spread out behind it (redshift).' },
        { src: IMG + 'ch04_s033_1.jpg', alt: 'Diagram splitting a star’s actual space velocity into a radial velocity along the line of sight from Earth and a transverse velocity perpendicular to it', caption: 'Slide 33 — Fig 4-16: a star’s velocity = radial part (toward/away, causes a Doppler shift) + transverse part (sideways, no shift).' },
        { src: IMG + 'ch04_s034_1.jpg', alt: 'Three photos of Barnard’s star taken in 1975, 1977 and 1979 showing it moving relative to background stars', caption: 'Slide 34 — Fig 4-17: Barnard’s star moving across the sky, the largest known proper motion (10.3″ per year).' }
      ],
      content: (
        <>
          <p>
            You’ve heard the <strong>Doppler effect</strong>: an ambulance siren sounds higher-pitched as it approaches and drops in pitch
            as it passes. Light does the same thing. A moving source emits each wave crest from a slightly different position, so the
            crests are <strong>compressed in front</strong> of the source and <strong>stretched out behind</strong> it (Fig 4-15).
          </p>
          <Figure caption="A source moving to the left: an observer ahead sees shorter wavelengths (blueshift); an observer behind sees longer wavelengths (redshift).">
            <DopplerWaves maxWidth={460} />
          </Figure>
          <ul className="list-disc ml-6 space-y-1 text-sm">
            <li><strong>Source approaching</strong> → wavelengths shortened → <strong>blueshift</strong>.</li>
            <li><strong>Source receding</strong> → wavelengths lengthened → <strong>redshift</strong>.</li>
            <li><strong>Motion perpendicular to the line of sight</strong> → <strong>no shift</strong>.</li>
            <li><strong>All</strong> the lines in the spectrum shift by the same fraction, whatever the object’s distance, and the size of the shift is proportional to the speed toward or away from us.</li>
          </ul>
          <Eq label="Doppler shift" note="Δλ = observed − rest wavelength; λ₀ = rest (lab) wavelength; v = radial velocity; c = 3.0 × 10⁵ km/s">Δλ / λ₀ = v / c</Eq>
          <Worked
            title="Worked example — measuring a radial velocity"
            given="A line with rest wavelength λ₀ = 500.0 nm is observed at 501.0 nm"
            steps={[
              'Δλ = 501.0 − 500.0 = +1.0 nm. Longer than at rest, so it’s a redshift and the star is receding.',
              'v = (Δλ ÷ λ₀) × c = (1.0 ÷ 500.0) × 3.0 × 10⁵ km/s.',
              '= 0.002 × 3.0 × 10⁵ = 600 km/s away from us.',
              'Hα version: rest 656.3 nm observed at 656.0 nm gives Δλ = −0.3 nm (blueshift), so v = (0.3 ÷ 656.3) × 3.0 × 10⁵ ≈ 137 km/s toward us.'
            ]}
            answer="600 km/s receding (redshift)"
          />
          <Callout kind="warn" title="“Redshifted” doesn’t mean “looks red”">
            For ordinary stars the shift is a tiny fraction of a nanometer to a few nanometers. Astronomers detect it by comparing the
            positions of known lines with lab values, not by the star’s color. Color tells you <em>temperature</em> (Wien’s law); line
            shifts tell you <em>motion</em>.
          </Callout>
          <p>
            <strong>Radial vs transverse motion.</strong> A star’s true motion through space has two parts. Its{' '}
            <strong>radial velocity</strong> is the speed toward or away from us; it creates the Doppler shift and is measured from the
            spectrum. Its <strong>transverse velocity</strong> is the speed sideways across our line of sight; it does <em>not</em> affect
            the spectrum. Astronomers can’t measure transverse velocity directly. Instead they measure the star’s{' '}
            <strong>proper motion</strong>, the angle it moves across the celestial sphere relative to more distant stars, usually in
            arcseconds per year. <strong>Barnard’s star</strong> has the largest known proper motion, <strong>10.3″ per year</strong>, partly
            because it is one of the closest stars to Earth.
          </p>
          <Table
            headers={['Quantity', 'Direction', 'How it’s measured', 'Doppler shift?']}
            rows={[
              ['Radial velocity', 'Toward or away from us (along the line of sight)', 'Shift of spectral lines', 'Yes: blue = toward, red = away'],
              ['Transverse velocity', 'Sideways, across the line of sight', 'From proper motion plus distance', 'No'],
              ['Proper motion', 'Angular motion across the sky (″/yr)', 'Comparing images taken years apart', 'No']
            ]}
          />
          <p>
            Doppler shifts are among astronomy’s most powerful tools: they reveal orbiting binary stars and planets (the lines wobble back
            and forth), rotating stars and galaxies (one side blueshifted, the other redshifted), and, in Chapters 17–19, the expansion of
            the universe (distant galaxies are redshifted).
          </p>
          <Mnemonic title="Red = pulling out, blue = coming at you" means="Redshift = receding (wavelengths stretched longer); blueshift = approaching (wavelengths squeezed shorter). Bigger shift = faster.">
            If it’s red, it’s pulling out: receding, with the waves stretched long behind it. If it’s blue, it’s coming at you: the waves
            get squeezed short. The harder it’s moving, the bigger the shift (Δλ/λ₀ = v/c).
          </Mnemonic>
          <Mnemonic title="Doppler only notices in-and-out" means="Only radial (line-of-sight) motion causes a Doppler shift; sideways (transverse) motion shows up only as proper motion over years.">
            The Doppler effect only notices in-and-out motion: coming toward you or pulling away (radial). A star sliding sideways across
            the sky (transverse) gives no shift at all. You have to catch it in the act with photos taken years apart (proper motion).
          </Mnemonic>
          <ExamTip>
            No Quiz 4 question covered the Doppler shift, but it shows up all over the final (Ch 14 binaries, Ch 17 Hubble’s law, Ch 19
            cosmology). Know: redshift = moving away, blueshift = toward, bigger shift = faster, sideways motion = no shift (proper motion
            instead), and Δλ/λ₀ = v/c.
          </ExamTip>
        </>
      )
    }
  ],
  keyReview: {
    highYield: [
      <><strong>Almost all information about distant objects comes from electromagnetic radiation</strong>: its continuous spectrum gives temperature, its lines give composition, and their shifts give motion.</>,
      <><strong>A blackbody absorbs all radiation that hits it</strong>; its emitted spectrum depends <em>only</em> on temperature. Stars are close approximations.</>,
      <><strong>Hotter objects are brighter at every wavelength and bluer</strong>: heated metal goes red → orange → white → blue-white.</>,
      <><strong>Wien’s law</strong>: λmax = 2.9 × 10⁻³ m·K ÷ T. Shortest peak = hottest. The Sun (5800 K) peaks near 500 nm.</>,
      <><strong>Stefan–Boltzmann</strong>: F = σT⁴, so doubling T gives 16× the energy per m². <strong>Luminosity</strong> L = 4πR²σT⁴ (whole object); flux is per unit area.</>,
      <><strong>Kelvin</strong>: K = °C + 273. Only an object at 0 K (absolute zero) emits no radiation.</>,
      <><strong>Air scatters short (blue) wavelengths most</strong>: blue sky, reddened setting Sun, black sky where there’s no air.</>,
      <><strong>Kirchhoff’s laws</strong>: hot dense → continuous; hot thin gas → bright emission lines; cool gas in front of a hot source → dark absorption lines (at the same wavelengths as that gas’s emission lines).</>,
      <><strong>Each element has a unique set of spectral lines</strong> (fingerprints), so spectroscopy reveals a star’s surface composition (e.g., iron in the Sun).</>,
      <><strong>Atom</strong> = tiny, massive, positive nucleus (protons + neutrons) with electrons around it (Rutherford). Atomic number = protons = element; isotopes differ in neutrons.</>,
      <><strong>Four forces, strongest → weakest</strong>: strong (holds the nucleus together), electromagnetic, weak, gravity. Friction isn’t one of them.</>,
      <><strong>Electrons live only in allowed orbits</strong>: absorbing a photon of exactly the gap energy moves one up; dropping down emits the same photon. <strong>Ionization</strong> = an electron removed (over 13.6 eV for ground-state H).</>,
      <><strong>Hα = n 3 ↔ 2 = 656.3 nm (red)</strong>; Balmer series (to/from n = 2) = hydrogen’s visible lines; Lyman (n = 1) = UV; Paschen (n = 3) = IR.</>,
      <><strong>Doppler shift</strong>: redshift = receding, blueshift = approaching; Δλ/λ₀ = v/c. Only radial velocity shifts lines; transverse motion shows up as proper motion (Barnard’s star, 10.3″/yr).</>,
      <><strong>Radioactive dating</strong> (half-lives) of meteorites gives the solar system’s age: 4.56 billion years.</>
    ],
    vocab: [
      { term: 'Blackbody', def: 'Idealized object that absorbs all EM radiation striking it; its emitted spectrum depends only on its temperature.', tag: 'blackbody', tagColor: 'red' },
      { term: 'Blackbody curve / Planck’s law', def: 'Graph of a blackbody’s intensity vs wavelength / the law giving that curve’s exact shape for any temperature.', tag: 'blackbody', tagColor: 'red' },
      { term: 'Wien’s law', def: 'Peak wavelength is inversely proportional to temperature: λmax = 2.9 × 10⁻³ m·K ÷ T.', tag: 'blackbody', tagColor: 'red' },
      { term: 'Stefan–Boltzmann law', def: 'Energy flux from a blackbody F = σT⁴ (fourth power of temperature in K).', tag: 'blackbody', tagColor: 'red' },
      { term: 'Energy flux', def: 'Energy emitted per second per square meter of surface.', tag: 'blackbody', tagColor: 'red' },
      { term: 'Luminosity', def: 'Total energy emitted per second by an entire object: L = 4πR²σT⁴ for a sphere.', tag: 'blackbody', tagColor: 'red' },
      { term: 'Spectroscopy / spectral analysis', def: 'The study of spectra to learn an object’s temperature, composition and motion.', tag: 'spectra', tagColor: 'violet' },
      { term: 'Spectroscope / spectrograph', def: 'Instrument for viewing a spectrum / instrument that records it (today with a CCD).', tag: 'spectra', tagColor: 'violet' },
      { term: 'Diffraction grating', def: 'Surface with many closely spaced parallel lines that sends each wavelength in a different direction (CDs and peacock feathers act like gratings).', tag: 'spectra', tagColor: 'violet' },
      { term: 'Kirchhoff’s laws', def: 'Three rules: hot dense → continuous; hot thin gas → emission lines; continuum through cooler gas → absorption lines.', tag: 'spectra', tagColor: 'violet' },
      { term: 'Continuous spectrum (continuum)', def: 'Complete rainbow with no lines, from a hot solid, liquid or dense gas; a blackbody spectrum.', tag: 'spectra', tagColor: 'violet' },
      { term: 'Emission line / emission line spectrum', def: 'Bright line at a specific wavelength / bright lines on a dark background from a hot, thin gas.', tag: 'spectra', tagColor: 'violet' },
      { term: 'Absorption line / absorption line spectrum', def: 'Dark line where a specific wavelength is missing / a rainbow with dark lines, from continuous light through cooler gas.', tag: 'spectra', tagColor: 'violet' },
      { term: 'Atom', def: 'Smallest particle of an element that keeps the element’s properties: a nucleus plus electrons.', tag: 'atoms', tagColor: 'sky' },
      { term: 'Nucleus', def: 'Tiny, dense center of an atom made of protons and neutrons; holds nearly all its mass (Rutherford).', tag: 'atoms', tagColor: 'sky' },
      { term: 'Proton / neutron / electron', def: 'Positive nuclear particle / neutral nuclear particle / light negative particle orbiting the nucleus.', tag: 'atoms', tagColor: 'sky' },
      { term: 'Element / periodic table', def: 'Substance defined by its number of protons / the chart arranging elements by atomic number.', tag: 'atoms', tagColor: 'sky' },
      { term: 'Atomic number', def: 'Number of protons in the nucleus; determines the element.', tag: 'atoms', tagColor: 'sky' },
      { term: 'Isotope', def: 'A specific combination of protons and neutrons: same element, different number of neutrons.', tag: 'atoms', tagColor: 'sky' },
      { term: 'Molecule', def: 'Two or more atoms bonded together; molecules also have unique spectral lines.', tag: 'atoms', tagColor: 'sky' },
      { term: 'Ion / ionization', def: 'Atom with unequal numbers of protons and electrons / the removal of an electron from an atom.', tag: 'atoms', tagColor: 'sky' },
      { term: 'Radioactive', def: 'Having an unstable nucleus that spontaneously transforms into another element by emitting particles.', tag: 'atoms', tagColor: 'sky' },
      { term: 'Quantum mechanics', def: 'Physics of atoms and particles; says electrons occupy only certain allowed orbits.', tag: 'quantum', tagColor: 'green' },
      { term: 'Ground state / excited state', def: 'Lowest-energy allowed orbit / any higher allowed orbit.', tag: 'quantum', tagColor: 'green' },
      { term: 'Transition (of an electron)', def: 'A jump between allowed orbits; absorbs (up) or emits (down) a photon equal to the energy difference.', tag: 'quantum', tagColor: 'green' },
      { term: 'Strong nuclear force', def: 'Strongest force; acts inside nuclei and holds protons and neutrons together.', tag: 'forces', tagColor: 'amber' },
      { term: 'Electromagnetic force', def: 'Attraction/repulsion between charges (1/137 of strong); holds electrons to nuclei; unlimited range.', tag: 'forces', tagColor: 'amber' },
      { term: 'Weak nuclear force', def: 'Acts inside nuclei (10⁻⁵ of strong); responsible for some radioactive decay.', tag: 'forces', tagColor: 'amber' },
      { term: 'Doppler shift', def: 'Change in observed wavelength caused by motion along the line of sight: Δλ/λ₀ = v/c.', tag: 'motion', tagColor: 'blue' },
      { term: 'Redshift / blueshift', def: 'Lines shifted to longer wavelengths (receding) / to shorter wavelengths (approaching).', tag: 'motion', tagColor: 'blue' },
      { term: 'Radial velocity', def: 'Speed toward or away from the observer; measured from the Doppler shift.', tag: 'motion', tagColor: 'blue' },
      { term: 'Transverse velocity', def: 'Speed perpendicular to the line of sight; does not affect the spectrum.', tag: 'motion', tagColor: 'blue' },
      { term: 'Proper motion', def: 'A star’s angular motion across the celestial sphere (″/yr); Barnard’s star has the largest, 10.3″/yr.', tag: 'motion', tagColor: 'blue' }
    ],
    laws: [
      { name: 'Wien’s law', desc: 'λmax = 2.9 × 10⁻³ m·K ÷ T (λmax in nm = 2.9 × 10⁶ ÷ T). Sun: 5800 K → ≈ 500 nm.' },
      { name: 'Stefan–Boltzmann law', desc: 'F = σT⁴ (σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴). 2× T → 16× flux; 3× T → 81×.' },
      { name: 'Luminosity', desc: 'L = F × 4πR² = 4πR²σT⁴, so L ∝ R²T⁴.' },
      { name: 'Temperature scales', desc: 'K = °C + 273; °C = (5/9)(°F − 32). 0 K = −273°C = −460°F (absolute zero, no radiation). Water: 273 K freezes, 373 K boils.' },
      { name: 'Kirchhoff’s laws', desc: '(1) hot solid/liquid/dense gas → continuous; (2) hot rarefied gas → emission lines; (3) continuous source seen through cooler gas → absorption lines.' },
      { name: 'Doppler formula', desc: 'Δλ/λ₀ = v/c (c = 3.0 × 10⁵ km/s). Longer = redshift = away; shorter = blueshift = toward.' },
      { name: 'Hydrogen lines', desc: 'Hα (n 3 ↔ 2) = 656.3 nm red; Balmer series involves n = 2 (visible), from Hα 656.3 nm to Hζ 388.9 nm; Lyman involves n = 1 (UV); Paschen involves n = 3 (IR).' },
      { name: 'Hydrogen energy levels (from ground state)', desc: 'n = 1: 0 eV; n = 2: 10.2 eV; n = 3: 12.1 eV; n = 4: 12.8 eV; ionization (n = ∞): 13.6 eV.' },
      { name: 'Four forces (strength vs strong; range)', desc: 'Strong 1 (nuclei) · Electromagnetic 1/137 (universe) · Weak 10⁻⁵ (nuclei) · Gravity 6 × 10⁻³⁹ (universe).' },
      { name: 'Radioactive decay', desc: 'Fraction left = (½)ⁿ, n = time ÷ half-life. Uranium → lead, half-life ≈ 4.5 billion yr. Solar system age = 4.56 billion yr (meteorites).' },
      { name: 'Table 4-1 rules', desc: 'Cool objects emit mostly long-λ, low-energy photons; hot objects mostly short-λ, high-energy photons; hotter objects emit more photons at all wavelengths. Visible-peaked blackbodies: ≈ 4100–7300 K.' },
      { name: 'Numbers from the deck', desc: 'Sun ≈ 5800 K blackbody. O III green line 501 nm (NGC 604). Barnard’s star proper motion 10.3″/yr. NGC 2363 ≈ 10 million ly; NGC 604 ≈ 2.7 million ly.' }
    ],
    methods: [
      { name: 'Wien vs Stefan–Boltzmann', expand: 'where it peaks vs how much it emits', desc: 'Question about color, peak wavelength or “which is hottest from its peak” → Wien (λmax ∝ 1/T). Question about total energy, brightness or “what happens to output if T doubles” → Stefan–Boltzmann (F ∝ T⁴; L ∝ R²T⁴).' },
      { name: 'Ratio problems', expand: 'L₁/L₂ = (R₁/R₂)² × (T₁/T₂)⁴', desc: 'Write the ratio and let σ and 4π cancel. Temperature ratios get the 4th power, radius ratios the 2nd power. For Wien, λ₁/λ₂ = T₂/T₁.' },
      { name: 'Flux vs luminosity', expand: 'per m² vs whole object', desc: 'Flux F = σT⁴ (depends only on T). Luminosity = flux × 4πR² (depends on T and size). A cool giant can out-shine a hot dwarf.' },
      { name: 'Which spectrum? (Kirchhoff)', expand: 'dense → rainbow · thin → bright lines · cool gas in front → dark lines', desc: 'Light bulb, molten metal, star interior → continuous. Neon sign, glowing nebula, flame with salt → emission. Star (cool atmosphere over a hot interior) → absorption.' },
      { name: 'Identify composition', expand: 'match line wavelengths to lab spectra', desc: 'Measure line wavelengths → compare with lab spectra of vaporized elements → matching patterns identify elements (iron in the Sun). Dark and bright lines of an element are at the same wavelengths.' },
      { name: 'Electron transitions', expand: 'up = absorb · down = emit · out = ionize', desc: 'Photon energy must equal the gap exactly. Bigger gap → higher-energy, shorter-wavelength photon. Lyman (to/from n = 1) UV; Balmer (n = 2) visible; Paschen (n = 3) IR.' },
      { name: 'Temperature conversions', expand: 'K = °C + 273', desc: 'Convert everything to kelvins before comparing. °F → °C: subtract 32, multiply by 5/9. 100°C (373 K) > 100°F (311 K) > 100 K.' },
      { name: 'Sky color reasoning', expand: 'short λ scatters most', desc: 'Scattered blue light → blue sky. Long path at sunset → blue removed from the direct beam → red Sun. No air → black sky, white Sun. Never absorption, never Doppler.' },
      { name: 'Doppler calculation', expand: 'v = (Δλ/λ₀) × c', desc: 'Δλ = observed − rest. Positive (longer) → receding; negative (shorter) → approaching. Divide by the REST wavelength, multiply by 3.0 × 10⁵ km/s.' },
      { name: 'Radial vs transverse vs proper motion', expand: 'spectrum vs pictures', desc: 'Radial (along the line of sight) → Doppler shift. Transverse (sideways) → no shift; measured as proper motion (″/yr) from images taken years apart, then converted to km/s using distance.' }
    ],
    mnemonics: [
      { name: 'Wien’s law', mnemonic: 'The hotter the wiener, the shorter (and bluer) it peaks.', means: 'λmax = 2.9 × 10⁻³ m·K ÷ T: hotter → shorter peak wavelength → bluer.' },
      { name: 'Stefan–Boltzmann', mnemonic: 'The four-play law: F = σT⁴. Turn up the heat 2× and the output goes up 16×.', means: 'Energy flux ∝ T⁴; luminosity L = 4πR²σT⁴.' },
      { name: 'Kelvin', mnemonic: 'Absolute zero is the ultimate limp: 0 K, no motion, no glow. Add 273 to Celsius.', means: 'K = °C + 273; only 0 K emits no radiation.' },
      { name: 'Sky color', mnemonic: 'Blue gets passed around by every air molecule; at sunset only the red is left to go home with you.', means: 'Short wavelengths scatter most: blue sky, red sunset, black sky without air.' },
      { name: 'Spectral fingerprints', mnemonic: 'Every element sends its own unique dick pic; spectroscopy matches it to the lab’s lineup.', means: 'Each element/molecule has a unique line pattern; composition comes from matching lines to lab spectra.' },
      { name: 'Kirchhoff’s three laws', mnemonic: 'Hot dense body = the whole rainbow; thin hot gas in a dark room = flashes its bright bits; cool gas in front = cockblocks those exact colors.', means: 'Continuous / emission / absorption; absorption and emission lines of a gas share wavelengths.' },
      { name: 'Four forces', mnemonic: 'Strong Erections Weaken Gradually.', means: 'Strong > Electromagnetic > Weak > Gravity; strong & weak inside nuclei, EM & gravity everywhere.' },
      { name: 'Absorption vs emission', mnemonic: 'Swallow a photon your exact size and you get excited and go up; come down and you shoot out the same photon. Too much (over 13.6 eV) and you’re out the door: ionized.', means: 'Absorb = up, emit = down, same energy gap; ionization = electron removed.' },
      { name: 'Hydrogen series', mnemonic: 'Lyman goes all the way to the ground (UV), Balmer only to second base (visible: Hα red 656.3), Paschen stalls at third (infrared).', means: 'Lyman n = 1 (UV); Balmer n = 2 (visible); Paschen n = 3 (IR).' },
      { name: 'Doppler direction', mnemonic: 'If it’s red, it’s pulling out; if it’s blue, it’s coming at you.', means: 'Redshift = receding; blueshift = approaching; shift size ∝ speed.' },
      { name: 'Radial vs transverse', mnemonic: 'Doppler only notices in-and-out; sliding sideways you have to catch on camera over years.', means: 'Only radial velocity shifts lines; transverse motion shows up as proper motion.' },
      { name: 'Flux vs luminosity', mnemonic: 'Flux is how hot one square meter of the star’s ass is; luminosity is the whole ass, all 4πR² of it.', means: 'Flux = per unit area (σT⁴); luminosity = total from the whole object.' }
    ],
    diagrams: [
      { title: 'Blackbody curves', visual: <BlackbodyCurves maxWidth={400} />, caption: 'Hotter: higher at every λ (Stefan–Boltzmann) and peak shifted to shorter λ (Wien).' },
      { title: 'Kirchhoff’s three spectra', visual: <SpectrumStrips maxWidth={400} />, caption: 'Continuous, absorption and emission. A gas’s dark and bright lines share wavelengths.' },
      { title: 'Hydrogen energy levels', visual: <HydrogenLevels maxWidth={400} />, caption: 'Lyman (n = 1, UV), Balmer (n = 2, visible), Paschen (n = 3, IR); 13.6 eV ionizes.' },
      { title: 'The Doppler effect', visual: <DopplerWaves maxWidth={400} />, caption: 'Approaching = blueshift, receding = redshift; Δλ/λ₀ = v/c.' }
    ]
  },
  questions: [...pastQuestions(), ...newQuestions()],
  finalExam: finalQuestions()
};

// ---------------------------------------------------------------------------
// Questions (function declarations are hoisted, so the default export can use them)
// ---------------------------------------------------------------------------

function pastQuestions() {
  return [
    {
      source: 'Quiz 4 #1',
      type: 'mcq',
      q: 'Almost all of the information we have about distant astronomical objects comes from an analysis of',
      choices: ['cosmic rays.', 'meteorite fragments.', 'electromagnetic radiation.', 'radioactive decay products.'],
      correct: 2,
      difficulty: 'E',
      explanation: 'Stars, nebulae and galaxies are far too distant to visit or sample. Nearly everything we know about them comes from the electromagnetic radiation (all wavelengths, radio through gamma rays) that they emit, absorb or reflect. Analyzing that light gives temperature, composition, motion and more.\n• "cosmic rays" — charged particles whose paths are bent by magnetic fields, so they usually can’t be traced back to their sources; they carry little information about specific distant objects.\n• "meteorite fragments" — samples only of our own solar system.\n• "radioactive decay products" — measured in samples we already hold (rocks, meteorites), not in distant objects.',
      takeaway: 'Light (EM radiation of every wavelength) is astronomy’s main data source. Spectra turn that light into temperature, composition and motion.'
    },
    {
      source: 'Quiz 4 #2',
      type: 'mcq',
      q: 'When a rod of metal is heated intensely, its predominant color will',
      choices: [
        'remain red as the intensity of light increases.',
        'change from red through orange to white and then to blue.',
        'change from blue through white, then orange, and finally red, when it becomes red-hot at its hottest.',
        'be white, all colors mixed together, as the intensity of light increases.'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'As temperature rises, the peak of the emitted spectrum moves to shorter wavelengths (Wien’s law): a glowing object goes from dull red to orange, then yellow-white and white, and at very high temperatures bluish-white, like the hottest stars. It also brightens at every wavelength. (A real metal rod would melt and vaporize before it got blue-hot, but the color sequence is the blackbody rule the question is testing.)\n• "remain red" — the color shifts as the peak moves to shorter wavelengths.\n• "from blue…to red…at its hottest" — backwards: red is the coolest glow and blue the hottest.\n• "be white, all colors mixed" — it does pass through white, but at still higher temperatures the peak moves into the blue and ultraviolet and the glow turns bluish.',
      takeaway: 'Hotter → bluer; cooler → redder. Red stars are cool (≈3000 K), the Sun is yellow-white (5800 K), and blue-white stars are hot (10,000 K and up).'
    },
    {
      source: 'Quiz 4 #3',
      type: 'mcq',
      q: 'To a physicist, a blackbody is defined as an object that',
      choices: [
        'always emits the same spectrum of light, whatever its temperature.',
        'reflects all radiation that falls on it, never heating up and always appearing black.',
        'always appears to be black, whatever its temperature.',
        'absorbs all radiation that falls on it.'
      ],
      correct: 3,
      difficulty: 'E',
      explanation: 'A blackbody is a perfect absorber: it absorbs all the electromagnetic radiation that strikes it and reflects none. When heated, it emits a spectrum whose shape depends only on its temperature.\n• "always emits the same spectrum" — its spectrum changes strongly with temperature (Wien and Stefan–Boltzmann).\n• "reflects all radiation" — the opposite; a perfect reflector is a mirror. A blackbody absorbs everything.\n• "always appears to be black" — a hot blackbody glows. The Sun is nearly a blackbody and is anything but black.',
      takeaway: 'Blackbody = perfect absorber that reflects nothing; its emitted spectrum depends only on temperature. Stars are good approximations.'
    },
    {
      source: 'Quiz 4 #4',
      type: 'mcq',
      q: "The ratio of the intensities of two different wavelengths in the spectrum of a blackbody depends on the blackbody's",
      choices: ['size.', 'color.', 'temperature.', 'chemical composition.'],
      correct: 2,
      difficulty: 'M',
      explanation: 'A blackbody curve’s shape (where it peaks and how intensity compares from one wavelength to another) depends only on temperature. Size changes the total output but multiplies every wavelength by the same factor, so ratios don’t change.\n• "size" — a bigger blackbody emits more at every wavelength by the same factor, so the ratio is unchanged.\n• "color" — color is the result of the intensity ratios, not their cause; temperature determines both.\n• "chemical composition" — composition shows up as spectral lines, not in the shape of the blackbody continuum.',
      takeaway: 'Blackbody spectrum shape (peak and color) ⇔ temperature only. Composition → spectral lines; size → total luminosity.'
    },
    {
      source: 'Quiz 4 #5',
      type: 'mcq',
      q: 'A typical but very cool star might have a temperature of 3100°C. On the Kelvin scale, this is about',
      choices: [
        '3373 K.',
        '3068 K because 0 K, the freezing point of water, is 32°C.',
        'the same number, 3100 K, because the Kelvin and Celsius scales are the same.',
        '2827 K.'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'A kelvin is the same size as a Celsius degree, but the Kelvin scale starts at absolute zero, 273 degrees lower. K = °C + 273 = 3100 + 273 = 3373 K.\n• "3068 K because 0 K, the freezing point of water, is 32°C" — mixes up the scales: water freezes at 0°C = 273 K = 32°F, and 0 K is absolute zero (−273°C).\n• "the same number" — the degree sizes match but the zero points differ by 273.\n• "2827 K" — subtracts 273 instead of adding it.',
      takeaway: 'K = °C + 273 (and °C = K − 273). Kelvin starts at absolute zero, so the Kelvin number is always 273 larger than the Celsius number.'
    },
    {
      source: 'Quiz 4 #6',
      type: 'mcq',
      q: 'Which one of these temperatures is hottest?',
      choices: ['100 K', '100°C', '100°F', 'They are all the same.'],
      correct: 1,
      difficulty: 'E',
      explanation: 'Convert to one scale. 100°C = 373 K (boiling water). 100°F = (5/9)(100 − 32) = 37.8°C = 311 K (a hot day). 100 K = −173°C (far colder than anywhere on Earth). So 100°C is hottest.\n• "100 K" — −173°C, extremely cold.\n• "100°F" — about 38°C, warm but far below boiling.\n• "They are all the same" — the three scales have different zero points (and Fahrenheit has smaller degrees).',
      takeaway: 'Convert everything to one scale before comparing temperatures: 100°C (373 K) > 100°F (311 K) > 100 K.'
    },
    {
      source: 'Quiz 4 #7',
      type: 'mcq',
      q: 'We plot the intensity of the radiation emitted from an object at a certain temperature versus its wavelength. As we increase the temperature, the wavelength at which the spectrum peaks becomes shorter and shorter. This is an example of',
      choices: ["Stephan's law.", "Kepler's first law.", "Bode's law.", "Wien's law."],
      correct: 3,
      difficulty: 'E',
      explanation: 'Wien’s law says the peak wavelength is inversely proportional to temperature: λmax = 2.9 × 10⁻³ m·K ÷ T. Raise T and the peak moves to shorter wavelengths.\n• "Stephan’s law" — the Stefan–Boltzmann law (misspelled here) gives the total energy emitted, F = σT⁴, not the peak wavelength.\n• "Kepler’s first law" — planetary orbits are ellipses; nothing to do with radiation.\n• "Bode’s law" — a numerical pattern in planet distances, unrelated.',
      takeaway: 'Peak wavelength ↔ temperature is Wien’s law. Total energy ↔ temperature is the Stefan–Boltzmann law.'
    },
    {
      source: 'Quiz 4 #8',
      type: 'mcq',
      q: 'What is the difference between luminosity and flux?',
      choices: [
        'Flux is determined by energy in the visible wavelengths only; luminosity is computed all across the spectrum.',
        'Luminosity is the rate at which energy is emitted from an entire object; flux is luminosity per unit area.',
        'Flux is the rate at which energy is emitted from an entire object; luminosity is flux per unit area.',
        'They are the same thing.'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'Energy flux (F = σT⁴) is the energy emitted each second from each square meter of surface. Multiply by the total surface area (4πR²) and you get luminosity, L, the total energy emitted per second by the whole object. Equivalently, flux is luminosity divided by area.\n• "Flux…visible wavelengths only" — both quantities include all wavelengths.\n• "Flux is the rate…from an entire object; luminosity…per unit area" — the two definitions are swapped.\n• "They are the same thing" — they differ by a factor of the surface area.',
      takeaway: 'Flux = per square meter (σT⁴); luminosity = whole object (4πR²σT⁴). A big cool star can out-shine a small hot one.'
    },
    {
      source: 'Quiz 4 #9',
      type: 'mcq',
      q: 'An example of an object that emits no radiation at all is any',
      choices: [
        'object at a temperature of 0 K.',
        'object at the temperature of outer space.',
        'blackbody at any temperature.',
        'object made of ice, at 0°C.'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'Every object above absolute zero has moving charged particles and emits electromagnetic radiation (a blackbody-like spectrum for its temperature). Only at 0 K, absolute zero (which can be approached but never actually reached), would the emission stop.\n• "temperature of outer space" — space is about 3 K, filled with the cosmic microwave background, and objects that cold still emit microwaves.\n• "blackbody at any temperature" — blackbodies are perfect emitters; above 0 K they always radiate.\n• "ice, at 0°C" — 0°C is 273 K, warm by cosmic standards; ice glows in infrared.',
      takeaway: 'Everything above 0 K radiates. Colder objects just emit less, at longer wavelengths (cold dust glows in infrared and microwaves).'
    },
    {
      source: 'Quiz 4 #10',
      type: 'mcq',
      q: 'Why does the Sun look red when it is setting?',
      choices: [
        "Red is the Sun's natural color as determined by Wien's law, but it is only when the Sun is close to the horizon that sunlight can pass through the atmosphere unfiltered.",
        'When the Sun is close to the horizon, it is traveling away from us at great speed, and the Doppler shift makes it look red.',
        "Earth's atmosphere scatters longer wavelength light more easily than shorter, so more red light is scattered out of the sunlight and into our eyes.",
        "Earth's atmosphere scatters shorter wavelength light more easily than longer, so more red light is left to reach our eyes."
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'Air molecules scatter short wavelengths (blue, violet) much more than long ones. At sunset, sunlight crosses a very long path through the atmosphere to reach you, so most of the blue and green is scattered out of the direct beam, leaving mainly orange and red.\n• "Red is the Sun’s natural color…Wien’s law" — the Sun peaks near 500 nm and looks white from space, not red.\n• "traveling away from us…Doppler" — the Sun doesn’t race away at sunset; Earth’s rotation makes it set, and any Doppler shift is far too small to change its color.\n• "scatters longer wavelength light more easily" — backwards: short wavelengths scatter more.',
      takeaway: 'Blue scatters and red passes through. A long path through air (sunset) leaves a reddened Sun; scattered blue light coming from all directions makes a blue sky.'
    },
    {
      source: 'Quiz 4 #11',
      type: 'mcq',
      q: 'Why is the sky blue?',
      choices: [
        'The air molecules absorb red light more effectively than blue light, allowing more blue light to reach our eyes.',
        'The air molecules scatter blue light more effectively than red light, so more blue light reaches our eyes indirectly (from directions other than the direct beam of sunlight).',
        'The air molecules scatter red light more effectively than blue light, so less red light reaches our eyes indirectly (from directions other than the direct beam of sunlight).',
        'The air molecules absorb blue light more effectively than red light, making the sky appear bluer.'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'Air molecules scatter blue light much more effectively than red. Blue sunlight is redirected all over the sky and reaches our eyes from every direction, so the whole sky glows blue.\n• "absorb red light" — air hardly absorbs visible red; the effect is scattering (redirection), not absorption.\n• "scatter red light more" — backwards; short wavelengths scatter more.\n• "absorb blue light" — absorbed light would be removed, making the sky less blue; scattering is what sends blue toward us.',
      takeaway: 'Sky color comes from scattering, and shorter wavelengths scatter more. It is not absorption, and not reflection from the oceans.'
    },
    {
      source: 'Quiz 4 #12',
      type: 'mcq',
      q: 'The light from a small amount of a particular chemical element, when heated in a flame, is found to consist of a',
      choices: [
        'pattern of narrow, bright emissions at wavelengths that are specific to the element and different for each element.',
        'continuous spectrum of light from which certain colors are missing or absorbed, as the absorbed colors are different for different elements.',
        'pattern of narrow, bright emissions at specific wavelengths that are the same for all elements, except the relative intensities of the lines differ for different elements.',
        'continuous spectrum of light whose peak wavelength is specific to the particular element.'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'A small amount of an element vaporized in a flame is a hot, thin gas, so it gives an emission line spectrum (Kirchhoff’s second law): bright lines at wavelengths set by that element’s energy levels. This is exactly what Kirchhoff and Bunsen found with their spectroscope.\n• "continuous spectrum…colors missing" — that’s an absorption spectrum, which needs a hot continuous source seen through cooler gas.\n• "same for all elements, except intensities" — the wavelengths themselves differ from element to element.\n• "continuous spectrum whose peak is specific to the element" — a continuum’s peak depends on temperature (Wien), not on composition.',
      takeaway: 'Hot, thin gas → bright emission lines at wavelengths unique to each element (Kirchhoff’s 2nd law). That uniqueness makes spectroscopy a chemical fingerprint test.'
    },
    {
      source: 'Quiz 4 #13',
      type: 'mcq',
      q: "The chemical makeup of a star's surface is usually inferred by",
      choices: [
        'theoretical methods, considering evolution of the star.',
        'spectroscopy of the light emitted by the star.',
        'measuring the chemical elements present in the solar wind.',
        "taking a sample of the star's surface with a space probe."
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'The cooler gas in a star’s atmosphere absorbs light at the wavelengths characteristic of its elements. Matching those absorption lines to lab spectra of known elements reveals the surface composition. That is spectroscopy.\n• "theoretical methods" — models help interpret stars, but composition is measured from spectral lines.\n• "solar wind" — works only for our own Sun and samples a stream of particles, not other stars’ surfaces.\n• "space probe" — no probe could reach or survive a star’s surface.',
      takeaway: 'To find out what anything distant is made of, match its spectral lines to lab spectra of the elements.'
    },
    {
      source: 'Quiz 4 #14',
      type: 'mcq',
      q: 'Spectral lines are of particular importance in astronomy because',
      choices: [
        'each different element has a characteristic line spectrum.',
        'they can be observed through a diffraction grating.',
        'they are the only light bright enough to be seen over long distances.',
        'only stars produce bright line spectra.'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'Every element (and molecule) produces its own unique set of line wavelengths, because each has its own set of electron energy levels. Identifying lines therefore identifies the chemicals present, and shifts of those lines reveal motion.\n• "observed through a diffraction grating" — a grating shows continuous spectra too; it’s a tool, not the reason lines matter.\n• "the only light bright enough" — continuous light travels just as far; lines are often fainter.\n• "only stars produce bright line spectra" — gas clouds, flames and neon signs make bright lines; stars mostly show dark (absorption) lines.',
      takeaway: 'Spectral lines matter because each element has a unique pattern: identify the lines and you identify the chemistry.'
    },
    {
      source: 'Quiz 4 #15',
      type: 'mcq',
      q: "Atoms in a thin, hot gas (such as a neon advertising sign), according to Kirchhoff's laws, emit light at",
      choices: [
        'specific wavelengths or colors in a pattern that depends on the element.',
        'only visible wavelengths.',
        'all wavelengths, the shape of the continuum spectrum depending on the temperature of the gas.',
        'only one specific wavelength or color.'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'Kirchhoff’s second law: a hot, rarefied gas produces an emission line spectrum, bright lines at the specific wavelengths set by its atoms’ energy levels. Neon’s red-orange glow is a set of neon lines.\n• "only visible wavelengths" — emission lines also occur in ultraviolet, infrared and radio.\n• "all wavelengths, continuum…temperature" — that’s Kirchhoff’s first law, for dense objects, not thin gas.\n• "only one specific wavelength" — every element has many lines (hydrogen alone has whole series).',
      takeaway: 'Thin hot gas → emission lines (law 2); dense hot object → continuous (law 1); continuum through cool gas → absorption lines (law 3).'
    },
    {
      source: 'Quiz 4 #16',
      type: 'mcq',
      q: 'The force that holds the atomic nucleus together is',
      choices: ['gravitational.', 'electrical.', 'weak nuclear.', 'strong nuclear.'],
      correct: 3,
      difficulty: 'E',
      explanation: 'Protons in a nucleus repel each other electrically. The strong nuclear force, the strongest of the four forces but one that acts only over nuclear distances, binds protons and neutrons together and overcomes that repulsion.\n• "gravitational" — far too weak (about 10⁻³⁹ of the strong force).\n• "electrical" — the electromagnetic force actually pushes the protons apart; it binds electrons to the nucleus, not the nucleus itself.\n• "weak nuclear" — involved in some radioactive decays, not in holding nuclei together.',
      takeaway: 'Strong = holds nuclei together; electromagnetic = holds electrons to nuclei (atoms, chemistry, light); weak = some radioactive decay; gravity = large-scale structure.'
    },
    {
      source: 'Quiz 4 #17',
      type: 'mcq',
      q: 'The four fundamental forces in nature include all of the following forces except one. Which one is the exception?',
      choices: ['nuclear', 'gravitational', 'friction', 'electromagnetic'],
      correct: 2,
      difficulty: 'E',
      explanation: 'The four fundamental forces are the strong nuclear, weak nuclear, electromagnetic and gravitational forces. Friction is not fundamental; it comes from electromagnetic forces between the atoms of two surfaces in contact.\n• "nuclear" — the strong and weak nuclear forces are two of the four.\n• "gravitational" — one of the four.\n• "electromagnetic" — one of the four.',
      takeaway: 'Four fundamental forces: strong, electromagnetic, weak and gravity (strongest → weakest). Everyday forces such as friction, tension and normal force are electromagnetic underneath.'
    },
    {
      source: 'Quiz 4 #18',
      type: 'mcq',
      q: 'The age of the solar system has been dated rather precisely to 4.56 billion years. What method was used to determine this number?',
      choices: [
        'calculating the age of the Sun',
        'calculating the age of Earth by counting layers of geologic deposits',
        'determining the age of the Moon, which is older than Earth, by measuring the density of craters',
        'determining the age of meteorites by radioactive dating'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'Radioactive elements decay at fixed rates (half-lives). Measuring the remaining parent and accumulated daughter atoms (for example uranium → lead) in the oldest meteorites, which formed with the solar system and have barely changed since, gives 4.56 billion years.\n• "calculating the age of the Sun" — solar models agree with the number but aren’t that precise; the number comes from meteorites.\n• "counting layers of geologic deposits" — Earth’s surface is constantly recycled by plate tectonics and erosion, its oldest rocks are younger than the solar system, and layer counting can’t reach billions of years.\n• "the Moon, which is older than Earth…crater density" — the Moon is not older than Earth (it formed after a giant impact), and crater counts give only relative ages.',
      takeaway: 'Absolute ages come from radioactive dating (half-lives). The oldest unaltered material, meteorites, gives the solar system’s age: 4.56 billion years.'
    },
    {
      source: 'Quiz 4 #19',
      type: 'mcq',
      q: 'Ionization of an atom occurs when',
      choices: [
        'an electron is removed from the atom.',
        'the nucleus is split, or fission occurs.',
        'an electron is lifted from the ground state to an excited level.',
        'an electron drops from a higher energy level to the ground state.'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'Ionization means an electron gains enough energy to escape the atom completely, leaving a charged ion. For hydrogen in its ground state that takes more than 13.6 eV (photoionization when a photon supplies it).\n• "the nucleus is split, or fission" — fission is a nuclear process; ionization involves only electrons.\n• "lifted from the ground state to an excited level" — that’s excitation; the electron is still bound to the atom.\n• "drops…to the ground state" — that’s de-excitation, which emits a photon.',
      takeaway: 'Ionization = electron leaves the atom. Excitation = electron moves up a level (absorbs). De-excitation = electron moves down a level (emits).'
    },
    {
      source: 'Quiz 4 #20',
      type: 'mcq',
      q: 'An atom consists of',
      choices: [
        'negatively charged electrons moving around a very small but massive, positively charged nucleus.',
        'neutrons orbiting an electrically neutral nucleus composed of protons and electrons.',
        'positive protons, neutral neutrons, and negative electrons orbiting a small but massive black hole.',
        'negatively charged electrons and positively charged protons mixed uniformly throughout the volume of the atom.'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'Rutherford’s scattering experiment showed that an atom’s positive charge and nearly all its mass sit in a tiny nucleus of protons and neutrons, with light negative electrons occupying the much larger space around it. The atom is mostly empty space.\n• "neutrons orbiting…nucleus of protons and electrons" — neutrons are in the nucleus and electrons are outside it.\n• "black hole" — the nucleus is protons and neutrons, nothing like a black hole.\n• "mixed uniformly" — the old “plum pudding” model, which Rutherford’s back-scattered alpha particles disproved.',
      takeaway: 'Atom = tiny, dense, positive nucleus (protons + neutrons) holding almost all the mass, with negative electrons in allowed orbits around it; mostly empty space.'
    }
  ];
}

function newQuestions() {
  return [
    // ---- Blackbody Radiation & Temperature
    {
      source: 'New · Blackbody Radiation & Temperature',
      type: 'mcq',
      q: 'As an iron bar is heated from “red-hot” to “white-hot,” which two changes happen to the light it gives off?',
      choices: [
        'It gets dimmer, and its peak wavelength shifts to longer wavelengths.',
        'It gets brighter at all wavelengths, and its peak wavelength shifts to shorter wavelengths.',
        'It gets brighter only in red light, and its peak wavelength stays the same.',
        'Its brightness stays the same, but it starts emitting the spectral lines of iron.'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'A hotter object emits more radiation at every wavelength (Stefan–Boltzmann) and its peak moves to shorter wavelengths (Wien). So the bar brightens, and its color shifts from red toward white (and bluish at even higher temperatures).\n• "dimmer…longer wavelengths" — that’s what happens when it cools.\n• "brighter only in red…peak stays the same" — emission rises at all wavelengths, and the peak moves.\n• "starts emitting the spectral lines of iron" — a hot solid gives a continuous spectrum (Kirchhoff’s 1st law); lines come from a thin gas.',
      takeaway: 'Heat a blackbody and it gets brighter everywhere (σT⁴) and bluer (λmax ∝ 1/T). The two changes always happen together.'
    },
    // ---- Wien’s Law, the Stefan–Boltzmann Law & Luminosity
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'The blackbody spectra of three stars peak at 300 nm (star X), 500 nm (star Y), and 900 nm (star Z). Which star is hottest?',
      choices: ['star X', 'star Y', 'star Z', 'They have the same temperature; the peaks differ because of composition.'],
      correct: 0,
      difficulty: 'E',
      explanation: 'Wien’s law: λmax = 2.9 × 10⁻³ m·K ÷ T, so the shortest peak wavelength means the highest temperature. Star X (300 nm, ultraviolet) ≈ 9700 K; star Y (500 nm) ≈ 5800 K, like the Sun; star Z (900 nm, infrared) ≈ 3200 K, a cool red star.\n• "star Y" — the middle temperature (Sun-like).\n• "star Z" — the longest peak wavelength, so the coolest.\n• "same temperature…composition" — a blackbody’s peak depends only on temperature; composition affects lines, not the peak.',
      takeaway: 'Shorter peak wavelength = hotter. A bluer star is a hotter star and a redder one is cooler. T (K) = 2.9 × 10⁶ ÷ λmax (nm).'
    },
    {
      source: 'New · Wien’s Law, the Stefan–Boltzmann Law & Luminosity',
      type: 'mcq',
      q: 'Using Wien’s law (λmax = 2.9 × 10⁻³ m·K ÷ T), at what wavelength does a 29,000-K star emit most strongly?',
      choices: [
        '1.0 × 10⁻⁵ m (10,000 nm, infrared)',
        '5.0 × 10⁻⁷ m (500 nm, visible)',
        '1.0 × 10⁻⁷ m (100 nm, ultraviolet)',
        '1.0 × 10⁻⁹ m (1 nm, X-ray)'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'λmax = (2.9 × 10⁻³ m·K) ÷ (2.9 × 10⁴ K) = 1.0 × 10⁻⁷ m = 100 nm, in the ultraviolet. A star this hot pours most of its energy out as UV, though it still looks blue-white to our eyes because of its visible output.\n• "10,000 nm, infrared" — 100 times too long; that’s the peak for a ≈290 K (room-temperature) object.\n• "500 nm" — the Sun’s peak (≈5800 K). A 29,000 K star is 5× hotter, so its peak is 5× shorter.\n• "1 nm, X-ray" — would require about 2.9 million K, the temperature of the solar corona.',
      takeaway: 'Wien: divide 2.9 × 10⁻³ by T (in K) to get λmax in meters (× 10⁹ for nm). 5× hotter → 5× shorter peak.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'If a star’s surface temperature doubled while its size stayed the same, the energy it emits per second from each square meter of surface (its energy flux) would',
      choices: ['double.', 'increase 4 times.', 'increase 8 times.', 'increase 16 times.'],
      correct: 3,
      difficulty: 'M',
      explanation: 'Stefan–Boltzmann law: F = σT⁴. Doubling T multiplies F by 2⁴ = 2 × 2 × 2 × 2 = 16. With the radius unchanged, the star’s luminosity also rises 16 times.\n• "double" — would be true only if F were proportional to T, but it goes as the fourth power.\n• "4 times" — that’s T² (the way area grows with radius).\n• "8 times" — that’s T³.',
      takeaway: 'Flux ∝ T⁴, so small temperature changes make huge energy changes: 2× T → 16×, 3× T → 81×.'
    },
    {
      source: 'New · Wien’s Law, the Stefan–Boltzmann Law & Luminosity',
      type: 'mcq',
      q: 'Two stars have the same surface temperature, but star A has 3 times the radius of star B. How does star A’s luminosity compare with star B’s?',
      choices: ['the same, since luminosity depends only on temperature', '3 times greater', '9 times greater', '81 times greater'],
      correct: 2,
      difficulty: 'H',
      explanation: 'L = 4πR²σT⁴. With the same T, every square meter emits the same flux, so luminosity scales with surface area, which goes as R². 3² = 9, so star A is 9 times as luminous.\n• "the same" — the same temperature means the same flux per square meter, but A has 9 times as many square meters.\n• "3 times greater" — uses the radius instead of the area.\n• "81 times greater" — applies a fourth power, which belongs to temperature, not radius.',
      takeaway: 'L ∝ R²T⁴. A bigger surface is more luminous at the same temperature; a hotter surface is far more luminous at the same size.'
    },
    // ---- Why the Sky Is Blue and Sunsets Are Red
    {
      source: 'New · Why the Sky Is Blue and Sunsets Are Red',
      type: 'mcq',
      q: 'Astronauts standing on the Moon in full daylight see a black sky with the Sun shining in it. Why isn’t the Moon’s daytime sky blue?',
      choices: [
        'The Moon has essentially no atmosphere, so nothing scatters sunlight across the sky.',
        'The Moon’s dusty surface absorbs all the blue light.',
        'Sunlight reaching the Moon has no blue light in it.',
        'The Moon is too far from the Sun to have a blue sky.'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'Earth’s sky is blue because air molecules scatter blue sunlight in every direction, so blue light reaches us from all over the sky. With no air, nothing redirects the light. You see only the light coming directly from the Sun and stars, against black.\n• "dusty surface absorbs all the blue" — the ground can’t color the sky overhead; the issue is that nothing up there scatters light.\n• "no blue light in it" — sunlight in space contains all colors and looks white.\n• "too far from the Sun" — the Moon is essentially the same distance from the Sun as Earth.',
      takeaway: 'A blue sky requires an atmosphere to scatter short wavelengths. No air means a black sky, even in daytime.'
    },
    // ---- Spectroscopy: Light’s Fingerprints
    {
      source: 'New · Spectroscopy: Light’s Fingerprints',
      type: 'mcq',
      q: 'How did astronomers show that iron is present in the Sun’s atmosphere?',
      choices: [
        'A space probe collected a sample of the Sun’s surface.',
        'The Sun’s overall color matches the color of glowing iron.',
        'Iron meteorites were traced back to the Sun.',
        'The wavelengths of many dark lines in the solar spectrum exactly match the bright emission lines of vaporized iron measured in a laboratory.'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'Each element’s lines fall at its own characteristic wavelengths, whether the gas is emitting (bright lines) or absorbing (dark lines). In Fig 4-6, the bright lines of vaporized iron line up with dark lines in the Sun’s spectrum, proving the Sun’s atmosphere contains some iron.\n• "space probe…sample" — no probe can sample the Sun’s surface.\n• "overall color" — color depends on temperature (Wien), not composition.\n• "Iron meteorites…traced back to the Sun" — meteorites come from asteroids, not the Sun.',
      takeaway: 'Composition is identified by matching line wavelengths to lab spectra. The same element absorbs and emits at the same wavelengths.'
    },
    {
      source: 'New · Spectroscopy: Light’s Fingerprints',
      type: 'mcq',
      q: 'Modern spectrographs spread light into its colors with a diffraction grating instead of a prism. A diffraction grating works because it',
      choices: [
        'absorbs every wavelength except one.',
        'has many closely spaced parallel lines that send different wavelengths off in different directions.',
        'slows down red light more than blue light.',
        'magnifies the spectral lines so they are easier to see.'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'A grating is a surface ruled with many fine, evenly spaced parallel lines. Light reflecting from (or passing through) the lines is sent off at a different angle for each wavelength, fanning the light into a spectrum. CDs, DVDs and peacock feathers act as natural gratings.\n• "absorbs every wavelength except one" — that describes a narrow filter, not a grating.\n• "slows down red light more" — gratings don’t work by slowing light, and in glass it’s blue light that slows (and bends) more.\n• "magnifies" — spreading light out by wavelength isn’t magnification.',
      takeaway: 'Prisms (refraction) and gratings (many parallel lines) both separate light by wavelength; research spectrographs use gratings.'
    },
    // ---- Kirchhoff’s Laws
    {
      source: 'New · Kirchhoff’s Laws: Continuous, Emission & Absorption Spectra',
      type: 'mcq',
      q: 'According to Kirchhoff’s laws, what kind of spectrum does a hot, dense object, such as the glowing filament of an incandescent bulb, produce?',
      choices: [
        'an emission line spectrum',
        'an absorption line spectrum',
        'a continuous spectrum',
        'no spectrum, because solids cannot emit light'
      ],
      correct: 2,
      difficulty: 'E',
      explanation: 'Kirchhoff’s first law: a hot solid, liquid or dense gas emits a continuous spectrum, a complete rainbow with no lines. This is blackbody radiation, and its shape depends only on temperature.\n• "emission line spectrum" — comes from a hot, thin (rarefied) gas.\n• "absorption line spectrum" — needs a continuous source viewed through cooler gas.\n• "no spectrum" — hot solids glow (red-hot iron, a bulb filament).',
      takeaway: 'Hot + dense → continuous; hot + thin gas → bright lines; continuous light through cool gas → dark lines.'
    },
    {
      source: 'New · Kirchhoff’s Laws: Continuous, Emission & Absorption Spectra',
      type: 'mcq',
      q: 'The Sun’s spectrum is a rainbow crossed by thousands of dark lines. What produces these dark lines?',
      choices: [
        'Gaps in the Sun’s surface where no light is produced.',
        'Cooler gases in the Sun’s outer atmosphere absorbing specific wavelengths from the hotter light coming from below.',
        'Earth’s atmosphere absorbing all the dark colors.',
        'Hot, dense gas inside the Sun emitting extra light at those wavelengths.'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'Kirchhoff’s third law: continuous light passing through cooler gas loses photons at the wavelengths that gas’s atoms can absorb. The Sun’s hot, dense interior makes the continuum, and the thinner, cooler gas of its atmosphere absorbs at its elements’ characteristic wavelengths, creating dark absorption lines. That is how we read the Sun’s composition.\n• "gaps in the Sun’s surface" — the lines are missing wavelengths, not missing places.\n• "Earth’s atmosphere" — a few lines do come from our air, but most are solar, and there are no “dark colors” to absorb.\n• "emitting extra light" — extra light would make bright lines, not dark ones.',
      takeaway: 'Dark lines = cool gas in front of a hotter continuous source. Star spectra are absorption spectra, and their dark lines reveal what the star’s atmosphere is made of.'
    },
    {
      source: 'New · Kirchhoff’s Laws: Continuous, Emission & Absorption Spectra',
      type: 'mcq',
      q: 'Hydrogen gas viewed against a hot, glowing source shows dark absorption lines. The same hydrogen viewed against a dark background shows bright emission lines. How do the wavelengths of the two sets of lines compare?',
      choices: [
        'The absorption lines are all at shorter wavelengths.',
        'The emission lines are all at shorter wavelengths.',
        'They are at completely unrelated wavelengths.',
        'They are at the same wavelengths.'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'Both sets of lines come from electrons jumping between the same allowed energy levels. Absorbing a photon of a given energy moves an electron up; emitting a photon of the same energy brings it back down. So a gas absorbs and emits at the same wavelengths (Figs 4-8 and 4-9).\n• "absorption…shorter" / "emission…shorter" — there’s no shift either way, because the energy gap is the same in both directions.\n• "completely unrelated" — they’re identical, which is why lab emission lines can identify elements in absorption spectra.',
      takeaway: 'An element’s absorption lines and emission lines fall at exactly the same wavelengths. That is its fingerprint, whether in a dark-line or a bright-line spectrum.'
    },
    // ---- Atoms, Isotopes, Radioactivity & the Four Forces
    {
      source: 'New · Atoms, Isotopes, Radioactivity & the Four Forces',
      type: 'mcq',
      q: 'In Rutherford’s experiment, most alpha particles passed straight through a thin metal foil, but a few bounced almost straight back. What did this show?',
      choices: [
        'Atoms are solid spheres with their mass spread evenly throughout.',
        'Electrons are heavier than alpha particles.',
        'Most of an atom’s mass is packed into a tiny, dense nucleus, and the rest of the atom is mostly empty space.',
        'Alpha particles are pulled toward atoms by gravity.'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'If an atom’s mass and charge were spread evenly, every alpha particle would pass through with only small deflections. The rare head-on bounces meant they had hit something very small, massive and positively charged: the nucleus. The fact that most passed straight through meant the atom is mostly empty space.\n• "solid spheres…evenly" — that model predicts no back-scattering at all.\n• "electrons are heavier" — an electron is about 7300 times lighter than an alpha particle and could never knock one backward.\n• "gravity" — far too weak at atomic scales; the repulsion is electromagnetic.',
      takeaway: 'Rutherford scattering revealed a tiny, dense, positive nucleus holding nearly all of an atom’s mass, with the electrons in a much larger, mostly empty region.'
    },
    {
      source: 'New · Atoms, Isotopes, Radioactivity & the Four Forces',
      type: 'mcq',
      q: 'Which fundamental force is by far the weakest, yet dominates the motions of planets, stars and galaxies?',
      choices: ['strong nuclear force', 'electromagnetic force', 'weak nuclear force', 'gravitational force'],
      correct: 3,
      difficulty: 'M',
      explanation: 'Gravity is about 6 × 10⁻³⁹ as strong as the strong force, but it reaches across the universe, is always attractive, and adds up with mass. Large objects are electrically neutral overall, so the electromagnetic force cancels out on big scales, and the two nuclear forces only reach across a nucleus. That leaves gravity in charge of the cosmos.\n• "strong nuclear" — the strongest force, but it acts only inside nuclei.\n• "electromagnetic" — long-range, but it cancels out because big objects contain equal positive and negative charge.\n• "weak nuclear" — short-range, acting only inside nuclei.',
      takeaway: 'Strongest → weakest: strong, electromagnetic, weak, gravity. EM and gravity are long-range; strong and weak act within nuclei. Gravity wins on large scales.'
    },
    {
      source: 'New · Atoms, Isotopes, Radioactivity & the Four Forces',
      type: 'mcq',
      q: 'Uranium decays into lead with a half-life of about 4.5 billion years. A sample starts with 1 kg of uranium. How much uranium remains after 13.5 billion years?',
      choices: ['0.125 kg', '0.25 kg', '0.33 kg', '0.5 kg'],
      correct: 0,
      difficulty: 'M',
      explanation: '13.5 billion years ÷ 4.5 billion years = 3 half-lives. Each half-life halves what is left: 1 → 0.5 → 0.25 → 0.125 kg (slide 25). The rest has become lead, so measuring the uranium-to-lead ratio in a rock or meteorite tells its age.\n• "0.25 kg" — only two half-lives (9 billion years).\n• "0.33 kg" — divides by 3 instead of halving three times.\n• "0.5 kg" — one half-life (4.5 billion years).',
      takeaway: 'Amount left = (½)ⁿ, where n = elapsed time ÷ half-life. Radioactive dating runs this backwards: parent/daughter ratio → number of half-lives → age.'
    },
    // ---- How Atoms Make Spectral Lines
    {
      source: 'New · How Atoms Make Spectral Lines',
      type: 'mcq',
      q: 'An electron in a hydrogen atom drops from the n = 3 orbit to the n = 2 orbit. What happens?',
      choices: [
        'The atom absorbs a red photon of wavelength 656.3 nm.',
        'The atom emits a red photon of wavelength 656.3 nm (Hα).',
        'The atom is ionized and loses its electron.',
        'The atom emits a photon of any wavelength, depending on its temperature.'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'Dropping to a lower allowed orbit releases energy as a photon whose energy equals the difference between the two levels. For hydrogen’s n = 3 → 2 drop, that is the red Hα photon at 656.3 nm (Fig 4-12). The reverse jump (2 → 3) absorbs the same 656.3-nm photon.\n• "absorbs a red photon" — absorption moves electrons UP (2 → 3).\n• "ionized" — ionization means the electron leaves the atom entirely (more than 13.6 eV from the ground state).\n• "any wavelength, depending on its temperature" — the photon’s wavelength is fixed by the energy gap; temperature only changes how often such transitions happen.',
      takeaway: 'Down a level → emit; up a level → absorb; the photon’s energy (and wavelength) equals the gap. Hα = 3 ↔ 2 = 656.3 nm, red.'
    },
    {
      source: 'New · How Atoms Make Spectral Lines',
      type: 'mcq',
      q: 'Why does every element have its own unique pattern of spectral lines?',
      choices: [
        'Each element’s atoms have a unique set of allowed electron orbits (energy levels), so the energy differences, and the photon wavelengths, are unique.',
        'Each element has a different temperature.',
        'Each element moves at a different speed, so its lines are Doppler-shifted differently.',
        'Each element has a different number of neutrons.'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'Spectral lines come from electron transitions between allowed orbits. The allowed energies depend on the atom’s number of protons and electrons, so they differ for every element (and every ion and molecule). Different energy gaps mean different photon energies, and so different wavelengths.\n• "different temperature" — elements mixed in the same gas share one temperature; temperature affects which lines are strong, not where they are.\n• "Doppler-shifted differently" — motion shifts all the lines together; it doesn’t create a unique pattern.\n• "different number of neutrons" — neutrons distinguish isotopes; the element is set by its protons, and its line pattern by its electron energy levels.',
      takeaway: 'Unique energy levels → unique line wavelengths → spectral fingerprints. That is the physics behind Kirchhoff’s laws.'
    },
    {
      source: 'New · How Atoms Make Spectral Lines',
      type: 'mcq',
      q: 'The hydrogen lines we see at visible wavelengths (Hα, Hβ, Hγ…), called the Balmer series, come from electron transitions that',
      choices: [
        'start or end on the ground state, n = 1.',
        'start or end on the third energy level, n = 3.',
        'start or end on the second energy level, n = 2.',
        'remove the electron from the atom completely.'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'Balmer lines all involve the n = 2 level: Hα is 3 ↔ 2 (656.3 nm, red), Hβ is 4 ↔ 2 (486 nm), and so on down to Hζ at 388.9 nm in Vega’s spectrum. Jumps to n = 1 (Lyman series) have bigger energy gaps, so they are ultraviolet. Jumps to n = 3 (Paschen series) have smaller gaps, so they are infrared.\n• "n = 1" — the Lyman series, in the ultraviolet.\n• "n = 3" — the Paschen series, in the infrared.\n• "remove the electron" — that’s ionization, which doesn’t produce a line at a single wavelength.',
      takeaway: 'Hydrogen series by the level they involve: n = 1 Lyman (UV), n = 2 Balmer (visible), n = 3 Paschen (IR). A bigger energy gap gives a shorter wavelength.'
    },
    // ---- The Doppler Shift, Radial Velocity & Proper Motion
    {
      source: 'New · The Doppler Shift, Radial Velocity & Proper Motion',
      type: 'mcq',
      q: 'Every line in a star’s spectrum is shifted slightly toward longer wavelengths compared with the same lines measured in a lab. What does this tell us?',
      choices: [
        'The star is moving away from us.',
        'The star is moving toward us.',
        'The star is moving sideways across our line of sight.',
        'The star is cooler than the Sun.'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'A source moving away stretches the waves we receive, so we see longer wavelengths: a redshift. Approaching sources are blueshifted. Sideways (transverse) motion gives no shift. Temperature changes the shape of the continuum, not the positions of the lines.\n• "toward us" — would give a blueshift (shorter wavelengths).\n• "sideways" — motion perpendicular to the line of sight produces no Doppler shift.\n• "cooler than the Sun" — temperature affects color and which lines are strong, but it doesn’t move line wavelengths.',
      takeaway: 'Redshift = receding; blueshift = approaching; the bigger the shift, the faster. Sideways motion gives no shift.'
    },
    {
      source: 'New · The Doppler Shift, Radial Velocity & Proper Motion',
      type: 'mcq',
      q: 'A star is moving rapidly across the sky, perpendicular to our line of sight, with no motion toward or away from us. What will its spectrum show?',
      choices: [
        'a large redshift',
        'a large blueshift',
        'no Doppler shift; its motion must be measured as proper motion across the sky over time',
        'lines that are redshifted on one side and blueshifted on the other'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'The Doppler effect responds only to radial velocity, the part of the motion toward or away from the observer. Transverse velocity (across the line of sight) doesn’t compress or stretch the waves we receive. Astronomers measure it by watching the star’s position change against more distant stars over years: its proper motion (Barnard’s star: 10.3″ per year, the largest known).\n• "a large redshift" — needs motion away from us.\n• "a large blueshift" — needs motion toward us.\n• "redshifted on one side and blueshifted on the other" — that pattern comes from rotation, not from the whole star moving sideways.',
      takeaway: 'Radial velocity → Doppler shift (from the spectrum). Transverse velocity → proper motion (from positions over time). The true space velocity combines both.'
    },
    {
      source: 'New · The Doppler Shift, Radial Velocity & Proper Motion',
      type: 'mcq',
      q: 'A spectral line with a lab (rest) wavelength of 500.0 nm is observed in a star’s spectrum at 501.0 nm. Using Δλ/λ₀ = v/c (c = 3.0 × 10⁵ km/s), what is the star’s radial velocity?',
      choices: [
        'about 600 km/s toward us',
        'about 600 km/s away from us',
        'about 1 km/s away from us',
        'about 150,000 km/s away from us'
      ],
      correct: 1,
      difficulty: 'H',
      explanation: 'Δλ = 501.0 − 500.0 = +1.0 nm; the line is longer than at rest, so it’s a redshift and the star is receding. v = (Δλ ÷ λ₀) × c = (1.0 ÷ 500.0) × 3.0 × 10⁵ km/s = 0.002 × 3.0 × 10⁵ = 600 km/s away from us.\n• "toward us" — the wavelength got longer, which is a redshift (receding).\n• "1 km/s" — treats Δλ itself as the speed, forgetting to divide by λ₀ and multiply by c.\n• "150,000 km/s" — would need Δλ/λ₀ = 0.5 (a 250-nm shift).',
      takeaway: 'v = (Δλ ÷ λ₀) × c. The sign gives the direction: longer (red) = away, shorter (blue) = toward. The fractional shift is the fraction of the speed of light.'
    }
  ];
}

function finalQuestions() {
  return [
    {
      source: 'New · final',
      type: 'mcq',
      q: 'Star X looks blue-white and star Y looks red. Both stars are the same size. Which statement is correct?',
      choices: [
        'Star Y is hotter, because red light carries more energy.',
        'Both stars have the same temperature; their colors differ because of composition.',
        'Star X is hotter, but star Y emits more total energy because red wavelengths are longer.',
        'Star X is hotter, and it emits more energy per second from every square meter of its surface.'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'A bluer color means a shorter peak wavelength, which means a higher temperature (Wien’s law). A hotter blackbody also emits more at every wavelength, with flux rising as T⁴ (Stefan–Boltzmann), so at the same size star X is also more luminous.\n• "Y is hotter, because red light carries more energy" — red photons carry LESS energy than blue ones, and red stars are cool.\n• "same temperature; colors differ because of composition" — a star’s continuum color is set by its temperature.\n• "Y emits more total energy" — at equal size, the cooler star emits less (T⁴).',
      takeaway: 'Color → temperature (Wien); temperature → energy per m² (T⁴); add size to get total luminosity (L ∝ R²T⁴).'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'A spectrum of a glowing cloud of gas shows a few bright lines on an otherwise dark background. According to Kirchhoff’s laws, what is the source?',
      choices: [
        'a hot, dense object such as a star’s interior',
        'cool gas in front of a hot star',
        'a solid surface reflecting sunlight',
        'a hot, thin (low-density) gas whose atoms emit light only at their characteristic wavelengths'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'Bright lines on a dark background form an emission line spectrum, which comes from a hot, rarefied gas such as a glowing nebula (NGC 604’s green O III light, or the red hydrogen glow of NGC 2363). The line wavelengths reveal which elements are present.\n• "hot, dense object" — makes a continuous spectrum (law 1).\n• "cool gas in front of a hot star" — makes dark absorption lines on a rainbow (law 3).\n• "a solid surface reflecting sunlight" — shows the Sun’s own absorption spectrum, not emission lines.',
      takeaway: 'Bright lines → thin hot gas; full rainbow → dense hot source; rainbow with dark lines → cool gas in front of a hot source.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'An electron in an atom will absorb an incoming photon only if the photon’s energy',
      choices: [
        'exactly matches the energy difference between the electron’s current orbit and a higher allowed orbit (or is enough to ionize the atom).',
        'is less than the energy of the electron’s current orbit.',
        'matches the energy of any visible color.',
        'is exactly 13.6 eV, no matter which element it is.'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'Electrons can occupy only allowed orbits, so they can take in energy only in exactly the amounts needed to jump to another allowed orbit. A photon with the right energy is absorbed (making an absorption line), and photons with other energies pass by. A photon with enough energy to free the electron entirely (13.6 eV for ground-state hydrogen) is absorbed in photoionization.\n• "less than the energy of the current orbit" — what matters is the energy gap between orbits, not a comparison with the orbit’s energy.\n• "any visible color" — only specific wavelengths fit an atom’s gaps, and many fall in the UV or IR.\n• "exactly 13.6 eV, no matter which element" — 13.6 eV is hydrogen’s ionization energy from the ground state; other elements and other levels differ.',
      takeaway: 'Absorption is all-or-nothing: photon energy = energy gap (or at least the ionization energy). That rule is why spectral lines appear at sharp, specific wavelengths.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'The hydrogen lines in galaxy A are redshifted twice as much as the same lines in galaxy B. Compared with galaxy B, galaxy A is',
      choices: [
        'moving toward us twice as fast.',
        'moving away from us twice as fast.',
        'twice as hot.',
        'moving across the sky twice as fast.'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'A redshift means motion away from us, and the size of the Doppler shift is proportional to radial velocity (Δλ/λ₀ = v/c). Twice the shift means twice the recession speed. (Chapters 17 and 19 use exactly this to show that the universe is expanding.)\n• "toward us" — that would be a blueshift.\n• "twice as hot" — temperature doesn’t shift line wavelengths.\n• "across the sky" — transverse motion gives no Doppler shift.',
      takeaway: 'Doppler shift size ∝ radial speed. Red = away, blue = toward.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'Which fundamental force holds the negatively charged electrons in orbit around an atom’s nucleus?',
      choices: ['the strong nuclear force', 'the weak nuclear force', 'the electromagnetic force', 'the gravitational force'],
      correct: 2,
      difficulty: 'M',
      explanation: 'Electrons (negative) are attracted to the protons (positive) in the nucleus by the electromagnetic force: opposite charges attract. The same force governs chemistry and produces light when electrons change orbits.\n• "strong nuclear" — binds protons and neutrons inside the nucleus; it doesn’t act on electrons.\n• "weak nuclear" — involved in some radioactive decays; it doesn’t hold atoms together.\n• "gravitational" — about 10³⁹ times too weak to matter inside an atom.',
      takeaway: 'Strong = nucleus; electromagnetic = electrons to nucleus, chemistry, light; weak = radioactive decay; gravity = planets, stars, galaxies.'
    }
  ];
}
