import React from 'react';
import { Callout, Table, Eq, Worked, Figure, ExamTip, Mnemonic, AnchorImage } from '../components/Visual.jsx';

// ---------------------------------------------------------------------------
// Local diagrams for Chapter 19
// ---------------------------------------------------------------------------

const AX = '#334155';

/** Cosmic timeline (not to scale): time / temperature on the left, event on the right. */
function CosmicTimeline({ maxWidth = 620 }) {
  const rows = [
    { t: 't = 0', what: 'Big Bang: hot, dense singularity starts expanding', c: '#0f172a' },
    { t: '10⁻⁴³ s (10³² K)', what: 'Planck time: gravity separates (Planck era before this = unknown physics)', c: '#7c3aed' },
    { t: '10⁻³⁶–10⁻³² s', what: 'Inflation: ×10⁵⁰ growth; strong force separates (~10⁻³⁵ s, 10²⁷ K)', c: '#7c3aed' },
    { t: '10⁻¹² s (10¹⁵ K)', what: 'Electromagnetic & weak forces separate → four forces', c: '#7c3aed' },
    { t: '10⁻⁶ s', what: 'Confinement: quarks lock together into protons & neutrons', c: '#0284c7' },
    { t: '~1 s to minutes', what: 'Neutrinos decouple; primordial helium (and other light nuclei) made', c: '#0284c7' },
    { t: '~30,000 yr', what: 'Radiation-dominated era ends → matter-dominated (clumping can begin)', c: '#059669' },
    { t: '380,000 yr (~3000 K)', what: 'Recombination / decoupling: atoms form, universe transparent → CMB', c: '#e11d48' },
    { t: '~400 million yr', what: 'Dark ages end: first stars and protogalaxies', c: '#d97706' },
    { t: '~2 billion yr', what: 'Galaxies grow by mergers; quasars peak (Ch 18)', c: '#d97706' },
    { t: '~7–8 billion yr', what: 'Dark energy takes over: expansion accelerating (past ~6 billion yr)', c: '#0f766e' },
    { t: 'Now: 13.4 billion yr*', what: 'Dark-energy dominated; CMB at 2.73 K; expansion forever', c: '#0f172a' }
  ];
  const top = 26, step = 31, lineX = 168;
  const H = top + rows.length * step + 22;
  return (
    <svg viewBox={`0 0 640 ${H}`} width="100%" style={{ maxWidth }} role="img" aria-label="Timeline of the universe from the Big Bang to now, not to scale">
      <text x={lineX - 12} y={14} fontSize="11" fill={AX} textAnchor="end" fontWeight="700">time after Big Bang</text>
      <text x={lineX + 14} y={14} fontSize="11" fill={AX} fontWeight="700">what happened (not to scale)</text>
      <line x1={lineX} x2={lineX} y1={top - 6} y2={top + (rows.length - 1) * step + 6} stroke="#cbd5e1" strokeWidth="3" />
      {rows.map((r, i) => {
        const y = top + i * step;
        return (
          <g key={i}>
            <circle cx={lineX} cy={y} r="6" fill={r.c} />
            <text x={lineX - 12} y={y + 4} fontSize="11" fill={r.c} textAnchor="end" fontWeight="600">{r.t}</text>
            <text x={lineX + 14} y={y + 4} fontSize="11" fill={AX}>{r.what}</text>
          </g>
        );
      })}
      <text x={10} y={H - 6} fontSize="9.5" fill="#64748b">* slides: 13.4 billion yr; deck figures: 13.7; current best (Planck): 13.8 billion yr</text>
    </svg>
  );
}

