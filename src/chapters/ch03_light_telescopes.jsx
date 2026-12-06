import React from 'react';
import { Callout, Table, Eq, Worked, Figure, ExamTip, Mnemonic, AnchorImage } from '../components/Visual.jsx';

// ---------------------------------------------------------------------------
// Chapter 3 — Light and Telescopes (Comins & Kaufmann, Discovering the Universe 11e)
// ---------------------------------------------------------------------------

const IMG = 'ch03_light_telescopes/';
const AX = '#334155';
const MUTED = '#64748b';
const KEY = '#e11d48';
const BLUE = '#0284c7';

/** The electromagnetic spectrum as a bar, with a wave whose wavelength shrinks left → right. */
function EMSpectrum({ maxWidth = 640 }) {
  const W = 640, H = 232, x0 = 20;
  const bands = [
    { name: 'Radio', w: 110, fill: '#cbd5e1', range: '≳ 10 cm (to km)', ground: '✓ reaches ground' },
    { name: 'Microwave', w: 90, fill: '#c7d2fe', range: '~1 mm – 10 cm', ground: '✓ mostly' },
    { name: 'Infrared', w: 95, fill: '#fecaca', range: '700 nm – 1 mm', ground: 'near-IR only' },
    { name: 'VIS', w: 40, fill: 'url(#em3-vis)', range: '', ground: '✓' },
    { name: 'Ultraviolet', w: 95, fill: '#ddd6fe', range: '~10 – 400 nm', ground: 'near-UV only' },
    { name: 'X-ray', w: 90, fill: '#bfdbfe', range: '~0.01 – 10 nm', ground: '✗ space only' },
    { name: 'Gamma', w: 80, fill: '#fde68a', range: '< 0.01 nm', ground: '✗ space only' }
  ];
  let x = x0;
  const placed = bands.map((b) => { const r = { ...b, x }; x += b.w; return r; });
  const pts = [];
  const k0 = (2 * Math.PI) / 110, a = Math.log(18) / 600;
  for (let s = 0; s <= 600; s += 0.5) {
    const phase = (k0 / a) * (Math.exp(a * s) - 1);
    pts.push(`${(x0 + s).toFixed(1)},${(38 + 15 * Math.sin(phase)).toFixed(1)}`);
  }
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth }} role="img" aria-label="Electromagnetic spectrum from radio to gamma rays">
      <defs>
        <linearGradient id="em3-vis" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#ef4444" />
          <stop offset="0.25" stopColor="#f59e0b" />
          <stop offset="0.45" stopColor="#facc15" />
          <stop offset="0.6" stopColor="#22c55e" />
          <stop offset="0.8" stopColor="#3b82f6" />
          <stop offset="1" stopColor="#7c3aed" />
        </linearGradient>
        <marker id="em3-arr" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill={AX} />
        </marker>
      </defs>
      <polyline points={pts.join(' ')} fill="none" stroke={BLUE} strokeWidth="1.6" />
      {placed.map((b) => (
        <g key={b.name}>
          <rect x={b.x} y={66} width={b.w} height={44} fill={b.fill} stroke="#ffffff" strokeWidth="1.5" />
          <text x={b.x + b.w / 2} y={92} fontSize={b.name === 'VIS' ? 10 : 12} fontWeight="700" textAnchor="middle" fill={b.name === 'VIS' ? '#ffffff' : AX}>{b.name}</text>
          {b.range && <text x={b.x + b.w / 2} y={126} fontSize="9.5" textAnchor="middle" fill={MUTED}>{b.range}</text>}
          <text x={b.x + b.w / 2} y={b.name === 'VIS' ? 152 : 140} fontSize="9" textAnchor="middle" fill={b.ground.startsWith('✗') ? KEY : '#059669'}>{b.ground}</text>
        </g>
      ))}
      <text x={placed[3].x + 20} y={164} fontSize="9.5" textAnchor="middle" fill={MUTED}>400–700 nm</text>
      <line x1={x0 + 4} y1={184} x2={x0 + 596} y2={184} stroke={AX} strokeWidth="1.5" markerEnd="url(#em3-arr)" />
      <line x1={x0 + 596} y1={184} x2={x0 + 4} y2={184} stroke={AX} strokeWidth="1.5" markerEnd="url(#em3-arr)" />
      <text x={x0} y={202} fontSize="10.5" fill={AX} fontWeight="600">LONG wavelength · LOW frequency</text>
      <text x={x0} y={216} fontSize="10.5" fill={AX} fontWeight="600">LOW energy per photon</text>
      <text x={x0 + 600} y={202} fontSize="10.5" fill={KEY} fontWeight="600" textAnchor="end">SHORT wavelength · HIGH frequency</text>
      <text x={x0 + 600} y={216} fontSize="10.5" fill={KEY} fontWeight="600" textAnchor="end">HIGH energy per photon</text>
      <text x={x0 + 300} y={228} fontSize="9.5" fill={MUTED} textAnchor="middle">all travel at c = 3.0 × 10⁵ km/s in a vacuum</text>
    </svg>
  );
}

/** Mirror size vs light-gathering (area ∝ D²) and resolution (∝ D). */
function ApertureScaling({ maxWidth = 460 }) {
  const W = 460, H = 210;
  const items = [
    { d: 34, cx: 70, label: 'D', l1: '1× light', l2: '1× detail' },
    { d: 68, cx: 190, label: '2D', l1: '4× light', l2: '2× detail' },
    { d: 102, cx: 360, label: '3D', l1: '9× light', l2: '3× detail' }
  ];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth }} role="img" aria-label="Light-gathering power grows with the square of mirror diameter">
      {items.map((it) => (
        <g key={it.label}>
          <circle cx={it.cx} cy={80} r={it.d / 2} fill="#e0f2fe" stroke={BLUE} strokeWidth="2" />
          <line x1={it.cx - it.d / 2} y1={80} x2={it.cx + it.d / 2} y2={80} stroke={AX} strokeDasharray="3 3" />
          <text x={it.cx} y={76} fontSize="12" fontWeight="700" textAnchor="middle" fill={AX}>{it.label}</text>
          <text x={it.cx} y={160} fontSize="12" fontWeight="700" textAnchor="middle" fill={KEY}>{it.l1}</text>
          <text x={it.cx} y={176} fontSize="11" textAnchor="middle" fill={BLUE}>{it.l2}</text>
        </g>
      ))}
      <text x={W / 2} y={200} fontSize="10.5" textAnchor="middle" fill={MUTED}>light-gathering ∝ area ∝ D² · resolution ∝ D · max useful magnification ∝ D</text>
    </svg>
  );
}

/** Refractor (lens) vs reflector (concave mirror) bringing parallel rays to a focus. */
function LensVsMirror({ maxWidth = 640 }) {
  const W = 640, H = 210;
  const ys = [60, 80, 100, 120, 140];
  const mirrorX = (y) => { const t = (y - 50) / 100; return 280 - 40 * t * (1 - t); };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth }} role="img" aria-label="A lens refracts light to a focus; a concave mirror reflects light to a focus">
      {/* Refractor panel */}
      <text x={150} y={22} fontSize="13" fontWeight="700" textAnchor="middle" fill={AX}>Refractor: light passes THROUGH a lens</text>
      {ys.map((y) => (
        <g key={'r' + y}>
          <line x1={10} y1={y} x2={80} y2={y} stroke="#f59e0b" strokeWidth="1.6" />
          <line x1={80} y1={y} x2={240} y2={100} stroke="#f59e0b" strokeWidth="1.6" />
        </g>
      ))}
      <ellipse cx={80} cy={100} rx={11} ry={52} fill="#bae6fd" fillOpacity="0.7" stroke={BLUE} strokeWidth="2" />
      <circle cx={240} cy={100} r={4} fill={KEY} />
      <text x={244} y={90} fontSize="10.5" fill={KEY}>focal point</text>
      <line x1={80} y1={170} x2={240} y2={170} stroke={AX} />
      <text x={160} y={184} fontSize="10.5" textAnchor="middle" fill={AX}>focal length</text>
      <text x={80} y={200} fontSize="10" textAnchor="middle" fill={MUTED}>objective lens</text>
      {/* Reflector panel */}
      <g transform="translate(330,0)">
        <text x={150} y={22} fontSize="13" fontWeight="700" textAnchor="middle" fill={AX}>Reflector: light BOUNCES off a mirror</text>
        {ys.map((y) => (
          <g key={'m' + y}>
            <line x1={10} y1={y} x2={mirrorX(y)} y2={y} stroke="#f59e0b" strokeWidth="1.6" />
            <line x1={mirrorX(y)} y1={y} x2={150} y2={100} stroke="#f59e0b" strokeWidth="1.6" strokeDasharray={y === 100 ? '0' : '5 3'} />
          </g>
        ))}
        <path d="M280,50 Q260,100 280,150" fill="none" stroke={BLUE} strokeWidth="5" />
        <circle cx={150} cy={100} r={4} fill={KEY} />
        <text x={146} y={90} fontSize="10.5" fill={KEY} textAnchor="end">focal point</text>
        <line x1={150} y1={170} x2={270} y2={170} stroke={AX} />
        <text x={210} y={184} fontSize="10.5" textAnchor="middle" fill={AX}>focal length</text>
        <text x={270} y={200} fontSize="10" textAnchor="middle" fill={MUTED}>primary mirror</text>
      </g>
    </svg>
  );
}