/** Three curvature cases: what initially parallel light beams do. */
function Curvatures({ maxWidth = 600 }) {
  const beam = '#d97706';
  return (
    <svg viewBox="0 0 600 210" width="100%" style={{ maxWidth }} role="img" aria-label="Closed, flat and open geometries: parallel beams converge, stay parallel, or diverge">
      {/* closed */}
      <path d="M20,150 A80,80 0 0 1 180,150 Z" fill="#bae6fd" stroke="#0284c7" />
      <path d="M85,150 Q88,95 100,72" stroke={beam} strokeWidth="3" fill="none" />
      <path d="M115,150 Q112,95 100,72" stroke={beam} strokeWidth="3" fill="none" />
      <text x={100} y={172} fontSize="12" textAnchor="middle" fontWeight="700" fill={AX}>Closed (positive curvature)</text>
      <text x={100} y={187} fontSize="11" textAnchor="middle" fill={AX}>density &gt; critical</text>
      <text x={100} y={202} fontSize="11" textAnchor="middle" fill={AX}>parallel beams converge</text>
      {/* flat */}
      <path d="M220,150 L250,70 L370,70 L400,150 Z" fill="#bae6fd" stroke="#0284c7" />
      <line x1={297} y1={145} x2={297} y2={78} stroke={beam} strokeWidth="3" />
      <line x1={323} y1={145} x2={323} y2={78} stroke={beam} strokeWidth="3" />
      <text x={310} y={172} fontSize="12" textAnchor="middle" fontWeight="700" fill={AX}>Flat (zero curvature)</text>
      <text x={310} y={187} fontSize="11" textAnchor="middle" fill={AX}>density = critical (our universe)</text>
      <text x={310} y={202} fontSize="11" textAnchor="middle" fill={AX}>parallel beams stay parallel</text>
      {/* open (saddle) */}
      <path d="M430,70 Q510,110 590,70 L590,150 Q510,115 430,150 Z" fill="#bae6fd" stroke="#0284c7" />
      <path d="M560,103 Q510,100 455,82" stroke={beam} strokeWidth="3" fill="none" />
      <path d="M560,117 Q510,120 455,138" stroke={beam} strokeWidth="3" fill="none" />
      <text x={510} y={172} fontSize="12" textAnchor="middle" fontWeight="700" fill={AX}>Open (negative curvature)</text>
      <text x={510} y={187} fontSize="11" textAnchor="middle" fill={AX}>density &lt; critical</text>
      <text x={510} y={202} fontSize="11" textAnchor="middle" fill={AX}>parallel beams diverge</text>
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Chapter module
// ---------------------------------------------------------------------------

export default {
  id: 19,
  label: 'Ch 19',
  longLabel: 'Chapter 19',
  title: 'Cosmology',
  subtitle:
    'The expanding universe and its age (1/H₀), the cosmic microwave background, the four forces and their unification, the early-universe timeline, inflation, recombination, galaxy formation and dark matter, the geometry of space, dark energy and the accelerating universe',
  objective:
    'Chapter 19 tells the story of the whole universe: how the Big Bang is supported by the Hubble expansion, the 2.73 K cosmic microwave background and the light elements made in the first minutes; how the age follows from 1/H₀; how the four forces split apart as the universe cooled; what happened in each era (Planck era, inflation, quark confinement, radiation and matter domination, recombination at 380,000 years, the dark ages, galaxy formation); why space is flat; and how distant supernovae revealed dark energy and an accelerating expansion that will go on forever. The final asks what cosmology studies, what 1/H₀ means, what the CMB is, why the Milky Way moves through it, and which force does what.',
  blocks: [
    // -----------------------------------------------------------------------
    {
      id: 'expansion-age',
      title: 'Cosmology, the expanding universe & its age',
      subtitle: 'Cosmological redshift, the Hubble law and age ≈ 1/H₀',
      images: [
        {
          src: 'ch19_cosmology/ch19_s006_1.jpg',
          alt: 'A wave drawn on a rubber band; when the band is stretched, the wave’s wavelength stretches too',
          caption: 'Slide 6 — Fig 19-1: Cosmological redshift. Like a wave drawn on a stretched rubber band, light’s wavelength is stretched as the universe expands.'
        }
      ],
      content: (
        <>
          <p>
            The <strong>universe</strong> is all the matter, energy and spacetime that we can ever detect or that will ever be able
            to affect us. <strong>Cosmology</strong> is the study of the large-scale structure and evolution of the universe: how it
            began, how it changes, and how it will end. Not stars (Ch 13–14), not the solar system (Ch 6), not individual galaxies
            (Ch 17): the universe as a whole.
          </p>
          <p>
            The foundation is Hubble’s discovery (Ch 17): the farther away a galaxy is, the faster it recedes,{' '}
            <strong>v = H₀d</strong>. The reason is that <strong>space itself is expanding</strong>. Light traveling through expanding
            space gets stretched along with it, like a wave drawn on a rubber band that is being pulled. That stretching is the{' '}
            <strong>cosmological redshift</strong>. It is not an ordinary Doppler shift from galaxies flying through space; the
            galaxies are carried apart by the space between them. (Galaxies, clusters, our solar system and your body do not expand;
            gravity and other forces hold them together.)
          </p>
          <Callout kind="info" title="No center, no edge">
            Every galaxy cluster sees all the others receding, with speed proportional to distance. Observers anywhere would see the
            same pattern, so the Milky Way is not at the center; the expansion has no center. Think of raisins in rising bread: every
            raisin sees every other raisin moving away.
          </Callout>
          <p>
            <strong>How old is the universe?</strong> If the universe began expanding when it came into existence and always expanded
            at a constant rate, then for any galaxy the time since the Big Bang is simply distance ÷ speed. Substituting the Hubble law
            v = H₀d gives the same answer for every galaxy:
          </p>
          <Eq label="age estimate" note="valid if the expansion rate has been roughly constant">
            time since the Big Bang = d / v = d / (H₀d) = 1 / H₀
          </Eq>
          <Worked
            title="Worked example: the Hubble time"
            given="H₀ ≈ 70 km/s/Mpc; 1 Mpc ≈ 3.09 × 10¹⁹ km; 1 year ≈ 3.16 × 10⁷ s"
            steps={[
              '1/H₀ = (1 Mpc) / (70 km/s) = (3.09 × 10¹⁹ km) / (70 km/s) ≈ 4.4 × 10¹⁷ s.',
              'Convert to years: 4.4 × 10¹⁷ s ÷ 3.16 × 10⁷ s/yr ≈ 1.4 × 10¹⁰ yr.',
              'So 1/H₀ ≈ 14 billion years, close to the measured age.'
            ]}
            answer="Age ≈ 1/H₀ ≈ 14 billion years"
          />
          <p>
            Because age ∝ 1/H₀, <strong>a larger Hubble constant means a younger universe</strong> (faster expansion needed less time
            to reach today’s spacing), and a smaller H₀ means an older one. That is why every revision of H₀ revised the age. Hubble’s
            own value of H₀ was about seven times too large, giving an age of only ~2 billion years, younger than Earth; correcting
            H₀ fixed that contradiction.
          </p>
          <Callout kind="warn" title="Which age to pick">
            The slides say observations “all give results close to an age of <strong>13.4 billion years</strong>.” Figures in the same
            deck use 13.7 billion, and today’s best value (Planck satellite) is <strong>13.8 billion years</strong>. On the final,
            choose whichever of these is offered; they won’t all appear together. Anything like 4.6 billion (that is the Sun and Earth)
            or 46 billion (that is the radius of the observable universe in light-years) is a trap.
          </Callout>
          <Mnemonic
            title="Flip the Hubble constant"
            means="Age ≈ 1/H₀ (about 14 billion yr for H₀ ≈ 70 km/s/Mpc); bigger H₀ → younger universe."
          >
            H₀ is the universe’s stroke rate. Flip it over (1/H₀) and you get how long it’s been going at it: about 14 billion years.
            The faster the pace (bigger H₀), the less time it took to get here (younger universe). Every time astronomers re-measured
            the pace, they had to re-estimate the stamina.
          </Mnemonic>
          <ExamTip>
            <strong>Quiz 18–19 #2</strong>: cosmologists study the <strong>origin, structure and evolution of the universe</strong>.{' '}
            <strong>Quiz 18–19 #3</strong>: the significance of 1/H₀ is <strong>the time since the expansion began, the age of the
            universe</strong>. Variants: “if H₀ were larger, the universe would be…” (younger); “what causes the cosmological
            redshift?” (stretching of space).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'cmb',
      title: 'The cosmic microwave background: the Big Bang’s afterglow',
      subtitle: 'Penzias & Wilson, a 2.73 K blackbody, and the evidence for the Big Bang',
      images: [
        {
          src: 'ch19_cosmology/ch19_s010_1.jpg',
          alt: 'COBE measurements of the brightness of the cosmic microwave background versus wavelength, lying exactly on a 2.73 K blackbody curve that peaks near 1.1 mm',
          caption: 'Slide 10 — Fig 19-4: Spectrum of the CMB. COBE data (squares) fall on a 2.73 K blackbody curve peaking at 1.1 mm, as Wien’s law predicts.'
        },
        {
          src: 'ch19_cosmology/ch19_s007_1.jpg',
          alt: 'The large horn-shaped Bell Labs radio antenna in Holmdel, New Jersey',
          caption: 'Slide 7 — Fig 19-2: Bell Labs horn antenna. Penzias and Wilson accidentally discovered the CMB with it in 1965.'
        }
      ],
      content: (
        <>
          <p>
            In <strong>1965</strong>, <strong>Arno Penzias and Robert Wilson</strong> were testing a Bell Laboratories horn antenna in
            Holmdel, New Jersey, built to receive signals from satellites. They found a faint microwave hiss coming equally from{' '}
            <strong>every direction</strong>, day and night, that they could not get rid of. They had{' '}
            <strong>inadvertently discovered the cosmic microwave background (CMB)</strong>, the leftover radiation of the hot early
            universe. Physicists (George Gamow and colleagues) had predicted such radiation in the 1940s.
          </p>
          <p>
            <strong>Why it exists:</strong> for its first 380,000 years the universe was a hot, glowing, opaque plasma (the{' '}
            <strong>primordial fireball</strong>). When it cooled to about 3000 K, atoms formed and the light was set free (block 7).
            Since then the universe has expanded about 1100-fold, stretching that light’s wavelengths 1100 times and cooling it from
            ~3000 K to <strong>2.73 K</strong>, which puts its peak in the <strong>microwave</strong> range. The CMB is the greatly
            redshifted remnant of the universe as it was about 380,000 years after the Big Bang: the oldest photons there are.
          </p>
          <Eq label="Wien’s law check" note="CMB peak wavelength, Ch 4">
            λ_max = 2.9 mm·K ÷ 2.73 K ≈ 1.1 mm (microwaves)
          </Eq>
          <p>
            The CMB is a nearly <strong>perfect blackbody</strong>: COBE’s measurements fall right on the 2.73 K curve. That is exactly
            what radiation that was once in balance with hot, dense matter should look like, and it is very hard to explain any other
            way. Later missions mapped it in detail:
          </p>
          <AnchorImage
            src="ch19_cosmology/ch19_s008_1.jpg"
            alt="The WMAP spacecraft and the BOOMERANG balloon-borne telescope over Antarctica"
            caption="Slide 8 — Fig 19-3: In search of primordial photons. (a) WMAP (launched 2001) improved on COBE; (b) BOOMERANG, a balloon telescope that flew 10 days over Antarctica, resolved the CMB 10× better than COBE. All found tiny local temperature variations but no deviation from a blackbody."
          />
          <Table
            headers={['Instrument', 'Key result']}
            rows={[
              ['Bell Labs horn (1965)', 'Penzias & Wilson discover the CMB by accident'],
              ['COBE satellite', 'Spectrum = blackbody at 2.73 K; first all-sky maps (Doppler dipole)'],
              ['BOOMERANG balloon (Antarctica)', '10× COBE’s resolution; tiny hot and cold spots'],
              ['WMAP (2001)', 'Detailed all-sky map of ±0.00003 K ripples'],
              ['Planck (ESA)', 'Sharpest maps; CMB polarization']
            ]}
          />
          <p>The CMB is one of the main pillars of the <strong>Big Bang</strong> theory:</p>
          <Table
            headers={['Evidence for the Big Bang', 'What it shows']}
            rows={[
              ['Hubble expansion (redshift ∝ distance)', 'Everything was closer together in the past; run it backward to a beginning'],
              ['Cosmic microwave background, 2.73 K blackbody, same in all directions', 'The universe was once hot, dense and opaque everywhere'],
              ['Light-element abundances (≈ 25% helium by mass; traces of deuterium, lithium)', 'Primordial nucleosynthesis in the first minutes made far more helium than stars could since'],
              ['Evolution with distance (quasars and young galaxies only far away, Ch 18)', 'The universe has changed over time; it was different long ago']
            ]}
          />
          <Callout kind="warn" title="“Explosion” is test-bank shorthand">
            The test bank calls the CMB the remnant of “the explosion in which the universe was born.” The Big Bang was not an
            explosion of stuff into empty space; it was the expansion of space itself, everywhere at once. Pick that answer anyway; the
            point is that the CMB is the leftover radiation of the hot early universe.
          </Callout>
          <Mnemonic
            title="Pigeon shit and afterglow"
            means="CMB: discovered 1965 by Penzias & Wilson (Bell Labs horn); 2.73 K blackbody, microwaves, from every direction = afterglow of the hot early universe."
          >
            Penzias and Wilson first blamed the hiss in their horn antenna on pigeon shit (true story: they scrubbed out the
            droppings). The hiss stayed, from every direction: it was the universe’s post-Bang afterglow, still lukewarm at 2.73 K
            after 13-plus billion years of cooling off in microwaves.
          </Mnemonic>
          <ExamTip>
            <strong>Quiz 18–19 #4</strong>: the CMB is the <strong>electromagnetic remnant of the explosion in which the universe was
            born</strong> (not radioactive decay, not zodiacal light, not cluster gas). Test-bank favorite: the CMB is a blackbody at
            about <strong>3 K (2.73 K)</strong>. Also: who found it (Penzias & Wilson, 1965) and why it peaks in microwaves (expansion
            redshifted it).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'microwave-sky',
      title: 'The microwave sky: tiny ripples & our motion through the CMB',
      subtitle: 'The dipole from our 600 km/s motion and the 0.00003 K seeds of structure',
      images: [
        {
          src: 'ch19_cosmology/ch19_s012_1.jpg',
          alt: 'Two all-sky maps: a speckled map of tiny CMB temperature variations, and a COBE map with one half warmer and the other half cooler',
          caption: 'Slide 12 — Fig 19-5: The microwave sky. (a) Ripples only ±0.00003 K around 2.73 K. (b) COBE dipole: one side ±0.0033 K warmer (blue, blueshifted), the other cooler (red), from Earth’s motion through the CMB.'
        },
        {
          src: 'ch19_cosmology/ch19_s015_1.jpg',
          alt: 'Diagram of Earth moving through the microwave background: shorter wavelengths and higher temperature ahead, longer wavelengths and lower temperature behind',
          caption: 'Slide 15 — Fig 19-6: Our motion through the microwave background. Ahead of us the CMB is Doppler-shifted to shorter wavelengths (warmer); behind us to longer wavelengths (cooler).'
        }
      ],
      content: (
        <>
          <p>
            The CMB looks almost exactly the same in every direction (it is <strong>isotropic</strong>), but two kinds of small
            variations carry big information.
          </p>
          <p>
            <strong>1. The dipole: our motion.</strong> COBE found that one half of the sky is about 0.0033 K warmer than average and
            the opposite half 0.0033 K cooler (average 2.726 K, rounded to 2.73 K). That is the <strong>Doppler effect</strong>: we
            are moving through the sea of CMB photons. Toward the direction we are heading, the radiation is blueshifted to shorter
            wavelengths and looks warmer; behind us it is redshifted and looks cooler. (In Fig 19-5b blue marks the warmer,
            blueshifted side, the opposite of the usual color code.)
          </p>
          <p>
            Our Galaxy moves at about <strong>600 km/s relative to the CMB</strong>. The reason is gravity: the Milky Way and the rest
            of the Local Group are being <strong>pulled by several nearby superclusters of galaxies</strong> (huge concentrations of
            mass such as the Virgo supercluster and the more distant “Great Attractor” region). The CMB gives us something close to a
            universal reference frame against which that motion can be measured.
          </p>
          <p>
            <strong>2. The ripples: seeds of structure.</strong> After removing the dipole and the Milky Way’s own glow, WMAP and Planck
            see a speckled pattern of hot and cold spots only about <strong>0.00003 K</strong> above or below average (a few parts in
            100,000). These are slight density differences in the universe at 380,000 years. Denser regions later pulled in more
            matter and grew into <strong>superclusters</strong>; the underdense regions became <strong>voids</strong> (block 8).
          </p>
          <Table
            headers={['Variation', 'Size', 'Cause', 'What it tells us']}
            rows={[
              ['Dipole (COBE)', '± 0.0033 K', 'Doppler shift from our motion', 'Milky Way moves ≈ 600 km/s relative to the CMB, pulled by nearby superclusters'],
              ['Ripples / anisotropies (WMAP, BOOMERANG, Planck)', '± 0.00003 K', 'Density differences at 380,000 yr', 'Seeds of superclusters and voids; contents and shape of the universe']
            ]}
          />
          <Callout kind="warn" title="The 600 km/s is not random, not an orbit">
            The Milky Way does not orbit Andromeda (the two are approaching each other) and the Local Group is not orbiting the Virgo
            cluster at 600 km/s. The motion relative to the CMB is the net pull of large nearby mass concentrations.
          </Callout>
          <Mnemonic
            title="Cosmic booty call"
            means="CMB dipole = Doppler shift from our ≈ 600 km/s motion: warmer (blueshifted) ahead, cooler behind; caused by the gravitational pull of nearby superclusters."
          >
            We’re racing through the CMB at 600 km/s because the nearby superclusters are calling us over for a gravitational booty
            call. The sky in front looks a hair hotter (blueshifted) because we’re rushing toward it; the sky behind looks a hair
            colder because we’re leaving it.
          </Mnemonic>
          <ExamTip>
            <strong>Quiz 18–19 #5</strong>: the Milky Way moves ≈ 600 km/s relative to the CMB because{' '}
            <strong>it is being attracted by several nearby superclusters of galaxies</strong>. Variants: “why is one side of the CMB
            sky slightly warmer?” (Doppler shift from our motion toward it); “what do the 0.00003 K ripples represent?” (density seeds
            of superclusters and voids).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'four-forces',
      title: 'The four forces & their unification',
      subtitle: 'Gravity, electromagnetism, strong and weak nuclear forces: strengths, ranges, and how they split',
      images: [
        {
          src: 'ch19_cosmology/ch19_s017_1.jpg',
          alt: 'Diagram of one unified force splitting over time: gravity separates at 10^-43 s, the strong force at 10^-35 s, and the electromagnetic and weak forces at 10^-12 s, with temperatures 10^32 K, 10^27 K and 10^15 K',
          caption: 'Slide 17 — Fig 19-7: Unification of the four forces. Gravity split off at the Planck time (10⁻⁴³ s, 10³² K), the strong force at ~10⁻³⁵ s (10²⁷ K), and electromagnetism and the weak force at ~10⁻¹² s (10¹⁵ K).'
        }
      ],
      content: (
        <>
          <p>
            Every interaction in the universe today comes down to <strong>four basic forces</strong>: gravity, electromagnetism, the
            strong nuclear force and the weak nuclear force. (Electricity and magnetism are two faces of one force, so “five” or “six”
            forces is a trap.)
          </p>
          <Table
            headers={['Force', 'Relative strength', 'Range', 'Acts on', 'Its job']}
            rows={[
              ['Strong nuclear', '1 (strongest)', '≈ 10⁻¹⁵ m (size of a nucleus)', 'Quarks, protons, neutrons', 'Binds quarks into protons and neutrons, and protons and neutrons into nuclei'],
              ['Electromagnetic', '≈ 1/137', 'Infinite, but + and − charges cancel', 'Charged particles', 'Holds atoms and molecules together; light, chemistry, electricity'],
              ['Weak nuclear', '≈ 10⁻⁵', '≈ 10⁻¹⁸ m (even shorter)', 'Quarks, electrons, neutrinos', 'Changes particle types: beta decay (n → p), the Sun’s p → n step, neutrino reactions'],
              ['Gravity', '≈ 6 × 10⁻³⁹ (weakest)', 'Infinite, and never cancels', 'Everything with mass-energy', 'Holds planets, stars, galaxies and clusters together; rules the large-scale universe']
            ]}
          />
          <p>
            <strong>Why the weakest force runs the cosmos.</strong> Gravity is absurdly weak, but it has infinite range and is{' '}
            <strong>always attractive</strong>: there is no negative mass to cancel it, so it adds up over planets, galaxies and
            superclusters. Electromagnetism also reaches infinitely far, but matter has equal numbers of positive and negative charges,
            so big objects are electrically neutral and their electric forces cancel. The two nuclear forces only work inside nuclei.
            So the one force that extends farthest and is not canceled is gravity.
          </p>
          <p>
            <strong>Unification.</strong> Current theory says the four forces <strong>were initially a single force</strong>. As the
            universe expanded and cooled, that symmetry broke and the forces separated one at a time:
          </p>
          <Table
            headers={['Time after the Big Bang', 'Temperature', 'What separated']}
            rows={[
              ['Before 10⁻⁴³ s (Planck era)', 'above 10³² K', 'All four unified; physics unknown (needs a “Theory of Everything”)'],
              ['10⁻⁴³ s (Planck time)', '10³² K', 'Gravity becomes a distinct force'],
              ['≈ 10⁻³⁵ s', '10²⁷ K', 'Strong force splits from the electroweak force (inflation begins)'],
              ['≈ 10⁻¹² s', '10¹⁵ K', 'Electromagnetic and weak forces split → the four forces we have today']
            ]}
          />
          <p>
            A theory joining the strong and electroweak forces is a <strong>Grand Unified Theory (GUT)</strong>; one that also includes
            gravity would be a <strong>Theory of Everything</strong>. <strong>Superstring theories</strong> (block 10) are leading
            candidates. The electroweak unification has already been confirmed in particle accelerators.
          </p>
          <Mnemonic
            title="Strongest to weakest: Stud, Escort, Wimp, Grandpa"
            means="Strength order: Strong > Electromagnetic > Weak > Gravity. Gravity is weakest but has infinite range and never cancels, so it rules the large-scale universe."
          >
            <strong>S</strong>trong is the Stud, <strong>E</strong>lectromagnetic the Escort, <strong>W</strong>eak the Wimp, and{' '}
            <strong>G</strong>ravity is Grandpa: the weakest lover in the universe (10⁻³⁹ of the stud), but he never quits, his reach is
            infinite, and nobody cancels on him. The stud and the wimp only perform inside the nucleus; the escort’s pluses and minuses
            cancel out.
          </Mnemonic>
          <Mnemonic
            title="Who pulled out first"
            means="Order the forces separated: gravity (10⁻⁴³ s) → strong (≈10⁻³⁵ s) → electromagnetic + weak (≈10⁻¹² s)."
          >
            In the original foursome, <strong>Gravity</strong> pulled out first (10⁻⁴³ s, the Planck time: a quick finisher),{' '}
            <strong>Strong</strong> left next (10⁻³⁵ s, right as inflation kicked in), and the clingy{' '}
            <strong>electro-weak</strong> couple didn’t break up until 10⁻¹² s.
          </Mnemonic>
          <ExamTip>
            <strong>Quiz 18–19 #6</strong>: there are <strong>four</strong> forces: strong, weak, electromagnetic, gravitational.{' '}
            <strong>#7</strong>: the force that extends farthest and is not canceled is <strong>gravity</strong>.{' '}
            <strong>#8</strong>: the force that binds protons and neutrons in the nucleus is the <strong>strong nuclear force</strong>.
            Expect variants on the weak force (beta decay), strength ranking, and the order in which the forces separated.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'early-timeline',
      title: 'Timeline of the early universe',
      subtitle: 'Planck era, confinement, pair production, primordial nucleosynthesis, radiation vs. matter domination',
      images: [
        {
          src: 'ch19_cosmology/ch19_s018_1.jpg',
          alt: 'Log-log graph of temperature falling with time after the Big Bang, marking the Planck era, inflationary epoch, force separations, quark confinement, neutrino decoupling, helium synthesis, transparency to photons and now',
          caption: 'Slide 18 — Fig 19-8: Early history of the universe. Inflation 10⁻³⁶–10⁻³² s; quarks confined into protons and neutrons at 10⁻⁶ s; transparent to light at ≈ 1.2 × 10¹³ s (380,000 yr). Planck-era physics is unknown.'
        },
        {
          src: 'ch19_cosmology/ch19_s031_1.jpg',
          alt: 'Graph of radiation density and matter density versus age of the universe; radiation density starts higher, falls faster, and crosses the matter density at about 30,000 years',
          caption: 'Slide 31 — Fig 19-13: Evolution of mass/energy density. Radiation (red) dominated for ≈ 30,000 years; then matter (blue); today dark energy dominates.'
        }
      ],
      content: (
        <>
          <p>
            The early universe is a story of <strong>cooling</strong>: the earlier the time, the higher the temperature and density.
            As it expanded and cooled, things that were impossible at high energy became possible one step at a time.
          </p>
          <Figure caption="The whole story at a glance (not to scale). Learn the order; the slides’ key times are bolded in the table below.">
            <CosmicTimeline />
          </Figure>
          <p>
            <strong>The Planck era (before 10⁻⁴³ s).</strong> The physics of this era is presently unknown: gravity and quantum effects
            were equally important and we have no tested theory that combines them. So our consistent theories of the universe’s
            evolution begin <strong>a fraction of a second after the Big Bang</strong>, at the Planck time, not at the Big Bang itself.
          </p>
          <p>
            <strong>Inflation (10⁻³⁶ to 10⁻³² s)</strong> blew the universe up enormously (block 6). <strong>Confinement (10⁻⁶ s)</strong>:
            before this the universe was a soup of free quarks; once it cooled enough, quarks became confined together in threes,
            creating <strong>protons and neutrons</strong>.
          </p>
          <AnchorImage
            src="ch19_cosmology/ch19_s029_1.jpg"
            alt="Two drawings: a gamma-ray photon hitting a nucleus and producing an electron and a positron; an electron and positron meeting and annihilating into two gamma rays"
            caption="Slide 29 — Fig 19-12: Pair production and annihilation. (a) A high-energy photon colliding with a nucleus can create a particle and its antiparticle; (b) a particle and antiparticle annihilate into gamma rays."
          />
          <p>
            <strong>Pair production and annihilation.</strong> In the hot early universe, photons were energetic enough to turn into
            matter (E = mc²): a high-energy photon can create a <strong>particle–antiparticle pair</strong> (such as an electron and a
            positron). The reverse also happened constantly: pairs met and annihilated back into gamma rays. As the universe cooled,
            photons became too weak to make new pairs, and nearly all matter and antimatter annihilated. A tiny excess of matter
            (roughly one extra particle per billion pairs) survived, and that leftover is all the matter in the universe today.
          </p>
          <p>
            <strong>Primordial nucleosynthesis (first few minutes).</strong> For a few minutes the whole universe was hot and dense
            enough to fuse protons and neutrons into the lightest nuclei. It made about <strong>25% helium</strong> by mass (nearly all
            the rest hydrogen) plus traces of deuterium and lithium, then cooled too much to make anything heavier. Stars could not
            have made that much helium since; the measured abundances match Big Bang predictions, which makes them a key piece of
            evidence. Heavier elements came much later, from stars and supernovae (Ch 13–14).
          </p>
          <p>
            <strong>Radiation-dominated → matter-dominated.</strong> Light has energy, and energy has gravity. For approximately the
            first <strong>30,000 years</strong>, the gravitational effect of photons (ρ_rad) exceeded that of all the matter (ρ_m): the
            universe was <strong>radiation-dominated</strong>, and the flood of photons kept matter from clumping. Expansion dilutes
            radiation faster than matter (photons are both spread out <em>and</em> redshifted to lower energy), so ρ_rad fell below
            ρ_m and the universe became <strong>matter-dominated</strong>; now gravity could build structure. Today the universe is{' '}
            <strong>dark-energy dominated</strong> (block 10).
          </p>
          <Table
            headers={['Time', 'Event', 'Why it matters']}
            rows={[
              [<strong key="a">10⁻⁴³ s</strong>, 'End of Planck era; gravity separates', 'Where known physics begins'],
              [<strong key="b">10⁻³⁶–10⁻³² s</strong>, 'Inflationary epoch', 'Explains flatness and uniformity'],
              ['10⁻¹² s', 'EM and weak forces separate', 'Four forces as today'],
              [<strong key="c">10⁻⁶ s</strong>, 'Quark confinement → protons, neutrons', 'Building blocks of nuclei'],
              ['first minutes', 'Primordial nucleosynthesis (H, ≈25% He, traces of D, Li)', 'Light-element evidence for the Big Bang'],
              [<strong key="d">≈ 30,000 yr</strong>, 'Radiation era ends → matter era', 'Matter can start to clump'],
              [<strong key="e">380,000 yr</strong>, 'Recombination / decoupling (≈ 3000 K)', 'Universe transparent; CMB released'],
              ['≈ 400 million yr', 'First stars end the dark ages', 'Galaxy formation begins in earnest']
            ]}
          />
          <Mnemonic
            title="Please Insert Quickly, Have Rough Recreational Sex Now"
            means="Order of cosmic events: Planck time → Inflation → Quark confinement → Helium made → Radiation era ends (30,000 yr) → Recombination (380,000 yr) → Stars (≈400 Myr) → Now."
          >
            <strong>P</strong>lease (Planck time, 10⁻⁴³ s) <strong>I</strong>nsert (Inflation, 10⁻³⁶–10⁻³² s){' '}
            <strong>Q</strong>uickly (Quarks confined, 10⁻⁶ s), <strong>H</strong>ave (Helium cooked in the first minutes){' '}
            <strong>R</strong>ough (Radiation era ends, 30,000 yr) <strong>R</strong>ecreational (Recombination, 380,000 yr){' '}
            <strong>S</strong>ex (first Stars, ~400 million yr) <strong>N</strong>ow (13.4–13.8 billion yr).
          </Mnemonic>
          <ExamTip>
            <strong>Quiz 18–19 #1</strong>: our consistent theories begin <strong>a fraction of a second after the Big Bang</strong>{' '}
            (the Planck time), not before it and not at 30,000 or 380,000 years (those are later milestones). Expect questions on
            what happened at 10⁻⁶ s (quarks confined), what pair production is, what “radiation-dominated” means, and where most
            helium came from (the first minutes).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'inflation',
      title: 'Inflation & the observable universe',
      subtitle: 'False vacuum, ×10⁵⁰ growth, the horizon (isotropy) and flatness problems, the cosmic light horizon',
      images: [
        {
          src: 'ch19_cosmology/ch19_s021_1.jpg',
          alt: 'Three energy diagrams: the universe as a ball on a high flat false-vacuum plateau, then rolling slowly downhill releasing energy, then settling at the bottom in the true vacuum',
          caption: 'Slide 21 — Fig 19-9: Cause of inflation. (a) The universe began in an unstable high-energy “false vacuum”; (b) its slow roll toward the stable true vacuum released the energy that drove inflation; (c) it settled in the true vacuum.'
        },
        {
          src: 'ch19_cosmology/ch19_s023_1.jpg',
          alt: 'Graph of the size of the presently observable universe versus time, showing a sudden enormous jump during the brief shaded inflationary interval',
          caption: 'Slide 23 — Fig 19-10: Observable universe before and after inflation. In a tiny fraction of a second, the region that is now our observable universe grew by a factor of about 10⁵⁰.'
        }
      ],
      content: (
        <>
          <p>
            <strong>Inflation</strong> is the idea that very early on, from about <strong>10⁻³⁶ to 10⁻³² seconds</strong> after the
            Big Bang, the universe expanded extremely rapidly, growing by a factor of about <strong>10⁵⁰</strong>. What powered it?
            The universe formed in an unstable, high-energy state (a “false vacuum”) and then slowly rolled toward a stable,
            lower-energy state (the “true vacuum”). The energy released in that transition drove the inflation, much like a ball rolling
            off a plateau into a valley releases energy.
          </p>
          <Callout kind="info" title="Faster than light?">
            During inflation distant regions separated faster than light. That does not break relativity: nothing moved
            <em> through</em> space faster than light; space itself stretched.
          </Callout>
          <p>Inflation was invented to solve two puzzles that the plain Big Bang could not:</p>
          <Table
            headers={['Problem', 'The puzzle', 'How inflation solves it']}
            rows={[
              ['Isotropy problem (horizon problem)', 'The CMB has the same temperature (to 1 part in 100,000) in opposite directions of the sky. Without inflation those regions were never close enough for light, heat or anything else to travel between them and even out. How did they “agree”?', 'Everything we can see today came from one tiny region that was in close contact (same temperature, pressure and density) before inflation. Inflation then spread it out. So the universe looks isotropic (same in all directions) and homogeneous (same everywhere).'],
              ['Flatness problem', 'Observations show space is flat, which requires the density to be extremely close to the critical value. Why so finely tuned?', 'Inflating anything by 10⁵⁰ stretches any curvature out, the way Earth’s surface looks flat to you. Inflation predicts a flat universe.']
            ]}
          />
          <p>
            The flip side: inflation spread matter that was originally close to us over a volume so large that{' '}
            <strong>we cannot yet observe all of it</strong>. Which brings us to the observable universe.
          </p>
          <AnchorImage
            src="ch19_cosmology/ch19_s025_1.jpg"
            alt="Diagram of Earth at the center of a sphere marking the particle horizon, with light from galaxies inside reaching Earth and galaxies outside still unseen, plus a Hubble Ultra Deep Field inset"
            caption="Slide 25 — Fig 19-11: The observable universe. We see only galaxies whose light has had time to reach us; the volume grows with time. Inset: Hubble Ultra Deep Field galaxies seen as they were about 12 billion years ago."
          />
          <p>
            <strong>The observable universe.</strong> Light travels at a finite speed and the universe has a finite age, so we can see
            only objects whose light has had time to reach us. The slides put the edge, the <strong>cosmic light horizon</strong> (the{' '}
            <strong>particle horizon</strong>), about <strong>13.4 billion light-years</strong> away in every direction (light-travel
            distance). We cannot see anything beyond it, because its light has not arrived yet. The observable volume grows as time
            passes. The farthest galaxies we see appear as they were within a few hundred million years of the Big Bang; they look young
            because we see the light from their beginnings.
          </p>
          <p>
            Because space kept expanding while that light was in transit, objects that appear 13 billion ly away are now about{' '}
            <strong>3 times farther</strong>. If we could see everything as it is <em>today</em>, the visible universe would be nearly{' '}
            <strong>46 billion light-years in radius</strong>.
          </p>
          <Mnemonic
            title="Ballsack in a sauna"
            means="Inflation: ×10⁵⁰ growth between 10⁻³⁶ and 10⁻³² s, driven by a false vacuum decaying; it stretches space flat (flatness problem) and explains why the whole sky has the same temperature (isotropy/horizon problem)."
          >
            Inflation stretched the universe like a ballsack in a sauna: 10⁵⁰ times bigger between 10⁻³⁶ and 10⁻³² seconds. Every
            wrinkle got stretched flat (flatness problem), and every part of the sky has the same temperature because it all came from
            one tiny, evenly warmed spot that hung out together before the stretch (isotropy/horizon problem).
          </Mnemonic>
          <ExamTip>
            Expect: “What problem does inflation solve?” (isotropy/horizon: why the CMB is the same temperature everywhere; flatness);
            “by what factor / when?” (≈ 10⁵⁰, 10⁻³⁶–10⁻³² s); “why can’t we see beyond the cosmic light horizon?” (light hasn’t had
            time to reach us); “how big is the visible universe today?” (≈ 46 billion ly radius, though light-travel distance is ≈ 13.4
            billion ly).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'recombination',
      title: 'Recombination, decoupling & the CMB’s ripples',
      subtitle: 'The fog lifts at 380,000 years; polarization and acoustic peaks',
      images: [
        {
          src: 'ch19_cosmology/ch19_s033_1.jpg',
          alt: 'Two panels: before recombination, photons constantly scatter off free electrons and protons; after recombination, electrons are bound in hydrogen atoms and photons travel freely',
          caption: 'Slides 33–34 — Fig 19-14: Era of recombination. (a) Before: photons were energetic enough to keep protons and electrons apart, and kept bouncing off free electrons. (b) After: background radiation too weak to ionize hydrogen; neutral atoms form and photons fly free.'
        },
        {
          src: 'ch19_cosmology/ch19_s038_1.jpg',
          alt: 'Map of tiny temperature fluctuations in the cosmic microwave background',
          caption: 'Slide 38 — Fig 19-16a: Structure of the early universe. Fluctuations of 0.00003 degrees, from radiation emitted 380,000 years after the Big Bang, mark where superclusters and voids grew.'
        }
      ],
      content: (
        <>
          <p>
            For its first 380,000 years, the universe was filled with an <strong>opaque plasma</strong> of free protons, free electrons
            and photons: the <strong>primordial fireball</strong>. Photons could not travel far before bouncing off a free electron,
            just as headlight beams scatter in thick fog, so the universe was opaque. The photons were also energetic enough to knock
            apart any hydrogen atom that formed.
          </p>
          <p>
            About <strong>380,000 years</strong> after the Big Bang, expansion cooled the universe below about <strong>3000 K</strong>.
            Now the background photons were too weak to ionize hydrogen, so protons and electrons combined into{' '}
            <strong>neutral hydrogen atoms</strong>. This is the <strong>era of recombination</strong> (a misleading name: they were
            combining for the first time). With the free electrons locked up in atoms, the fog cleared: photons{' '}
            <strong>decoupled</strong> from matter and the universe became <strong>transparent</strong>. Those photons have been
            traveling ever since; stretched by expansion, they are the CMB. The CMB is therefore a snapshot of the universe at 380,000
            years, composed of the <strong>oldest photons in the universe</strong>, and it is as far back as light can let us see.
          </p>
          <Callout kind="warn" title="Two numbers that get swapped">
            <strong>30,000 years</strong> = end of the radiation-dominated era (matter starts to dominate).{' '}
            <strong>380,000 years</strong> = recombination/decoupling, when the universe became transparent and the CMB was released.
            And <strong>3000 K</strong> is the temperature then; <strong>2.73 K</strong> is the CMB’s temperature now.
          </Callout>
          <AnchorImage
            src="ch19_cosmology/ch19_s035_1.jpg"
            alt="Planck map of the cosmic microwave background with small curved lines superimposed showing the direction of polarization"
            caption="Slide 35 — Fig 19-15: Polarization of the CMB (Planck). A small fraction of the CMB is polarized, imprinted when photons last scattered off electrons at decoupling; the light curves show the polarization direction."
          />
          <p>
            <strong>Polarization.</strong> ESA’s Planck spacecraft found that a small amount of the CMB is <strong>polarized</strong>:
            its photons oscillate in preferred directions. The polarization was imprinted when the photons{' '}
            <strong>last encountered electrons at decoupling</strong>, 380,000 years after the Big Bang, so it is another fingerprint of
            that moment.
          </p>
          <AnchorImage
            src="ch19_cosmology/ch19_s040_1.jpg"
            alt="Graph of the CMB power spectrum showing a large first acoustic peak followed by smaller overtone peaks"
            caption="Slide 40 — Fig 19-16b: Acoustic peaks. The sizes of the hot spots, plus overtones, reveal the kinds of matter in the universe."
          />
          <p>
            <strong>Acoustic peaks.</strong> Before decoupling, sound waves rang through the plasma, compressing and heating some regions
            and rarefying others. The tiny hot and cold spots (± 0.00003 K) are the frozen pattern of those waves. Graphing how common
            spots of each size are gives <strong>acoustic peaks</strong>: the main peak reveals the typical hot-spot size (and therefore
            the geometry of space, block 9), and the overtones reveal how much normal matter versus dark matter there is. Those same
            density variations are where superclusters and voids later grew.
          </p>
          <p>
            After recombination came the <strong>dark ages</strong>: the CMB glow faded into the infrared and no stars existed yet,
            until the first stars lit up a few hundred million years later.
          </p>
          <Mnemonic
            title="The first hookup lifts the fog"
            means="Recombination ≈ 380,000 yr, below ≈ 3000 K: electrons + protons → neutral H; photons decouple; universe transparent; those photons = CMB."
          >
            For 380,000 years the photons kept getting cock-blocked by free electrons, bouncing around in the fog. Once things cooled
            below 3000 K, the electrons finally hooked up with protons (their first hookup, despite the “re-”), the fog lifted, and the
            freed photons have been streaking across the universe ever since: that’s the CMB.
          </Mnemonic>
          <ExamTip>
            Expect: “What happened at the era of recombination?” (universe cooled below ~3000 K, neutral hydrogen formed, universe
            became transparent, CMB released at ~380,000 yr); “why was the early universe opaque?” (free electrons scattered photons);
            “what do the CMB’s hot and cold spots represent?” (density variations that seeded superclusters and voids).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'structure',
      title: 'Building structure: galaxies & dark matter',
      subtitle: 'First stars, protogalaxies, spirals vs. ellipticals, mapping dark matter',
      images: [
        {
          src: 'ch19_cosmology/ch19_s048_1.jpg',
          alt: 'Two sequences: a collapsing gas cloud with a low star-birth rate flattening into a disk and becoming a spiral galaxy; one with a high star-birth rate turning into stars before a disk forms and becoming an elliptical galaxy',
          caption: 'Slide 48 — Fig 19-19: Creation of spiral and elliptical galaxies. Low star-birth rate → gas collapses into a disk → spiral. High star-birth rate → gas turns into stars before a disk forms → elliptical.'
        },
        {
          src: 'ch19_cosmology/ch19_s050_1.jpg',
          alt: 'Map of a patch of sky with red regions of high dark-matter concentration and blue regions of low concentration',
          caption: 'Slide 50 — Fig 19-20: Mapping dark matter over 1/30 of the sky, from data on 26 million galaxies (Blanco Telescope, Chile). Red = high concentrations of dark and normal matter; blue = less of both.'
        }
      ],
      content: (
        <>
          <p>
            In the <strong>matter-dominated era</strong>, gravity took over. Regions that started slightly denser (the CMB ripples)
            pulled in more matter, both dark and normal, and grew denser still. The universe’s hydrogen and helium gas broke into
            enormous clouds, each of which became a separate <strong>supercluster</strong>; within them, clusters and individual
            galaxies formed from pieces of those clouds. All the superclusters, and some of the clusters within each, are moving away
            from one another with the expansion.
          </p>
          <AnchorImage
            src="ch19_cosmology/ch19_s001_1.jpg"
            alt="Artist’s painting of the early universe with arcs and irregular circles of glowing gas lit by supernovae"
            caption="Slide 1 — Artist’s view (Adolf Schaller) of the burst of star formation a few hundred million years after the Big Bang; the arcs are interstellar gas lit by supernovae."
          />
          <p>
            The first stars switched on a few hundred million years after the Big Bang (≈ 400 million years in Fig 19-24), ending the{' '}
            <strong>dark ages</strong>. Galaxies were then built <strong>by combining smaller units</strong> (protogalaxies) that merged
            into bigger galaxies.
          </p>
          <AnchorImage
            src="ch19_cosmology/ch19_s042_1.jpg"
            alt="Hubble image of a galaxy cluster with arrows pointing to two faint, gravitationally lensed groups of stars"
            caption="Slide 42 — Fig 19-17a: Protogalaxies ~13.4 billion ly away (arrows), found with Hubble and Keck because a foreground galaxy cluster lensed and magnified them."
          />
          <AnchorImage
            src="ch19_cosmology/ch19_s044_1.jpg"
            alt="Chandra X-ray image of hot gas surrounding the distant galaxy 3C 294"
            caption="Slide 44 — Fig 19-17b: Chandra image of hot, gravitationally bound gas around galaxy 3C 294, the signature of an extremely massive cluster about 11.2 billion ly away."
          />
          <p>
            Even very early, massive clusters existed: X-ray-hot gas around 3C 294 shows a huge cluster 11.2 billion ly away.{' '}
            <strong>Supermassive black holes appear to have “seeded” the formation of most galaxies</strong>, linking this chapter to
            Ch 18’s quasars, which peaked about 2 billion years after the Big Bang.
          </p>
          <AnchorImage
            src="ch19_cosmology/ch19_s046_1.jpg"
            alt="Left: graph of star birth rate versus time, high and brief for an elliptical galaxy, low and steady for a spiral. Right: illustration of cosmic history from the Big Bang through the radiation era, dark ages, first stars and galaxies, to the modern universe"
            caption="Slide 46 — Fig 19-18: Stellar birth rates. (a) Ellipticals form most stars in one brief early burst; spirals form stars at a leisurely pace for billions of years. (b) Major stages of the early universe (HUDF = Hubble Ultra Deep Field)."
          />
          <p>
            <strong>Spirals vs. ellipticals.</strong> A galaxy begins as a huge cloud of primordial gas collapsing under gravity. If the
            star-birth rate is <strong>low</strong>, much of the gas has time to settle into a spinning <strong>disk</strong> (angular
            momentum again, Ch 6) and a <strong>spiral</strong> forms, which keeps making stars for billions of years. If the star-birth
            rate is <strong>high</strong>, the gas is turned into stars <strong>before a disk can form</strong>, giving an{' '}
            <strong>elliptical</strong> full of old stars with little gas left (Ch 17). Mergers of spirals can also build ellipticals.
          </p>
          <Table
            headers={['', 'Spiral galaxy', 'Elliptical galaxy']}
            rows={[
              ['Star-birth rate when young', 'Low, steady for billions of years', 'Very high, one brief burst'],
              ['What the gas did', 'Settled into a rotating disk', 'Became stars before a disk could form'],
              ['Today', 'Gas, dust, young stars still forming in the arms', 'Mostly old stars, little gas or dust']
            ]}
          />
          <p>
            <strong>Dark matter</strong> is mass that gives off no light but has gravity (Ch 16–17: flat rotation curves, cluster
            motions, lensing). It outweighs normal matter about 5 to 1 and formed the scaffolding that normal matter fell into. Fig 19-20
            maps it over 1/30 of the sky using data from 26 million galaxies: red where dark matter and normal matter are concentrated,
            blue where there is less of both. They go together because normal matter collected wherever dark matter’s gravity pulled.
          </p>
          <Mnemonic
            title="Ellipticals blew it all at once"
            means="High early star-birth rate → gas used up before a disk forms → elliptical; low, steady rate → gas settles into a disk → spiral."
          >
            Ellipticals blew their whole load of gas on stars in one quick burst when they were young, so there was nothing left to make a
            disk. Spirals paced themselves: they let the gas settle into a disk and are still going billions of years later.
          </Mnemonic>
          <ExamTip>
            Expect: “What determines whether a collapsing gas cloud becomes a spiral or an elliptical?” (the rate of star birth); “How did
            large galaxies form?” (smaller units merged); “How is dark matter detected?” (its gravity: motions and lensing).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'geometry',
      title: 'The shape of space: closed, flat or open',
      subtitle: 'Density vs. critical density, and the CMB hot-spot test',
      images: [
        {
          src: 'ch19_cosmology/ch19_s052_1.jpg',
          alt: 'Three surfaces with pairs of laser beams: on a sphere the beams converge, on a flat plane they stay parallel, on a saddle they diverge',
          caption: 'Slide 52 — Fig 19-21: Possible geometries of the universe. Positive curvature (beams converge), zero curvature (beams stay parallel), negative curvature (beams diverge).'
        },
        {
          src: 'ch19_cosmology/ch19_s055_1.jpg',
          alt: 'Three diagrams showing how light rays from a CMB hot spot bend in closed, flat and open universes, with the resulting apparent sizes',
          caption: 'Slide 55 — Fig 19-22: CMB and the curvature of space. Closed: hot spots look larger than they are; flat: true size; open: smaller.'
        }
      ],
      content: (
        <>
          <p>
            General relativity says matter and energy curve space. The overall <strong>shape of space</strong> is set by the{' '}
            <strong>average density of matter and energy</strong> compared with a special value, the <strong>critical density</strong>{' '}
            (only about 5 hydrogen atoms’ worth of mass per cubic meter). Picture two laser beams that start out parallel:
          </p>
          <Figure caption="Three possible geometries (2-D analogies). The test: do initially parallel beams converge, stay parallel, or diverge?">
            <Curvatures />
          </Figure>
          <Table
            headers={['Density vs. critical', 'Curvature', 'Name', '2-D analogy', 'Parallel beams', 'CMB hot spots look']}
            rows={[
              ['Greater than', 'Positive', 'Closed universe', 'Surface of a sphere', 'Converge', 'Larger than actual'],
              ['Equal to', 'Zero', 'Flat universe', 'Flat sheet', 'Stay parallel', 'Actual size'],
              ['Less than', 'Negative', 'Open universe', 'Saddle', 'Diverge', 'Smaller than actual']
            ]}
          />
          <p>
            <strong>The CMB measures the curvature.</strong> Physics tells us how big the hot spots in the CMB really were at 380,000
            years. Their light then crossed the whole observable universe to reach us. In a closed universe the light rays from opposite
            sides of a spot bend toward each other, so the spot looks bigger; in an open universe they bend apart and the spot looks
            smaller; in a flat universe they do not bend. WMAP, BOOMERANG and Planck found hot spots of exactly the size expected
            with no bending, so <strong>observations show that the universe is flat</strong> (as inflation predicts).
          </p>
          <p>
            <strong>Shape and fate.</strong> The average density of matter and dark energy determines both the curvature of space and the
            ultimate fate of the universe. Before dark energy was known, “closed” suggested eventual recollapse and “open” or “flat”
            suggested expansion forever. With dark energy included, our flat universe is <strong>accelerating outward and will expand
            forever</strong> (block 10).
          </p>
          <Mnemonic
            title="Balls, bedsheet, saddle"
            means="Closed = positive curvature, density > critical, beams converge, hot spots look bigger. Flat = zero, density = critical, parallel, true size (our universe). Open = negative, density < critical, beams diverge, hot spots look smaller."
          >
            <strong>Closed</strong> is curved like a pair of balls: too much stuff (density over critical), and parallel lines get
            pulled together; it’s also the flattering mirror that makes hot spots look bigger than they are. <strong>Open</strong> is a
            saddle: not enough stuff, the lines spread apart like legs on a horse, and hot spots look smaller (cold shower).{' '}
            <strong>Flat</strong> is the bedsheet: exactly critical, no bending, true size. Ours is the bedsheet.
          </Mnemonic>
          <ExamTip>
            Expect: “If the density exceeds the critical density, space is…” (positively curved/closed; parallel lines converge); “How do
            CMB hot spots reveal geometry?” (apparent size: bigger = closed, smaller = open, true = flat); “What shape is our universe?”
            (flat).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'dark-energy',
      title: 'Accelerating expansion, dark energy & the fate of the universe',
      subtitle: 'Dim distant supernovae, the cosmic pie chart, and superstrings',
      images: [
        {
          src: 'ch19_cosmology/ch19_s060_1.jpg',
          alt: 'Graph of apparent magnitude versus distance for many Type Ia supernovae; the data fit the curve for an accelerating flat universe with dark energy, above the curve for a universe with no dark energy',
          caption: 'Slide 60 — Fig 19-23b: Distant Type Ia supernovae are dimmer (farther) than a no-dark-energy universe predicts; the best fit is a flat universe with dark energy, accelerating for the past ~6 billion years.'
        },
        {
          src: 'ch19_cosmology/ch19_s064_1.jpg',
          alt: 'Pie chart: dark energy 72.2%, dark matter 23.2%, other 4.6%, with the other slice broken into normal matter 4.5%, neutrinos 0.10% and electromagnetic radiation 0.005%',
          caption: 'Slide 64 — Fig 19-25: Percentages of the major components of the universe: dark energy 72.2%, dark matter 23.2%, normal matter 4.5% (plus neutrinos 0.10% and radiation 0.005%).'
        }
      ],
      content: (
        <>
          <p>
            Gravity pulls every galaxy toward every other, so astronomers expected the expansion to be <strong>slowing down</strong>. To
            check, they used <strong>Type Ia supernovae</strong> (exploding white dwarfs, Ch 14), which all reach nearly the same peak
            luminosity: <strong>standard candles</strong>. Comparing how bright one looks with how bright it really is gives its
            distance; its redshift gives how much the universe has expanded since the light left.
          </p>
          <AnchorImage
            src="ch19_cosmology/ch19_s058_1.jpg"
            alt="Hubble images of a distant galaxy with an arrow, and a subtracted image showing the faint supernova SN 1997ff as a bright spot"
            caption="Slide 58 — Fig 19-23a: SN 1997ff, a Type Ia supernova more than 10 billion ly away, was dimmer than expected, so farther than it would be if the expansion had been slowing since the Big Bang."
          />
          <p>
            The surprise (late 1990s): distant Type Ia supernovae such as <strong>SN 1997ff</strong> were <strong>dimmer than
            expected</strong>. Dimmer means farther, farther than they would be if the universe had been continually slowing down. So the
            expansion is <strong>speeding up</strong>: the universe has been <strong>accelerating outward for the past ~6 billion
            years</strong>. Something supplies an outward, repulsive effect over vast distances: <strong>dark energy</strong>.
          </p>
          <Table
            headers={['', 'Dark matter', 'Dark energy']}
            rows={[
              ['What it does', 'Pulls (ordinary attractive gravity)', 'Pushes: drives the accelerating expansion'],
              ['Where it is', 'Clumped around galaxies and clusters', 'Smooth, spread evenly through all of space'],
              ['How we know', 'Rotation curves, cluster motions, lensing (Ch 16–17), dark-matter maps', 'Dim distant Type Ia supernovae; CMB + flatness'],
              ['Share of the universe (Fig 19-25)', '23.2%', '72.2% (the largest component)']
            ]}
          />
          <p>
            Ideas for dark energy include Einstein’s <strong>cosmological constant</strong> (a constant energy of empty space that he
            once added to his equations and later abandoned) and <strong>quintessence</strong> (a dark energy that can change over time).
            Nobody yet knows what it is.
          </p>
          <p>
            <strong>Three eras.</strong> Radiation-dominated (first ~30,000 years, photons kept matter from clumping) → matter-dominated
            (superclusters and smaller clumps formed) → <strong>dark-energy dominated</strong> (today: superclusters accelerate away from
            one another). As the universe goes deeper into the dark-energy era, the large-scale structure of superclusters will fade
            away as they recede beyond view.
          </p>
          <AnchorImage
            src="ch19_cosmology/ch19_s062_1.jpg"
            alt="Cone-shaped diagram of cosmic history: inflation and quantum fluctuations at left, the 380,000-year afterglow, dark ages, first stars at about 400 million years, galaxy development, and dark-energy accelerated expansion at right"
            caption="Slide 62 — Fig 19-24: Big picture of the evolution of the universe, from inflation and the 380,000-year afterglow through the dark ages, first stars (~400 million yr) and galaxies to today’s dark-energy accelerated expansion (figure labels the age 13.7 billion yr)."
          />
          <p>
            <strong>The cosmic pie (Fig 19-25):</strong> dark energy <strong>72.2%</strong>, dark matter <strong>23.2%</strong>, and
            everything else only <strong>4.6%</strong>: normal matter (stars, gas, planets, us) 4.5%, neutrinos 0.10%, electromagnetic
            radiation 0.005%. (Planck’s newer values are about 68% dark energy, 27% dark matter, 5% normal matter; same picture.)
          </p>
          <p>
            <strong>The fate of the universe:</strong> the universe is accelerating outward and <strong>will expand forever</strong>.
          </p>
          <Callout kind="info" title="Superstring theory and M-theory">
            Our laws of nature are incomplete: they do not explain the Planck era or why the universe began. <strong>Superstring
            theories</strong> (and their umbrella, M-theory) model the fundamental particles as tiny vibrating strings in a space with
            extra dimensions, and may unify all four forces, a candidate “Theory of Everything.” They are not yet tested.
          </Callout>
          <Mnemonic
            title="72-23-5: who’s running the show"
            means="Dark energy 72.2% (pushes, accelerating), dark matter 23.2% (pulls, invisible), normal matter ≈ 4.5%. Universe will expand forever."
          >
            Dark energy is the 72% that actually runs the show, pushing everyone apart faster and faster. Dark matter is the 23% you
            can’t see but can definitely feel pulling on you. Everything you have ever seen, touched or screwed is a pathetic 4.5%.
          </Mnemonic>
          <Mnemonic
            title="Clingy vs. commitment-phobe"
            means="Dark matter attracts and clumps (holds galaxies together); dark energy repels, is smooth everywhere, and accelerates the expansion."
          >
            Dark matter is the clingy ex: invisible, but always pulling everyone together. Dark energy is the commitment-phobe: everywhere
            at once, pushing everyone apart, and the breakup keeps speeding up. Forever.
          </Mnemonic>
          <ExamTip>
            Expect: “Distant Type Ia supernovae are dimmer than expected; this means…” (expansion is accelerating → dark energy); “largest
            component of the universe?” (dark energy, ~72%); “dark matter vs. dark energy?” (attracts and clumps vs. repels and
            accelerates); “fate of the universe?” (expand forever).
          </ExamTip>
        </>
      )
    }
  ],
  keyReview: {
    highYield: [
      <><strong>Cosmology</strong> = study of the origin, large-scale structure and evolution of the universe.</>,
      <><strong>Cosmological redshift</strong> = light stretched by the expansion of space. Hubble law v = H₀d.</>,
      <><strong>Age ≈ 1/H₀</strong> (time = distance ÷ speed). Bigger H₀ → younger universe. Slides: <strong>13.4 billion yr</strong> (figures 13.7; Planck 13.8).</>,
      <><strong>CMB</strong>: found by Penzias & Wilson (1965); a near-perfect <strong>2.73 K blackbody</strong> peaking at 1.1 mm; the redshifted remnant of the hot early universe at 380,000 yr.</>,
      <>Big Bang evidence: <strong>Hubble expansion</strong>, the <strong>CMB</strong>, and <strong>light-element abundances</strong> (≈ 25% He from primordial nucleosynthesis).</>,
      <>The Milky Way moves <strong>≈ 600 km/s relative to the CMB</strong>, pulled by nearby superclusters (CMB dipole: warmer ahead, cooler behind).</>,
      <><strong>Four forces</strong>: strong (strongest, nuclear range, binds nuclei) &gt; electromagnetic &gt; weak (beta decay) &gt; gravity (weakest, but infinite range and never cancels, so it rules the cosmos).</>,
      <>Forces separated as the universe cooled: <strong>gravity at 10⁻⁴³ s</strong> (Planck time), strong at ≈ 10⁻³⁵ s, EM/weak at ≈ 10⁻¹² s. Physics of the Planck era is unknown, so theories start a fraction of a second after the Big Bang.</>,
      <><strong>Inflation</strong>: ×10⁵⁰ growth from 10⁻³⁶ to 10⁻³² s, powered by a false vacuum; solves the <strong>isotropy (horizon)</strong> and <strong>flatness</strong> problems.</>,
      <>Quarks confined into protons & neutrons at <strong>10⁻⁶ s</strong>; radiation-dominated for the first <strong>≈ 30,000 yr</strong>, then matter-dominated, now dark-energy dominated.</>,
      <><strong>Recombination/decoupling ≈ 380,000 yr</strong>: below ≈ 3000 K, neutral H forms, universe becomes transparent; the CMB = the oldest photons.</>,
      <>Galaxies grew by <strong>merging smaller units</strong>; high early star-birth rate → <strong>elliptical</strong>, low → <strong>spiral</strong> (disk).</>,
      <>Geometry: density &gt; critical → <strong>closed</strong> (positive); = → <strong>flat</strong>; &lt; → <strong>open</strong> (negative). CMB hot-spot sizes show the universe is <strong>flat</strong>.</>,
      <>Dim distant <strong>Type Ia supernovae</strong> → expansion <strong>accelerating</strong> (past ~6 billion yr) → <strong>dark energy</strong>; the universe will <strong>expand forever</strong>.</>,
      <>Composition: <strong>dark energy 72.2%</strong>, <strong>dark matter 23.2%</strong>, normal matter <strong>4.5%</strong>.</>
    ],
    vocab: [
      { term: 'Universe', def: 'All matter, energy and spacetime we can ever detect or that can ever affect us.' },
      { term: 'Cosmology', def: 'Study of the large-scale structure, origin and evolution of the universe.', tag: 'core', tagColor: 'sky' },
      { term: 'Big Bang', def: 'The universe began as an extremely hot, dense singularity and has been expanding ever since.', tag: 'core', tagColor: 'sky' },
      { term: 'Expanding universe', def: 'Space itself is stretching, so galaxy clusters recede with speed ∝ distance (Hubble law).' },
      { term: 'Cosmological redshift', def: 'Redshift caused by the expansion of space stretching photons’ wavelengths.' },
      { term: 'Cosmic microwave background (CMB)', def: '2.73 K blackbody radiation from every direction: the redshifted light released at 380,000 yr.', tag: 'core', tagColor: 'sky' },
      { term: 'Primordial fireball', def: 'The hot, opaque plasma of matter and radiation filling the universe for its first 380,000 years.' },
      { term: 'Primordial nucleosynthesis', def: 'Fusion of light nuclei (≈ 25% He, traces of D and Li) in the first few minutes.' },
      { term: 'Strong nuclear force', def: 'Strongest force; very short range; binds quarks into protons/neutrons and those into nuclei.', tag: 'force', tagColor: 'violet' },
      { term: 'Weak nuclear force', def: 'Short-range force that changes particle types (beta decay, neutrino reactions).', tag: 'force', tagColor: 'violet' },
      { term: 'Grand Unified Theory (GUT)', def: 'Theory unifying the strong force with the electroweak (EM + weak) force.' },
      { term: 'Theories of Everything', def: 'Theories that would unify all four forces, including gravity (e.g., superstring theories).' },
      { term: 'Superstring theories', def: 'Model particles as tiny vibrating strings in extra dimensions; candidate Theory of Everything.' },
      { term: 'Planck time / Planck era', def: '10⁻⁴³ s after the Big Bang, when gravity separated; the era before it has unknown physics.', tag: 'timeline', tagColor: 'amber' },
      { term: 'Inflation / inflationary epoch', def: 'Brief super-rapid expansion (×10⁵⁰) from 10⁻³⁶ to 10⁻³² s, driven by a false-vacuum transition.', tag: 'timeline', tagColor: 'amber' },
      { term: 'Quark / confinement', def: 'Quarks are the building blocks of protons and neutrons; at 10⁻⁶ s they became confined inside them.', tag: 'timeline', tagColor: 'amber' },
      { term: 'Pair production', def: 'Creation of a particle–antiparticle pair from a high-energy photon (reverse: annihilation into gamma rays).' },
      { term: 'Radiation-dominated universe', def: 'First ≈ 30,000 yr, when photons’ gravitational effect exceeded matter’s and prevented clumping.', tag: 'timeline', tagColor: 'amber' },
      { term: 'Matter-dominated universe', def: 'After ≈ 30,000 yr, when matter’s gravity dominated and structure formed.', tag: 'timeline', tagColor: 'amber' },
      { term: 'Era of recombination', def: '≈ 380,000 yr: universe cooled below ≈ 3000 K and electrons and protons formed neutral hydrogen.', tag: 'timeline', tagColor: 'amber' },
      { term: 'Decoupling', def: 'Photons stop interacting with matter at recombination; the universe becomes transparent.' },
      { term: 'Dark ages', def: 'The era after recombination and before the first stars, with no sources of visible light.' },
      { term: 'Homogeneity', def: 'The universe looks the same everywhere on large scales.' },
      { term: 'Isotropy', def: 'The universe looks the same in every direction (e.g., the CMB).' },
      { term: 'Isotropy problem (horizon problem)', def: 'Why regions of the CMB that were never in contact have the same temperature; solved by inflation.' },
      { term: 'Particle horizon (cosmic light horizon)', def: 'Edge of the observable universe; light from beyond has not had time to reach us.' },
      { term: 'Closed universe', def: 'Density > critical; positive curvature; parallel lines converge.', tag: 'geometry', tagColor: 'green' },
      { term: 'Open universe', def: 'Density < critical; negative (saddle) curvature; parallel lines diverge.', tag: 'geometry', tagColor: 'green' },
      { term: 'Dark energy', def: 'Unknown, smooth, repulsive component (≈ 72%) driving the accelerating expansion.', tag: 'core', tagColor: 'sky' },
      { term: 'Cosmological constant', def: 'Einstein’s constant energy of empty space; one possible form of dark energy.' },
      { term: 'Quintessence', def: 'A form of dark energy that could change over time.' }
    ],
    laws: [
      { name: 'Hubble law', desc: 'v = H₀d (recession speed ∝ distance)' },
      { name: 'Age of the universe', desc: 'age ≈ 1/H₀ (≈ 14 billion yr for H₀ ≈ 70 km/s/Mpc); slides 13.4 billion yr, Planck 13.8 billion yr' },
      { name: 'CMB', desc: 'Blackbody at 2.73 K (2.726 K), peak λ ≈ 1.1 mm (Wien), released at 380,000 yr at ≈ 3000 K; ripples ± 0.00003 K; dipole ± 0.0033 K' },
      { name: 'Our motion', desc: 'Milky Way ≈ 600 km/s relative to the CMB, pulled by nearby superclusters' },
      { name: 'Force strengths (relative)', desc: 'Strong 1 · EM ≈ 1/137 · weak ≈ 10⁻⁵ · gravity ≈ 6 × 10⁻³⁹' },
      { name: 'Force ranges', desc: 'Strong ≈ 10⁻¹⁵ m · weak ≈ 10⁻¹⁸ m · EM and gravity infinite (EM cancels; gravity doesn’t)' },
      { name: 'Force separation times', desc: 'Gravity 10⁻⁴³ s (10³² K) · strong ≈ 10⁻³⁵ s (10²⁷ K) · EM/weak ≈ 10⁻¹² s (10¹⁵ K)' },
      { name: 'Early-universe milestones', desc: 'Inflation 10⁻³⁶–10⁻³² s (×10⁵⁰) · quark confinement 10⁻⁶ s · He made in first minutes · radiation era ends ≈ 30,000 yr · recombination ≈ 380,000 yr · first stars ≈ 400 million yr' },
      { name: 'Observable universe', desc: 'Light-travel horizon ≈ 13.4 billion ly; present-day radius ≈ 46 billion ly (objects seen at 13 billion ly are now ≈ 3× farther)' },
      { name: 'Geometry rule', desc: 'Density > critical → closed (positive) · = → flat · < → open (negative); universe is flat' },
      { name: 'Composition (Fig 19-25)', desc: 'Dark energy 72.2% · dark matter 23.2% · normal matter 4.5% · neutrinos 0.10% · radiation 0.005%' },
      { name: 'Acceleration', desc: 'Universe accelerating outward for the past ≈ 6 billion yr (Type Ia supernovae); will expand forever' }
    ],
    methods: [
      { name: 'Age from H₀', expand: 'age ≈ 1/H₀; convert Mpc to km', desc: 'Divide 1 Mpc (3.09 × 10¹⁹ km) by H₀ in km/s to get seconds, then divide by 3.16 × 10⁷ s/yr. Larger H₀ → smaller age; doubling H₀ halves the age.' },
      { name: 'Evidence for the Big Bang', expand: 'expansion + CMB + light elements', desc: '1) Galaxies recede with v ∝ d. 2) A 2.73 K blackbody CMB fills the sky. 3) ≈ 25% helium (and D, Li) matches primordial nucleosynthesis. 4) The universe looks different at large distances (young galaxies, quasars).' },
      { name: 'Which force?', expand: 'match the job to the force', desc: 'Holds nuclei together → strong. Radioactive beta decay / neutrinos → weak. Atoms, light, chemistry → electromagnetic. Planets, galaxies, the large-scale universe → gravity (infinite range, never cancels).' },
      { name: '30,000 vs. 380,000 years', expand: 'matter era vs. transparency', desc: '≈ 30,000 yr: radiation stops dominating, matter can clump. ≈ 380,000 yr: recombination; neutral atoms, transparent universe, CMB released at ≈ 3000 K.' },
      { name: 'Inflation’s two problems', expand: 'horizon (isotropy) + flatness', desc: 'Horizon: why far-apart regions of the CMB share one temperature → they were in contact before inflation. Flatness: why density ≈ critical → inflation stretched space flat.' },
      { name: 'Reading geometry from the CMB', expand: 'apparent hot-spot size', desc: 'Spots bigger than expected → closed (positive curvature). Smaller → open (negative). Exactly as expected → flat. Observed: flat.' },
      { name: 'Dark matter vs. dark energy', expand: 'pull & clump vs. push & smooth', desc: 'Dark matter: invisible mass, attracts, clumps around galaxies (rotation curves, lensing), ≈ 23%. Dark energy: smooth, repulsive, causes acceleration (Type Ia supernovae), ≈ 72%.' },
      { name: 'Spiral vs. elliptical formation', expand: 'star-birth rate decides', desc: 'Low early star-birth rate → gas settles into a disk → spiral (keeps forming stars). High rate → gas becomes stars before a disk forms → elliptical (old stars, little gas).' }
    ],
    mnemonics: [
      { name: 'Age = 1/H₀', mnemonic: 'H₀ is the universe’s stroke rate; flip it and you get how long it’s been going at it (~14 billion yr). Faster pace, younger universe.', means: 'Age ≈ 1/H₀; larger H₀ → younger universe.' },
      { name: 'CMB discovery', mnemonic: 'Penzias & Wilson blamed the hiss on pigeon shit in the horn; they scrubbed it out and the 2.73 K hiss stayed, from every direction: the post-Bang afterglow.', means: 'CMB: 1965, Bell Labs horn, 2.73 K blackbody, isotropic, remnant of the hot early universe.' },
      { name: 'CMB dipole', mnemonic: 'Cosmic booty call: nearby superclusters are pulling us at 600 km/s, so the sky ahead looks a hair hotter (blueshift) and the sky behind a hair colder.', means: 'Milky Way ≈ 600 km/s relative to the CMB, pulled by nearby superclusters.' },
      { name: 'Force strengths', mnemonic: 'Stud, Escort, Wimp, Grandpa: Strong > Electromagnetic > Weak > Gravity. Grandpa is the weakest lover, but his reach is infinite and nobody cancels on him.', means: 'Strength order S > EM > W > G; gravity has the longest effective reach.' },
      { name: 'Force separation order', mnemonic: 'Gravity pulled out first (10⁻⁴³ s, quick finisher), Strong left next (10⁻³⁵ s), the clingy electro-weak couple split last (10⁻¹² s).', means: 'Gravity → strong → EM/weak.' },
      { name: 'Cosmic timeline', mnemonic: 'Please Insert Quickly, Have Rough Recreational Sex Now.', means: 'Planck time → Inflation → Quark confinement → Helium → Radiation era ends (30,000 yr) → Recombination (380,000 yr) → Stars (~400 Myr) → Now.' },
      { name: 'Inflation', mnemonic: 'Ballsack in a sauna: stretched 10⁵⁰× between 10⁻³⁶ and 10⁻³² s, so every wrinkle went flat and every part shares the temperature of the one tiny spot it came from.', means: 'Inflation solves flatness and isotropy (horizon) problems.' },
      { name: 'Recombination', mnemonic: 'Photons got cock-blocked by free electrons for 380,000 years; below 3000 K the electrons hooked up with protons, the fog lifted, and the photons ran free as the CMB.', means: 'Recombination/decoupling ≈ 380,000 yr, ≈ 3000 K; universe transparent.' },
      { name: 'Galaxy types', mnemonic: 'Ellipticals blew their whole load of gas on stars in one early burst (no disk left); spirals paced themselves into a disk and are still going.', means: 'High star-birth rate → elliptical; low → spiral.' },
      { name: 'Geometry', mnemonic: 'Closed = balls (too much stuff, lines converge, hot spots look bigger); Open = saddle (too little, lines spread like legs, spots look smaller); Flat = bedsheet (exactly critical: ours).', means: 'Density vs. critical sets curvature; universe is flat.' },
      { name: 'Cosmic pie', mnemonic: '72-23-5: dark energy runs the show, dark matter is the invisible pull, and everything you’ve ever seen, touched or screwed is a pathetic 4.5%.', means: 'Dark energy 72.2%, dark matter 23.2%, normal matter 4.5%.' },
      { name: 'Dark matter vs. dark energy', mnemonic: 'Dark matter is the clingy ex who keeps pulling everyone together; dark energy is the commitment-phobe pushing everyone apart faster and faster, forever.', means: 'Dark matter attracts/clumps; dark energy repels/accelerates; universe expands forever.' }
    ],
    diagrams: [
      { title: 'Cosmic timeline', visual: <CosmicTimeline maxWidth={600} />, caption: 'Planck time → inflation → forces split → quarks confined → helium → matter era → recombination → first stars → acceleration → now.' },
      { title: 'Geometry of space', visual: <Curvatures maxWidth={560} />, caption: 'Closed: beams converge (density > critical). Flat: parallel (= critical; ours). Open: diverge (< critical).' }
    ]
  },
  questions: [
    // ===================== Past quiz questions (packet order) =====================
    {
      source: 'Quiz 18–19 #1',
      type: 'mcq',
      q: 'Our consistent theories about the evolution of the universe begin',
      choices: [
        'before the Big Bang.',
        'a fraction of a second after the Big Bang.',
        '30,000 years after the Big Bang.',
        '380,000 years after the Big Bang.'
      ],
      correct: 1,
      difficulty: 'M',
      explanation:
        'Known physics works back to the Planck time, about 10⁻⁴³ s after the Big Bang. Before that (the Planck era) gravity and quantum effects were equally important, and we have no tested theory that combines them, so our consistent description of the universe starts a tiny fraction of a second after the Big Bang.\n• "before the Big Bang" — there is no physics (and arguably no time) to describe “before.”\n• "30,000 years" — that is when the radiation-dominated era ended, long after our theories already apply.\n• "380,000 years" — that is recombination, the earliest moment we can SEE directly (the CMB), not where theory begins.',
      takeaway:
        'Distinguish “where theory starts” (Planck time, 10⁻⁴³ s) from “what we can see” (the CMB, 380,000 yr) and from “when matter took over” (30,000 yr).'
    },
    {
      source: 'Quiz 18–19 #2',
      type: 'mcq',
      q: 'What do cosmologists study?',
      choices: [
        'formation, structure, and evolution of stars',
        'origin, structure, and evolution of the solar system',
        'formation, structure, and evolution of galaxies',
        'origin, structure, and evolution of the universe'
      ],
      correct: 3,
      difficulty: 'E',
      explanation:
        'Cosmology is the study of the universe as a whole: its origin (the Big Bang), its large-scale structure (superclusters, voids, geometry) and its evolution and fate (expansion, dark energy).\n• "stars" — that is stellar astrophysics (Ch 13–14).\n• "solar system" — that is planetary science (Ch 6–9); the solar system’s formation is not cosmology.\n• "galaxies" — galaxy astronomy (Ch 16–17) feeds into cosmology, but cosmology’s subject is the entire universe.',
      takeaway:
        'Cosmo- = the whole cosmos. When a choice says “the universe,” it’s cosmology; stars, planets and galaxies each have their own fields.'
    },
    {
      source: 'Quiz 18–19 #3',
      type: 'mcq',
      q: 'For any object moving uniformly, velocity = distance/time. So in the Hubble relationship for the expansion of the universe, v = H₀r, what is the significance of the constant 1/H₀?',
      choices: [
        'The Hubble constant represents the average spacing between objects in the universe at the present time.',
        'The Hubble constant represents the time since the expansion began, or the age of the universe.',
        'The Hubble constant is merely a constant of proportionality to allow for the different units in v and r.',
        'The Hubble constant is the inverse of the velocity that the object would have at a standard distance of 10 parsecs.'
      ],
      correct: 1,
      difficulty: 'M',
      explanation:
        'time = distance ÷ velocity = r ÷ (H₀r) = 1/H₀, the same for every galaxy. If expansion has gone at a roughly constant rate, 1/H₀ is the time since everything was together: the age of the universe (≈ 14 billion yr for H₀ ≈ 70 km/s/Mpc). The choices loosely say “the Hubble constant” where they mean its inverse; choice B is still the intended answer.\n• "average spacing between objects" — 1/H₀ has units of time, not distance.\n• "merely a constant of proportionality" — H₀ is a proportionality constant, but its inverse has real physical meaning (an age).\n• "inverse of the velocity at 10 parsecs" — mixes in the 10-pc definition of absolute magnitude; unrelated.',
      takeaway:
        'Age ≈ 1/H₀: whenever a quantity is distance ÷ speed, it’s a time. Bigger H₀ → younger universe; revising H₀ revises the age.'
    },
    {
      source: 'Quiz 18–19 #4',
      type: 'mcq',
      q: 'The cosmic background radiation is the',
      choices: [
        'result of the radioactive decay of heavier, unstable elements produced in supernova explosions.',
        'faint glow along the ecliptic, caused by sunlight scattering from dust particles.',
        'electromagnetic remnants of the explosion in which the universe was born.',
        'radio noise from hot gas in rich clusters of galaxies.'
      ],
      correct: 2,
      difficulty: 'E',
      explanation:
        'The CMB is the leftover radiation of the hot, dense early universe, released when the universe became transparent at 380,000 years and redshifted by expansion to a 2.73 K blackbody in microwaves, coming equally from every direction. (Strictly, the Big Bang was an expansion of space, not an explosion into space, but this is the test-bank wording.)\n• "radioactive decay… supernovae" — decay produces gamma rays from specific places, not a smooth 2.73 K blackbody filling the sky.\n• "glow along the ecliptic" — that is zodiacal light, a solar-system effect confined to one band.\n• "hot gas in rich clusters" — cluster gas emits X-rays from specific clusters; the CMB is the same in all directions.',
      takeaway:
        'The CMB is the afterglow of the Big Bang: everywhere, uniform, a 2.73 K blackbody. Anything localized (ecliptic, clusters, supernovae) is a wrong answer.'
    },
    {
      source: 'Quiz 18–19 #5',
      type: 'mcq',
      q: 'The Milky Way Galaxy is moving at about 600 km/s relative to the cosmic microwave background radiation. Why?',
      choices: [
        'The Milky Way is being attracted by several nearby superclusters of galaxies.',
        'This speed is the orbital speed of the Local Group of galaxies around the Virgo cluster.',
        'There is no particular reason. All galaxies have "small" random speeds in addition to the universal expansion, and 600 km/s is the speed of the Milky Way.',
        'This speed is the orbital speed of the Milky Way Galaxy around the Andromeda Galaxy.'
      ],
      correct: 0,
      difficulty: 'M',
      explanation:
        'The CMB dipole (one side of the sky 0.0033 K warmer, the other cooler) shows our motion through the background radiation. That ~600 km/s is the net gravitational pull of large nearby mass concentrations (the Virgo supercluster and the more distant “Great Attractor” region), which the Local Group is falling toward.\n• "orbital speed around the Virgo cluster" — the Local Group is not in orbit around Virgo; it is being pulled toward several mass concentrations.\n• "no particular reason, random" — extra (peculiar) motions have causes: the gravity of uneven mass around us.\n• "orbit around Andromeda" — the Milky Way and Andromeda are approaching each other (≈ 110 km/s), not orbiting at 600 km/s.',
      takeaway:
        'Motions on top of the cosmic expansion are caused by gravity from nearby mass concentrations. The CMB is the reference frame that reveals them (Doppler dipole).'
    },
    {
      source: 'Quiz 18–19 #6',
      type: 'mcq',
      q: 'How many fundamental forces are there in nature at the present time under normal conditions?',
      choices: [
        'three: strong, electromagnetic, and gravitational',
        'six: color, strong, weak, magnetic, electric, and gravitational',
        'four: strong, weak, electromagnetic, and gravitational',
        'five: strong, weak, magnetic, electric, and gravitational'
      ],
      correct: 2,
      difficulty: 'E',
      explanation:
        'Today there are four basic forces: the strong nuclear force, the weak nuclear force, electromagnetism and gravity. They were unified at the very beginning and separated as the universe cooled (gravity at 10⁻⁴³ s, strong at ~10⁻³⁵ s, EM and weak at ~10⁻¹² s).\n• "three" — leaves out the weak force, which drives beta decay and the Sun’s fusion.\n• "six: color…" — “color” is a property of quarks within the strong force, and electric and magnetic are one force.\n• "five: magnetic, electric" — electricity and magnetism are two aspects of ONE electromagnetic force.',
      takeaway:
        'Four forces: strong, weak, electromagnetic, gravity. Electric + magnetic = one force; any count other than four is a trap.'
    },
    {
      source: 'Quiz 18–19 #7',
      type: 'mcq',
      q: 'The one physical force that extends farthest in our universe and is not canceled out by other effects is the',
      choices: [
        'weak nuclear force.',
        'strong nuclear force.',
        'electromagnetic force.',
        'gravitational force.'
      ],
      correct: 3,
      difficulty: 'E',
      explanation:
        'Gravity has infinite range and is always attractive; there is no negative mass, so its effects add up across planets, galaxies and superclusters. That is why gravity, the weakest force, controls the large-scale universe.\n• "weak nuclear" — range only ≈ 10⁻¹⁸ m, inside particles and nuclei.\n• "strong nuclear" — range ≈ 10⁻¹⁵ m, about the size of a nucleus.\n• "electromagnetic" — infinite range too, but positive and negative charges balance, so large objects are neutral and the forces cancel.',
      takeaway:
        'On cosmic scales, gravity wins: infinite range and no cancellation. EM has infinite range but cancels; the nuclear forces are confined to nuclei.'
    },
    {
      source: 'Quiz 18–19 #8',
      type: 'mcq',
      q: 'The physical force that controls the structure of the nucleus and binds together protons and neutrons is the',
      choices: [
        'gravitational force.',
        'weak nuclear force.',
        'electromagnetic force.',
        'strong nuclear force.'
      ],
      correct: 3,
      difficulty: 'E',
      explanation:
        'The strong nuclear force is the strongest of the four and acts only over about 10⁻¹⁵ m. Inside a nucleus it overpowers the electric repulsion between protons and holds protons and neutrons (and their quarks) together.\n• "gravitational" — far too weak at the particle level (≈ 10⁻³⁹ of the strong force).\n• "weak nuclear" — changes particle types (beta decay) rather than binding nuclei.\n• "electromagnetic" — actually pushes protons APART; the strong force must overcome it.',
      takeaway:
        'Strong = glue of the nucleus; weak = changes particles (beta decay); EM = atoms and chemistry; gravity = large-scale structure.'
    },
    // ===================== New questions (block order) =====================
    // --- Expansion & age
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'If astronomers revised the Hubble constant H₀ to a LARGER value, their estimate of the age of the universe would',
      choices: [
        'increase, because the universe is expanding faster.',
        'stay the same, because H₀ does not affect the age.',
        'decrease, because the age is roughly 1/H₀.',
        'become negative.'
      ],
      correct: 2,
      difficulty: 'M',
      explanation:
        'Age ≈ 1/H₀. A larger H₀ means galaxies are receding faster for a given distance, so less time was needed for them to reach their present separations: a younger universe. Historically, Hubble’s first (too large) H₀ gave an age of only ~2 billion years, younger than Earth; lowering H₀ raised the age.\n• "increase" — backwards: faster expansion means less time was needed.\n• "stay the same" — the simple age estimate depends directly on H₀.\n• "become negative" — a larger positive H₀ just gives a smaller positive age.',
      takeaway:
        'Age and H₀ are inversely related: double H₀ → half the age. Any time H₀ is revised, the estimated age changes the opposite way.'
    },
    {
      source: 'New · Cosmology, the expanding universe & its age',
      type: 'mcq',
      q: 'What causes the cosmological redshift of distant galaxies?',
      choices: [
        'The galaxies are moving through space away from the Milky Way, which sits at the center.',
        'Dust between galaxies absorbs blue light.',
        'The galaxies are made mostly of red stars.',
        'The expansion of space stretches the wavelengths of photons as they travel to us.'
      ],
      correct: 3,
      difficulty: 'M',
      explanation:
        'As space expands, light traveling through it is stretched along with it, like a wave drawn on a rubber band that is being pulled. The longer the light has traveled through expanding space, the more it is stretched, so farther galaxies have bigger redshifts.\n• "moving through space… Milky Way at the center" — the expansion has no center; galaxies are carried apart by the space between them.\n• "dust absorbs blue light" — that would redden starlight (reddening), but would not shift spectral lines to longer wavelengths.\n• "made of red stars" — a galaxy’s color doesn’t shift the wavelengths of its spectral lines.',
      takeaway:
        'Cosmological redshift = stretched space, not stars’ color or dust. Line shifts measure how much the universe expanded while the light traveled.'
    },
    {
      source: 'New · Cosmology, the expanding universe & its age',
      type: 'mcq',
      q: 'Every distant galaxy cluster appears to be receding from the Milky Way. What does this imply about our location?',
      choices: [
        'The Milky Way is at the exact center of the universe.',
        'The Milky Way is at the edge of the universe.',
        'The Milky Way must be moving faster than all other galaxies.',
        'Nothing special: observers in any galaxy would see all others receding, because the expansion has no center.'
      ],
      correct: 3,
      difficulty: 'M',
      explanation:
        'In a uniformly expanding universe, every point sees every other point moving away with speed proportional to distance, like raisins in rising bread dough. So seeing everything recede is exactly what any observer anywhere would see; it doesn’t make us special.\n• "exact center" — uniform expansion has no center.\n• "edge of the universe" — at an edge we’d see galaxies in only some directions, but we see them in all.\n• "moving faster than all other galaxies" — the recession comes from space expanding between galaxies, not from our own motion.',
      takeaway:
        'Uniform expansion looks the same from everywhere. “Everything recedes from us” never means we’re at the center.'
    },
    {
      source: 'New · Cosmology, the expanding universe & its age',
      type: 'mcq',
      q: 'According to the lecture slides, recent observations using different technologies give an age of the universe close to',
      choices: [
        '4.6 billion years.',
        '13.4 billion years.',
        '46 billion years.',
        '1.2 trillion years.'
      ],
      correct: 1,
      difficulty: 'E',
      explanation:
        'The 11th-edition slides state results close to 13.4 billion years. (Figures in the same deck use 13.7 billion, and today’s Planck-satellite value is 13.8 billion years; if 13.8 is offered instead, pick it.) It agrees with 1/H₀ ≈ 14 billion years.\n• "4.6 billion" — the age of the Sun and Earth, not the universe.\n• "46 billion" — the present radius of the observable universe in light-years, a distance, not an age.\n• "1.2 trillion" — far too old; stars and galaxies show nothing like that.',
      takeaway:
        'Universe ≈ 13.4–13.8 billion yr; solar system 4.6 billion yr; observable-universe radius ≈ 46 billion ly. Don’t mix ages with distances.'
    },
    // --- CMB
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'The cosmic microwave background has the spectrum of a blackbody at a temperature of about',
      choices: [
        '2.73 K.',
        '273 K.',
        '3000 K.',
        '5800 K.'
      ],
      correct: 0,
      difficulty: 'E',
      explanation:
        'COBE measured the CMB’s spectrum and found it falls on a 2.73 K blackbody curve (often rounded to “about 3 K”), peaking at 1.1 mm in microwaves. The light was released at about 3000 K and has been redshifted ~1100× by expansion since.\n• "273 K" — that is 0 °C, the freezing point of water.\n• "3000 K" — the temperature when the CMB was RELEASED at recombination, not what we measure today.\n• "5800 K" — the Sun’s photosphere.',
      takeaway:
        'CMB now = 2.73 K (≈ 3 K) blackbody in microwaves; CMB then (at release) ≈ 3000 K. Expansion cooled it by ~1100×.'
    },
    {
      source: 'New · The cosmic microwave background: the Big Bang’s afterglow',
      type: 'mcq',
      q: 'How was the cosmic microwave background discovered?',
      choices: [
        'By the Hubble Space Telescope while imaging the most distant galaxies',
        'By Edwin Hubble while measuring galaxy redshifts in the 1920s',
        'By Penzias and Wilson in 1965, who accidentally detected it with a Bell Labs horn antenna built for satellite communication',
        'By the Planck spacecraft in 2009'
      ],
      correct: 2,
      difficulty: 'E',
      explanation:
        'Arno Penzias and Robert Wilson were testing a horn antenna in Holmdel, New Jersey, for satellite signals and found a persistent microwave hiss from every direction that they couldn’t eliminate. It was the CMB, predicted in the 1940s as the afterglow of a hot early universe.\n• "Hubble Space Telescope" — an optical/UV/IR telescope, launched 1990; the CMB was found decades earlier with a radio antenna.\n• "Edwin Hubble in the 1920s" — Hubble discovered the expansion (redshift vs. distance), not the CMB.\n• "Planck in 2009" — Planck mapped the CMB in detail (and its polarization) long after its discovery.',
      takeaway:
        'Two different discoveries: expansion (Hubble, 1920s, redshifts) and the CMB (Penzias & Wilson, 1965, radio antenna). Later missions (COBE, WMAP, Planck) measured the CMB in detail.'
    },
    {
      source: 'New · The cosmic microwave background: the Big Bang’s afterglow',
      type: 'mcq',
      q: 'The CMB was released when the universe was about 3000 K. Why do we detect it today as microwaves at only 2.73 K?',
      choices: [
        'Dust in the Milky Way absorbed most of its energy.',
        'It has been redshifted: the expansion of the universe stretched its wavelengths about 1100 times.',
        'It has been passing through cold intergalactic gas, which cooled it.',
        'Our microwave detectors can only measure temperatures below 3 K.'
      ],
      correct: 1,
      difficulty: 'M',
      explanation:
        'Since the photons were released 380,000 years after the Big Bang, the universe has expanded about 1100-fold, and every photon’s wavelength has been stretched by the same factor. A blackbody stretched that way is still a blackbody, just 1100× cooler: 3000 K ÷ 1100 ≈ 2.7 K, peaking at about 1 mm (microwaves).\n• "dust absorbed its energy" — absorption would distort the spectrum away from a perfect blackbody; the CMB is a near-perfect blackbody.\n• "cooled by cold gas" — photons don’t lose energy just by passing near cold gas; space is almost transparent to them now.\n• "detectors can only measure below 3 K" — the temperature is a property of the radiation, not a detector limit.',
      takeaway:
        'Cosmic expansion redshifts radiation and cools it in proportion: stretch the wavelength by X and the blackbody temperature drops by X.'
    },
    {
      source: 'New · The cosmic microwave background: the Big Bang’s afterglow',
      type: 'mcq',
      q: 'Which of the following is NOT one of the main lines of evidence for the Big Bang?',
      choices: [
        'Galaxies’ redshifts increase with distance (the Hubble law).',
        'A 2.73 K blackbody microwave background fills the sky.',
        'The universe contains about 25% helium, matching what the first few minutes should have produced.',
        'Most galaxies have supermassive black holes at their centers.'
      ],
      correct: 3,
      difficulty: 'M',
      explanation:
        'The classic pillars of the Big Bang are the expansion (Hubble law), the cosmic microwave background, and the abundances of the light elements made by primordial nucleosynthesis. Supermassive black holes are real and important (Ch 18), but their presence in galaxies says nothing about whether the universe began hot and dense.\n• "redshifts increase with distance" — the expansion, run backward, points to a dense beginning.\n• "2.73 K blackbody" — the afterglow of the hot early universe.\n• "about 25% helium" — stars couldn’t have made that much helium; the first minutes did.',
      takeaway:
        'Big Bang evidence = expansion + CMB + light-element (He, D, Li) abundances. Facts about individual galaxies or stars are not on that list.'
    },
    // --- Microwave sky
    {
      source: 'New · The microwave sky: tiny ripples & our motion through the CMB',
      type: 'mcq',
      q: 'COBE found that one half of the microwave sky is about 0.0033 K warmer than average and the opposite half about 0.0033 K cooler. What causes this?',
      choices: [
        'The Doppler effect from our motion through the CMB: radiation ahead of us is blueshifted (warmer), behind us redshifted (cooler).',
        'The Sun heats one side of the sky.',
        'One half of the universe is older than the other half.',
        'The Milky Way’s dust blocks the warmer half.'
      ],
      correct: 0,
      difficulty: 'M',
      explanation:
        'We (Sun, Milky Way, Local Group) are moving through the background radiation. Looking toward our direction of motion we meet the photons head-on, so their wavelengths are shortened (blueshift, slightly warmer); behind us they are stretched (redshift, slightly cooler). This dipole reveals the Milky Way’s ~600 km/s motion relative to the CMB.\n• "the Sun heats one side" — the Sun doesn’t warm the CMB, and the pattern is fixed on the sky, not tied to the Sun’s position.\n• "one half is older" — the universe is the same age everywhere.\n• "dust blocks the warmer half" — dust lies along the Milky Way’s band, not across half the sky, and it can’t create a warm/cool split.',
      takeaway:
        'A smooth warm-side/cool-side pattern on the sky signals motion (Doppler dipole). Small speckled spots signal real density ripples from the early universe.'
    },
    {
      source: 'New · The microwave sky: tiny ripples & our motion through the CMB',
      type: 'mcq',
      q: 'Why are the tiny temperature variations (about 0.00003 K) in the WMAP and Planck maps of the CMB so important?',
      choices: [
        'They show where the Milky Way’s spiral arms are.',
        'They are measurement errors that prove the CMB is not a blackbody.',
        'They reveal slight density differences in the early universe that grew into superclusters and voids.',
        'They show the positions of the first stars.'
      ],
      correct: 2,
      difficulty: 'M',
      explanation:
        'At 380,000 years, slightly denser regions were slightly hotter or cooler, leaving faint spots in the CMB. Gravity later amplified those density differences: denser patches became superclusters and underdense patches became voids. The spots also encode the universe’s contents and geometry (acoustic peaks).\n• "the Milky Way’s spiral arms" — the Galaxy’s foreground glow is removed from these maps; the ripples come from 13+ billion years ago.\n• "measurement errors… not a blackbody" — the variations are real, and the spectrum is still a near-perfect blackbody.\n• "positions of the first stars" — the first stars formed hundreds of millions of years AFTER the CMB was released.',
      takeaway:
        'CMB ripples are the seeds of all structure: tiny density differences at 380,000 years grew by gravity into today’s superclusters and voids.'
    },
    // --- Forces
    {
      source: 'New · The four forces & their unification',
      type: 'mcq',
      q: 'Which list ranks the four forces from STRONGEST to WEAKEST?',
      choices: [
        'Gravity, electromagnetic, weak, strong',
        'Strong, electromagnetic, weak, gravity',
        'Electromagnetic, strong, gravity, weak',
        'Strong, gravity, electromagnetic, weak'
      ],
      correct: 1,
      difficulty: 'M',
      explanation:
        'Relative strengths: strong 1, electromagnetic ≈ 1/137, weak ≈ 10⁻⁵, gravity ≈ 6 × 10⁻³⁹. Gravity is by far the weakest even though it dominates the large-scale universe (because of its infinite range and lack of cancellation).\n• "Gravity, EM, weak, strong" — exactly backwards.\n• "EM, strong, gravity, weak" — the strong force beats EM inside nuclei (that’s how nuclei hold together despite proton repulsion), and gravity is the weakest, not third.\n• "Strong, gravity, EM, weak" — gravity is not second; a fridge magnet beats Earth’s whole gravity on a paper clip.',
      takeaway:
        'Strength order: Strong > EM > Weak > Gravity. “Dominates the universe” (gravity) is about range and no cancellation, not strength.'
    },
    {
      source: 'New · The four forces & their unification',
      type: 'mcq',
      q: 'Which force is responsible for radioactive beta decay, in which a neutron changes into a proton?',
      choices: [
        'The strong nuclear force',
        'Gravity',
        'The electromagnetic force',
        'The weak nuclear force'
      ],
      correct: 3,
      difficulty: 'M',
      explanation:
        'The weak nuclear force is the one that changes one kind of particle into another: a neutron into a proton (beta decay, emitting an electron and an antineutrino) or, in the Sun’s core, a proton into a neutron during hydrogen fusion. It acts only over about 10⁻¹⁸ m.\n• "strong nuclear force" — binds nucleons together; it doesn’t change neutrons into protons.\n• "gravity" — utterly negligible at the particle level.\n• "electromagnetic" — acts on charges but can’t change a particle’s identity.',
      takeaway:
        'Weak force = particle transformations (beta decay, neutrinos, the p → n step in solar fusion). Strong = binding. Keep the two nuclear forces’ jobs separate.'
    },
    {
      source: 'New · The four forces & their unification',
      type: 'mcq',
      q: 'The electromagnetic force, like gravity, has an infinite range. Why doesn’t it dominate the large-scale structure of the universe?',
      choices: [
        'Matter contains equal amounts of positive and negative charge, so on large scales electric forces cancel out.',
        'Electromagnetism stops working outside galaxies.',
        'The electromagnetic force is weaker than gravity.',
        'Electromagnetism only acts on neutrons.'
      ],
      correct: 0,
      difficulty: 'H',
      explanation:
        'Electromagnetism is about 10³⁶ times stronger than gravity, but it comes in two signs. Stars, planets and galaxies contain equal numbers of protons and electrons, so they are electrically neutral and their electric attractions and repulsions cancel. Mass has only one sign, so gravity always adds up, and on cosmic scales gravity wins.\n• "stops working outside galaxies" — EM works everywhere (it carries starlight across the universe).\n• "weaker than gravity" — backwards; EM is enormously stronger.\n• "acts only on neutrons" — neutrons are neutral; EM acts on charged particles.',
      takeaway:
        'Range alone doesn’t decide dominance; cancellation matters. Gravity rules the cosmos because mass never cancels, even though gravity is the weakest force.'
    },
    // --- Early timeline
    {
      source: 'New · Timeline of the early universe',
      type: 'mcq',
      q: 'What happened about 10⁻⁶ seconds after the Big Bang?',
      choices: [
        'Neutral hydrogen atoms formed and the universe became transparent.',
        'Gravity separated from the other forces.',
        'Quarks became confined together, creating protons and neutrons.',
        'The first stars formed.'
      ],
      correct: 2,
      difficulty: 'M',
      explanation:
        'Before 10⁻⁶ s the universe was too hot for quarks to stay bound. Once it cooled enough, quarks were confined in groups of three, creating the protons and neutrons that later formed nuclei (confinement).\n• "neutral hydrogen… transparent" — that is recombination at ~380,000 years.\n• "gravity separated" — at the Planck time, 10⁻⁴³ s, much earlier.\n• "first stars" — a few hundred million years later.',
      takeaway:
        'Match each milestone to its time: 10⁻⁴³ s gravity splits; 10⁻³⁶–10⁻³² s inflation; 10⁻⁶ s quarks confined; minutes: helium; 380,000 yr: atoms and the CMB.'
    },
    {
      source: 'New · Timeline of the early universe',
      type: 'mcq',
      q: 'In the early universe, “pair production” refers to',
      choices: [
        'two galaxies forming at the same time.',
        'the creation of a particle and its antiparticle from a high-energy photon.',
        'two protons fusing into helium.',
        'a star splitting into a binary system.'
      ],
      correct: 1,
      difficulty: 'E',
      explanation:
        'When a high-energy photon collides with a nucleus, its energy can become mass (E = mc²), producing a particle–antiparticle pair such as an electron and a positron. The reverse, annihilation, turns a pair back into gamma rays. As the universe cooled, photons became too weak to make pairs, almost all matter and antimatter annihilated, and a tiny excess of matter remained.\n• "two galaxies forming" — unrelated to particle physics.\n• "two protons fusing" — that is nuclear fusion, which builds nuclei rather than creating matter from light.\n• "star splitting into a binary" — not a real process described here.',
      takeaway:
        'Energy ↔ matter: pair production turns photons into particle–antiparticle pairs; annihilation turns them back. It only works when photons are energetic enough, i.e., in the hot early universe.'
    },
    {
      source: 'New · Timeline of the early universe',
      type: 'mcq',
      q: 'For roughly its first 30,000 years the universe was “radiation-dominated.” What does this mean?',
      choices: [
        'The gravitational effect of photons exceeded that of matter, and the radiation prevented matter from clumping.',
        'The universe was too dark for any radiation to exist.',
        'Radioactive elements made up most of the universe’s mass.',
        'Stars provided most of the universe’s energy.'
      ],
      correct: 0,
      difficulty: 'M',
      explanation:
        'Energy has gravity, and early on the energy density of photons (ρ_rad) was greater than the density of matter (ρ_m). Because expansion dilutes radiation faster than matter (photons are both spread out and redshifted), after ~30,000 years matter took over and could start to clump into structure.\n• "too dark" — the opposite: the universe was filled with intense radiation.\n• "radioactive elements" — “radiation-dominated” refers to photons, not radioactivity.\n• "stars provided most energy" — there were no stars for hundreds of millions of years.',
      takeaway:
        'Sequence of dominance: radiation (first ~30,000 yr) → matter (structure forms) → dark energy (today, accelerating). Each was overtaken because expansion dilutes them at different rates.'
    },
    {
      source: 'New · Timeline of the early universe',
      type: 'mcq',
      q: 'Where did most of the helium in the universe come from?',
      choices: [
        'Fusion in stars over the last 13 billion years',
        'Supernova explosions',
        'Radioactive decay of uranium in planets',
        'Fusion in the first few minutes after the Big Bang (primordial nucleosynthesis)'
      ],
      correct: 3,
      difficulty: 'M',
      explanation:
        'For a few minutes the whole universe was hot and dense enough to fuse protons and neutrons into light nuclei, producing about 25% helium by mass (plus traces of deuterium and lithium) before it cooled too much. Stars have added only a little since, which is why the observed helium abundance is strong evidence for the Big Bang.\n• "fusion in stars" — stars do make helium, but nowhere near enough to reach ~25% everywhere, even in the oldest stars.\n• "supernova explosions" — they make heavier elements, not most of the helium.\n• "radioactive decay of uranium" — alpha decay makes a tiny amount of helium on Earth, negligible cosmically.',
      takeaway:
        'Light elements (H, most He, D, some Li) are primordial, from the first minutes; heavier elements come from stars and supernovae.'
    },
    // --- Inflation
    {
      source: 'New · Inflation & the observable universe',
      type: 'mcq',
      q: 'The isotropy problem (horizon problem) asks why',
      choices: [
        'galaxies are moving away from each other.',
        'the CMB has the same temperature in opposite directions of the sky even though those regions could never have been in contact.',
        'the universe contains more matter than antimatter.',
        'the night sky is dark.'
      ],
      correct: 1,
      difficulty: 'H',
      explanation:
        'Opposite sides of the CMB sky are separated by far more than light could have crossed since the Big Bang (without inflation), so nothing could have evened out their temperatures, yet they match to 1 part in 100,000. Inflation solves this: everything we see came from one tiny region that was in close contact and at the same temperature before it was blown up by ~10⁵⁰.\n• "galaxies moving apart" — that is the expansion itself, explained by the Big Bang.\n• "more matter than antimatter" — a separate puzzle (the tiny matter excess).\n• "the night sky is dark" — Olbers’ paradox, a different question.',
      takeaway:
        'Horizon (isotropy) problem = “why is everything the same temperature?” Flatness problem = “why is density so close to critical?” Inflation answers both.'
    },
    {
      source: 'New · Inflation & the observable universe',
      type: 'mcq',
      q: 'According to the theory of inflation, during what interval did the universe expand, and by roughly what factor?',
      choices: [
        'From 380,000 years to 1 billion years, by a factor of 1100',
        'From 10⁻⁴³ s to 1 s, by a factor of 2',
        'From 10⁻³⁶ s to 10⁻³² s, by a factor of about 10⁵⁰',
        'From 1 minute to 30,000 years, by a factor of 10¹⁰'
      ],
      correct: 2,
      difficulty: 'M',
      explanation:
        'The inflationary epoch lasted from about 10⁻³⁶ to 10⁻³² s after the Big Bang, and in that sliver of time the region that is now our observable universe grew by a factor of about 10⁵⁰, powered by the universe’s transition from a high-energy false vacuum toward the true vacuum.\n• "380,000 yr to 1 billion yr, ×1100" — 1100 is how much the universe has expanded since the CMB was released, over 13+ billion years; not inflation.\n• "10⁻⁴³ s to 1 s, ×2" — wrong interval and far too small a factor.\n• "1 minute to 30,000 years" — that is ordinary, slower expansion during the radiation era.',
      takeaway:
        'Inflation = ×10⁵⁰ in 10⁻³⁶–10⁻³² s. Don’t confuse it with the ×1100 stretch of the CMB since recombination.'
    },
    {
      source: 'New · Inflation & the observable universe',
      type: 'mcq',
      q: 'Why can’t we see objects beyond the cosmic light horizon (particle horizon)?',
      choices: [
        'Dust in the Milky Way blocks the view in every direction.',
        'Telescopes are not yet large enough.',
        'Light from those objects has not had enough time to reach us since the universe began.',
        'Nothing exists beyond it; it is the physical edge of the universe.'
      ],
      correct: 2,
      difficulty: 'M',
      explanation:
        'The universe has a finite age and light a finite speed, so we can only see objects whose light has had time to get here. The observable universe extends about 13.4 billion light-years (light-travel distance) in every direction, and it grows as time passes and more light arrives. Inflation spread matter far beyond this horizon.\n• "dust blocks the view" — we see distant galaxies in nearly every direction away from the Milky Way’s plane.\n• "telescopes too small" — no telescope, however large, can catch light that hasn’t arrived.\n• "physical edge" — the horizon is a limit of our view, not an edge of space; the universe continues beyond it.',
      takeaway:
        'The observable universe is limited by light-travel time, not by technology or an edge. As time goes on, the horizon grows.'
    },
    // --- Recombination
    {
      source: 'New · Recombination, decoupling & the CMB’s ripples',
      type: 'mcq',
      q: 'What happened during the era of recombination, about 380,000 years after the Big Bang?',
      choices: [
        'The universe cooled below about 3000 K, electrons and protons combined into neutral hydrogen, and the universe became transparent.',
        'Quarks combined into protons and neutrons.',
        'The four forces recombined into a single force.',
        'Galaxies recombined into superclusters.'
      ],
      correct: 0,
      difficulty: 'E',
      explanation:
        'Before recombination, photons were energetic enough to ionize any hydrogen atom, and free electrons scattered light constantly (an opaque fog). Once the universe cooled below ~3000 K, protons and electrons combined into neutral atoms, photons decoupled from matter, and the universe became transparent. Those photons are the CMB.\n• "quarks combined" — that was confinement at 10⁻⁶ s.\n• "forces recombined" — the forces SEPARATED in the first trillionth of a second; they never recombined.\n• "galaxies recombined" — galaxies didn’t exist yet.',
      takeaway:
        'Recombination (≈ 380,000 yr, ≈ 3000 K) = atoms form → transparency → CMB released. It is the earliest moment we can see with light.'
    },
    {
      source: 'New · Recombination, decoupling & the CMB’s ripples',
      type: 'mcq',
      q: 'Why was the universe opaque (like a thick fog) before recombination?',
      choices: [
        'It was full of dust grains from early supernovae.',
        'Free electrons constantly scattered the photons, so light could not travel far.',
        'There was no light at all before recombination.',
        'Dark energy absorbed all the light.'
      ],
      correct: 1,
      difficulty: 'M',
      explanation:
        'In the hot plasma of the primordial fireball, electrons were not bound in atoms. Free electrons scatter photons very efficiently, so each photon bounced from electron to electron and could not travel in a straight line, just as headlights scatter in fog. Once electrons were locked into hydrogen atoms, the photons streamed freely.\n• "dust from early supernovae" — there were no stars, so no supernovae or dust, yet.\n• "no light at all" — the universe was full of intense radiation; it just couldn’t travel far.\n• "dark energy absorbed it" — dark energy doesn’t absorb light, and it was negligible then.',
      takeaway:
        'Free electrons make a gas opaque; bound electrons (neutral atoms) make it transparent. That switch at recombination is why the CMB exists.'
    },
    // --- Structure
    {
      source: 'New · Building structure: galaxies & dark matter',
      type: 'mcq',
      q: 'A huge cloud of primordial gas collapses and forms stars at a very HIGH rate, using up its gas before a disk can form. What kind of galaxy results?',
      choices: [
        'An elliptical galaxy',
        'A spiral galaxy',
        'A barred spiral galaxy',
        'A Seyfert galaxy'
      ],
      correct: 0,
      difficulty: 'M',
      explanation:
        'If star birth is fast, the gas becomes stars while it is still in a roughly round cloud, before it can settle into a spinning disk: the result is an elliptical, full of old stars with little gas left. If star birth is slow, the gas has time to flatten into a disk and a spiral forms, which keeps making stars for billions of years.\n• "spiral galaxy" — requires a LOW star-birth rate so a disk can form.\n• "barred spiral" — also a disk galaxy; it needs a disk too.\n• "Seyfert galaxy" — a spiral with an active nucleus; formation rate of stars doesn’t decide that.',
      takeaway:
        'Galaxy shape is set by how fast the gas turns into stars: fast → elliptical (no disk), slow → spiral (disk).'
    },
    {
      source: 'New · Building structure: galaxies & dark matter',
      type: 'mcq',
      q: 'Observations such as lensed protogalaxies 13.4 billion ly away suggest that large galaxies formed mainly',
      choices: [
        'all at once, fully formed, at the moment of the Big Bang.',
        'only in the last billion years.',
        'by the merging of smaller units (protogalaxies) into bigger galaxies.',
        'by splitting apart from one enormous original galaxy.'
      ],
      correct: 2,
      difficulty: 'M',
      explanation:
        'Hubble and Keck found small groups of stars (protogalaxies) about 13.4 billion ly away, seen as they were very early. Big galaxies grew as these smaller units combined, a “bottom-up” process that also fits the many galaxy mergers seen today.\n• "at the moment of the Big Bang" — no stars or galaxies existed until hundreds of millions of years later.\n• "only in the last billion years" — we see galaxies and even massive clusters (3C 294, 11.2 billion ly) billions of years ago.\n• "splitting from one original galaxy" — the evidence shows small pieces combining, not one giant breaking up.',
      takeaway:
        'Galaxies are built bottom-up: small protogalaxies merge into larger galaxies, starting a few hundred million years after the Big Bang.'
    },
    // --- Geometry
    {
      source: 'New · The shape of space: closed, flat or open',
      type: 'mcq',
      q: 'If the average density of matter and energy in the universe is GREATER than the critical density, space has',
      choices: [
        'zero curvature, like a flat sheet; parallel lines stay parallel.',
        'negative curvature, like a saddle; parallel lines diverge.',
        'no curvature and no edges, and parallel lines cross immediately.',
        'positive curvature, like the surface of a sphere (closed); parallel lines converge.'
      ],
      correct: 3,
      difficulty: 'M',
      explanation:
        'More than the critical density curves space positively, the 3-D version of a sphere’s surface: a closed universe. Initially parallel light beams converge, like lines of longitude meeting at the poles.\n• "zero curvature" — happens when density EQUALS the critical value (our universe).\n• "negative curvature" — happens when density is LESS than critical (open universe).\n• "parallel lines cross immediately" — not a real geometry.',
      takeaway:
        'Density > critical → closed/positive/converge; = → flat/zero/parallel; < → open/negative/diverge.'
    },
    {
      source: 'New · The shape of space: closed, flat or open',
      type: 'mcq',
      q: 'How do observations of the CMB show that the universe is flat?',
      choices: [
        'The CMB is brighter in the plane of the Milky Way.',
        'The CMB has a temperature of exactly 0 K.',
        'The CMB comes from only one direction.',
        'The hot spots in the CMB appear exactly the size expected if light rays travel without bending, as in a flat universe.'
      ],
      correct: 3,
      difficulty: 'H',
      explanation:
        'Physics predicts the true size of the early universe’s hot spots. Their light crossed the whole universe to reach us: in a closed universe the rays would bend together and the spots would look larger; in an open universe they’d bend apart and look smaller. WMAP, BOOMERANG and Planck see them at exactly the expected size, so the rays didn’t bend: space is flat.\n• "brighter in the Milky Way’s plane" — that is the Galaxy’s own foreground, not geometry.\n• "exactly 0 K" — the CMB is 2.73 K.\n• "only one direction" — the CMB comes from every direction.',
      takeaway:
        'Curvature acts like a lens: closed magnifies (spots look bigger), open shrinks (spots look smaller), flat shows true size. The CMB says flat.'
    },
    {
      source: 'New · The shape of space: closed, flat or open',
      type: 'mcq',
      q: 'In an OPEN universe (negative curvature), a hot spot in the cosmic microwave background would appear',
      choices: [
        'larger than its actual size.',
        'exactly its actual size.',
        'smaller than its actual size.',
        'invisible.'
      ],
      correct: 2,
      difficulty: 'M',
      explanation:
        'In an open (saddle-shaped) universe, light rays from opposite sides of a hot spot bend apart as they travel, so when traced back they seem to come from a smaller region: the spot appears smaller than it really is (Fig 19-22c).\n• "larger" — that is the closed (positive-curvature) case.\n• "exactly its actual size" — that is the flat case, which is what we actually observe.\n• "invisible" — curvature changes the apparent size, not whether we can see the spot.',
      takeaway:
        'Hot-spot size test: closed → bigger, flat → true size, open → smaller. Observed: true size → flat.'
    },
    // --- Dark energy
    {
      source: 'New · Accelerating expansion, dark energy & the fate of the universe',
      type: 'mcq',
      q: 'Distant Type Ia supernovae, such as SN 1997ff, turned out to be DIMMER than expected. What did astronomers conclude?',
      choices: [
        'They are farther away than they would be if the expansion had been slowing, so the expansion is accelerating.',
        'Type Ia supernovae are not reliable standard candles after all.',
        'The universe is contracting.',
        'Dust in the Milky Way blocks their light.'
      ],
      correct: 0,
      difficulty: 'M',
      explanation:
        'Type Ia supernovae have nearly the same peak luminosity, so dimmer means farther. The distant ones were farther than a universe that has been slowing down since the Big Bang would allow, which means the expansion has been speeding up for the past ~6 billion years. Something repulsive, dark energy, is acting over vast distances.\n• "not reliable standard candles" — checked carefully; nearby Type Ia’s are consistent, and the effect grows smoothly with distance.\n• "contracting" — the supernovae are redshifted; the universe is expanding.\n• "Milky Way dust" — dust would also redden them and would affect near and far supernovae alike in a given direction; the dimming is tied to distance.',
      takeaway:
        'Standard-candle logic: dimmer than expected = farther than expected. For distant supernovae, “farther than a decelerating universe allows” = accelerating expansion = dark energy.'
    },
    {
      source: 'New · Accelerating expansion, dark energy & the fate of the universe',
      type: 'mcq',
      q: 'According to Fig 19-25, what is the largest component of the universe?',
      choices: [
        'Normal matter (stars, gas, planets), about 72%',
        'Dark matter, about 72%',
        'Electromagnetic radiation, about 23%',
        'Dark energy, about 72%'
      ],
      correct: 3,
      difficulty: 'E',
      explanation:
        'Fig 19-25: dark energy 72.2%, dark matter 23.2%, and everything else 4.6% (normal matter 4.5%, neutrinos 0.10%, electromagnetic radiation 0.005%). Newer Planck values (~68% / 27% / 5%) keep the same ranking.\n• "normal matter ~72%" — normal matter is only about 4.5%.\n• "dark matter ~72%" — dark matter is the second-largest, ~23%.\n• "radiation ~23%" — radiation is a negligible 0.005% today (it dominated only in the first ~30,000 years).',
      takeaway:
        'Universe pie: dark energy ≈ 72% > dark matter ≈ 23% > normal matter ≈ 4.5%. Everything we can see is under 5%.'
    },
    {
      source: 'New · Accelerating expansion, dark energy & the fate of the universe',
      type: 'mcq',
      q: 'What is the key difference between dark matter and dark energy?',
      choices: [
        'They are two names for the same thing.',
        'Dark matter has attractive gravity and clumps around galaxies; dark energy is spread smoothly and drives the accelerating expansion.',
        'Dark matter pushes galaxies apart; dark energy holds galaxies together.',
        'Dark energy is made of black holes; dark matter is made of light.'
      ],
      correct: 1,
      difficulty: 'M',
      explanation:
        'Dark matter is unseen mass with ordinary attractive gravity; it clumps around galaxies and clusters and is revealed by rotation curves, cluster motions and lensing (≈ 23%). Dark energy is a smooth, repulsive effect filling all space, revealed by the dimness of distant Type Ia supernovae, and it makes the expansion accelerate (≈ 72%).\n• "same thing" — they do opposite jobs and were discovered in different ways.\n• "dark matter pushes, dark energy holds together" — exactly reversed.\n• "black holes / made of light" — neither is known to be black holes, and dark matter emits no light by definition.',
      takeaway:
        'Dark matter PULLS (clumps, holds galaxies together); dark energy PUSHES (smooth, accelerates expansion). Same adjective, opposite effects.'
    },
    {
      source: 'New · Accelerating expansion, dark energy & the fate of the universe',
      type: 'mcq',
      q: 'Based on current observations summarized in the slides, what is the ultimate fate of the universe?',
      choices: [
        'It will stop expanding and then collapse in a “Big Crunch.”',
        'It will stop expanding and remain static forever.',
        'It is accelerating outward and will expand forever.',
        'It will oscillate between expansion and contraction every few billion years.'
      ],
      correct: 2,
      difficulty: 'E',
      explanation:
        'The density of matter and dark energy sets the fate. Observations show a flat universe dominated by dark energy, whose expansion has been accelerating for ~6 billion years. The slides conclude the universe is accelerating outward and will expand forever; superclusters will drift apart until large-scale structure fades from view.\n• "Big Crunch" — recollapse would need enough matter to overcome the expansion, and no dark-energy acceleration.\n• "static forever" — nothing indicates the expansion will stop.\n• "oscillate" — no evidence for repeated contraction.',
      takeaway:
        'Dark energy decides the future: accelerating expansion forever. Recollapse scenarios belong to a universe without dark energy.'
    }
  ],
  finalExam: [
    {
      source: 'New · final',
      type: 'mcq',
      q: 'Which pair of observations gives the strongest direct support for the Big Bang theory?',
      choices: [
        'Galaxy redshifts increase with distance, and a 2.73 K blackbody background radiation fills the sky.',
        'Stars fuse hydrogen into helium, and planets orbit stars.',
        'Supermassive black holes sit in galaxy centers, and quasars vary rapidly.',
        'The Milky Way is a barred spiral, and Andromeda is approaching us.'
      ],
      correct: 0,
      difficulty: 'E',
      explanation:
        'The Hubble expansion (redshift ∝ distance) shows everything was closer together in the past, and the CMB, a nearly perfect 2.73 K blackbody from every direction, is the leftover radiation of a hot, dense early universe. Together with the light-element abundances, these are the pillars of the Big Bang.\n• "stars fuse H, planets orbit" — true facts about stars and planets, not about the universe’s origin.\n• "SMBHs and quasar variability" — explain active galaxies (Ch 18), not the Big Bang.\n• "barred spiral; Andromeda approaching" — local facts; Andromeda’s approach is a gravitational exception to the expansion.',
      takeaway:
        'Big Bang evidence = expansion + CMB (+ light-element abundances). Facts about particular stars or galaxies don’t test the origin of the universe.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'Which sequence of events in the early universe is in the correct order, from earliest to latest?',
      choices: [
        'Recombination → inflation → quark confinement → first stars',
        'Inflation → quark confinement → recombination → first stars',
        'Quark confinement → first stars → inflation → recombination',
        'First stars → recombination → inflation → quark confinement'
      ],
      correct: 1,
      difficulty: 'M',
      explanation:
        'Inflation (10⁻³⁶–10⁻³² s) → quark confinement into protons and neutrons (10⁻⁶ s) → recombination, atoms and the CMB (≈ 380,000 yr) → first stars (≈ 400 million yr). The universe cooled steadily, and each step required a lower temperature than the last.\n• "Recombination first" — recombination needs atoms’ nuclei, i.e., protons from confinement, so it can’t come first.\n• "Stars before inflation" — inflation happened in the first trillionth of a trillionth of a second.\n• "First stars first" — stars need neutral gas that cools and collapses, long after recombination.',
      takeaway:
        'Cooling sets the order: the hotter the process, the earlier it happened. Inflation → confinement → nucleosynthesis → recombination → dark ages → first stars.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'With H₀ ≈ 70 km/s/Mpc, 1/H₀ is about 14 billion years. If H₀ were actually 140 km/s/Mpc, the simple age estimate 1/H₀ would be about',
      choices: [
        '28 billion years.',
        '14 billion years.',
        '3.5 billion years.',
        '7 billion years.'
      ],
      correct: 3,
      difficulty: 'M',
      explanation:
        'Age ≈ 1/H₀, so doubling H₀ halves the age: 14 billion ÷ 2 ≈ 7 billion years. That would be a problem, because some stars are older than that, which is the same kind of contradiction early, too-large values of H₀ created.\n• "28 billion" — doubles the age instead of halving it (treating age ∝ H₀).\n• "14 billion" — ignores the change in H₀.\n• "3.5 billion" — divides by 4, as if age ∝ 1/H₀².',
      takeaway:
        'Inverse relationship: multiply H₀ by a factor and the age divides by the same factor. A universe can’t be younger than its oldest stars, which constrains H₀.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'Which force is the strongest of the four, yet acts only over distances about the size of an atomic nucleus?',
      choices: [
        'Gravity',
        'The strong nuclear force',
        'The electromagnetic force',
        'The weak nuclear force'
      ],
      correct: 1,
      difficulty: 'E',
      explanation:
        'The strong nuclear force has relative strength 1 (the largest) but a range of only about 10⁻¹⁵ m, roughly a nucleus. That is why it binds protons and neutrons but has no direct effect on the large-scale universe.\n• "gravity" — the weakest force, with infinite range.\n• "electromagnetic" — strong-ish (≈ 1/137) but infinite in range.\n• "weak nuclear" — very short range (even shorter, ≈ 10⁻¹⁸ m) but much weaker (≈ 10⁻⁵).',
      takeaway:
        'Strength and range are separate properties: the strong force is strongest but nuclear-range; gravity is weakest but infinite and never cancels.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'Suppose distant Type Ia supernovae had turned out BRIGHTER than expected for a universe expanding at a steady rate. What would that have implied?',
      choices: [
        'They are closer than expected, so the expansion has been slowing down.',
        'The expansion has been accelerating, driven by dark energy.',
        'The universe is open, with negative curvature, for certain.',
        'The supernovae must be inside the Milky Way.'
      ],
      correct: 0,
      difficulty: 'H',
      explanation:
        'Standard-candle logic runs both ways. Brighter than expected = closer than expected. Closer than a steadily expanding universe predicts means the universe expanded less since that light left, i.e., the expansion has been decelerating. The real observation was the opposite (dimmer, farther), which is why we conclude acceleration and dark energy.\n• "accelerating, dark energy" — that is the conclusion from DIMMER supernovae, the actual result.\n• "open, negative curvature, for certain" — brightness alone wouldn’t pin down the geometry; geometry comes from the CMB.\n• "inside the Milky Way" — their large redshifts place them billions of light-years away.',
      takeaway:
        'With standard candles: dimmer → farther → accelerating; brighter → closer → decelerating. Reason from brightness to distance to expansion history.'
    }
  ]
};