export default {
  id: 3,
  label: 'Ch 3',
  longLabel: 'Chapter 3',
  title: 'Light and Telescopes',
  subtitle: 'Prisms & waves · electromagnetic radiation & photons · the EM spectrum · reflectors & refractors · light-gathering, resolution & magnification · CCDs, seeing & adaptive optics · radio-to-gamma telescopes · cosmic rays, neutrinos & gravitational waves',
  objective:
    'Chapter 3 explains what light is (an electromagnetic wave that also comes in photon packets), how the full electromagnetic spectrum is ordered from radio to gamma rays, and how telescopes collect it. Expect final-exam questions on the speed of light, wavelength vs photon energy, the spectrum order, why reflectors beat refractors, how mirror size controls light-gathering power and resolution, and why some wavelengths require telescopes in space. The last section introduces non-light messengers: cosmic rays, neutrinos and gravitational waves.',
  blocks: [
    // -----------------------------------------------------------------------
    {
      id: 'prisms-light-waves',
      title: 'Prisms, Spectra & Light as a Wave',
      subtitle: 'Newton’s prisms, refraction by wavelength, Young’s double slit',
      images: [
        { src: IMG + 'ch03_s005_1.jpg', alt: 'White light entering a glass prism and spreading into a rainbow spectrum labeled with wavelengths from about 400 to 700 nm', caption: 'Slide 5 — Fig 3-1a: a prism refracts white light into a spectrum; numbers are wavelengths in nm (1 nm = 10⁻⁹ m).' },
        { src: IMG + 'ch03_s006_1.jpg', alt: 'Drawing of Newton’s two-prism experiment: one color isolated from the first prism passes through a second prism and stays the same color', caption: 'Slide 6 — Fig 3-1b: Newton’s experiment. Glass changes light’s direction, never its color, so color is intrinsic to light.' },
        { src: IMG + 'ch03_s007_1.jpg', alt: 'Ripple tank with water waves passing through two slits making an interference pattern, and Young’s double-slit experiment making light and dark bands on a screen', caption: 'Slides 7–8 — Fig 3-2: water waves and light both make interference patterns after passing through two slits.' }
      ],
      content: (
        <>
          <p>
            Apart from a few Moon rocks, meteorites and particle detections, <strong>everything astronomers know about the universe arrives
            as light</strong>. So the chapter starts by asking what light is. The first big clue came from Isaac Newton in the late 1600s.
            When a beam of white sunlight passes through a glass prism, it spreads into a rainbow-colored band called a{' '}
            <strong>spectrum</strong> (plural <em>spectra</em>). The colors always come out in the same order: red, orange, yellow, green,
            blue, violet. Each color matches a particular <strong>wavelength</strong>, from about 700 nm for red down to about 400 nm for
            violet (1 nm = 1 nanometer = 10⁻⁹ m).
          </p>
          <p>
            <strong>Why a prism makes a rainbow.</strong> Light slows down when it enters glass, and when it hits the glass at an angle it
            changes direction. That bending is called <strong>refraction</strong>. The key fact is that the amount of bending depends on
            wavelength: <strong>the shorter the wavelength, the more the light is refracted</strong>. Violet and blue bend the most; red
            bends the least. Colors that were traveling together in white light leave the prism in slightly different directions and fan
            out. The prism doesn’t make the colors. It sorts colors that were already mixed together in white light.
          </p>
          <p>
            Newton proved this with a second prism. He let only one color, say red, out of the first prism and sent it through a second
            one. It came out <em>still red</em>, just bent again. If glass created color, the second prism should have changed it. It
            didn’t, so <strong>color is an intrinsic property of light</strong> and white light is a mixture of all the colors. (A rainbow
            is the same physics: each raindrop acts as a tiny prism.)
          </p>
          <p>
            <strong>Light behaves as a wave.</strong> In 1801 Thomas Young passed light of a single color through two narrow, side-by-side
            slits. If light were just a spray of tiny bullets, the screen behind should show two bright stripes. Instead Young saw a whole
            series of <strong>alternating bright and dark bands</strong>, the same pattern water waves make in a ripple tank after passing
            through two gaps. Where a crest from one slit meets a crest from the other, the waves add up (<strong>constructive
            interference</strong> → bright band). Where a crest meets a trough, they cancel (<strong>destructive interference</strong> →
            dark band). Only waves interfere like this, so the double-slit experiment was strong evidence that light travels as a wave.
            (The next block shows light also has a particle side.)
          </p>
          <Table
            headers={['Experiment', 'Who / when', 'What it showed']}
            rows={[
              ['White light through a prism', 'Isaac Newton, late 1600s', 'White light is a mix of colors; refraction bends each wavelength by a different amount'],
              ['One color through a second prism', 'Newton', 'Glass doesn’t add color, so color is a property of the light itself'],
              ['Two-slit interference', 'Thomas Young, 1801', 'Light makes interference bands, so it travels as a wave'],
              ['Thermometer beyond the red end', 'William Herschel, 1800', 'Invisible infrared radiation exists (see the spectrum block)']
            ]}
          />
          <Callout kind="warn" title="Classic distractors: the prism does NOT add, absorb, or reflect colors into existence">
            Test-bank wrong answers say the prism “adds colors,” “absorbs some colors,” or makes colors by “multiple reflections and
            interference.” A clear prism passes almost all the light. It only <em>refracts</em> each wavelength in a slightly different
            direction. Color filters and paints absorb (subtract) colors; prisms just sort them.
          </Callout>
          <Mnemonic title="Who bends over the most in a prism?" means="Shorter wavelength = more refraction: violet bends most, red bends least.">
            Violet is the short, eager one, so it bends over the furthest for the prism. Red is long and stiff and barely bends at all.
            Short waves bend more, every time.
          </Mnemonic>
          <ExamTip>
            Quiz 3 #1 and #2 both asked what a prism does. Both times the answer was that refraction sends different wavelengths (colors)
            in different directions. Likely variants: which color is bent most (violet), what Newton’s second prism proved (color is
            intrinsic to light), and what Young’s double slit proved (light is a wave).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'em-radiation-photons',
      title: 'Electromagnetic Radiation, the Speed of Light & Photons',
      subtitle: 'Maxwell’s fields, wavelength & frequency, Rømer, c, Einstein’s photons',
      images: [
        { src: IMG + 'ch03_s009_1.jpg', alt: 'An electromagnetic wave drawn as an electric field oscillating in one plane and a magnetic field oscillating at right angles, both perpendicular to the direction of travel, with the wavelength marked crest to crest', caption: 'Slide 9 — Fig 3-3: electric and magnetic fields oscillate at right angles to each other and to the direction of travel; λ is the crest-to-crest distance.' },
        { src: IMG + 'ch03_s012_1.jpg', alt: 'Diagram of the Sun, Earth at two positions in its orbit, and Jupiter with its moon, showing eclipses timed differently when Earth is near or far from Jupiter', caption: 'Slide 12 — Fig 3-4: Rømer (1675) saw eclipses of Jupiter’s moon run late when Earth was farther from Jupiter, so light takes time to travel.' }
      ],
      content: (
        <>
          <p>
            In the 1860s <strong>James Clerk Maxwell</strong> combined the laws of electricity and magnetism into a single theory. It
            showed that a changing electric field creates a magnetic field and a changing magnetic field creates an electric field, so
            the two can sustain each other and travel through empty space together as an <strong>electromagnetic wave</strong>. When
            Maxwell worked out how fast these waves should go, he got 3 × 10⁵ km/s, which was the measured speed of light. Light, he
            concluded, is an electromagnetic wave.
          </p>
          <p>
            <strong>What the wave is made of.</strong> All <strong>electromagnetic radiation</strong> (radio, infrared, visible, ultraviolet,
            X-rays, gamma rays) is a coupled pair of oscillating fields. The <strong>electric field and magnetic field</strong> are
            perpendicular to each other, and both are perpendicular to the direction the wave travels. They are inseparable, have the same
            wavelength and frequency, and move together in the same direction. Despite the name, <strong>light carries no electric
            charge</strong>, so a magnet or a charged plate can’t deflect a light beam.
          </p>
          <p>
            Two numbers describe any wave. The <strong>wavelength (λ)</strong> is the distance between two successive crests. The{' '}
            <strong>frequency (f)</strong> is how many crests pass a point each second, measured in hertz (Hz). Because every kind of EM
            wave moves at the same speed, the two are locked together: long wavelength means low frequency, and short wavelength means high
            frequency.
          </p>
          <Eq label="wave speed" note="c = speed of light, λ = wavelength, f = frequency">c = λ × f</Eq>
          <Worked
            title="Worked example — the wavelength of an FM radio station"
            given="An FM station broadcasts at 100 MHz = 1.0 × 10⁸ Hz; c = 3.0 × 10⁸ m/s"
            steps={[
              'Rearrange c = λf to λ = c ÷ f.',
              'λ = (3.0 × 10⁸ m/s) ÷ (1.0 × 10⁸ /s) = 3.0 m.',
              'Sanity check: radio is the long-wavelength end of the spectrum, so a wavelength of meters makes sense.'
            ]}
            answer="λ ≈ 3 m (radio waves are long)"
          />
          <p>
            <strong>The speed of light.</strong> In a vacuum, all electromagnetic radiation, from radio to gamma rays, travels at{' '}
            <strong>c = 3.0 × 10⁵ km/s</strong> (= 3.0 × 10⁸ m/s = 1.86 × 10⁵ mi/s). In air, water or glass it goes a bit slower, and that
            slowing is what causes refraction. In a vacuum the speed doesn’t depend on wavelength, on brightness, or on how fast the source
            is moving. Motion of the source changes the <em>wavelength</em> (the Doppler shift, Ch 4), not the speed.
          </p>
          <p>
            <strong>How we know light isn’t instantaneous.</strong> In 1675 <strong>Ole Rømer</strong> timed the eclipses of one of
            Jupiter’s moons as it slipped into Jupiter’s shadow. The eclipses came early when Earth was on the same side of the Sun as
            Jupiter and late, by many minutes, when Earth was on the far side of its orbit. The moon wasn’t misbehaving. Light from the
            far-side eclipses simply had to cross the extra width of Earth’s orbit. That proved light travels at a <strong>finite
            speed</strong> and gave the first estimate of it. Maxwell’s equations later predicted the same value.
          </p>
          <Worked
            title="Worked example — light travel times with c = 3.0 × 10⁵ km/s"
            given="1 au ≈ 1.5 × 10⁸ km (Earth–Sun distance)"
            steps={[
              'time = distance ÷ speed.',
              'Sun → Earth: (1.5 × 10⁸ km) ÷ (3.0 × 10⁵ km/s) = 500 s ≈ 8.3 minutes. We always see the Sun as it was 8.3 minutes ago.',
              'Across Earth’s orbit (2 au = 3.0 × 10⁸ km): (3.0 × 10⁸ km) ÷ (3.0 × 10⁵ km/s) = 1000 s ≈ 16.7 minutes. That is the extra delay Rømer’s eclipse timings were picking up.'
            ]}
            answer="Sunlight: ≈ 8.3 min · across Earth’s orbit: ≈ 17 min"
          />
          <Callout kind="warn" title="Units trap: the same speed written three ways">
            3.0 × 10⁵ <strong>km</strong>/s = 3.0 × 10⁸ <strong>m</strong>/s = 3.0 × 10¹⁰ <strong>cm</strong>/s. Quiz 3 #7 offered
            “3 × 10⁵ m/sec” (wrong unit, since that number goes with km/s) and “3 × 10¹⁰ m/sec” (that number goes with cm/s). Check the unit
            before you pick the number.
          </Callout>
          <p>
            <strong>Photons: light’s particle side.</strong> Some experiments can’t be explained by waves alone. In 1905{' '}
            <strong>Albert Einstein</strong> proposed that light travels as waves bundled into discrete packets called{' '}
            <strong>photons</strong>, and that each photon’s energy depends only on its wavelength. Shorter wavelength means more energy:
          </p>
          <Eq label="photon energy" note="h = Planck’s constant; shorter λ → bigger E">E = hc / λ</Eq>
          <p>
            A blue photon (450 nm) carries more energy than a yellow or red one. An X-ray photon carries roughly a thousand times more
            energy than a visible one, which is why X-rays can damage cells and radio waves can’t. So is light a wave or a particle?{' '}
            <strong>Both.</strong> It spreads and interferes like a wave, but it is emitted and absorbed one photon at a time. This is
            called <strong>wave–particle duality</strong>.
          </p>
          <Worked
            title="Worked example — comparing two photons (Quiz 3 #11)"
            given="Photon A: 450 nm (blue). Photon B: 580 nm (yellow)."
            steps={[
              'E = hc/λ, so energy is inversely proportional to wavelength.',
              'E_A ÷ E_B = λ_B ÷ λ_A = 580 ÷ 450 ≈ 1.29.',
              'The shorter-wavelength (450 nm) photon has about 29% more energy. How bright the source is doesn’t enter into it.'
            ]}
            answer="The 450-nm photon has the higher energy"
          />
          <Callout kind="warn" title="Brightness ≠ photon energy">
            A brighter (more intense) light sends out <em>more photons per second</em>. Each photon’s energy is still set only by its
            wavelength. A dim blue lamp emits more energetic photons than a blinding red one.
          </Callout>
          <Mnemonic title="The speed of light" means="c = 3 × 10⁵ km/s = 3 × 10⁸ m/s in a vacuum, the same for every wavelength and independent of the source’s motion.">
            Light does 300,000 km every second. It is the only thing in the universe that comes faster than you, and it comes at
            exactly the same speed no matter who’s pushing it (independent of the source) and no matter what color it is. 3 × 10⁵ in
            km, 3 × 10⁸ in meters.
          </Mnemonic>
          <ExamTip>
            This block covers Quiz 3 #3 (inseparable E and B fields), #7 and #8 (3 × 10⁸ m/s, independent of the source), #9 (blue vs
            yellow photons differ in everything except speed), #11 (450 nm beats 580 nm in energy) and #12 (light is both wave and
            particle). Expect variants with other wavelength pairs, Rømer’s Jupiter-moon method, and “brighter light = more photons, not
            stronger photons.”
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'em-spectrum',
      title: 'The Electromagnetic Spectrum & Atmospheric Windows',
      subtitle: 'Radio → gamma, visible 400–700 nm, units, what reaches the ground',
      images: [
        { src: IMG + 'ch03_s014_1.jpg', alt: 'Vertical chart of the electromagnetic spectrum from radio waves (longest wavelength, lowest energy) at the bottom through microwaves, infrared, visible, ultraviolet and X-rays to gamma rays (shortest wavelength, highest energy) at top, with the visible band expanded from 700 nm red to 400 nm violet and everyday examples', caption: 'Slide 14 — Fig 3-6: the electromagnetic spectrum. Visible light (400–700 nm) is a tiny sliver; everyday uses shown at right.' },
        { src: IMG + 'ch03_s015_1.jpg', alt: 'Diagram of how far each band of electromagnetic radiation penetrates Earth’s atmosphere; visible and radio reach the ground while gamma, X-ray and most UV and IR are absorbed high up', caption: 'Slide 15 — Fig 3-7: atmospheric “windows.” Visible light, radio, microwaves, near-IR and near-UV reach the surface.' },
        { src: IMG + 'ch03_s013_1.jpg', alt: 'Photo of a prism spectrum with thermometers placed in the colors and just beyond the red end; the thermometer beyond red reads warmest', caption: 'Slide 13 — Fig 3-5: Herschel’s experiment. The warmest thermometer sits beyond the red, heated by invisible infrared.' }
      ],
      content: (
        <>
          <p>
            In 1800 <strong>William Herschel</strong> spread sunlight with a prism and laid thermometers in the different colors. The
            thermometer placed just <em>beyond</em> the red end, where no light was visible, got the warmest of all. Something invisible
            was heating it. That radiation is <strong>infrared</strong>: invisible to the eye, but you can feel it as heat. Ultraviolet was
            found beyond the violet end soon after. Visible light turned out to be one thin slice of a much bigger family.
          </p>
          <p>
            The full range of electromagnetic radiation is the <strong>electromagnetic spectrum</strong>. From longest to shortest
            wavelength it runs: <strong>radio waves → microwaves → infrared → visible light → ultraviolet → X-rays → gamma rays</strong>.
            These are all the same thing: photons made of oscillating electric and magnetic fields, moving at c. The <em>only</em>{' '}
            fundamental difference between them is wavelength, and therefore frequency and energy per photon. The names are historical
            labels based on how each band was found, made or used (cell phones use radio, ovens microwaves, TV remotes infrared, hospitals
            X-rays and gamma rays).
          </p>
          <Figure caption="The spectrum order with the rule that goes with it: as wavelength shrinks, frequency and photon energy rise. ✓ = reaches Earth’s surface.">
            <EMSpectrum maxWidth={640} />
          </Figure>
          <Table
            headers={['Band (long → short λ)', 'Approx. wavelength', 'Energy per photon', 'Reaches the ground?', 'Astronomy example']}
            rows={[
              ['Radio', 'longer than ~10 cm (to km)', 'lowest', 'Yes (radio window)', 'cold gas, pulsars, galaxy jets'],
              ['Microwave', '~1 mm – 10 cm', 'very low', 'Mostly', 'cosmic background radiation'],
              ['Infrared (IR)', '~700 nm – 1 mm', 'low', 'Only short-λ (near) IR; most absorbed by water vapor and CO₂', 'dust, forming stars, cool objects'],
              ['Visible', '400 nm (violet) – 700 nm (red)', 'medium', 'Yes (optical window)', 'stars, planets, galaxies'],
              ['Ultraviolet (UV)', '~10 – 400 nm', 'high', 'Only long-λ (near) UV; ozone absorbs the rest', 'hot young stars'],
              ['X-ray', '~0.01 – 10 nm', 'very high', 'No, space only', 'million-degree gas, black-hole disks'],
              ['Gamma ray', 'shorter than ~0.01 nm', 'highest', 'No, space only', 'explosions, nuclear processes']
            ]}
          />
          <p>
            <strong>Units.</strong> Visible wavelengths are tiny, so astronomers use <strong>nanometers</strong> (1 nm = 10⁻⁹ m) or{' '}
            <strong>angstroms</strong> (1 Å = 10⁻¹⁰ m, so 400 nm = 4000 Å). Infrared is often given in <strong>micrometers</strong>{' '}
            (1 μm = 10⁻⁶ m = 1000 nm). Visible light runs only from about <strong>400 nm (violet) to 700 nm (red)</strong>.
          </p>
          <p>
            <strong>Atmospheric “windows.”</strong> Earth’s air blocks most of the spectrum. The bands that reach the surface are{' '}
            <strong>visible light, radio waves, microwaves, short-wavelength infrared and long-wavelength ultraviolet</strong>.
            Everything else is absorbed or scattered by gases at different heights: gamma rays and X-rays high up, most UV by ozone, and
            most IR by water vapor and carbon dioxide. So optical and radio astronomy can be done from the ground. Infrared astronomy needs
            high, dry mountaintops, airplanes or space. UV, X-ray and gamma-ray astronomy must be done from space. (There are no literal
            windows; astronomers just use the word for the wavelength ranges that get through.)
          </p>
          <Mnemonic title="EM spectrum order, long → short: R M I V U X G" means="Radio, Microwave, Infrared, Visible, Ultraviolet, X-ray, Gamma (longest wavelength to shortest).">
            “<strong>R</strong>andy <strong>M</strong>oms <strong>I</strong>nsert <strong>V</strong>ibrators <strong>U</strong>sing{' '}
            <strong>X</strong>tra <strong>G</strong>rease.” Read it left to right and the waves get shorter. (The textbook prints a little
            “R I V U X G” strip under its photos, the same order minus microwaves, with the band the picture was taken in circled.)
          </Mnemonic>
          <Mnemonic title="Which end is which" means="Long wavelength = low frequency = low-energy photons (radio). Short wavelength = high frequency = high-energy photons (gamma).">
            Radio waves are long and limp: low frequency, wimpy photons that pass harmlessly through you. Gamma rays are short and
            rock-hard: high frequency, the most energetic photons there are, and they’ll wreck your DNA. Shorter is harder.
          </Mnemonic>
          <Mnemonic title="What gets through the atmosphere raw" means="Visible and radio (plus microwaves, near-IR, near-UV) reach the ground; X-rays, gamma rays, most UV and most IR need space telescopes.">
            Earth’s atmosphere only lets <strong>R</strong>adio and <strong>V</strong>isible in bareback. X-rays and gamma rays get
            blocked at the door, and most IR and UV are turned away too. If you want those, you have to go up to space for them.
          </Mnemonic>
          <ExamTip>
            Quiz 3 #4 (1 nm = 10⁻⁹ m), #5 (visible = 400–700 nm), #6 (all forms of light are EM radiation), #10 (X-rays and radio differ
            only in wavelength), #13 (longest = radio) and #14 (shortest = gamma) all come from this block. Expect the reverse versions
            (highest energy = gamma; lowest frequency = radio), “which reaches the ground,” and why X-ray telescopes must be in orbit.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'reflecting-telescopes',
      title: 'Reflecting Telescopes',
      subtitle: 'Newton’s reflector, the law of reflection, focal points, Newtonian / Cassegrain / coudé / prime focus',
      images: [
        { src: IMG + 'ch03_s016_1.jpg', alt: 'Replica of Isaac Newton’s small reflecting telescope from 1672 on a ball mount', caption: 'Slide 16 — Fig 3-8: replica of Newton’s 1672 reflector, with a 3-cm (1.3-in.) spherical mirror and 40× magnification.' },
        { src: IMG + 'ch03_s017_1.jpg', alt: 'Two diagrams: a light ray hitting a flat mirror with equal angles of incidence and reflection, and a concave parabolic mirror bringing parallel rays to a focal point with the focal length marked', caption: 'Slides 17–18 — Fig 3-9a,b: angle of incidence = angle of reflection; a concave parabolic mirror brings parallel rays to a focal point.' },
        { src: IMG + 'ch03_s021_1.jpg', alt: 'Four telescope tubes: Newtonian focus with a flat secondary sending light out the side; Cassegrain focus with a curved secondary sending light back through a hole in the primary; Nasmyth and coudé focus with a tertiary mirror sending light to a remote focal point; prime focus with the focal point inside the tube', caption: 'Slide 21 — Fig 3-11: (a) Newtonian, (b) Cassegrain, (c) Nasmyth/coudé, (d) prime focus.' }
      ],
      content: (
        <>
          <p>
            Galileo’s 1609 telescope used lenses. <strong>Isaac Newton built the first reflecting telescope</strong>, which uses a curved
            mirror instead of a lens to collect light. The replica of his 1672 instrument has a mirror only 3 cm (1.3 in.) across and
            magnifies 40×, meaning things look 40 times larger in angle than to the naked eye. Today <strong>every large research
            telescope is a reflector</strong>.
          </p>
          <p>
            <strong>Reflection.</strong> When light bounces off a mirror, the <strong>angle of incidence equals the angle of
            reflection</strong> (both measured from a line perpendicular to the surface). A flat mirror only redirects light. A{' '}
            <strong>concave</strong> mirror ground into a <strong>parabolic</strong> shape sends every incoming parallel ray to one spot,
            the <strong>focal point</strong>. The distance from the mirror to the focal point is the <strong>focal length</strong>. The big
            light-collecting mirror at the bottom of the tube is the <strong>primary mirror</strong>.
          </p>
          <AnchorImage src={IMG + 'ch03_s020_1.jpg'} alt="Light rays spreading out from a star in all directions; far away, only rays traveling in nearly the same direction reach a telescope, so they arrive parallel" caption="Slide 20 — Fig 3-10: rays from a distant star that reach us are essentially parallel." />
          <p>
            <strong>Why the rays are parallel.</strong> A star sends light out in all directions, but after crossing trillions of
            kilometers the only rays that land on your mirror are the ones heading in essentially the same direction, so they arrive
            parallel. A point-like star focuses to a point. An <strong>extended object</strong> such as the Moon, a planet or a nebula
            forms a whole image spread over a <strong>focal plane</strong>, and that is where the camera or detector goes.
          </p>
          <p>
            <strong>Getting the light out of the tube.</strong> The primary’s focal point sits <em>in front of</em> the mirror, right in
            the path of the incoming light. Designers therefore add a <strong>secondary mirror</strong> to send the light somewhere
            convenient, and you look at the image through an <strong>eyepiece</strong>, a small, short-focal-length lens that makes the
            rays parallel again so your eye can focus them.
          </p>
          <Table
            headers={['Design', 'Where the light goes', 'Who uses it']}
            rows={[
              [<strong key="n">Newtonian focus</strong>, 'A flat secondary mirror at 45° sends the light out through the SIDE of the tube to the eyepiece', 'Popular with amateur astronomers'],
              [<strong key="c">Cassegrain focus</strong>, 'A curved (convex) secondary reflects light BACK DOWN through a hole in the center of the primary; instruments mount behind the mirror', 'Very common research design'],
              [<strong key="k">Nasmyth / coudé focus</strong>, 'A third (tertiary) mirror sends the light sideways out along the mount’s axis to a platform (Nasmyth) or to a separate fixed room (coudé)', 'Research: big, heavy instruments that can’t ride on the tube'],
              [<strong key="p">Prime focus</strong>, 'No secondary; the detector sits right at the primary’s focal point inside the tube', 'Research: very large telescopes, where the detector blocks only a little light']
            ]}
          />
          <AnchorImage src={IMG + 'ch03_s019_1.jpg'} alt="Cutaway of a Newtonian telescope: the primary mirror reflects light up to a flat secondary mirror that sends it out the side to an eyepiece; a dashed line shows where the focal point would be without the secondary" caption="Slide 19 — Fig 3-9c: Newtonian telescope. The flat secondary diverts light to an eyepiece on the side." />
          <p>
            <strong>Doesn’t the secondary mirror leave a hole in the picture?</strong> No. Because the incoming rays are parallel,{' '}
            <em>every part</em> of the primary mirror receives light from <em>every part</em> of the object. Blocking the center removes a
            little light (the image gets slightly dimmer), but the remaining ring of mirror still builds the whole image.
          </p>
          <AnchorImage src={IMG + 'ch03_s022_1.jpg'} alt="Diagram showing light from every part of a crescent Moon reflecting off a single small region of the primary mirror and reconstructing the entire crescent at the eyepiece" caption="Slide 22 — Fig 3-12: any unblocked patch of the primary rebuilds the whole crescent Moon, so the secondary makes no hole." />
          <Mnemonic title="Where each focus sends it" means="Newtonian = out the side (flat secondary); Cassegrain = back through a hole in the primary; Nasmyth/coudé = off to a separate platform/room; prime = right at the focal point.">
            The Newtonian pulls out and finishes off to the side. The Cassegrain goes out the back door, through a hole in the bottom of
            the primary. The coudé takes it to a private back room. Prime focus finishes right where it lands.
          </Mnemonic>
          <ExamTip>
            Quiz 3 #15 asked who built the first reflecting telescope (Newton, not Galileo, whose telescope was a refractor). The test bank
            also asks how a Newtonian differs from a Cassegrain (out the side vs back through a hole in the primary) and why the secondary
            mirror doesn’t black out the middle of the image.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'three-powers',
      title: 'Light-Gathering Power, Resolution & Magnification',
      subtitle: 'The three jobs of a telescope and how mirror size controls them',
      images: [
        { src: IMG + 'ch03_s024_1.jpg', alt: 'Two photographs of the Andromeda Galaxy taken with equal exposure and magnification through a small and a large telescope; the large-telescope image is much brighter', caption: 'Slides 24–25 — Fig 3-13: same exposure, same magnification. The bigger mirror collects more light and gives a brighter image.' },
        { src: IMG + 'ch03_s026_1.jpg', alt: 'Two images of part of the Andromeda Galaxy: a blurry low-resolution view from a small telescope and a sharp view from a larger telescope showing individual stars and gas clouds', caption: 'Slide 26 — Fig 3-14: a bigger diameter resolves finer detail. A longer exposure on the small telescope would only brighten, not sharpen.' },
        { src: IMG + 'ch03_s027_1.jpg', alt: 'Two images of the Moon at low magnification and at four times higher magnification through the same telescope', caption: 'Slide 27 — Fig 3-15: the same telescope magnifies more or less depending on the eyepiece’s focal length.' }
      ],
      content: (
        <>
          <p>
            A telescope has three jobs, and the deck lists them <strong>in order of importance</strong>: <strong>(1) gather light</strong>,{' '}
            <strong>(2) resolve detail</strong>, <strong>(3) magnify</strong>. Beginners assume magnification is the point. Astronomers
            care most about collecting light, because most objects are faint, and a brighter image is what lets you photograph them, take
            their spectra, and see fainter things farther away.
          </p>
          <p>
            <strong>1. Light-gathering power</strong> is set by the <strong>area</strong> of the primary mirror (or objective lens). Area
            grows with the square of the diameter (A = π(D/2)²), so a mirror with <strong>twice the diameter has 4 times the area and
            collects 4 times as much light</strong> in the same amount of time. Triple the diameter and you get 9 times the light. That is
            why astronomers keep building bigger mirrors.
          </p>
          <Figure caption="Doubling the diameter quadruples the collecting area, but only doubles the detail you can resolve.">
            <ApertureScaling maxWidth={460} />
          </Figure>
          <p>
            <strong>2. Resolution</strong> (<strong>angular resolution</strong>) measures the clarity of an image. Specifically, it is the
            smallest angle between two points, such as two close stars, at which they can still be seen as separate. A smaller angle means
            better resolution. Resolution improves in proportion to diameter: <strong>twice the diameter → twice the detail</strong>. It
            also depends on wavelength (longer waves blur more, which is why radio dishes must be enormous) and, for ground telescopes, on
            the turbulence of the air. Taking a longer exposure makes a blurry image <em>brighter</em>, but it never makes it{' '}
            <em>sharper</em>.
          </p>
          <p>
            <strong>3. Magnification</strong> is how much larger an object appears (in angle) than it does to the naked eye. You set it
            with the eyepiece: <strong>magnification = focal length of the objective ÷ focal length of the eyepiece</strong>. Swap in a
            shorter-focal-length eyepiece and the magnification goes up. A mirror twice the diameter supports twice the maximum useful
            magnification. Beyond that limit, extra magnification just makes a bigger blur (“empty magnification”), because no new detail
            has been resolved.
          </p>
          <Eq label="magnification" note="both focal lengths in the same units (e.g. mm)">M = f(objective) ÷ f(eyepiece)</Eq>
          <Table
            headers={['Power', 'What it means', 'Depends on', 'Double the diameter →']}
            rows={[
              [<strong key="l">Light-gathering</strong>, 'How bright/faint an image you can get; MOST important', 'Area ∝ D²', '4× the light'],
              [<strong key="r">Resolution</strong>, 'Smallest angle between two points you can tell apart (clarity)', '∝ D (and wavelength, air)', '2× the detail'],
              [<strong key="m">Magnification</strong>, 'How much bigger the object looks; LEAST important', 'f(objective) ÷ f(eyepiece)', '2× the maximum useful magnification']
            ]}
          />
          <Worked
            title="Worked example — how much more light? (ratio of diameters, squared)"
            given="Keck mirror D = 10 m; Hubble mirror D = 2.4 m"
            steps={[
              'Light-gathering ratio = (D₁ ÷ D₂)².',
              '(10 ÷ 2.4)² = (4.17)² ≈ 17.',
              'Resolution ratio is just D₁ ÷ D₂ ≈ 4.2 (in principle; Keck must also fight the atmosphere, see the next blocks).'
            ]}
            answer="Keck collects ≈ 17× as much light as Hubble"
          />
          <Worked
            title="Worked example — magnification with two eyepieces"
            given="Objective (primary) focal length = 1200 mm; eyepieces of 30 mm and 10 mm"
            steps={[
              'M = f(objective) ÷ f(eyepiece).',
              '30-mm eyepiece: 1200 ÷ 30 = 40×.',
              '10-mm eyepiece: 1200 ÷ 10 = 120×.',
              'Light-gathering power and resolution don’t change at all, because the mirror is the same.'
            ]}
            answer="40× and 120×. Shorter eyepiece focal length = more magnification"
          />
          <Callout kind="warn" title="Don’t mix up the three">
            “Can just barely tell two close stars apart” = <strong>resolution</strong> (Quiz 3 #20). “Brighter image of a faint galaxy” ={' '}
            <strong>light-gathering power</strong>. “Moon looks bigger” = <strong>magnification</strong>. Only light-gathering goes as D²;
            the other two go as D.
          </Callout>
          <Mnemonic title="Size matters, and it’s squared" means="Priority: gather light > resolve > magnify. Light-gathering ∝ D² (2× D → 4× light); resolution ∝ D (2× D → 2× detail); magnification is just the eyepiece.">
            For a telescope it’s girth, not zoom. Double the width of your mirror and it takes in 4× as much (area goes as D²). You also
            get 2× the detail. Magnification is the eyepiece showing off: it’s the least important thing, and cranking it past what the
            mirror can resolve just gives you a bigger blur.
          </Mnemonic>
          <ExamTip>
            Quiz 3 #20 asked which property is measured by the angle between two barely separable stars (resolution). The test bank also
            asks “double the aperture → ? light-gathering and ? resolution” (4× and 2×), magnification = f(objective) ÷ f(eyepiece), and which
            function matters most (light-gathering). Practice the D² ratio: 3× the diameter → 9× the light; 4× → 16×.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'refracting-telescopes',
      title: 'Refraction & Refracting Telescopes',
      subtitle: 'Lenses, focal planes, the Yerkes giant, chromatic aberration and why refractors lost',
      images: [
        { src: IMG + 'ch03_s029_1.jpg', alt: 'Two diagrams: a light ray bending as it enters and leaves a flat pane of glass and leaving in its original direction, and a convex lens bringing parallel rays to a focal point at the focal length', caption: 'Slides 29–30 — Fig 3-16a,b: flat glass bends light in and back out (no net change); a convex lens brings parallel rays to a focus.' },
        { src: IMG + 'ch03_s034_1.jpg', alt: 'Refracting telescope diagram: a large long-focal-length objective lens focuses light to the focal plane and a small short-focal-length eyepiece re-straightens the rays', caption: 'Slide 34 — Fig 3-18: a refractor = big, long-focal-length objective lens + small, short-focal-length eyepiece.' },
        { src: IMG + 'ch03_s037_1.jpg', alt: 'A single lens focusing blue light closer and red light farther away, and a flower photo with colored fringes on the petal edges', caption: 'Slide 37 — Fig 3-21: chromatic aberration. Each color focuses at a different distance, leaving colored fringes.' }
      ],
      content: (
        <>
          <p>
            <strong>Refraction</strong> is the change in direction of a light ray when it passes into or out of a transparent material such
            as glass or water. A ray entering a denser medium (air → glass) bends toward the perpendicular to the surface, and it bends back
            when it leaves. Through a flat pane with parallel sides, the two bends cancel and the light continues in its original
            direction. Shape the glass into a <strong>convex lens</strong> (thicker in the middle) and parallel rays converge to a{' '}
            <strong>focal point</strong>. Just as with mirrors, the lens-to-focus distance is the <strong>focal length</strong>.
          </p>
          <AnchorImage src={IMG + 'ch03_s031_1.jpg'} alt="A straw in a glass beaker of liquid; seen through the curved side of the glass, the straw looks magnified and offset" caption="Slides 31–32 — Fig 3-16c: the curved side of the glass acts like a lens and magnifies the straw; the flat surface on top doesn’t." />
          <p>
            Light from an extended object, such as the Moon, focuses into an image on the <strong>focal plane</strong> rather than at a
            single point, just as with mirrors.
          </p>
          <AnchorImage src={IMG + 'ch03_s033_1.jpg'} alt="A lens forming an inverted image of an extended object on the focal plane at one focal length" caption="Slide 33 — Fig 3-17: extended objects form an image on the focal plane." />
          <p>
            <strong>The refracting telescope.</strong> A <strong>refractor</strong> has a large, long-focal-length{' '}
            <strong>objective lens</strong> at the front that collects and focuses the light, and a small, short-focal-length{' '}
            <strong>eyepiece lens</strong> at the back that re-straightens the rays for your eye. Together they brighten, resolve and
            magnify the image formed at the objective’s focal plane. Galileo’s telescopes were refractors. The{' '}
            <strong>largest refractor</strong>, built in the late 1800s at <strong>Yerkes Observatory</strong> near Chicago, has a lens
            102 cm (40 in.) across in a tube 19⅓ m (63½ ft) long. Compare that with today’s 8–10 m mirrors.
          </p>
          <AnchorImage src={IMG + 'ch03_s035_1.jpg'} alt="The giant Yerkes Observatory refracting telescope, a very long tube on a massive mount inside a dome" caption="Slide 35 — Fig 3-19: Yerkes 102-cm (40-in.) refractor, still the largest refractor; its tube is over 19 m long." />
          <p>
            <strong>Why refractors hit a wall.</strong> Lenses have built-in problems that mirrors avoid:
          </p>
          <ul className="list-disc ml-6 space-y-1 text-sm">
            <li><strong>Spherical lens surfaces</strong> refract rays passing through different distances from the center by different amounts, so they don’t share one focal point and the image blurs.</li>
            <li><strong>Chromatic aberration.</strong> Because refraction depends on wavelength (the prism effect), a single lens has a different focal length for each color: blue focuses closer, red farther. Stars get colored halos.</li>
            <li><strong>Sagging.</strong> A lens can only be held by its <em>edges</em> (anything behind it would block the light), so a big, heavy lens sags under its own weight and distorts the image. A mirror can be supported across its entire back.</li>
            <li><strong>Bubbles and impurities</strong> inside the glass cause unwanted refractions. With a mirror the light never enters the glass, so only the surface has to be perfect.</li>
            <li><strong>Glass absorbs some wavelengths</strong> (especially UV and IR), so not all light passes through equally.</li>
            <li><strong>Long tubes.</strong> Objective lenses need long focal lengths, so big refractors need huge tubes and domes.</li>
          </ul>
          <AnchorImage src={IMG + 'ch03_s036_1.jpg'} alt="A lens with spherical surfaces focusing rays that pass near its edge closer than rays passing near its center" caption="Slide 36 — Fig 3-20: a spherical lens focuses edge rays and center rays at different points, giving a blurry image." />
          <p>
            The fix for chromatic aberration is an <strong>achromatic lens</strong>: two lenses of different shapes and types of glass
            cemented together so that different colors are brought to the <em>same</em> focus. Achromats are used in cameras, binoculars
            and many small telescopes. Mirrors don’t need this fix at all. Reflection doesn’t depend on wavelength, so every color bounces
            to the same focal point.
          </p>
          <AnchorImage src={IMG + 'ch03_s038_1.jpg'} alt="An achromatic doublet lens bringing red and blue light to the same focus, and the same flower photo without colored fringes" caption="Slide 38 — Fig 3-22: an achromatic lens (two glasses) focuses colors together; the fringes disappear." />
          <Figure caption="A refractor bends light through glass; a reflector bounces it off a mirror. Both bring parallel rays to a focal point at one focal length.">
            <LensVsMirror maxWidth={620} />
          </Figure>
          <Table
            headers={['', 'Refractor (lenses)', 'Reflector (mirrors)']}
            rows={[
              ['Collects light with', 'Objective lens; light passes THROUGH glass', 'Primary mirror; light BOUNCES off the surface'],
              ['Chromatic aberration', 'Yes, unless achromatic', 'No, reflection treats all colors the same'],
              ['Support', 'Edges only, so big lenses sag', 'Entire back can be supported'],
              ['Glass quality', 'Whole lens must be flawless and clear', 'Only the reflective surface matters'],
              ['Wavelengths', 'Glass absorbs some UV and IR', 'Reflects a wide range'],
              ['Largest built', 'Yerkes, 1.02 m (1890s)', '8–10 m single or segmented mirrors (Keck, LBT…)']
            ]}
          />
          <Mnemonic title="Refractor vs reflector" means="Refractors push light THROUGH glass (chromatic aberration, sagging, bubbles, absorption); reflectors bounce it off a mirror supported from behind, so all big research telescopes are reflectors.">
            A refractor is a giant glass dildo: the light has to go all the way through the glass, it can only be held by the edges so
            it sags, any bubble in it ruins the experience, and it leaves rainbow skid marks around everything (chromatic aberration). A
            reflector is the mirror on the ceiling: light just bounces off, you can bolt it up from behind, and every color lands in the
            same spot. That’s why every big boy in the field is a reflector.
          </Mnemonic>
          <ExamTip>
            No Quiz 3 question asked about refractors directly, but the test bank does: “Why are the largest telescopes reflectors?”
            (lenses sag, chromatic aberration, bubbles, absorption) and “What causes chromatic aberration?” (different wavelengths refract
            by different amounts). Remember that the largest refractor (Yerkes, 102 cm) is tiny next to modern 10-m mirrors.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'modern-optical',
      title: 'Mirrors, CCDs, Seeing & Adaptive Optics',
      subtitle: 'Spherical aberration, spin-cast and segmented mirrors, CCD detectors, twinkling, light pollution, Hubble',
      images: [
        { src: IMG + 'ch03_s040_1.jpg', alt: 'Three diagrams: a spherical mirror sending edge rays and center rays to different focal points, a parabolic mirror focusing them all to one point, and a Schmidt corrector plate in front of a spherical mirror', caption: 'Slide 40 — Fig 3-23: spherical aberration (a) is fixed by a parabolic mirror (b) or a Schmidt corrector plate (c).' },
        { src: IMG + 'ch03_s047_1.jpg', alt: 'Three images of Neptune: a blurry one from a ground telescope without adaptive optics, a sharp one from the same telescope with adaptive optics, and one from the Hubble Space Telescope', caption: 'Slide 47 — Fig 3-30: Neptune from the ground without adaptive optics (a), with adaptive optics (b), and from Hubble (c).' },
        { src: IMG + 'ch03_s048_1.jpg', alt: 'The twin Keck telescope domes on Mauna Kea, with an inset looking down at the segmented primary mirror made of hexagons', caption: 'Slide 48 — Fig 3-31: the twin 10-m Keck telescopes; each primary is 36 hexagonal 1.8-m segments.' }
      ],
      content: (
        <>
          <p>
            Mirrors have a problem of their own. A mirror with a <em>spherical</em> curve doesn’t bring all rays to one point. Rays hitting
            near the edge focus slightly closer than rays hitting near the center, and the image blurs. This is{' '}
            <strong>spherical aberration</strong>. There are two fixes: grind the mirror into a <strong>parabolic</strong> shape, which
            focuses all parallel rays to one point, or put a <strong>Schmidt corrector plate</strong> (a thin, specially curved lens) in
            front of a spherical mirror so the rays all converge. (The Hubble Space Telescope’s mirror was ground slightly wrong and
            launched in 1990 with spherical aberration. Corrective optics installed by astronauts in 1993 fixed it, and slide 46 shows that
            first servicing mission.)
          </p>
          <AnchorImage src={IMG + 'ch03_s041_1.jpg'} alt="Glass chunks loaded into a large cylindrical rotating furnace, and the finished spin-cast mirror with a honeycomb back" caption="Slide 41 — Fig 3-24: spin-casting an 8.4-m mirror for the Large Binocular Telescope. A spinning liquid surface naturally takes a parabolic shape." />
          <p>
            <strong>Making giant mirrors.</strong> For each 8.4-m mirror of the Large Binocular Telescope in Arizona, 40,000 pounds of glass
            were melted at 1450 K in a <strong>rotating furnace</strong>. The surface of a spinning liquid curves naturally into a
            parabola, so the cooled mirror needs only final polishing and a reflective coating. The other route is{' '}
            <strong>segmented mirrors</strong>. Each 10-m <strong>Keck telescope</strong> on Mauna Kea, Hawaii, is made of 36 hexagonal
            segments 1.8 m across, held in alignment by computer so they act like one 10-m mirror with that mirror’s light-gathering,
            resolving and magnifying power. Computer-controlled adjustment of a mirror’s shape and alignment to counter sagging,
            wind and temperature changes is called <strong>active optics</strong>.
          </p>
          <p>
            <strong>Better detectors: CCDs.</strong> Astronomers rarely look through eyepieces anymore. A{' '}
            <strong>charge-coupled device (CCD)</strong> is a chip covered with millions of tiny light-sensitive squares called{' '}
            <strong>pixels</strong>. Each pixel builds up electric charge in proportion to the light that hits it, and the chip is read out
            straight to a computer. CCDs record most of the photons that hit them, while photographic plates captured only a few percent,
            so in the same exposure a CCD shows far fainter stars and galaxies. That is why <strong>CCDs replaced photographic plates</strong>.
            Mosaics of many CCDs make giant cameras: the Canada-France-Hawaii Telescope uses 40 CCDs with 378 million pixels. CCDs are used
            from infrared to X-ray wavelengths, and color pictures are built by combining exposures taken through colored filters.
          </p>
          <AnchorImage src={IMG + 'ch03_s042_1.jpg'} alt="A mosaic of 40 CCD chips in a camera, and a detailed image of the Rosette Nebula taken with it" caption="Slide 42 — Fig 3-25: a 40-CCD, 378-megapixel mosaic and the Rosette Nebula (5000 ly away) imaged with it." />
          <AnchorImage src={IMG + 'ch03_s043_1.jpg'} alt="Three views of the same star field through the same 4-m telescope: a photographic negative, a CCD negative showing many more faint stars and galaxies, and a color CCD composite" caption="Slide 43 — Fig 3-26: same telescope, same sky. The CCD (b) reveals faint objects missing from the photograph (a)." />
          <p>
            <strong>The atmosphere fights back.</strong> Pockets of air at different temperatures constantly drift across the line of
            sight. Each pocket refracts starlight slightly differently, so a star’s image jitters and flickers. That is{' '}
            <strong>twinkling</strong>, and it smears a star into a small blob called the <strong>seeing disk</strong>. Observatories are
            built on high, dry mountains (Mauna Kea, the Chilean Andes) to get above as much air as possible. They also need dark skies.{' '}
            <strong>Light pollution</strong> from cities washes out faint stars, though since 1972 local ordinances have partly controlled
            it.
          </p>
          <AnchorImage src={IMG + 'ch03_s044_1.jpg'} alt="The same star field photographed from a ground-based telescope with blurred, twinkling stars and from the Hubble Space Telescope with sharp points" caption="Slide 44 — Fig 3-27: the same star field from the ground (blurred by twinkling) and from Hubble (sharp)." />
          <AnchorImage src={IMG + 'ch03_s045_1.jpg'} alt="New York City skyline photographed from under the Brooklyn Bridge in 1955 and in 2010, with the 2010 sky much brighter from city lights" caption="Slide 45 — Fig 3-28: light pollution over New York, 1955 vs 2010." />
          <p>
            <strong>Two ways to beat twinkling.</strong> (1) <strong>Go above the air.</strong> The <strong>Hubble Space Telescope</strong>{' '}
            (launched 1990, 2.4-m mirror) orbits above the atmosphere, so it has no twinkling, and it observes infrared, visible and
            ultraviolet light. (2) <strong>Adaptive optics.</strong> A ground telescope measures how the air is distorting a reference star
            (or an artificial laser “star”) and reshapes a thin, flexible mirror many times per second to cancel the distortion. With active
            and adaptive optics, large ground-based telescopes now reach resolution comparable to Hubble’s.
          </p>
          <AnchorImage src={IMG + 'ch03_s046_1.jpg'} alt="The Hubble Space Telescope hovering above the space shuttle cargo bay with Earth in the background" caption="Slide 46 — Fig 3-29: Hubble in 1993 after its first servicing mission. It observes in IR, visible and UV." />
          <Table
            headers={['Problem', 'Cause', 'Fix']}
            rows={[
              ['Spherical aberration', 'Spherically curved mirror (or lens): edge rays and center rays focus at different points', 'Parabolic mirror, or a Schmidt corrector plate'],
              ['Chromatic aberration', 'A lens refracts each color by a different amount', 'Achromatic lens, or use a mirror'],
              ['Mirror sag / misalignment', 'Gravity, wind and temperature bend big mirrors or segments', 'Active optics (computer-controlled supports)'],
              ['Twinkling / seeing', 'Turbulent air refracts starlight in shifting directions', 'Adaptive optics, high mountain sites, or go to space'],
              ['Faint objects lost', 'Film records only a few % of photons', 'CCDs (most photons recorded, digital)'],
              ['Bright sky', 'City lights (light pollution)', 'Remote dark sites, lighting ordinances']
            ]}
          />
          <Mnemonic title="Chromatic vs spherical aberration" means="Chromatic = color problem from lenses (fix: achromatic lens or mirror). Spherical = shape problem from spherical curves (fix: parabolic mirror or Schmidt corrector plate).">
            CHROMatic = CHROMA = color. The cheap lens leaves rainbow skid marks because every color focuses in a different spot. SPHERICAL
            = wrong-shaped bowl. The rays from the edge miss the target like a drunk guy at a urinal. Reshape the bowl into a parabola, or
            hand him a Schmidt plate to aim with.
          </Mnemonic>
          <Mnemonic title="Adaptive vs active optics" means="Adaptive optics = fast correction for atmospheric twinkling; active optics = slower correction of the mirror’s own shape and alignment.">
            ADAPTive optics ADAPTS to the AIR. The atmosphere keeps farting warm air across your view, so the flexible mirror twitches
            hundreds of times a second to un-blur it. ACTIVE optics is the mirror doing its own core workout: it keeps its shape against
            gravity and temperature.
          </Mnemonic>
          <ExamTip>
            Quiz 3 #18 asked why adaptive optics was developed (to cancel image distortion from Earth’s atmosphere, not spherical
            aberration or mirror sag). Quiz 3 #19 asked what replaced the photographic plate (the CCD). Variants: why stars twinkle, why
            Hubble is above the atmosphere, how to cure spherical aberration, and how Keck gets a 10-m mirror (36 segments).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'nonvisible-astronomy',
      title: 'Radio, Infrared, X-ray & Other Nonvisible Telescopes',
      subtitle: 'Radio dishes & interferometry, infrared through dust, grazing-incidence X-ray mirrors, all-sky maps',
      images: [
        { src: IMG + 'ch03_s049_1.jpg', alt: 'The constellation Orion shown three ways: a visible-light photograph, an ultraviolet image, and a false-color infrared view from the IRAS satellite showing glowing dust clouds', caption: 'Slide 49 — Fig 3-32: Orion in visible (a), ultraviolet (b) and infrared (c). Each wavelength shows different things.' },
        { src: IMG + 'ch03_s051_1.jpg', alt: 'Many white radio dishes of the Very Large Array spread along tracks in the New Mexico desert, with an inset of one dish’s secondary mirror assembly', caption: 'Slide 51 — Fig 3-34: the Karl G. Jansky Very Large Array, 27 dishes on a Y-shaped track that can be moved closer or farther apart.' },
        { src: IMG + 'ch03_s057_1.jpg', alt: 'Diagram of nested barrel-shaped X-ray mirrors in the Chandra X-ray telescope, with X-rays skimming off them at shallow grazing angles to reach a focus', caption: 'Slide 57 — Fig 3-39: X-rays are focused by grazing incidence, skimming off nested cylindrical mirrors (Chandra).' }
      ],
      content: (
        <>
          <p>
            Every band of the spectrum shows something different. Orion in visible light shows its stars. In ultraviolet, the hottest
            young stars glare. In infrared, huge clouds of warm dust and gas light up. To understand an object, astronomers want to see
            it at <em>every</em> wavelength, and each band needs its own kind of telescope.
          </p>
          <p>
            <strong>Radio telescopes.</strong> A radio telescope is a big concave dish that reflects radio waves to a focus, where a
            receiver (antenna) picks them up. It works just like a <strong>reflecting optical telescope</strong>, only with radio waves
            instead of visible light. Because radio waves are so long, the dish surface can even be metal mesh. Radio waves pass through
            clouds and interstellar dust, so radio astronomers can observe day or night, in bad weather, and see into dusty regions. The
            catch is <strong>resolution</strong>. Radio wavelengths are roughly a million times longer than visible ones, so a single dish
            sees only coarse detail even when it’s enormous. The Green Bank Telescope in West Virginia is a 100 m × 110 m oval with its
            receiver mounted off to the side, so no secondary mirror blocks the dish.
          </p>
          <AnchorImage src={IMG + 'ch03_s050_1.jpg'} alt="The Green Bank radio telescope: a huge off-axis oval dish with its receiver arm offset to one side" caption="Slide 50 — Fig 3-33: Green Bank’s 100-m × 110-m dish. The off-center focus means nothing blocks the incoming signal." />
          <p>
            <strong>Interferometry.</strong> The way around poor resolution is to link several dishes and combine their signals. An array of
            dishes spread over a distance can resolve detail as fine as a single dish as wide as the spread (the baseline), even though it
            collects only as much radiation as the dishes’ combined area. The main reason to build an interferometer is therefore{' '}
            <strong>sharper images (better angular resolution)</strong>, not more light. The <strong>Very Large Array (VLA)</strong> in
            New Mexico has 27 dishes on train tracks laid out in a Y. Close together, they survey wide areas of sky. Spread far apart, they
            zoom in on small areas at high resolution. <strong>Very-long-baseline interferometry (VLBI)</strong> links dishes across
            continents and reaches resolution finer than optical telescopes.
          </p>
          <AnchorImage src={IMG + 'ch03_s052_1.jpg'} alt="Saturn photographed in visible light from a spacecraft and a false-color VLA radio image of Saturn at 2-cm wavelength" caption="Slide 52 — Fig 3-35: Saturn in visible light (reflected sunlight) and in radio (2-cm emission, false color)." />
          <p>
            <strong>Infrared.</strong> Water vapor absorbs most infrared, so IR telescopes go on high, dry mountains, on airplanes, or into
            space. The <strong>Spitzer Space Telescope</strong> (launched 2003, 85-cm mirror) imaged planets, comets, dust around other
            stars, star-forming regions and distant galaxies. Infrared has two big advantages. Cool objects (dust, planets, newborn stars)
            glow in IR, and <strong>IR passes through interstellar dust that blocks visible light</strong>, so stars hidden inside or behind
            dust clouds appear in infrared images.
          </p>
          <AnchorImage src={IMG + 'ch03_s053_1.jpg'} alt="The Spitzer Space Telescope’s mirror assembly and an artist’s view of the observatory with an infrared image of a star-forming region" caption="Slide 53 — Fig 3-36: Spitzer’s 85-cm mirror and the observatory (launched 2003)." />
          <AnchorImage src={IMG + 'ch03_s054_1.jpg'} alt="Visible and infrared images of the Milky Way’s center and of the Trapezium cluster in Orion; the infrared views reveal many more stars hidden by dust" caption="Slide 54 — Fig 3-37: infrared passes through dust. Many more stars appear in the IR views (b, d) than in visible light (a, c)." />
          <p>
            <strong>Ultraviolet, X-ray and gamma rays</strong> are absorbed high in the atmosphere, so these telescopes must fly in space.
            X-rays are tricky to focus because <strong>X-rays hitting a mirror head-on penetrate it</strong> instead of reflecting. X-ray
            telescopes such as <strong>Chandra</strong> therefore use <strong>grazing incidence</strong>: the X-rays skim at a shallow angle
            off nested, barrel-shaped (cylindrical) mirrors that gently nudge them to a focus. The Sun looks completely different in X-rays,
            which show its million-degree outer atmosphere. Gamma-ray observatories such as <strong>Fermi</strong> map the most energetic
            events in the sky.
          </p>
          <AnchorImage src={IMG + 'ch03_s055_1.jpg'} alt="The inverted-V McMath-Pierce Solar Telescope at Kitt Peak with a visible-light image of the Sun, and an X-ray telescope carried by the space shuttle with an X-ray image of the glowing solar corona" caption="Slides 55–56 — Fig 3-38: the Sun in visible light (Kitt Peak) vs in X-rays (from space)." />
          <AnchorImage src={IMG + 'ch03_s058_1.jpg'} alt="Five all-sky maps in radio, infrared, visible, X-ray and gamma rays, each with the band of the Milky Way running horizontally across the middle" caption="Slide 58 — Fig 3-40: the whole sky in radio, infrared, visible, X-rays and gamma rays (Fermi). Most strong sources (except X-rays) lie in our Galaxy’s plane." />
          <Table
            headers={['Band', 'From the ground?', 'Telescope examples (deck)', 'What it shows best']}
            rows={[
              ['Radio', 'Yes', 'Green Bank dish, VLA, VLBI', 'cold gas, jets, pulsars; sees through dust; needs interferometry for detail'],
              ['Infrared', 'Only partly (high, dry sites)', 'Spitzer (85 cm, 2003), IRAS', 'cool dust, forming stars; sees through dust'],
              ['Visible', 'Yes', 'Keck, LBT, Hubble', 'stars, galaxies, planets'],
              ['Ultraviolet', 'No (ozone)', 'Hubble, UV satellites', 'hot young stars'],
              ['X-ray', 'No', 'Chandra (grazing-incidence mirrors)', 'million-degree gas, solar corona'],
              ['Gamma ray', 'No', 'Fermi', 'most violent, highest-energy events']
            ]}
          />
          <Mnemonic title="Interferometry" means="Linking widely separated radio dishes gives the resolution of one dish as wide as the separation (the main reason to do it); it doesn’t add much light-gathering.">
            Radio interferometry is a long-distance threesome. Spread the dishes wider and the picture gets sharper, because resolution
            comes from how far apart they are. It doesn’t make anybody collect much more, though: that only comes from total dish area.
          </Mnemonic>
          <ExamTip>
            Quiz 3 #16 asked what a radio telescope resembles (a reflecting optical telescope) and #17 asked why radio telescopes are linked
            in an interferometer (much better angular resolution). Expect variants on moving the VLA dishes apart, why infrared sees through
            dust, why X-ray telescopes use grazing incidence, and which bands require space.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'cosmic-rays-neutrinos-gw',
      title: 'Cosmic Rays, Neutrinos & Gravitational Waves',
      subtitle: 'Astronomy without light: primary/secondary cosmic rays, neutrino flavors, LIGO',
      images: [
        { src: IMG + 'ch03_s059_1.jpg', alt: 'Artist’s view of four cosmic-ray showers spreading down through the atmosphere, and photographed particle tracks in a cloud chamber', caption: 'Slide 59 — Fig 3-41: primary cosmic rays smash into the atmosphere and make showers of secondary cosmic rays; tracks in a cloud chamber.' },
        { src: IMG + 'ch03_s061_1.jpg', alt: 'The inside of the Sudbury Neutrino Observatory sphere lined with thousands of light detectors, and blue Cherenkov glow in a nuclear reactor pool', caption: 'Slide 61 — Fig 3-42: the Sudbury Neutrino Observatory, 2073 m underground, with ~9600 light detectors; (b) Cherenkov radiation glowing in a reactor.' },
        { src: IMG + 'ch03_s062_1.jpg', alt: 'The LIGO Hanford observatory with two perpendicular 4-km arms, a diagram of a passing gravitational wave stretching one arm and squeezing the other, the first detected signal from merging black holes at two detectors, and a world map of gravitational-wave observatories', caption: 'Slides 62–63 — Fig 3-44: LIGO’s 4-km arms, how a gravitational wave changes their lengths, the first black-hole-merger signal, and observatories worldwide.' }
      ],
      content: (
        <>
          <p>
            Light isn’t the only messenger from space. The chapter ends with three kinds of astronomy that don’t use electromagnetic
            radiation at all.
          </p>
          <p>
            <strong>Cosmic rays</strong> are badly named: they are <strong>not rays of light</strong>. They are{' '}
            <strong>high-energy, high-speed particles</strong>, mostly protons and other atomic nuclei plus some electrons. They come from
            the Sun (<strong>solar energetic particles</strong>), from other stars, and from more powerful sources such as supernova remnants
            colliding with interstellar gas and dust. Cosmic rays traveling through space are <strong>primary cosmic rays</strong>. When one
            slams into an atom in Earth’s upper atmosphere, it shatters it, and the debris particles, called{' '}
            <strong>secondary cosmic rays</strong>, smash into more atoms on the way down. The result is a cascade called a{' '}
            <strong>cosmic-ray shower</strong> that can spread over kilometers. Cosmic-ray observatories operate both on the ground and in
            space, and the tracks can be seen in a cloud chamber.
          </p>
          <p>
            <strong>Neutrinos</strong> are subatomic particles with <strong>very low mass</strong>, <strong>no electric charge</strong>, and
            almost no interaction with other matter. Trillions pass through your body every second, and most of them pass straight through
            the entire Earth. They are <strong>created during thermonuclear fusion</strong>, for example in the Sun’s core. Neutrinos come in{' '}
            <strong>three “flavors”: electron, muon and tau</strong>, and they can change from one flavor into another.
          </p>
          <p>
            <strong>The solar neutrino problem.</strong> The Sun’s fusion makes electron neutrinos. For decades, detectors caught{' '}
            <strong>only about one-third</strong> as many electron neutrinos as our model of solar fusion predicted. Was the model of the
            Sun wrong? No. Neutrinos turned out to <strong>have mass</strong>, which lets many electron neutrinos{' '}
            <strong>change into muon and tau neutrinos</strong> during the trip to Earth. Older detectors could only see the electron type.
            Once detectors could count all three flavors, the total matched the prediction. (Ch 11 revisits this with the Sun.)
          </p>
          <p>
            <strong>Catching ghosts.</strong> Neutrino detectors are built <strong>deep underground</strong> so that the rock above blocks
            cosmic rays and other particles, while neutrinos pass right through the rock. The <strong>Sudbury Neutrino Observatory</strong>{' '}
            sits 2073 m (6800 ft) down a nickel mine in Canada, around a tank of 1000 tons of water. Once in a long while a neutrino hits a
            particle in the tank, and the collision gives off a faint flash of blue <strong>Cherenkov radiation</strong> that some 9600 light
            detectors record.
          </p>
          <p>
            <strong>Gravitational waves</strong> (gravitational radiation, “gravity waves”) are <strong>ripples in the fabric of
            spacetime</strong> that spread out from violently vibrating or orbiting masses (especially “quadrupole” oscillations such as
            two objects whirling around each other). They <strong>travel at the speed of light</strong>. The first evidence was indirect: a
            pair of orbiting neutron stars is spiraling together at exactly the rate expected if the system is losing energy as
            gravitational waves. Then, in 2015, the <strong>Laser Interferometer Gravitational-Wave Observatory (LIGO)</strong> detected them
            directly from the <strong>merger of two black holes</strong>. A merger of two neutron stars has since been observed too. Each
            LIGO detector has two perpendicular arms 4 km long. A passing wave stretches one arm and squeezes the other by a tiny amount
            that lasers measure. Two detectors far apart (in Washington and Louisiana) must record the same signal to confirm it, and at
            least six such observatories operate, are under construction, or are planned worldwide.
          </p>
          <Table
            headers={['Messenger', 'What it is', 'How it’s detected', 'Key fact']}
            rows={[
              ['Cosmic rays', 'High-energy charged particles (not light)', 'Ground and space observatories; showers in the air', 'Primary in space → secondary showers in the atmosphere'],
              ['Neutrinos', 'Tiny-mass, chargeless, barely interacting particles from fusion', 'Huge water tanks deep underground; Cherenkov flashes', '3 flavors; change flavor → solved the solar neutrino problem'],
              ['Gravitational waves', 'Ripples in spacetime moving at c', 'LIGO: lasers in two 4-km arms', 'First direct detection: merging black holes']
            ]}
          />
          <Mnemonic title="Neutrino flavors: Every Man’s Tool (E, M, T)" means="Neutrinos come in electron, muon and tau flavors and change flavor in flight, which is why only ~1/3 of the Sun’s electron neutrinos arrive as electron neutrinos.">
            Neutrinos are the ghost hookups of physics. They pass straight through Earth without touching anybody, and they come in three
            flavors, <strong>E</strong>very <strong>M</strong>an’s <strong>T</strong>ool (electron, muon, tau). Over the trip from the Sun
            they keep switching flavors, so two-thirds of the electron ones show up as something else. The Sun wasn’t underperforming.
          </Mnemonic>
          <Mnemonic title="Primary vs secondary cosmic rays" means="Primary = the particle from space; secondary = debris particles after it hits the atmosphere, forming a cosmic-ray shower.">
            The primary cosmic ray is the money shot from space. The secondary cosmic rays are the splatter after it slams into the
            atmosphere, and the whole mess raining down is the cosmic-ray shower. And despite the name, none of it is light.
          </Mnemonic>
          <Mnemonic title="LIGO and gravitational waves" means="Gravitational waves are spacetime ripples traveling at c; LIGO’s perpendicular 4-km arms are stretched and squeezed by them; first detected from merging black holes.">
            When two black holes bang each other until they merge, spacetime itself shudders. LIGO’s two 4-km arms get stretched and
            squeezed in turn as the ripple passes, at the speed of light, and the lasers feel every stroke.
          </Mnemonic>
          <ExamTip>
            No Quiz 3 question covered this section, so expect fresh test-bank items: “Cosmic rays are…” (particles, not EM radiation),
            “What solved the solar neutrino problem?” (neutrinos have mass and change flavor), “Why are neutrino detectors underground?”
            (shield from cosmic rays), and “Gravitational waves travel at…” (the speed of light; first detected from merging black holes).
          </ExamTip>
        </>
      )
    }
  ],
  keyReview: {
    highYield: [
      <><strong>All light is electromagnetic radiation</strong>: oscillating electric and magnetic fields, perpendicular to each other and to the direction of travel. It carries no electric charge.</>,
      <><strong>Speed of light c = 3.0 × 10⁵ km/s = 3.0 × 10⁸ m/s</strong> in a vacuum, for every wavelength and independent of the source’s motion. Rømer (1675, Jupiter’s moons) showed it is finite.</>,
      <><strong>Spectrum order, long → short wavelength:</strong> radio, microwave, infrared, visible, ultraviolet, X-ray, gamma. Shorter wavelength = higher frequency = more energy per photon.</>,
      <><strong>Visible light = 400 nm (violet) to 700 nm (red)</strong>; 1 nm = 10⁻⁹ m, 1 Å = 10⁻¹⁰ m. X-rays and radio waves differ <em>only</em> in wavelength.</>,
      <><strong>Photon energy E = hc/λ</strong>: a 450-nm photon beats a 580-nm photon. A brighter source emits <em>more</em> photons, not stronger ones.</>,
      <><strong>Light is both wave and particle</strong>: Young’s two-slit interference shows waves; Einstein’s photons show particles.</>,
      <><strong>A prism refracts each wavelength by a different amount</strong> (violet most, red least); it doesn’t add or subtract color (Newton).</>,
      <><strong>A telescope’s #1 job is light-gathering</strong>, which grows with area ∝ D²: double the diameter → 4× the light. Resolution ∝ D (2× D → 2× detail). Magnification = f(objective) ÷ f(eyepiece).</>,
      <><strong>Angular resolution</strong> = the smallest angle between two points (stars) you can still tell apart. Longer exposures brighten but never sharpen.</>,
      <><strong>Reflectors beat refractors</strong>: no chromatic aberration, mirrors are supported from behind (lenses sag), light never passes through glass. Newton built the first reflector; Yerkes (102 cm) is the largest refractor.</>,
      <><strong>Newtonian</strong> focus sends light out the side; <strong>Cassegrain</strong> sends it back through a hole in the primary; coudé goes to a separate room; prime focus is at the focal point.</>,
      <><strong>Chromatic aberration</strong> (lenses; fix with an achromatic lens) vs <strong>spherical aberration</strong> (spherical curves; fix with a parabolic mirror or Schmidt plate).</>,
      <><strong>Twinkling</strong> comes from turbulent air. Fix it with <strong>adaptive optics</strong> or by going to space (Hubble). <strong>CCDs</strong> replaced photographic plates.</>,
      <><strong>Only visible and radio</strong> (plus microwaves, near-IR, near-UV) reach the ground; X-ray, gamma, most UV and most IR need space. Radio dishes are reflectors; linking them (<strong>interferometry</strong>) gives resolution. X-ray mirrors use grazing incidence.</>,
      <><strong>Non-light messengers:</strong> cosmic rays are particles (primary → secondary showers); neutrinos have mass and change among 3 flavors (which solved the solar neutrino problem); gravitational waves move at c (LIGO, merging black holes).</>
    ],
    vocab: [
      { term: 'Electromagnetic radiation', def: 'Energy carried by oscillating, perpendicular electric and magnetic fields moving at c; includes radio through gamma rays. Not electrically charged.', tag: 'light', tagColor: 'sky' },
      { term: 'Electromagnetic spectrum', def: 'The full range of EM radiation, from long-wavelength radio to short-wavelength gamma rays.', tag: 'light', tagColor: 'sky' },
      { term: 'Wavelength (λ)', def: 'Distance between two successive wave crests; sets the color of visible light.', tag: 'light', tagColor: 'sky' },
      { term: 'Frequency (f)', def: 'Number of wave crests passing a point per second (Hz); c = λf, so long λ ↔ low f.', tag: 'light', tagColor: 'sky' },
      { term: 'Photon', def: 'A discrete packet of EM energy (Einstein); energy E = hc/λ, so shorter λ = more energy.', tag: 'light', tagColor: 'sky' },
      { term: 'Spectrum (pl. spectra)', def: 'Light spread out by wavelength, e.g. the rainbow from a prism.' },
      { term: 'Radio waves / microwaves', def: 'Longest-wavelength, lowest-energy EM radiation; microwaves are the short end of radio. Reach the ground.' },
      { term: 'Infrared (IR)', def: 'Just longer than red (700 nm – ~1 mm); felt as heat (Herschel); passes through dust; mostly absorbed by water vapor.' },
      { term: 'Ultraviolet (UV)', def: 'Just shorter than violet (~10–400 nm); mostly absorbed by ozone.' },
      { term: 'X-ray / gamma ray', def: 'Very short wavelength, very high-energy photons; gamma rays are the shortest. Absorbed by the atmosphere, so observed from space.' },
      { term: 'Refraction', def: 'Bending of light as it passes between transparent media; shorter wavelengths bend more.', tag: 'optics', tagColor: 'violet' },
      { term: 'Reflection', def: 'Light bouncing off a surface; angle of incidence = angle of reflection.', tag: 'optics', tagColor: 'violet' },
      { term: 'Focal point / focal length / focal plane', def: 'Point where parallel rays converge / distance from lens or mirror to it / surface where an extended object’s image forms.', tag: 'optics', tagColor: 'violet' },
      { term: 'Reflecting telescope (reflector)', def: 'Uses a concave primary mirror to collect and focus light; Newton built the first.', tag: 'telescope', tagColor: 'blue' },
      { term: 'Refracting telescope (refractor)', def: 'Uses a large objective lens to collect and focus light; largest is Yerkes (102 cm).', tag: 'telescope', tagColor: 'blue' },
      { term: 'Primary / secondary mirror', def: 'The large light-collecting mirror / the smaller mirror that redirects light to a convenient focus.', tag: 'telescope', tagColor: 'blue' },
      { term: 'Objective lens / eyepiece lens', def: 'Big, long-focal-length front lens of a refractor / small, short-focal-length lens you look through; sets magnification.', tag: 'telescope', tagColor: 'blue' },
      { term: 'Newtonian reflector', def: 'Flat secondary mirror sends light out the side of the tube to the eyepiece.', tag: 'telescope', tagColor: 'blue' },
      { term: 'Cassegrain focus', def: 'Convex secondary sends light back through a hole in the center of the primary mirror.', tag: 'telescope', tagColor: 'blue' },
      { term: 'Coudé (and Nasmyth) focus', def: 'Extra mirrors send light out of the tube to a stationary platform or separate room for heavy instruments.', tag: 'telescope', tagColor: 'blue' },
      { term: 'Prime focus', def: 'Detector placed at the primary mirror’s focal point inside the tube (large telescopes).', tag: 'telescope', tagColor: 'blue' },
      { term: 'Light-gathering power', def: 'Amount of light collected; proportional to mirror area (D²). The most important function.', tag: 'powers', tagColor: 'green' },
      { term: 'Angular resolution (resolution)', def: 'Smallest angle between two points that can be seen as separate; measures image clarity; improves ∝ D.', tag: 'powers', tagColor: 'green' },
      { term: 'Magnification', def: 'How much larger an object appears in angle; = f(objective) ÷ f(eyepiece).', tag: 'powers', tagColor: 'green' },
      { term: 'Chromatic aberration', def: 'Lens defect: different colors focus at different distances (colored fringes); fixed by an achromatic lens.', tag: 'defect', tagColor: 'red' },
      { term: 'Spherical aberration', def: 'Spherical mirror/lens focuses edge and center rays at different points; fixed by a parabolic mirror or Schmidt corrector plate.', tag: 'defect', tagColor: 'red' },
      { term: 'Schmidt corrector plate', def: 'Thin, specially curved lens in front of a spherical mirror that corrects spherical aberration.' },
      { term: 'Charge-coupled device (CCD) / pixel', def: 'Electronic light detector made of millions of light-sensitive pixels; far more sensitive than photographic plates.' },
      { term: 'Twinkling / seeing disk', def: 'Flickering and blurring of starlight by turbulent air / the smeared blob a star becomes as a result.' },
      { term: 'Active optics vs adaptive optics', def: 'Active: computer-adjusts mirror shape/segments against gravity and temperature. Adaptive: rapidly reshapes a flexible mirror to cancel atmospheric twinkling.' },
      { term: 'Radio telescope', def: 'Large reflecting dish that focuses radio waves onto a receiver; works like a reflecting optical telescope.', tag: 'non-optical', tagColor: 'amber' },
      { term: 'Interferometry / VLBI', def: 'Combining signals from separated telescopes for much finer resolution; very-long-baseline interferometry links dishes across continents.', tag: 'non-optical', tagColor: 'amber' },
      { term: 'Primary / secondary cosmic rays; cosmic-ray shower', def: 'High-energy particles in space (those from the Sun are solar energetic particles) / debris particles after they hit the atmosphere / the resulting cascade.', tag: 'non-EM', tagColor: 'slate' },
      { term: 'Neutrino', def: 'Very low-mass, chargeless, barely interacting particle made in fusion; 3 flavors (electron, muon, tau) that can change into one another.', tag: 'non-EM', tagColor: 'slate' },
      { term: 'Gravitational radiation (gravitational / gravity waves)', def: 'Ripples in spacetime from accelerating masses, traveling at c; detected by LIGO.', tag: 'non-EM', tagColor: 'slate' }
    ],
    laws: [
      { name: 'Speed of light (vacuum)', desc: 'c = 3.0 × 10⁵ km/s = 3.0 × 10⁸ m/s = 1.86 × 10⁵ mi/s, the same for all wavelengths and independent of the source; slower in any medium.' },
      { name: 'Wave relation', desc: 'c = λ × f (long wavelength ↔ low frequency).' },
      { name: 'Photon energy', desc: 'E = hc/λ: shorter wavelength → more energy per photon.' },
      { name: 'Visible range', desc: '≈ 400 nm (violet) to 700 nm (red).' },
      { name: 'Length units', desc: '1 nm = 10⁻⁹ m; 1 Å = 10⁻¹⁰ m; 1 μm = 10⁻⁶ m.' },
      { name: 'Spectrum order (long → short λ)', desc: 'radio → microwave → infrared → visible → ultraviolet → X-ray → gamma ray.' },
      { name: 'Law of reflection', desc: 'angle of incidence = angle of reflection.' },
      { name: 'Light-gathering power', desc: '∝ area ∝ D²: 2× diameter → 4× light; 3× → 9×.' },
      { name: 'Resolution & max magnification', desc: 'Both ∝ D: 2× diameter → 2× detail and 2× maximum useful magnification.' },
      { name: 'Magnification', desc: 'M = focal length of objective ÷ focal length of eyepiece.' },
      { name: 'Light travel times', desc: 'Sun → Earth ≈ 500 s ≈ 8.3 min; across Earth’s orbit ≈ 1000 s ≈ 17 min (Rømer’s delay).' },
      { name: 'Telescope numbers from the deck', desc: 'Newton 1672 reflector: 3-cm mirror, 40×. Yerkes refractor: 102 cm (40 in.), 19⅓-m tube. Keck: 36 × 1.8-m hexagons = 10 m. LBT: 8.4-m spin-cast mirrors. Spitzer: 85 cm (2003). Green Bank: 100 × 110 m. VLA: 27 dishes. LIGO arms: 4 km. SNO: 2073 m underground, 1000 tons of water.' },
      { name: 'Historical dates', desc: 'Rømer 1675 (finite c); Newton’s reflector 1672 (replica); Herschel 1800 (infrared); Young 1801 (interference); Maxwell 1860s (EM waves); Einstein 1905 (photons); Hubble launched 1990; LIGO first detection 2015.' }
    ],
    methods: [
      { name: 'Reflector vs refractor', expand: 'mirror (bounce) vs lens (bend)', desc: 'Reflectors: no chromatic aberration, supported from behind, only the surface must be perfect, compact; all big research telescopes. Refractors: chromatic aberration, lenses sag (edge support only), bubbles/impurities, glass absorbs UV/IR, long tubes.' },
      { name: 'The three powers', expand: 'gather > resolve > magnify', desc: 'Light-gathering ∝ D² (most important). Resolution ∝ D (the smallest separable angle). Magnification = f(obj) ÷ f(eye) (least important; set by the eyepiece).' },
      { name: 'Ratio problems with diameters', expand: 'light: (D₁/D₂)² · detail: D₁/D₂', desc: 'Divide the diameters. Square the ratio for light-gathering; use it as-is for resolution and maximum magnification. Example: 6 m vs 2 m → 9× light, 3× detail.' },
      { name: 'Comparing photons', expand: 'shorter λ = higher f = more energy', desc: 'Rank by wavelength: gamma > X-ray > UV > violet > … > red > IR > microwave > radio in energy. Brightness changes the NUMBER of photons, not their individual energy. Speed is always the same (c).' },
      { name: 'Newtonian vs Cassegrain', expand: 'out the side vs out the back', desc: 'Newtonian: flat 45° secondary → eyepiece on the side of the tube (amateurs). Cassegrain: convex secondary → back through a hole in the primary (research). Coudé/Nasmyth: off to a fixed room/platform. Prime: detector at the focal point.' },
      { name: 'Chromatic vs spherical aberration', expand: 'color vs shape', desc: 'Chromatic: lenses only, wavelengths refract differently → achromatic lens. Spherical: spherical curves on mirrors or lenses → parabolic mirror or Schmidt corrector plate.' },
      { name: 'Active vs adaptive optics', expand: 'mirror shape vs atmosphere', desc: 'Active: slow corrections for gravity, wind and temperature bending the primary/segments. Adaptive: rapid corrections that cancel atmospheric twinkling. Together they let ground telescopes rival Hubble.' },
      { name: 'Where must the telescope be?', expand: 'atmospheric windows', desc: 'Radio & visible → ground. Infrared → high, dry mountains, aircraft or space. UV, X-ray, gamma → space. Any band benefits from space because there is no twinkling.' },
      { name: 'Single dish vs interferometer', expand: 'area vs baseline', desc: 'Light collected ∝ total dish area; resolution ∝ separation (baseline). VLA dishes close together = wide field; spread apart = small field at high resolution; VLBI = continent-wide baselines.' },
      { name: 'EM radiation vs non-EM messengers', expand: 'photons vs particles vs spacetime ripples', desc: 'EM: radio → gamma photons at c. Cosmic rays: charged particles. Neutrinos: nearly massless neutral particles from fusion. Gravitational waves: spacetime ripples at c.' }
    ],
    mnemonics: [
      { name: 'EM spectrum order (long → short)', mnemonic: 'Randy Moms Insert Vibrators Using Xtra Grease.', means: 'Radio, Microwave, Infrared, Visible, Ultraviolet, X-ray, Gamma: longest wavelength to shortest.' },
      { name: 'Which end is which', mnemonic: 'Radio is long and limp; gamma is short and rock-hard. Shorter is harder.', means: 'Long λ = low frequency, low photon energy (radio). Short λ = high frequency, high energy (gamma).' },
      { name: 'Visible range', mnemonic: 'Roy G. Biv goes from long and lazy (red, 700 nm) to short and violent (violet, 400 nm), and violet bends over furthest in a prism.', means: 'Visible = 400–700 nm; violet has the shortest λ, most energy and most refraction.' },
      { name: 'Speed of light', mnemonic: 'Light does 300,000 km a second, the only thing that comes faster than you, at the same speed no matter who’s pushing.', means: 'c = 3 × 10⁵ km/s = 3 × 10⁸ m/s for all wavelengths, independent of the source.' },
      { name: 'Telescope powers', mnemonic: 'It’s girth, not zoom: double the width and it takes in 4×, shows 2× the detail; magnification is just the eyepiece showing off.', means: 'Light-gathering ∝ D² (most important), resolution ∝ D, magnification = f(obj)/f(eye) (least important).' },
      { name: 'Refractor vs reflector', mnemonic: 'A refractor is a glass dildo: light goes all the way through, it sags, bubbles ruin it, and it leaves rainbow skid marks. A reflector is the mirror on the ceiling: light just bounces off and it’s bolted up from behind.', means: 'Refractors suffer chromatic aberration, sagging, bubbles, absorption; reflectors avoid them, so big telescopes are reflectors.' },
      { name: 'Foci', mnemonic: 'The Newtonian pulls out to the side; the Cassegrain goes out the back door through a hole in the primary; the coudé takes it to a private back room; prime focus finishes where it lands.', means: 'Newtonian = side; Cassegrain = through the primary; coudé = separate room; prime = at the focal point.' },
      { name: 'Chromatic vs spherical aberration', mnemonic: 'CHROMA = color: the lens leaves rainbow skid marks. SPHERICAL = wrong bowl shape: edge rays miss like a drunk at a urinal; fix with a parabola or a Schmidt plate.', means: 'Chromatic: lenses, colors focus differently → achromatic lens. Spherical: spherical surfaces → parabolic mirror / Schmidt corrector.' },
      { name: 'Adaptive optics', mnemonic: 'ADAPTive ADAPTS to the AIR: the atmosphere keeps farting warm air across your view, so the mirror twitches hundreds of times a second.', means: 'Adaptive optics cancels atmospheric distortion (twinkling); active optics keeps the mirror’s own shape.' },
      { name: 'Atmospheric windows', mnemonic: 'The atmosphere only lets Radio and Visible in bareback; X-rays and gamma rays get blocked at the door.', means: 'Visible, radio (microwave, near-IR, near-UV) reach the ground; X-ray, gamma, most UV/IR need space.' },
      { name: 'Interferometry', mnemonic: 'A long-distance threesome: the wider the spread, the sharper the picture, but nobody collects much more.', means: 'Linked dishes → resolution of a dish as wide as their separation; light-gathering only from total dish area.' },
      { name: 'Neutrinos', mnemonic: 'Ghost hookups that pass through Earth without touching anyone, in three flavors: Every Man’s Tool (electron, muon, tau), switching on the way.', means: 'Neutrinos barely interact, have 3 flavors and change flavor → only ~1/3 of solar electron neutrinos arrive as electron type.' }
    ],
    diagrams: [
      { title: 'The electromagnetic spectrum', visual: <EMSpectrum maxWidth={460} />, caption: 'Radio → gamma: wavelength shrinks, frequency and photon energy rise; only radio, visible (and near-IR/UV) reach the ground.' },
      { title: 'Mirror size and the three powers', visual: <ApertureScaling maxWidth={380} />, caption: 'Light-gathering ∝ D²; resolution and maximum magnification ∝ D.' },
      { title: 'Refractor vs reflector', visual: <LensVsMirror maxWidth={460} />, caption: 'Lens bends light through glass; mirror bounces it. Both form an image at the focal point/plane.' }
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
      source: 'Quiz 3 #1',
      type: 'mcq',
      q: 'When light passes through a prism of glass,',
      choices: [
        'the prism absorbs colors from different parts of the broad beam coming out of the prism, leaving the complementary colors that we see.',
        'different colors are caused by multiple reflections within the prism and the resulting interference between the beams.',
        'refraction changes the directions of different colors or wavelengths of light.',
        'the prism adds colors to different parts of the outgoing and broadly scattered beam.'
      ],
      correct: 2,
      difficulty: 'E',
      explanation: 'Glass slows light down, and how much a ray bends (refracts) as it enters and leaves the glass depends on its wavelength: violet bends the most, red the least. The colors mixed together in white light therefore leave the prism in slightly different directions and spread into a spectrum.\n• "the prism absorbs colors…leaving the complementary colors" — that describes a filter or paint (subtracting color). A clear prism passes nearly all the light; it only redirects it.\n• "multiple reflections…interference" — interference makes the light and dark bands of Young’s two-slit experiment, not a prism’s rainbow. A prism works by refraction.\n• "the prism adds colors" — Newton’s second-prism test showed glass never adds color; the colors are already in the light.',
      takeaway: 'A prism (or raindrop) sorts light by wavelength through refraction, and shorter wavelengths bend more. It never creates, adds or absorbs colors, so any choice saying it does is wrong.'
    },
    {
      source: 'Quiz 3 #2',
      type: 'mcq',
      q: 'When white light passes through a prism a spectrum is formed. This is because the prism',
      choices: [
        'adds color to the light.',
        'subtracts from the light, producing color.',
        'causes different wavelengths of light to travel in different directions.',
        'causes different parts of the light beam to vibrate at different frequencies.'
      ],
      correct: 2,
      difficulty: 'E',
      explanation: 'White light is a mixture of wavelengths. Glass refracts each wavelength by a slightly different amount (shorter = more), so each color exits in a different direction and the beam fans out into a spectrum.\n• "adds color to the light" — Newton showed a single color sent through a second prism stays the same color; glass adds nothing.\n• "subtracts from the light, producing color" — subtraction (absorption) is how filters work; a prism transmits almost all colors.\n• "causes different parts of the light beam to vibrate at different frequencies" — the prism doesn’t change any wavelength or frequency; each color already had its own frequency before it entered.',
      takeaway: 'Spectrum formation means refraction depends on wavelength. The prism changes each color’s direction, never its wavelength or frequency.'
    },
    {
      source: 'Quiz 3 #3',
      type: 'mcq',
      q: 'Electromagnetic radiation moving through space with the speed of light consists of oscillating',
      choices: [
        'electric and magnetic fields moving in opposite directions along the same line in space.',
        'magnetic fields that over time and distance change to oscillating electric fields and then back to magnetic fields in a continuous manner.',
        'electric and magnetic fields, always inseparable, always having the same frequency and wavelength and traveling in the same direction.',
        'electric fields, with magnetic fields occasionally accompanying them, moving in the same direction.'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'Maxwell showed that a changing electric field makes a magnetic field and vice versa, so in an electromagnetic wave the two always exist together. They oscillate perpendicular to each other, share the same frequency and wavelength, and both travel in the direction of the wave at the speed of light.\n• "moving in opposite directions" — both fields move together, in the same direction as the wave.\n• "magnetic fields that…change to oscillating electric fields and then back" — both fields are present at the same time all along the wave; it doesn’t alternate between being one or the other.\n• "electric fields, with magnetic fields occasionally accompanying them" — the magnetic field is never optional; without it there is no electromagnetic wave.',
      takeaway: 'An EM wave is electric + magnetic fields, always together, perpendicular to each other and to the direction of travel, with the same λ and f, moving at c. Choices that separate the two fields or send them different ways are wrong.'
    },
    {
      source: 'Quiz 3 #4',
      type: 'mcq',
      q: 'One nanometer (nm) is',
      choices: ['10⁻¹² m.', '10⁻⁶ m.', '10⁹ m.', '10⁻⁹ m.'],
      correct: 3,
      difficulty: 'E',
      explanation: 'Nano means one-billionth, so 1 nm = 10⁻⁹ m. Visible light runs from about 400 to 700 nm, which makes nanometers a convenient unit for light.\n• "10⁻¹² m" — that’s a picometer (one-trillionth of a meter).\n• "10⁻⁶ m" — that’s a micrometer (μm), used for infrared wavelengths.\n• "10⁹ m" — a positive exponent makes this a billion meters, a giant length rather than a tiny one.',
      takeaway: 'Know the prefixes: micro = 10⁻⁶, nano = 10⁻⁹, angstrom = 10⁻¹⁰, pico = 10⁻¹². A small unit always has a negative exponent.'
    },
    {
      source: 'Quiz 3 #5',
      type: 'mcq',
      q: 'Visible wavelengths of electromagnetic radiation have a range of wavelengths of',
      choices: ['400 nm to 700 nm.', '1 nm to 100 nm.', '800 nm to 1900 nm.', '90 nm to 130 nm.'],
      correct: 0,
      difficulty: 'E',
      explanation: 'Human eyes respond only to about 400 nm (violet) through 700 nm (red), a tiny sliver of the full electromagnetic spectrum.\n• "1 nm to 100 nm" — this is ultraviolet and soft X-ray territory, invisible to us.\n• "800 nm to 1900 nm" — longer than red, so this is near-infrared (felt as heat, not seen).\n• "90 nm to 130 nm" — far-ultraviolet, which the atmosphere absorbs.',
      takeaway: 'Visible = 400–700 nm (violet short, red long). Anything shorter than 400 nm is UV or beyond; anything longer than 700 nm is infrared or beyond.'
    },
    {
      source: 'Quiz 3 #6',
      type: 'mcq',
      q: 'All forms of light have what property in common?',
      choices: [
        'All forms of light are electromagnetic radiation.',
        'All forms of light have the same wavelength.',
        'All forms of light are ultrasonic radiation.',
        'All forms of light have wavelengths between 400 nm and 700 nm.'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'In astronomy, “light” means electromagnetic radiation of any wavelength. Radio, microwave, infrared, visible, ultraviolet, X-ray and gamma ray are all the same phenomenon: photons of oscillating electric and magnetic fields moving at c.\n• "same wavelength" — wavelength is exactly what distinguishes the different forms.\n• "ultrasonic radiation" — ultrasound is a sound (pressure) wave in matter, not light, and it can’t cross empty space.\n• "wavelengths between 400 nm and 700 nm" — that’s only visible light; the rest of the spectrum lies outside that range.',
      takeaway: 'All forms of light are electromagnetic radiation. They differ only in wavelength (and so in frequency and photon energy) and share the same speed in a vacuum.'
    },
    {
      source: 'Quiz 3 #7',
      type: 'mcq',
      q: 'The speed of light is',
      choices: ['3 × 10¹⁰ m/sec.', '3 × 10⁸ m/sec.', '3 × 10¹² m/sec.', '3 × 10⁵ m/sec.'],
      correct: 1,
      difficulty: 'E',
      explanation: 'c = 3.0 × 10⁵ km/s. Converting kilometers to meters multiplies by 10³, giving 3.0 × 10⁸ m/s.\n• "3 × 10¹⁰ m/sec" — 3 × 10¹⁰ is the speed in centimeters per second; in m/s it is 100× too large.\n• "3 × 10¹² m/sec" — 10,000× too large; no unit makes this correct.\n• "3 × 10⁵ m/sec" — that number goes with km/s (the slides’ unit); in m/s it is 1000× too small.',
      takeaway: 'Memorize c in all three units: 3 × 10⁵ km/s = 3 × 10⁸ m/s = 3 × 10¹⁰ cm/s. On a multiple-choice question, check the unit before you match the number.'
    },
    {
      source: 'Quiz 3 #8',
      type: 'mcq',
      q: 'The speed of light in space is',
      choices: [
        'infinite, traveling through space instantaneously.',
        'variable, depending on the speed of its source, but very large (on average, 3 × 10⁸ meters per second).',
        '3 × 10¹⁰ meters per second, independent of the speed of the source.',
        '3 × 10⁸ meters per second, independent of the speed of the source.'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'In a vacuum, light always travels at 3 × 10⁸ m/s (3 × 10⁵ km/s), no matter how fast its source is moving. The source’s motion changes the light’s wavelength (the Doppler shift), not its speed.\n• "infinite, traveling…instantaneously" — Rømer’s 1675 timing of the eclipses of Jupiter’s moons proved that light takes time to travel.\n• "variable, depending on the speed of its source" — experiments (and Einstein’s relativity) show the speed of light is the same for every source and observer.\n• "3 × 10¹⁰ meters per second" — that’s the cm/s number; in m/s it is 100× too big.',
      takeaway: 'The speed of light in a vacuum is a universal constant, the same for all wavelengths and independent of the source’s motion. Motion shows up as a wavelength shift, never as a change in speed.'
    },
    {
      source: 'Quiz 3 #9',
      type: 'mcq',
      q: 'In which of the following parameters does a photon of blue light not differ from a photon of yellow light, in a vacuum?',
      choices: ['energy', 'color', 'wavelength', 'speed'],
      correct: 3,
      difficulty: 'E',
      explanation: 'Every photon in a vacuum, of any color or wavelength, travels at the same speed, c = 3 × 10⁵ km/s. What differs between blue and yellow is wavelength (blue is shorter), and with it color and energy.\n• "energy" — the blue photon’s shorter wavelength gives it more energy (E = hc/λ).\n• "color" — blue vs yellow is literally a different color.\n• "wavelength" — blue ≈ 450 nm, yellow ≈ 580 nm.',
      takeaway: 'In a vacuum, photons differ in wavelength, frequency, energy and color, but never in speed. If a question asks what is the same for all photons, the answer is speed.'
    },
    {
      source: 'Quiz 3 #10',
      type: 'mcq',
      q: 'What is the one fundamental difference between X rays and radio waves?',
      choices: [
        'X rays and radio waves always come from different sources.',
        'The wavelengths of X rays and radio waves are very different.',
        'The speeds of X rays and radio waves in outer space are different.',
        'Radio waves are always wavelike, whereas X rays always behave like particles.'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'X-rays and radio waves are both electromagnetic radiation. The only fundamental difference is wavelength: radio waves can be meters to kilometers long, X-rays about a billionth of a meter or less. That difference also changes their frequency and photon energy.\n• "always come from different sources" — the same object (the Sun, a supernova remnant, a quasar) can emit both.\n• "speeds…are different" — all EM radiation moves at c in space.\n• "radio waves are always wavelike, whereas X rays always behave like particles" — all EM radiation shows both wave and particle behavior.',
      takeaway: 'Any two kinds of EM radiation (radio, IR, visible, UV, X-ray, gamma) differ fundamentally only in wavelength. Their speed and basic nature are identical.'
    },
    {
      source: 'Quiz 3 #11',
      type: 'mcq',
      q: 'A particular photon has a wavelength of 450 nm, and a second one has a wavelength of 580 nm. Which of the following statements about the energies of these two photons is true?',
      choices: [
        'All photons have the same energy, regardless of wavelength.',
        'The 450-nm photon has the higher energy.',
        'The 580-nm photon has the higher energy.',
        'The photon from the higher-intensity light source has the higher energy (regardless of wavelength).'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'Photon energy is inversely proportional to wavelength (E = hc/λ). The 450-nm (blue) photon has the shorter wavelength, so it carries more energy, about 580/450 ≈ 1.3 times as much as the 580-nm (yellow) photon.\n• "All photons have the same energy" — energy depends directly on wavelength.\n• "The 580-nm photon has the higher energy" — backwards; a longer wavelength means less energy.\n• "The photon from the higher-intensity light source" — intensity (brightness) is the number of photons per second, not the energy of each one.',
      takeaway: 'Shorter wavelength always means higher photon energy. Brightness changes the number of photons, never the energy of an individual photon.'
    },
    {
      source: 'Quiz 3 #12',
      type: 'mcq',
      q: 'Our present understanding of the nature of light is that it',
      choices: [
        'behaves only as a wave.',
        'behaves only as a particle.',
        'displays behavior of both waves and particles.',
        'is completely different from both waves and particles.'
      ],
      correct: 2,
      difficulty: 'E',
      explanation: 'Light shows wave behavior: it interferes, as in Young’s double slit, and has a wavelength. It also shows particle behavior: it is emitted and absorbed in discrete photons, as Einstein proposed. This is called wave–particle duality.\n• "only as a wave" — can’t explain light arriving one photon at a time, each with a set energy.\n• "only as a particle" — can’t explain interference patterns.\n• "completely different from both" — light really does show both behaviors; it isn’t a third thing unrelated to either.',
      takeaway: 'Light is both: it travels like a wave and is emitted and absorbed like a particle (a photon). Pick the “both” answer.'
    },
    {
      source: 'Quiz 3 #13',
      type: 'mcq',
      q: 'Which of the following types of electromagnetic radiation has the longest wavelength?',
      choices: ['radio waves', 'ultraviolet light', 'infrared radiation', 'microwaves'],
      correct: 0,
      difficulty: 'E',
      explanation: 'Radio waves sit at the long-wavelength end of the electromagnetic spectrum, from roughly 10 cm up to kilometers.\n• "ultraviolet light" — shorter than visible light (about 10–400 nm).\n• "infrared radiation" — longer than visible light but much shorter than radio.\n• "microwaves" — the short-wavelength end of the radio family, so still shorter than ordinary radio waves.',
      takeaway: 'Long → short: radio, microwave, infrared, visible, ultraviolet, X-ray, gamma. Radio is the longest (lowest energy); gamma is the shortest (highest energy).'
    },
    {
      source: 'Quiz 3 #14',
      type: 'mcq',
      q: 'Which of the following types of electromagnetic radiation has the shortest wavelength?',
      choices: ['violet light', 'X rays', 'ultraviolet light', 'gamma rays'],
      correct: 3,
      difficulty: 'E',
      explanation: 'Gamma rays sit at the short-wavelength, highest-energy end of the spectrum, shorter even than X-rays.\n• "violet light" — the shortest visible light (≈400 nm), but far longer than X-rays or gamma rays.\n• "X rays" — very short, but gamma rays are shorter still.\n• "ultraviolet light" — shorter than violet, but longer than X-rays.',
      takeaway: 'Gamma rays have the shortest wavelength, the highest frequency and the most energetic photons. Ranking questions always end at gamma on the short, high-energy side.'
    },
    {
      source: 'Quiz 3 #15',
      type: 'mcq',
      q: 'Who developed the first reflecting astronomical telescope?',
      choices: ['Ptolemy', 'Isaac Newton', 'Galileo', 'Copernicus'],
      correct: 1,
      difficulty: 'E',
      explanation: 'Isaac Newton built the first working reflecting telescope, which uses a curved mirror instead of a lens. The slides show a replica of his 1672 instrument: a 3-cm mirror magnifying 40×.\n• "Ptolemy" — the 2nd-century astronomer of the Earth-centered model, 1400 years before telescopes existed.\n• "Galileo" — the first to point a telescope at the sky (1609), but his was a refractor (lenses).\n• "Copernicus" — died in 1543, before the telescope was invented.',
      takeaway: 'Galileo built the first astronomical refractor (lenses); Newton built the first reflector (mirror). Reflectors later took over all large research telescopes.'
    },
    {
      source: 'Quiz 3 #16',
      type: 'mcq',
      q: 'A radio telescope',
      choices: [
        'is very similar to a refracting optical telescope.',
        'is very similar to a reflecting optical telescope.',
        'is completely different in design from any optical telescope.',
        'combines major features of both refracting and reflecting optical telescopes.'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'A radio telescope is a large concave dish that reflects incoming radio waves to a focus, where a receiver detects them. A reflecting optical telescope’s primary mirror works exactly the same way, just at much shorter wavelengths.\n• "similar to a refracting optical telescope" — radio telescopes use no lenses; the waves bounce off the dish.\n• "completely different in design" — the dish-and-focus geometry is the same as an optical reflector’s.\n• "combines…both refracting and reflecting" — there is no refracting element; it is purely a reflector.',
      takeaway: 'Radio dishes are reflectors: a curved collecting surface focuses waves onto a receiver. Because radio waves are so long, the dish must be huge and is often linked with others (interferometry) to get good resolution.'
    },
    {
      source: 'Quiz 3 #17',
      type: 'mcq',
      q: 'What is the main reason for using several radio telescopes together as an interferometer?',
      choices: [
        'to obtain much better angular resolution or sharpness in the images',
        'to ensure that at least one of the telescopes is in a radio-interference-free zone',
        'to collect more radiation from very faint sources',
        'to ensure that observations are uninterrupted by the failure of one or two telescopes'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'Resolution depends on a telescope’s size compared with the wavelength, and radio waves are very long, so a single dish sees only coarse detail. Combining signals from dishes spread over a large distance gives the resolving power of one dish as wide as their separation, which produces far sharper images.\n• "radio-interference-free zone" — “interferometer” refers to combining (interfering) the waves from each dish, not to avoiding radio noise.\n• "to collect more radiation from very faint sources" — the array collects only as much as the dishes’ total area; the big gain is resolution, not light.\n• "uninterrupted by the failure of one or two telescopes" — redundancy is a side benefit at most, not the reason for interferometry.',
      takeaway: 'Interferometry links separated telescopes to boost angular resolution (sharpness). The wider the separation (baseline), the finer the detail.'
    },
    {
      source: 'Quiz 3 #18',
      type: 'mcq',
      q: 'Why was adaptive optics developed?',
      choices: [
        'to prevent the distortion of mirrors by the vacuum of space',
        "to compensate for image distortion caused by Earth's atmosphere",
        'to compensate for spherical aberration',
        'to prevent distortion by sagging in very thin, lightweight mirrors'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'Turbulent pockets of air refract starlight in constantly changing directions, which makes stars twinkle and blurs images. Adaptive optics measures this distortion (using a bright star or a laser guide star) and reshapes a flexible mirror many times per second to cancel it, giving ground-based telescopes nearly space-quality sharpness.\n• "distortion of mirrors by the vacuum of space" — space doesn’t distort mirrors, and adaptive optics is for ground telescopes that look through air.\n• "to compensate for spherical aberration" — that is fixed with a parabolic mirror or a Schmidt corrector plate.\n• "sagging in very thin, lightweight mirrors" — slow corrections of a mirror’s shape against gravity and temperature are active optics, a different technology.',
      takeaway: 'Adaptive optics = fast correction for the atmosphere (twinkling). Active optics = slow correction of the mirror’s own shape. Spherical aberration = parabola or Schmidt plate.'
    },
    {
      source: 'Quiz 3 #19',
      type: 'mcq',
      q: 'The detector that in many instances has replaced the photographic plate for astronomical photography is the',
      choices: [
        'CCD (charge-coupled device).',
        'photomultiplier or image intensifier tube.',
        'diffraction grating.',
        'interferometer.'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'Charge-coupled devices (CCDs) are chips covered with millions of light-sensitive pixels. They record most of the photons that hit them (film records only a few percent) and send digital data straight to a computer, so they replaced photographic plates.\n• "photomultiplier or image intensifier tube" — a photomultiplier measures the brightness of a single spot and doesn’t make a full picture; an intensifier only amplifies an image for viewing.\n• "diffraction grating" — spreads light into a spectrum; it isn’t a detector.\n• "interferometer" — a way of combining telescopes for resolution, not a detector.',
      takeaway: 'The CCD is astronomy’s modern electronic camera: pixels, high sensitivity and digital output, used from infrared to X-ray wavelengths.'
    },
    {
      source: 'Quiz 3 #20',
      type: 'mcq',
      q: "The angle between two adjacent stars whose images can just barely be distinguished by the telescope is a measure of the telescope's",
      choices: ['light-gathering power.', 'resolution.', 'magnification.', 'coudé focus.'],
      correct: 1,
      difficulty: 'E',
      explanation: 'Angular resolution is the smallest angle between two points, such as two neighboring stars, that a telescope can still show as separate. A smaller angle means sharper images, and resolution improves with mirror diameter.\n• "light-gathering power" — how much light is collected (brightness), not how close two stars can be.\n• "magnification" — how big the image looks; magnifying beyond the resolution limit only enlarges the blur.\n• "coudé focus" — a place to put instruments, not a measure of image quality.',
      takeaway: 'Telltale wording: “two close stars barely distinguished,” “clarity” or “detail” → resolution. “Bright” or “faint” → light-gathering. “Bigger image” → magnification.'
    }
  ];
}

function newQuestions() {
  return [
    // ---- Prisms, Spectra & Light as a Wave
    {
      source: 'New · Prisms, Spectra & Light as a Wave',
      type: 'mcq',
      q: 'Newton let only the red light from one prism pass into a second prism. What happened, and what did it show?',
      choices: [
        'The red light split into several new colors, showing that glass creates color.',
        'The red light stayed red and was only bent, showing that color is a property of light itself.',
        'The red light turned white, showing that a second prism recombines the spectrum.',
        'The red light was completely absorbed, showing that prisms subtract colors.'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'A single color sent through a second prism is refracted again but stays the same color. If glass created colors, the second prism would have made new ones. Newton concluded that white light is a mixture of colors and that color is intrinsic to light; the prism only changes the direction of each color.\n• "split into several new colors" — that never happens with a single color, because there are no other colors in it to separate.\n• "turned white" — making white takes all the colors together; one color can’t become white.\n• "completely absorbed" — clear glass transmits the red light; nothing is subtracted.',
      takeaway: 'Glass (prisms, lenses) changes the direction of light, not its color. Color is set by the light’s own wavelength.'
    },
    {
      source: 'New · Prisms, Spectra & Light as a Wave',
      type: 'mcq',
      q: 'When white light passes through a glass prism, which color is bent (refracted) the most?',
      choices: ['red', 'yellow', 'green', 'violet'],
      correct: 3,
      difficulty: 'E',
      explanation: 'Refraction is stronger for shorter wavelengths. Violet (≈400 nm) has the shortest visible wavelength, so it is bent the most and lands at one edge of the spectrum. Red (≈700 nm) is bent the least.\n• "red" — the longest visible wavelength, so it is bent the LEAST.\n• "yellow" — the middle of the spectrum (≈580 nm); bent more than red but less than blue and violet.\n• "green" — ≈530 nm; still longer than violet, so it bends less.',
      takeaway: 'Shorter wavelength → more refraction. In any prism or lens, violet and blue bend most and red bends least, which is also why lenses suffer chromatic aberration.'
    },
    // ---- Electromagnetic Radiation, the Speed of Light & Photons
    {
      source: 'New · Electromagnetic Radiation, the Speed of Light & Photons',
      type: 'mcq',
      q: 'In 1675 Ole Rømer found that eclipses of one of Jupiter’s moons happened earlier than predicted when Earth was near Jupiter and later when Earth was on the far side of its orbit. What did he conclude?',
      choices: [
        'Light travels at a finite speed, so it takes extra time to cross the extra distance.',
        'The moon speeds up and slows down as it orbits Jupiter.',
        'Jupiter’s gravity bends light more when Earth is far away.',
        'Earth’s atmosphere delays light more at certain times of year.'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'When Earth is farther from Jupiter, the light from each eclipse has to travel as much as the full width of Earth’s orbit (about 3 × 10⁸ km) farther. At c that takes roughly 1000 s ≈ 17 minutes. The eclipses only look late because the news of them takes longer to arrive. This was the first proof that the speed of light is finite, and the first estimate of it.\n• "the moon speeds up and slows down" — the moon’s orbit is regular; the delay tracks Earth’s distance, not the moon’s position.\n• "Jupiter’s gravity bends light" — gravitational bending doesn’t create time delays of minutes and wasn’t part of Rømer’s reasoning.\n• "Earth’s atmosphere delays light" — the atmosphere slows light by a tiny fraction of a second at most, and that doesn’t depend on Jupiter’s distance.',
      takeaway: 'A delay that grows with distance means light takes time to travel. Light-travel time = distance ÷ c (Sun → Earth ≈ 8.3 min).'
    },
    {
      source: 'New · Electromagnetic Radiation, the Speed of Light & Photons',
      type: 'mcq',
      q: 'A dim red laser and a very bright red laser both emit light of wavelength 650 nm. Compared with a photon from the dim laser, a photon from the bright laser has',
      choices: [
        'more energy, because the beam is brighter.',
        'less energy, because the energy is shared among more photons.',
        'the same energy; the bright laser simply emits more photons each second.',
        'a shorter wavelength, because brighter light is bluer.'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'Each photon’s energy is set only by its wavelength (E = hc/λ). Both lasers emit 650-nm photons, so each photon carries the same energy. The bright laser is brighter because it sends out many more photons per second.\n• "more energy, because the beam is brighter" — brightness (intensity) counts photons; it doesn’t change each photon’s energy.\n• "less energy…shared among more photons" — photons don’t share energy; each carries its own hc/λ.\n• "a shorter wavelength, because brighter light is bluer" — the wavelength is fixed at 650 nm; brightness doesn’t change color.',
      takeaway: 'Photon energy depends only on wavelength; intensity (brightness) is the number of photons. This is the reverse trap of Quiz 3 #11.'
    },
    {
      source: 'New · Electromagnetic Radiation, the Speed of Light & Photons',
      type: 'mcq',
      q: 'As the wavelength of electromagnetic radiation increases, its frequency ______ and the energy of each photon ______.',
      choices: ['increases; increases', 'increases; decreases', 'decreases; increases', 'decreases; decreases'],
      correct: 3,
      difficulty: 'M',
      explanation: 'All EM waves move at c, and c = λ × f, so a longer wavelength means fewer crests pass each second, which is a lower frequency. Photon energy is proportional to frequency (inversely proportional to wavelength), so it drops too. Radio waves (long λ) have low frequency and weak photons; gamma rays (short λ) have high frequency and very energetic photons.\n• "increases; increases" — both relationships are backwards.\n• "increases; decreases" — frequency can’t rise when wavelength rises, because their product is fixed at c.\n• "decreases; increases" — the frequency part is right, but energy follows frequency, so it drops too.',
      takeaway: 'Wavelength goes one way; frequency and photon energy go the other way together. Long λ = low f = low E (radio); short λ = high f = high E (gamma).'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'Which list ranks these photons from LOWEST to HIGHEST energy?',
      choices: [
        'X-ray, ultraviolet, green light, radio',
        'radio, green light, ultraviolet, X-ray',
        'green light, radio, X-ray, ultraviolet',
        'radio, X-ray, ultraviolet, green light'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'Photon energy rises as wavelength shrinks. Radio has the longest wavelength (lowest energy), then visible light (green ≈ 530 nm), then ultraviolet (shorter than violet), then X-rays (about a nanometer or less, the highest energy of these four).\n• "X-ray, ultraviolet, green light, radio" — the correct sequence written from HIGH to low, the reverse of what was asked.\n• "green light, radio, X-ray, ultraviolet" — puts radio above visible and X-ray below UV; both pairs are backwards.\n• "radio, X-ray, ultraviolet, green light" — radio is right at the bottom, but the other three are in reverse order.',
      takeaway: 'To rank by energy, rank by wavelength and flip it: radio < microwave < IR < visible (red < violet) < UV < X-ray < gamma. Check whether the question asks lowest→highest or highest→lowest.'
    },
    // ---- The Electromagnetic Spectrum & Atmospheric Windows
    {
      source: 'New · The Electromagnetic Spectrum & Atmospheric Windows',
      type: 'mcq',
      q: 'Why do X-ray and gamma-ray telescopes have to be placed in orbit, while radio telescopes can be built on the ground?',
      choices: [
        'X-rays and gamma rays are too faint to detect at night from the ground.',
        'Radio waves travel faster through air than X-rays do.',
        'Earth’s atmosphere absorbs X-rays and gamma rays but lets most radio waves through.',
        'Sunlight scattered in the air drowns out X-rays and gamma rays, even at night.'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'The atmosphere is opaque to most of the spectrum. Gamma rays and X-rays are absorbed high in the atmosphere, while radio waves and visible light pass through “windows” to the ground. To catch X-rays and gamma rays you have to get above the air.\n• "too faint…at night" — the problem is absorption, not faintness or time of day; none of these photons reach the ground at all.\n• "travel faster through air" — all EM radiation moves at essentially the same speed; speed has nothing to do with it.\n• "sunlight…drowns out" — there is nothing to drown out, because the X-rays and gamma rays never get through.',
      takeaway: 'Ground: visible and radio (plus some near-IR and near-UV). Space: X-ray, gamma ray, most UV and most IR. The atmosphere decides where a telescope must go.'
    },
    // ---- Reflecting Telescopes
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'How does a Cassegrain reflecting telescope differ from a Newtonian reflector?',
      choices: [
        'A Cassegrain’s curved secondary mirror sends light back through a hole in the primary mirror; a Newtonian’s flat secondary sends light out the side of the tube.',
        'A Cassegrain uses a lens to collect light; a Newtonian uses a mirror.',
        'A Cassegrain has no secondary mirror; the detector sits at the prime focus.',
        'A Newtonian sends light through a hole in the primary; a Cassegrain sends it out the side.'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'Both designs use a concave primary mirror. In a Newtonian, a flat secondary mirror tilted at 45° diverts the light out the side of the tube to an eyepiece; amateurs love this design. In a Cassegrain, a convex secondary reflects the light straight back down through a hole in the center of the primary, so instruments mount behind the mirror; this is a common research design.\n• "Cassegrain uses a lens" — both are reflectors; neither collects light with a lens.\n• "no secondary mirror…prime focus" — that describes a prime-focus telescope, not a Cassegrain.\n• "Newtonian…through a hole; Cassegrain…out the side" — the two designs are swapped.',
      takeaway: 'Newtonian = flat secondary, light out the side. Cassegrain = convex secondary, light back through a hole in the primary. Coudé = light to a separate room. Prime = detector at the focal point.'
    },
    // ---- Light-Gathering Power, Resolution & Magnification
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'If the diameter of a telescope’s primary mirror is doubled, its light-gathering power ______ and its resolving power (ability to show detail) ______.',
      choices: ['doubles; doubles', 'quadruples; doubles', 'doubles; quadruples', 'quadruples; quadruples'],
      correct: 1,
      difficulty: 'E',
      explanation: 'Light-gathering depends on collecting area, which goes as diameter squared: 2² = 4 times the light. Resolution improves in proportion to the diameter itself, so twice the diameter shows twice the detail (and supports twice the maximum magnification).\n• "doubles; doubles" — forgets that area goes as the square of the diameter.\n• "doubles; quadruples" — the two are swapped.\n• "quadruples; quadruples" — resolution scales with D, not D².',
      takeaway: 'Light-gathering ∝ D²; resolution ∝ D. For any diameter ratio, square it for light and use it as-is for detail (3× D → 9× light, 3× detail).'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'A telescope’s objective (primary) has a focal length of 1200 mm. What is the magnification when it is used with a 30-mm eyepiece?',
      choices: ['40×', '1230×', '0.025×', '36,000×'],
      correct: 0,
      difficulty: 'E',
      explanation: 'Magnification = focal length of the objective ÷ focal length of the eyepiece = 1200 mm ÷ 30 mm = 40×. Swapping to a shorter eyepiece (say 10 mm) would raise it to 120×, with no change in light-gathering power or resolution.\n• "1230×" — adds the focal lengths instead of dividing them.\n• "0.025×" — divides the eyepiece by the objective (upside down).\n• "36,000×" — multiplies them.',
      takeaway: 'M = f(objective) ÷ f(eyepiece). A shorter-focal-length eyepiece gives higher magnification. Magnification is the only one of the three powers you can change by swapping eyepieces.'
    },
    {
      source: 'New · Light-Gathering Power, Resolution & Magnification',
      type: 'mcq',
      q: 'A student photographs a fuzzy galaxy through a small telescope and wants to see its individual stars. What will taking a much longer exposure with the same telescope do?',
      choices: [
        'Reveal the individual stars, because longer exposures improve resolution.',
        'Increase the magnification of the image.',
        'Both reveal the stars and increase the magnification.',
        'Make the image brighter, but not reveal finer detail.'
      ],
      correct: 3,
      difficulty: 'H',
      explanation: 'A longer exposure collects more photons, so faint parts of the galaxy look brighter. But the finest detail a telescope can show, its angular resolution, is fixed by the mirror’s diameter (and the atmosphere). Stars that blur together stay blurred together. To separate them you need a larger mirror or steadier air, as Fig 3-14 shows.\n• "longer exposures improve resolution" — exposure time affects brightness only.\n• "increase the magnification" — magnification is set by the focal lengths of the objective and eyepiece, not by exposure time.\n• "Both…" — neither part is true.',
      takeaway: 'Exposure time → brightness. Diameter → resolution (and light-gathering rate). Eyepiece → magnification. Match each knob to what it controls.'
    },
    // ---- Refraction & Refracting Telescopes
    {
      source: 'New · Refraction & Refracting Telescopes',
      type: 'mcq',
      q: 'Chromatic aberration in a refracting telescope happens because',
      choices: [
        'a lens refracts different wavelengths by different amounts, so each color comes to a focus at a different distance.',
        'the primary mirror has a spherical rather than parabolic shape.',
        'turbulence in Earth’s atmosphere bends starlight in changing directions.',
        'the eyepiece absorbs red light more than blue light.'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'Glass refracts shorter wavelengths (blue and violet) more than longer ones (red), which is the same reason a prism makes a rainbow. A single lens therefore has a slightly different focal length for each color, and stars show colored fringes. An achromatic lens (two lenses of different glass) or a mirror fixes it.\n• "spherical rather than parabolic" — that causes spherical aberration, a shape problem that affects all colors equally.\n• "turbulence in Earth’s atmosphere" — that is twinkling (seeing), fixed by adaptive optics or by going to space.\n• "the eyepiece absorbs red light" — absorption would dim a color; it wouldn’t focus colors at different points.',
      takeaway: 'Chromatic = color = lenses refracting each wavelength differently. Mirrors reflect all colors to the same focus, so reflectors have no chromatic aberration.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'Why are all of today’s largest research telescopes reflectors rather than refractors?',
      choices: [
        'Mirrors magnify more than lenses of the same size.',
        'Lenses cannot focus starlight onto a CCD camera.',
        'Large lenses sag because they can be supported only at their edges, and lenses also suffer chromatic aberration, internal bubbles and absorption of some wavelengths.',
        'Refractors can only be used to observe the Sun and Moon.'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'A lens can only be held by its rim, or the supports would block the light, so a very large lens sags under its own weight and distorts the image. Light also passes through the glass, so bubbles, impurities and absorption of UV and IR matter, and a lens focuses each color at a different point. A mirror reflects from its surface only, sends all colors to one focus, and can be supported across its entire back. That is why the largest refractor (Yerkes, 102 cm) is dwarfed by today’s 8–10-m mirrors.\n• "Mirrors magnify more" — magnification depends on focal lengths, not on mirror vs lens.\n• "Lenses cannot focus starlight onto a CCD" — any focused image can fall on a CCD; cameras with lenses do it every day.\n• "only…the Sun and Moon" — refractors can observe anything; Galileo used one to discover Jupiter’s moons.',
      takeaway: 'Reflectors win because of chromatic aberration, lens sag (edge-only support), glass flaws and absorption. None of these affect a mirror supported from behind.'
    },
    // ---- Mirrors, CCDs, Seeing & Adaptive Optics
    {
      source: 'New · Mirrors, CCDs, Seeing & Adaptive Optics',
      type: 'mcq',
      q: 'A telescope with a spherically curved primary mirror makes blurry images because rays hitting the edge of the mirror focus at a different point from rays hitting the center. Which pair of solutions fixes this problem?',
      choices: [
        'Use an achromatic lens, or switch to a refractor.',
        'Grind the mirror into a parabolic shape, or add a Schmidt corrector plate in front of it.',
        'Install adaptive optics, or move the telescope to a higher mountain.',
        'Use a longer exposure, or a shorter-focal-length eyepiece.'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'This is spherical aberration, a shape problem. A parabolic mirror sends every parallel ray to the same focal point. Alternatively, a Schmidt corrector plate (a thin, specially curved lens at the front of the telescope) pre-bends the rays so that a spherical mirror focuses them together.\n• "achromatic lens, or switch to a refractor" — achromats cure chromatic (color) aberration, and refractors bring their own problems.\n• "adaptive optics, or…higher mountain" — these fight atmospheric twinkling, not a mis-shaped mirror.\n• "longer exposure, or a shorter-focal-length eyepiece" — these change brightness and magnification; the blur stays.',
      takeaway: 'Spherical aberration (shape) → parabola or Schmidt plate. Chromatic aberration (color) → achromatic lens or mirror. Twinkling (air) → adaptive optics or space.'
    },
    {
      source: 'New · Mirrors, CCDs, Seeing & Adaptive Optics',
      type: 'mcq',
      q: 'Why do stars twinkle when viewed from Earth’s surface, and why doesn’t the Hubble Space Telescope see this effect?',
      choices: [
        'Stars pulse in brightness every few seconds; Hubble uses filters to remove the pulses.',
        'Light pollution from cities flickers; Hubble observes only in ultraviolet.',
        'Moonlight scatters off the stars; Hubble always points away from the Moon.',
        'Moving pockets of air with different temperatures refract starlight in constantly changing directions; Hubble orbits above the atmosphere.'
      ],
      correct: 3,
      difficulty: 'E',
      explanation: 'Turbulent air acts like a constantly shifting set of weak lenses, so a star’s light dances and flickers and its image smears into a seeing disk. Hubble orbits above the atmosphere, so its images aren’t affected (Fig 3-27). On the ground, adaptive optics can cancel much of the effect.\n• "Stars pulse in brightness every few seconds" — ordinary stars shine steadily; our air adds the flicker.\n• "Light pollution…flickers; Hubble observes only in ultraviolet" — light pollution brightens the sky but doesn’t make stars twinkle, and Hubble observes in infrared, visible and ultraviolet.\n• "Moonlight scatters off the stars" — moonlight doesn’t reach or scatter off stars, and stars twinkle on moonless nights too.',
      takeaway: 'Twinkling = atmospheric turbulence (refraction by moving air). The fixes are high mountain sites, adaptive optics, or a space telescope.'
    },
    // ---- Radio, Infrared, X-ray & Other Nonvisible Telescopes
    {
      source: 'New · Radio, Infrared, X-ray & Other Nonvisible Telescopes',
      type: 'mcq',
      q: 'A visible-light image of the Trapezium cluster in the Orion Nebula shows only a few stars, but an infrared image of the same area shows many more. Why?',
      choices: [
        'Infrared radiation passes through the interstellar dust that blocks visible light from stars inside and behind the cloud.',
        'Infrared light travels faster than visible light, so more of it reaches us.',
        'The extra stars give off only infrared because they are hotter than the visible ones.',
        'Infrared telescopes have higher magnification than optical telescopes.'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'Dust grains in interstellar clouds block and scatter visible light much more than they block longer infrared waves. Infrared radiation from stars embedded in and behind the cloud gets through, so an infrared camera sees stars that are hidden in visible light (Fig 3-37).\n• "travels faster" — all EM radiation travels at c.\n• "hotter…give off only infrared" — hotter objects emit more strongly at SHORTER wavelengths; infrared is the specialty of cooler objects, and these stars do emit visible light that the dust blocks.\n• "higher magnification" — magnification can’t reveal objects whose light never reaches the telescope.',
      takeaway: 'Infrared sees through dust and shows cool objects (dust, forming stars). Astronomers use it to look into star-forming clouds and toward the Galaxy’s dusty center.'
    },
    {
      source: 'New · Radio, Infrared, X-ray & Other Nonvisible Telescopes',
      type: 'mcq',
      q: 'When the 27 dishes of the Very Large Array (VLA) are moved farther apart along their tracks, the array',
      choices: [
        'collects far more radio energy, so it can detect fainter sources.',
        'surveys a wider area of sky at lower resolution.',
        'observes a smaller area of sky but with higher resolution.',
        'begins to detect X-rays as well as radio waves.'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'An interferometer’s resolution depends on the separation (baseline) between its dishes. Spreading the dishes apart makes the array act like a much wider single dish, so it zooms in on a small area with finer detail. Pulling the dishes together does the opposite: wide-field views at lower resolution.\n• "collects far more radio energy" — the total collecting area is the same 27 dishes wherever they sit.\n• "wider area of sky at lower resolution" — that’s what happens when the dishes are close together.\n• "detect X-rays" — X-rays don’t reach the ground and can’t be focused by radio dishes.',
      takeaway: 'Interferometry trades on spacing: wider spacing gives finer resolution over a smaller field. The collecting area (light-gathering) doesn’t change.'
    },
    {
      source: 'New · Radio, Infrared, X-ray & Other Nonvisible Telescopes',
      type: 'mcq',
      q: 'The Chandra X-ray Observatory focuses X-rays with nested, barrel-shaped mirrors that the X-rays barely skim. Why can’t it use an ordinary dish-shaped mirror like an optical reflector?',
      choices: [
        'X-rays are too long to fit into a dish-shaped mirror.',
        'X-rays striking a mirror nearly head-on penetrate into it instead of reflecting, so they can only be deflected at shallow, grazing angles.',
        'X-rays travel so slowly that a dish would focus them too late.',
        'A dish-shaped mirror would melt from the heat of the X-rays.'
      ],
      correct: 1,
      difficulty: 'H',
      explanation: 'High-energy X-ray photons pass into most materials they hit straight on, the same reason X-rays go through your body. They can only be gently nudged when they strike a surface at a very shallow angle, like a stone skipping on water. So X-ray telescopes use grazing incidence: long, nested cylindrical mirrors that deflect the X-rays a little at a time toward a focus (Fig 3-39).\n• "too long" — X-rays have extremely SHORT wavelengths (about a nanometer or less).\n• "travel so slowly" — X-rays move at c like all EM radiation.\n• "would melt" — the X-ray flux from astronomical sources is tiny; heat isn’t the issue.',
      takeaway: 'X-ray telescopes must be in space and must use grazing-incidence mirrors, because X-rays penetrate a mirror they hit head-on.'
    },
    // ---- Cosmic Rays, Neutrinos & Gravitational Waves
    {
      source: 'New · Cosmic Rays, Neutrinos & Gravitational Waves',
      type: 'mcq',
      q: 'For decades, detectors caught only about one-third of the electron neutrinos predicted from fusion in the Sun. What resolved this “solar neutrino problem”?',
      choices: [
        'The Sun’s core turned out to be cooler than expected, so it makes fewer neutrinos.',
        'Earth’s atmosphere absorbs most solar neutrinos before they reach the detectors.',
        'Neutrinos travel more slowly than predicted, so most of them hadn’t arrived yet.',
        'Neutrinos have a small mass, which lets many electron neutrinos change into muon and tau neutrinos on the way to Earth.'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'The Sun makes electron neutrinos, but because neutrinos have mass they can change flavor (electron ↔ muon ↔ tau) in flight. Early detectors could see only electron neutrinos, so they missed the ones that had changed. When detectors such as the Sudbury Neutrino Observatory counted all three flavors, the total matched the fusion model.\n• "core…cooler than expected" — the solar model was right; the total neutrino count agrees with it.\n• "atmosphere absorbs most solar neutrinos" — neutrinos barely interact with anything; they pass through the whole Earth.\n• "travel more slowly…hadn’t arrived yet" — neutrinos move at nearly the speed of light, and a steady stream from the Sun has been arriving for billions of years.',
      takeaway: 'The solar neutrino problem was solved because neutrinos have mass and change among 3 flavors (electron, muon, tau). The Sun’s fusion model was right all along.'
    },
    {
      source: 'New · Cosmic Rays, Neutrinos & Gravitational Waves',
      type: 'mcq',
      q: 'Which statement about gravitational waves is correct?',
      choices: [
        'They are ripples in spacetime that travel at the speed of light and were first directly detected by LIGO from merging black holes.',
        'They are a type of electromagnetic radiation with wavelengths longer than radio waves.',
        'They travel much faster than light, so they arrive before any light from the same event.',
        'They are predicted by theory but have never been detected.'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'Gravitational waves are distortions of spacetime itself, produced by violently orbiting or vibrating masses, and they travel at the speed of light. LIGO’s detectors, each with two perpendicular 4-km arms measured by lasers, first caught them directly in 2015 from two merging black holes, and a neutron-star merger has been seen since.\n• "a type of electromagnetic radiation" — they aren’t photons or electric and magnetic fields; they are ripples in spacetime.\n• "much faster than light" — they move at c.\n• "never been detected" — orbiting neutron stars gave indirect evidence, and LIGO has detected them directly.',
      takeaway: 'Non-EM messengers: gravitational waves = spacetime ripples at c (LIGO); neutrinos = nearly massless particles; cosmic rays = charged particles. None of them is light.'
    }
  ];
}

function finalQuestions() {
  return [
    {
      source: 'New · final',
      type: 'mcq',
      q: 'A radio station broadcasts at a wavelength of 3 m, and a hot gas cloud emits X-rays with a wavelength of 1 nm. Compared with a radio photon, an X-ray photon from the cloud has',
      choices: [
        'a lower frequency and less energy, but the same speed.',
        'a higher frequency and more energy, and a higher speed.',
        'a higher frequency and more energy, but the same speed.',
        'the same frequency and energy, but a shorter wavelength.'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'A shorter wavelength means a higher frequency (c = λf) and more energy per photon (E = hc/λ). 1 nm is about 3 billion times shorter than 3 m, so the X-ray photon has a vastly higher frequency and energy. Both travel through space at the same speed, c.\n• "lower frequency and less energy" — backwards; short wavelength means high frequency and high energy.\n• "and a higher speed" — all EM radiation travels at the same speed in a vacuum.\n• "the same frequency and energy, but a shorter wavelength" — impossible; at a fixed speed, a shorter wavelength forces a higher frequency.',
      takeaway: 'Across the whole spectrum, shorter λ means higher f and more energy per photon, while the speed is always c.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'Telescope A has a 1-m mirror and telescope B has a 4-m mirror. How many times more light does B collect in the same amount of time?',
      choices: ['2 times', '4 times', '8 times', '16 times'],
      correct: 3,
      difficulty: 'E',
      explanation: 'Light-gathering power is proportional to the mirror’s area, which goes as diameter squared: (4 m ÷ 1 m)² = 4² = 16.\n• "2 times" — the square root of the diameter ratio, which matches no telescope property.\n• "4 times" — the diameter ratio itself, which is the gain in resolution (detail), not light.\n• "8 times" — doubles the ratio instead of squaring it.',
      takeaway: 'Light ratio = (diameter ratio)². Resolution ratio = diameter ratio.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'Which property of a telescope can be changed simply by swapping one eyepiece for another?',
      choices: ['its magnification', 'its light-gathering power', 'its angular resolution', 'the wavelengths it can detect'],
      correct: 0,
      difficulty: 'M',
      explanation: 'Magnification = focal length of the objective ÷ focal length of the eyepiece, so a different eyepiece gives a different magnification. Light-gathering power and resolution are set by the diameter of the primary mirror or objective lens, which doesn’t change.\n• "light-gathering power" — depends on the primary’s area (D²).\n• "angular resolution" — depends on the primary’s diameter (and on the air and the wavelength).\n• "the wavelengths it can detect" — set by the optics’ materials, the detector and the atmosphere, not the eyepiece.',
      takeaway: 'The eyepiece controls magnification only. Mirror diameter controls light-gathering (D²) and resolution (D).'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'Which problem do reflecting telescopes avoid that refracting telescopes suffer from?',
      choices: [
        'twinkling caused by turbulence in Earth’s atmosphere',
        'chromatic aberration',
        'light pollution from nearby cities',
        'spherical aberration'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'Chromatic aberration happens because glass refracts each wavelength by a different amount, so a lens focuses each color at a different distance. A mirror reflects every wavelength at the same angle, so all colors meet at the same focus.\n• "twinkling" — affects every ground-based telescope, reflector or refractor, because it happens in the air.\n• "light pollution" — a property of the observing site, not of the optics.\n• "spherical aberration" — mirrors CAN suffer from it if they are spherical (fixed with a parabolic shape or a Schmidt plate).',
      takeaway: 'Chromatic aberration is the refractor’s unique flaw. Spherical aberration can affect mirrors or lenses, and twinkling and light pollution affect every telescope on the ground.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'Which of the following is NOT a form of electromagnetic radiation?',
      choices: ['gamma rays', 'microwaves', 'cosmic rays', 'ultraviolet light'],
      correct: 2,
      difficulty: 'M',
      explanation: 'Despite the name, cosmic rays are high-energy, high-speed charged particles (mostly protons and other atomic nuclei) from the Sun, other stars and supernova remnants, not photons. When they hit the atmosphere they produce showers of secondary particles.\n• "gamma rays" — the shortest-wavelength EM radiation.\n• "microwaves" — short radio waves, part of the EM spectrum.\n• "ultraviolet light" — EM radiation just shorter than violet light.',
      takeaway: 'Having “ray” in the name doesn’t make something light. Cosmic rays (particles), neutrinos (particles) and gravitational waves (spacetime ripples) are not electromagnetic radiation.'
    }
  ];
}
