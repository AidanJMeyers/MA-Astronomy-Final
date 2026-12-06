import React from 'react';
import { Callout, Table, Eq, Worked, Figure, ExamTip, Mnemonic, AnchorImage } from '../components/Visual.jsx';

// ---------------------------------------------------------------------------
// Local diagrams for Chapter 18
// ---------------------------------------------------------------------------

const AX = '#334155';
const JET = '#2563eb';
const DISK = '#f59e0b';
const TORUS = '#78716c';
const KEY = '#e11d48';
const SUP = (n) => String(n).split('').map((d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)]).join('');

/** Unified model: one engine (SMBH + disk + torus + jets), four viewing angles. */
function UnifiedModel({ maxWidth = 540 }) {
  const cx = 150, cy = 180, R = 150;
  const views = [
    { deg: 8, l1: '1. Jet aimed almost at us', l2: '→ BL Lac object / blazar' },
    { deg: 30, l1: '2. Jet somewhat tilted', l2: '→ quasar' },
    { deg: 58, l1: '3. Tilted farther', l2: '→ active galaxy' },
    { deg: 88, l1: '4. Jets ⊥ to our line of sight', l2: '→ radio galaxy / double-radio source' }
  ];
  return (
    <svg viewBox="0 0 560 350" width="100%" style={{ maxWidth }} role="img" aria-label="Unified model of active galaxies: what an observer sees depends on the angle to the jets">
      {/* jets */}
      <line x1={cx} y1={cy - 8} x2={cx} y2={22} stroke={JET} strokeWidth="5" strokeLinecap="round" />
      <line x1={cx} y1={cy + 8} x2={cx} y2={338} stroke={JET} strokeWidth="5" strokeLinecap="round" opacity="0.55" />
      <text x={cx - 10} y={60} fontSize="11" fill={JET} textAnchor="end" fontWeight="600">jet</text>
      <text x={cx - 10} y={310} fontSize="11" fill={JET} textAnchor="end" fontWeight="600">jet</text>
      {/* torus (cross-section) */}
      <ellipse cx={cx - 62} cy={cy} rx="30" ry="17" fill={TORUS} />
      <ellipse cx={cx + 62} cy={cy} rx="30" ry="17" fill={TORUS} />
      {/* accretion disk */}
      <ellipse cx={cx} cy={cy} rx="34" ry="6" fill={DISK} />
      <circle cx={cx} cy={cy} r="6" fill="#0f172a" />
      {/* labels left */}
      <text x={12} y={cy - 32} fontSize="11" fill={TORUS} fontWeight="600">dusty torus</text>
      <line x1={70} y1={cy - 28} x2={cx - 70} y2={cy - 12} stroke={TORUS} strokeWidth="1" />
      <text x={12} y={cy + 44} fontSize="11" fill="#b45309" fontWeight="600">accretion disk</text>
      <line x1={70} y1={cy + 36} x2={cx - 22} y2={cy + 4} stroke="#b45309" strokeWidth="1" />
      <text x={12} y={cy + 72} fontSize="11" fill="#0f172a" fontWeight="600">supermassive</text>
      <text x={12} y={cy + 85} fontSize="11" fill="#0f172a" fontWeight="600">black hole</text>
      <line x1={72} y1={cy + 70} x2={cx - 4} y2={cy + 5} stroke="#0f172a" strokeWidth="1" />
      {/* observers */}
      {views.map((v) => {
        const t = (v.deg * Math.PI) / 180;
        const x = cx + R * Math.sin(t);
        const y = cy - R * Math.cos(t);
        return (
          <g key={v.deg}>
            <line x1={cx} y1={cy} x2={x} y2={y} stroke={KEY} strokeWidth="1.5" strokeDasharray="5 4" />
            <circle cx={x} cy={y} r="6" fill="white" stroke={KEY} strokeWidth="2" />
            <circle cx={x} cy={y} r="2.2" fill={KEY} />
            <text x={x + 12} y={y - 2} fontSize="11.5" fill={AX} fontWeight="600">{v.l1}</text>
            <text x={x + 12} y={y + 12} fontSize="11.5" fill={KEY} fontWeight="600">{v.l2}</text>
          </g>
        );
      })}
    </svg>
  );
}

/** Luminosity ladder from Table 18-1 on a logarithmic scale. */
function LuminosityLadder({ maxWidth = 540 }) {
  const x0 = 150, x1 = 530;
  const X = (e) => x0 + ((e - 25) / (43 - 25)) * (x1 - x0);
  const rows = [
    { name: 'Sun', lo: 26.6, hi: 26.6, label: '4 × 10²⁶ W', color: '#f59e0b' },
    { name: 'Milky Way Galaxy', lo: 37, hi: 37, label: '10³⁷ W', color: '#0284c7' },
    { name: 'Seyfert galaxies', lo: 36, hi: 38, label: '10³⁶–10³⁸ W', color: '#7c3aed' },
    { name: 'Radio galaxies', lo: 36, hi: 38, label: '10³⁶–10³⁸ W', color: '#059669' },
    { name: 'Quasars', lo: 38, hi: 42, label: '10³⁸–10⁴² W', color: '#e11d48' }
  ];
  return (
    <svg viewBox="0 0 560 250" width="100%" style={{ maxWidth }} role="img" aria-label="Luminosities of the Sun, the Milky Way, Seyferts, radio galaxies and quasars on a log scale">
      {[26, 30, 34, 38, 42].map((e) => (
        <g key={e}>
          <line x1={X(e)} x2={X(e)} y1={20} y2={205} stroke="#e2e8f0" />
          <text x={X(e)} y={222} fontSize="10" fill={AX} textAnchor="middle">{'10' + SUP(e)}</text>
        </g>
      ))}
      <text x={(x0 + x1) / 2} y={243} fontSize="11" fill={AX} textAnchor="middle">luminosity in watts (each gridline = 10,000× more)</text>
      {rows.map((r, i) => {
        const y = 40 + i * 36;
        return (
          <g key={r.name}>
            <text x={x0 - 8} y={y + 4} fontSize="11.5" fill={AX} textAnchor="end" fontWeight="600">{r.name}</text>
            {r.lo === r.hi
              ? <circle cx={X(r.lo)} cy={y} r="7" fill={r.color} />
              : <rect x={X(r.lo)} y={y - 7} width={X(r.hi) - X(r.lo)} height="14" rx="7" fill={r.color} />}
            <text x={X(r.hi) + 10} y={y + 4} fontSize="11" fill={r.color} fontWeight="600">{r.label}</text>
          </g>
        );
      })}
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Chapter module
// ---------------------------------------------------------------------------

export default {
  id: 18,
  label: 'Ch 18',
  longLabel: 'Chapter 18',
  title: 'Quasars and Other Active Galaxies',
  subtitle:
    'Radio sources and the discovery of quasars, huge redshifts and look-back time, luminosity and tiny size, Seyferts, radio galaxies, BL Lac objects/blazars, supermassive black holes, accretion disks and jets, the unified model, lensed quasars, fast radio bursts',
  objective:
    'Chapter 18 is about galaxies whose centers pour out far more energy than their stars can explain. Radio astronomy led to quasars: starlike points of light with enormous redshifts, so they are billions of light-years away and must be fantastically luminous, yet their flickering proves they are no bigger than our solar system. Quasars belong to a family of active galaxies (Seyferts, radio galaxies, double-radio and head-tail sources, BL Lac objects/blazars) that are all explained by one engine: a supermassive black hole swallowing gas from an accretion disk and firing two jets, seen from different angles. The final asks what identifies a quasar, what a Seyfert is, where supermassive black holes live and what powers an active galaxy.',
  blocks: [
    // -----------------------------------------------------------------------
    {
      id: 'radio-quasar-discovery',
      title: 'Radio astronomy & the discovery of quasars',
      subtitle: 'Cygnus A, 3C 48 and 3C 273: “stars” with enormous redshifts',
      images: [
        {
          src: 'ch18_quasars/ch18_s004_1.jpg',
          alt: 'Radio image of Cygnus A showing two bright radio lobes on either side of a small central galaxy, plus a Chandra X-ray image',
          caption: 'Slide 4 — Fig 18-1: Cygnus A (3C 405). Almost all the radio energy comes from two lobes about 160,000 ly on either side of the galaxy; its redshift (5.7% of c) puts it 750 million ly away.'
        },
        {
          src: 'ch18_quasars/ch18_s008_1.jpg',
          alt: 'Quasar 3C 273 seen as a bright starlike point with a long luminous jet extending from it',
          caption: 'Slide 8 — Fig 18-3: Quasar 3C 273 and its jet. Its 1963 redshift put this “star” nearly 2 billion ly away.'
        }
      ],
      content: (
        <>
          <p>
            After World War II, radar engineers turned their antennas to the sky and <strong>radio astronomy</strong> took off
            (late 1940s). Radio telescopes found hundreds of sources of radio waves, listed in catalogs such as the Third Cambridge
            Catalogue (that is what the “3C” in names like 3C 273 means). Many of these sources matched nothing obvious in visible
            light. Tracking them down led to the discovery of <strong>very powerful and extremely distant energy sources</strong>,
            the subject of this whole chapter.
          </p>
          <p>
            <strong>Cygnus A (3C 405)</strong> was one of the first. It is one of the brightest radio sources in the sky, but the radio
            waves do not come from the galaxy itself. They come from two huge <strong>radio lobes</strong>, each about 160,000 ly out
            on opposite sides of a small, strange-looking (peculiar) galaxy. The galaxy’s redshift equals a recession speed of 5.7% of
            the speed of light, so by the <strong>Hubble law</strong> (v = H₀d, Ch 17) it is about <strong>750 million ly</strong> away.
            Anything that bright in radio from that far away must have an <em>enormous</em> energy output. A Chandra X-ray image shows
            jet particles from the center spreading through the galaxy and heating its gas until it glows in X-rays.
          </p>
          <AnchorImage
            src="ch18_quasars/ch18_s007_1.jpg"
            alt="Quasar 3C 48 appearing as a single starlike point of light among ordinary stars"
            caption="Slide 7 — Fig 18-2: Quasar 3C 48. For years it was thought to be a peculiar nearby star that emitted radio waves; its redshift actually puts it roughly 4 billion ly away."
          />
          <p>
            Other radio sources matched objects that looked like ordinary <strong>stars</strong>: single points of light. 3C 48 was
            filed as a peculiar nearby star that happened to emit radio waves, and its spectrum had bright emission lines at
            wavelengths no one could identify. The breakthrough came in <strong>1963</strong> with <strong>3C 273</strong>. Its four
            bright emission lines turned out to be the ordinary <strong>hydrogen lines</strong>, just shifted about{' '}
            <strong>16% to longer (redder) wavelengths</strong>. A redshift that large means, by the Hubble law, that 3C 273 is nearly{' '}
            <strong>2 billion ly</strong> away. Rechecked the same way, 3C 48 came out at roughly <strong>4 billion ly</strong>.
          </p>
          <AnchorImage
            src="ch18_quasars/ch18_s009_1.jpg"
            alt="Spectrum of 3C 273 with four bright hydrogen emission lines, each shifted to longer wavelength compared with the laboratory positions"
            caption="Slide 9 — Fig 18-4: Spectra of 3C 273. Four bright hydrogen emission lines, all redshifted nearly 16% from their rest wavelengths."
          />
          <p>
            These objects were named <strong>quasars</strong>, short for <strong>quasi-stellar radio sources</strong> (“quasi-stellar”
            = star-like). Astronomers soon found many more starlike objects with huge redshifts that give off little radio emission;
            these are called <strong>quasi-stellar objects (QSOs)</strong>, and today “quasar” is used loosely for both. They look
            starlike only because they are so far away that the galaxy around them is too faint and small to see, just as a distant
            car headlight looks like a single point.
          </p>
          <Table
            headers={['Object', 'What it first looked like', 'Redshift clue', 'Distance (Hubble law)']}
            rows={[
              ['Cygnus A (3C 405)', 'Peculiar galaxy between two giant radio lobes', 'v = 5.7% of c', '≈ 750 million ly'],
              ['3C 273', 'A 13th-magnitude “star” with a jet', 'H lines shifted ≈ 16%', 'nearly 2 billion ly'],
              ['3C 48', 'A “peculiar nearby star” emitting radio', 'large redshift', 'roughly 4 billion ly']
            ]}
          />
          <p>
            <strong>Why a quasar must be monstrously powerful:</strong> brightness fades with the square of distance (Ch 4). For
            something billions of light-years away to still show up in a modest telescope, it must emit a staggering amount of light,
            typically about <strong>100 times more than an entire ordinary galaxy</strong> (next blocks).
          </p>
          <Callout kind="warn" title="Classic traps">
            <strong>Quasars are not stars.</strong> “Starlike” only describes how they look (a point of light).{' '}
            <strong>Quasars show huge REDshifts, never blueshifts</strong>: they are carried away from us by the expansion of the
            universe, so any answer saying quasars rush toward the Sun is wrong. And quasars do not look like elliptical or spiral
            galaxies; their defining look is a bright point.
          </Callout>
          <Mnemonic
            title="Quasar = the ultimate catfish"
            means="Quasar ID: starlike appearance + huge redshift → billions of ly away → must be extremely energetic (~100 galaxies' worth)."
          >
            A quasar’s profile pic is a cute little <em>star</em>. Then you check the spectrum and the redshift says it’s billions of
            light-years away, so to look that bright it has to be hung like a hundred galaxies. Starlike, redshifted, far, and
            ridiculously well-endowed.
          </Mnemonic>
          <ExamTip>
            <strong>Quiz 15–17 #29</strong> asked for the identifying characteristics of quasars: a{' '}
            <strong>bright, starlike appearance with very high redshifts, hence very large distances, hence very energetic</strong>.
            Wrong choices swap in <em>blueshifts</em> or a galaxy-like (elliptical/spiral) appearance. Variants: “what does quasar
            stand for?” (quasi-stellar radio source), “why was 3C 48 thought to be a star?” (it looked like a point of light), “what
            were 3C 273’s strange lines?” (redshifted hydrogen).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'lookback',
      title: 'Extreme redshifts, the Lyman-alpha forest & the history of quasars',
      subtitle: 'Farther away = further back in time; quasars were a young-universe thing',
      images: [
        {
          src: 'ch18_quasars/ch18_s010_1.jpg',
          alt: 'Spectrum of quasar PKS 2000-330 with Lyman-alpha and Lyman-beta emission lines shifted into visible wavelengths and many absorption lines to the left of Lyman-alpha',
          caption: 'Slide 10 — Fig 18-5: Spectrum of the high-redshift quasar PKS 2000-330. Far-ultraviolet hydrogen lines (Lα, Lβ) appear at visible wavelengths; the thicket of absorption lines on the short-wavelength side of Lα is the Lyman-alpha forest.'
        },
        {
          src: 'ch18_quasars/ch18_s013_1.jpg',
          alt: 'Graph of relative number of quasars per volume versus time since the Big Bang, rising to a peak about 2 billion years after the Big Bang and falling to nearly zero by 6 to 7 billion years',
          caption: 'Slide 13 — Fig 18-6: History of quasar formation. Quasars per volume rose for the first ~2 billion years after the Big Bang, then dropped to nearly zero.'
        }
      ],
      content: (
        <>
          <p>
            Some quasars have redshifts so large that their spectra look nothing like 3C 273’s. In <strong>PKS 2000-330</strong>, the
            hydrogen <strong>Lyman-alpha (Lα)</strong> and <strong>Lyman-beta (Lβ)</strong> emission lines, which are normally emitted
            in the <strong>far ultraviolet</strong> (Lα at about 122 nm), have been stretched all the way into <strong>visible
            light</strong>. The wavelengths have been stretched to several times their original length.
          </p>
          <p>
            That spectrum has a second clue: a dense thicket of <strong>absorption lines</strong> on the short-wavelength side of the
            quasar’s Lα line, called the <strong>Lyman-alpha forest</strong>. Each line is made by a separate{' '}
            <strong>cloud of intergalactic hydrogen gas between us and the quasar</strong>. Every cloud is closer to us than the quasar,
            so it has a smaller redshift; it absorbs the quasar’s light at <em>its own</em> redshifted Lα wavelength, which is shorter
            than the quasar’s Lα line. Many clouds at many distances → many lines. The quasar acts like a distant flashlight shining
            through all the gas in between.
          </p>
          <Callout kind="info" title="Look-back time: far away = long ago">
            Light travels at a finite speed. Light from a quasar 10 billion ly away left it 10 billion years ago, so we see the
            quasar <em>as it was then</em>, not as it is now. <strong>The greater a quasar’s redshift, the farther away it is and the
            further back in time we are seeing it.</strong> Looking at quasars at different redshifts is like flipping through a
            photo album of the universe’s past.
          </Callout>
          <p>
            By counting quasars at different redshifts, astronomers reconstructed their history (Fig 18-6). The number of quasars per
            volume of space <strong>increased during the first ~2 billion years after the Big Bang</strong>, peaked, and then{' '}
            <strong>dropped to near zero</strong>. That is why there are <strong>no quasars nearby</strong>: even the closest bright
            one, 3C 273, is about 2 billion ly away. Quasars were a phenomenon of the <em>young</em> universe.
          </p>
          <p>
            <strong>Why did they fade?</strong> A quasar needs fuel: gas falling into a central supermassive black hole (block 8).
            Young galaxies were gas-rich and collided often, which dumped lots of gas toward their centers. Over billions of years the
            gas was used up in stars, swallowed or blown away, and the engines starved. Most big galaxies today, including the Milky
            Way, still have a central black hole, but it is quiet because little is falling in.
          </p>
          <Table
            headers={['Bigger redshift means…', 'Why']}
            rows={[
              ['Faster recession', 'Redshift measures how much space has stretched the light'],
              ['Greater distance', 'Hubble law: v = H₀d'],
              ['Further back in time (younger universe)', 'The light has been traveling longer'],
              ['More quasars (up to ~2 billion yr after the Big Bang)', 'Plenty of gas to feed central black holes back then']
            ]}
          />
          <Mnemonic
            title="Quasars are your ex’s old nudes"
            means="We see quasars only far away = long ago; they peaked ~2 billion years after the Big Bang and are essentially gone today."
          >
            You only ever see them as they looked billions of years ago, they were hottest about 2 billion years after the Bang, and
            by now they’ve all burned out. If you want a quasar, you have to look way back in the archive.
          </Mnemonic>
          <ExamTip>
            Expect “Why are all quasars so far away?” → because they existed mainly when the universe was young, and the light from
            them is only reaching us now (far = long ago). Also: “what causes the Lyman-alpha forest?” → intergalactic hydrogen clouds
            between us and the quasar; “a quasar with a larger redshift is…” → farther away and seen further back in time.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'power-size',
      title: 'How bright, how small: luminosity & rapid variability',
      subtitle: 'The power of ~100 galaxies from a region the size of the solar system',
      images: [
        {
          src: 'ch18_quasars/ch18_s014_1.jpg',
          alt: 'Light curve of quasar 3C 279 from about 1930 to 1990 showing a large outburst in 1937 and a smaller one in 1943',
          caption: 'Slide 14 — Fig 18-7: Brightness of 3C 279. A huge outburst in 1937 and a smaller one in 1943, found on old Harvard College Observatory photographic plates.'
        }
      ],
      content: (
        <>
          <p>
            Table 18-1 compares the power output (luminosity, in watts) of the Sun, our Galaxy and active galaxies. Notice the
            exponents: each step of 1 in the exponent is a factor of 10.
          </p>
          <Table
            headers={['Object', 'Luminosity (watts)', 'In plain words']}
            rows={[
              ['Sun', '4 × 10²⁶', 'one ordinary star'],
              ['Milky Way Galaxy', '10³⁷', '≈ 25 billion Suns’ worth'],
              ['Seyfert galaxies', '10³⁶ – 10³⁸', 'a nucleus that can rival a whole galaxy'],
              ['Radio galaxies', '10³⁶ – 10³⁸', 'similar range'],
              ['Quasars', '10³⁸ – 10⁴²', '10 to 100,000 Milky Ways; typically ~100 galaxies']
            ]}
          />
          <Figure caption="Table 18-1 on a log scale. Quasars sit at the top: a typical one outshines about 100 ordinary galaxies.">
            <LuminosityLadder />
          </Figure>
          <p>
            The second shock is <strong>variability</strong>. Many quasars change brightness noticeably over months, weeks or even
            days. Astronomers dug through decades of old photographic plates at the Harvard College Observatory and found that 3C 279
            had a huge outburst in 1937 and a smaller one in 1943, long before anyone knew what a quasar was.
          </p>
          <p>
            <strong>Why flickering reveals size.</strong> Picture a glowing ball one light-month across that brightens all at once.
            Light from its near side reaches us first; light from its far side arrives a month later. Even an instant flare would be
            smeared out over a month. So <strong>an object cannot vary in brightness faster than light can cross it</strong>. A
            quasar that changes significantly in a few days must be no more than a few light-days across.
          </p>
          <Eq label="size limit" note="1 light-day ≈ 173 au; Neptune’s orbit is ≈ 60 au across">
            maximum size ≈ (speed of light) × (time for the brightness to change)
          </Eq>
          <Worked
            title="Worked example: how big can a quasar be?"
            given="A quasar doubles in brightness over about one week."
            steps={[
              'Light travels one light-week in a week, so the emitting region is at most ~1 light-week across.',
              '1 light-day ≈ 173 au, so 1 light-week ≈ 7 × 173 ≈ 1200 au.',
              'Compare: the Milky Way’s disk is about 100,000 ly across, roughly 5 million times larger than one light-week.'
            ]}
            answer="The power of ~100 galaxies comes from a region roughly solar-system sized."
          />
          <p>
            Put the two facts together and you get the central puzzle of the chapter, a favorite test-bank line:{' '}
            <strong>a typical quasar emits about as much energy as 100 ordinary galaxies, from a region not much larger than our
            solar system</strong>. Stars cannot do that: you cannot pack billions of stars into a region a few light-days across, and
            nuclear fusion turns only 0.7% of mass into energy. The only known engine compact and efficient enough is matter falling
            onto a <strong>supermassive black hole</strong> (block 8).
          </p>
          <Callout kind="warn" title="Bright does not mean big">
            The most luminous objects in the universe are among the smallest in size. When a question pairs “very luminous” with
            “rapid variability,” the conclusion is always “very compact energy source.”
          </Callout>
          <Mnemonic
            title="Small but mighty"
            means="Variation time sets maximum size (light-days → solar-system sized); output ≈ 100 galaxies."
          >
            The quasar is the guy who’s only solar-system sized but finishes with the output of a hundred galaxies, and can get it up
            again in a few days. Rule of the bedroom and the cosmos: if it can flip in a day, it’s no bigger than a light-day.
          </Mnemonic>
          <ExamTip>
            Test-bank favorite: “The energy output of a quasar is about that of ___ galaxies from a region about the size of ___” →{' '}
            <strong>100; our solar system</strong>. Also: “Rapid brightness changes in quasars tell us they are…” → small (compact).
            Know the luminosity ladder: Sun 4 × 10²⁶ W → Milky Way 10³⁷ W → quasars up to 10⁴² W.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'agn-seyfert',
      title: 'Active galaxies, AGNs & Seyfert galaxies',
      subtitle: 'The family traits, and the spiral galaxies with blazing cores',
      images: [
        {
          src: 'ch18_quasars/ch18_s017_1.jpg',
          alt: 'Seyfert galaxy NGC 1566, a face-on spiral galaxy with a very bright compact nucleus',
          caption: 'Slide 17 — Fig 18-8: Seyfert galaxy NGC 1566, an Sc spiral about 60 million ly away in Dorado. Its nucleus is a strong source whose spectrum shows emission lines of highly ionized atoms.'
        },
        {
          src: 'ch18_quasars/ch18_s001_1.jpg',
          alt: 'Hercules A: a white elliptical galaxy at center with violet X-ray gas and huge blue radio jets extending to both sides',
          caption: 'Slide 1 — Hercules A (3C 348), a giant elliptical with an active galactic nucleus. Its twin jets from the central supermassive black hole span nearly 1 million ly (radio: blue; X-ray gas over a million K: violet).'
        }
      ],
      content: (
        <>
          <p>
            Quasars are only one kind of very powerful energy source. The others are <strong>Seyfert galaxies</strong>,{' '}
            <strong>radio galaxies</strong>, <strong>double-radio sources</strong> and <strong>BL Lacertae (BL Lac) objects</strong>.
            The powerhouse at the center of each is called an <strong>active galactic nucleus (AGN)</strong>, and any galaxy that
            contains one is an <strong>active galaxy</strong>. Ordinary galaxies, like the Milky Way today, shine mostly by starlight.
          </p>
          <p>Active galaxies share a recognizable set of traits:</p>
          <Table
            headers={['Trait of an active galaxy', 'What it tells us']}
            rows={[
              ['Unusually bright, starlike nucleus', 'A huge amount of power comes from a tiny central region'],
              ['Spectrum that does NOT look like a star’s blackbody spectrum', 'The light is not just starlight; hot gas and fast particles make it'],
              ['Strong emission lines', 'Hot, energized gas near the center'],
              ['Highly variable brightness (in different parts of the spectrum)', 'The source is compact (light-travel-time argument)'],
              ['Jets of electrons and protons and beams of radiation from the core (like 3C 273)', 'Something is flinging matter out at high speed'],
              ['Most are more luminous than ordinary galaxies', 'An extra energy source beyond stars']
            ]}
          />
          <p>
            <strong>Seyfert galaxies</strong> (first catalogued by Carl Seyfert in 1943) are <strong>active spiral galaxies</strong>{' '}
            with a <strong>bright, starlike nucleus</strong> and <strong>strong emission lines</strong> in its spectrum, often from
            highly ionized atoms (atoms that have lost several electrons, which takes a lot of energy). NGC 1566 is a classic example:
            an Sc spiral about 60 million ly away. Think of a Seyfert as a quasar’s little cousin living in a spiral galaxy: a weaker
            AGN (10³⁶–10³⁸ W) close enough that we can still see the spiral arms around it.
          </p>
          <p>
            Hercules A (slide 1) shows the other extreme: a giant elliptical whose active nucleus has blown two jets nearly a million
            light-years long, surrounded by X-ray-emitting gas at over a million kelvins.
          </p>
          <Table
            headers={['Active-galaxy type', 'Host galaxy', 'Signature', 'Example(s)']}
            rows={[
              ['Quasar / QSO', 'Usually too far to see the host', 'Starlike point, huge redshift, 10³⁸–10⁴² W', '3C 273, 3C 48'],
              ['Seyfert galaxy', 'Spiral', 'Bright starlike nucleus, strong emission lines', 'NGC 1566'],
              ['Radio galaxy', 'Elliptical', 'Bright nucleus + two radio-bright jets in opposite directions', 'Centaurus A'],
              ['Double-radio source', 'Usually elliptical', 'AGN between two radio lobes', 'Cygnus A, NGC 4261'],
              ['Head-tail source', 'Elliptical moving fast', 'Jets swept back into a tail', 'NGC 1265, 3C 75'],
              ['BL Lac object / blazar', 'Giant elliptical, little gas & dust', 'Bright, rapidly varying core', 'BL Lacertae']
            ]}
          />
          <Callout kind="warn" title="Seyfert ≠ “weird shape” or “biggest galaxy”">
            A Seyfert is defined by its <em>nucleus</em> (bright, starlike, strong emission lines) and its host is a{' '}
            <em>spiral</em>. It is not an irregular galaxy, not a small elliptical and not the largest galaxy in the universe (the
            giants are ellipticals at the centers of rich clusters, Ch 17).
          </Callout>
          <Mnemonic
            title="The AGN orgy: who's who"
            means="Seyfert = Spiral; Radio galaxy = Round (elliptical) with two radio jets; BL Lac = Lacks gas & dust, jet aimed at us; Quasar = Quite far, seen as a point."
          >
            <strong>S</strong>eyfert is the <strong>S</strong>lutty <strong>S</strong>piral with a glowing belly button.
            The <strong>R</strong>adio galaxy is the <strong>R</strong>ound elliptical spraying two jets of radio jizz out opposite
            sides. <strong>BL Lac</strong> <strong>Lac</strong>ks lube (barely any gas or dust) and aims its jet straight at your face.
            The <strong>Q</strong>uasar is <strong>Q</strong>uite far away, so all you ever see is its O-face: one bright point.
          </Mnemonic>
          <ExamTip>
            <strong>Quiz 15–17 #30</strong>: “Seyfert galaxies are…” → <strong>active galaxies with bright, starlike nuclei</strong>.
            The test bank also phrases it as “spiral galaxies with bright, starlike nuclei” or asks which host galaxy type a Seyfert
            has (spiral). Also expect “which is NOT a property of active galaxies?” → a normal stellar (blackbody) spectrum.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'radio-galaxies',
      title: 'Radio galaxies, double-radio sources & head-tail sources',
      subtitle: 'Centaurus A, radio lobes, and jets swept back by motion',
      images: [
        {
          src: 'ch18_quasars/ch18_s019_1.jpg',
          alt: 'Centaurus A: a visible galaxy crossed by a dark dust lane, with green radio lobes extending perpendicular to the dust lane and an X-ray inset showing a jet from the nucleus',
          caption: 'Slide 19 — Fig 18-9: Peculiar galaxy NGC 5128 (Centaurus A), 11 million ly away. Radio emission (green) and an X-ray jet come out perpendicular to the dark dust lane; 21-cm emission (rose) lies along the dust lane.'
        },
        {
          src: 'ch18_quasars/ch18_s023_1.jpg',
          alt: 'Radio image of NGC 1265: a bright head with two jets bent back into a long windswept tail',
          caption: 'Slide 23 — Fig 18-10: Head-tail source NGC 1265. The active elliptical races through intergalactic gas, so its two jets trail behind like a windswept tail.'
        }
      ],
      content: (
        <>
          <p>
            A <strong>radio galaxy</strong> is an <strong>active elliptical galaxy</strong> with a bright nucleus and a{' '}
            <strong>pair of radio-bright jets that stream out in opposite directions</strong>. Radio galaxies span roughly the same
            power range as Seyferts (10³⁶–10³⁸ W).
          </p>
          <p>
            <strong>Centaurus A (NGC 5128)</strong>, 11 million ly away, is one of the closest and most studied. It is classed as a{' '}
            <strong>peculiar galaxy (pec)</strong> because a thick dust lane crosses its face (probably debris from swallowing a
            gas-rich galaxy). The composite image tells the story of an AGN in one picture:
          </p>
          <ul className="list-disc ml-6 space-y-1">
            <li>Radio continuum emission (green) pours from matter <strong>ejected perpendicular to the dust lane</strong>.</li>
            <li>21-cm radio emission (rose) from cool neutral hydrogen (Ch 16) lies <em>along</em> the dust lane.</li>
            <li>X-rays (blue) show a bright X-ray nucleus and an <strong>X-ray jet protruding perpendicular to the dust lane</strong>.</li>
          </ul>
          <p>
            “Perpendicular to the disk of gas” is the key pattern. Jets always shoot out along the spin axis of the spinning disk at
            the center, never along the disk itself (block 8).
          </p>
          <p>
            A <strong>double-radio source</strong> has its active nucleus located <strong>between two radio lobes</strong>. The lobes
            are where the jets finally slam into thin intergalactic gas, slow down, and balloon out. Cygnus A (lobes ≈ 160,000 ly on
            each side) and NGC 4261 (block 8) are examples; in both, the visible galaxy itself gives off little radio energy. Because
            even near-light-speed jets need more than 160,000 years to reach that far, the engine must have been running steadily for a
            very long time.
          </p>
          <AnchorImage
            src="ch18_quasars/ch18_s025_1.jpg"
            alt="Combined radio and X-ray image of 3C 75 showing two pairs of twisted jets coming from two close galaxy nuclei inside a cloud of X-ray gas"
            caption="Slide 25 — Fig 18-11: Binary head-tail source 3C 75: jets from two supermassive black holes, 25,000 ly apart, in a pair of merging galaxies 300 million ly away."
          />
          <p>
            A <strong>head-tail source</strong> shows jets of high-speed particles emerging from an active galaxy that is itself{' '}
            <strong>moving fast through the intergalactic medium</strong> (the hot gas in a galaxy cluster). The gas pushes the jets
            back, so the galaxy forms a bright “head” and the jets a swept-back “tail,” like smoke trailing from a moving train.{' '}
            <strong>3C 75</strong> doubles the effect: two supermassive black holes, only 25,000 ly apart in a pair of merging
            galaxies, each with its own bent jets.
          </p>
          <Mnemonic
            title="Head-tail source = the cosmic streaker"
            means="Head-tail: an active galaxy moving at high speed through intergalactic gas; the gas sweeps its two jets back into a tail."
          >
            The galaxy is streaking naked through the cluster’s hot gas: head out front, both jets flapping out behind it in the wind.
            Stand still and the jets point straight out (radio galaxy); run and they swing back (head-tail).
          </Mnemonic>
          <ExamTip>
            Likely questions: “A radio galaxy is…” → an active <strong>elliptical</strong> with two radio jets in opposite directions;
            “why are a head-tail source’s jets bent?” → the galaxy moves rapidly through intergalactic gas; “in Centaurus A, the jets
            emerge…” → perpendicular to the dust lane (disk).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'bl-lac',
      title: 'BL Lacertae objects & blazars',
      subtitle: 'Giant ellipticals with quasarlike cores, looked at straight down the jet',
      images: [
        {
          src: 'ch18_quasars/ch18_s028_1.jpg',
          alt: 'Photograph of BL Lacertae with an arrow pointing to faint fuzz surrounding the bright starlike core',
          caption: 'Slide 28 — Fig 18-12: BL Lacertae. The faint fuzz around it (arrow) has a redshift putting BL Lac about 900 million ly (280 Mpc) away.'
        }
      ],
      content: (
        <>
          <p>
            <strong>BL Lacertae</strong> was originally catalogued as a <em>variable star</em> in the constellation Lacerta (the
            Lizard); that is why it has a star-style name. Its brightness jumps around quickly. Deep photographs revealed faint{' '}
            <strong>fuzz</strong> around it, and the redshift of that fuzz shows BL Lac is about <strong>900 million ly (280 Mpc)</strong>{' '}
            away. It is the bright core of a distant galaxy, not a star.
          </p>
          <p>
            <strong>BL Lac objects</strong> appear to be <strong>giant elliptical galaxies with bright, quasarlike nuclei</strong>,
            much as Seyfert galaxies are spiral galaxies with quasarlike nuclei. However, BL Lac objects contain{' '}
            <strong>much less gas and dust than Seyfert galaxies</strong>. Their nuclei show <strong>relatively rapid variations in
            luminosity</strong> (over days or less), and the most violent ones are called <strong>blazars</strong>. Their spectra are
            often nearly featureless, with weak or no emission lines.
          </p>
          <p>
            <strong>Why so bright and twitchy?</strong> In the unified model (block 9) a BL Lac object is an AGN with{' '}
            <strong>one jet aimed almost directly at Earth</strong>. Matter in that jet moves at close to the speed of light toward us,
            which concentrates and boosts its light in our direction and compresses its changes in time. Looking down a jet is like
            looking straight into a fire hose: the brightest, most variable view possible.
          </p>
          <Table
            headers={['', 'Seyfert galaxy', 'BL Lac object']}
            rows={[
              ['Host galaxy', 'Spiral', 'Giant elliptical'],
              ['Nucleus', 'Bright, quasarlike', 'Bright, quasarlike, very rapidly variable'],
              ['Gas & dust', 'Plenty', 'Much less'],
              ['Spectrum', 'Strong emission lines (highly ionized atoms)', 'Often nearly featureless'],
              ['Viewing angle (unified model)', 'Tilted well away from the jet', 'Looking almost straight down a jet']
            ]}
          />
          <Mnemonic
            title="Blazar = blasted in the face"
            means="BL Lac/blazar: jet pointed almost straight at Earth → brightest, most rapidly variable AGN; host is a giant elliptical with little gas and dust."
          >
            A blazar is what you get when the jet is aimed dead at your face: you get blasted with the brightest, most twitchy
            light any AGN can give. And BL Lac <em>lacks</em> lube: barely any gas or dust in that giant elliptical.
          </Mnemonic>
          <ExamTip>
            Know the pair: <strong>Seyfert = spiral with quasarlike nucleus; BL Lac = giant elliptical with quasarlike nucleus and
            little gas/dust</strong>. “Why does a blazar vary so rapidly / look so bright?” → we are looking almost straight down its
            jet.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'smbh',
      title: 'Supermassive black holes at the centers of galaxies',
      subtitle: 'M32, M87, the Sombrero, and almost every other galaxy',
      images: [
        {
          src: 'ch18_quasars/ch18_s032_1.jpg',
          alt: 'Radio image of gas ejected from giant elliptical galaxy M87, with insets showing the galaxy and its bright jet',
          caption: 'Slide 32 — Fig 18-14: Giant elliptical M87 near the center of the Virgo cluster (~50 million ly). Its bright nucleus and jets are powered by a black hole of about 3 billion M⊙.'
        },
        {
          src: 'ch18_quasars/ch18_s035_1.jpg',
          alt: 'The Sombrero Galaxy M104, a nearly edge-on spiral with a dark dust lane and a bright central bulge',
          caption: 'Slide 35 — Fig 18-15: Sombrero Galaxy (M104), a nearly edge-on spiral in Virgo. Spectra show a billion-solar-mass black hole at its center.'
        }
      ],
      content: (
        <>
          <p>
            You cannot see a black hole directly, so how do astronomers find one in another galaxy? By watching what orbits it. Using
            spectra, they measure the <strong>Doppler shifts</strong> of stars and gas near the galaxy’s center to get their orbital
            speeds. Fast orbits within a tiny radius mean a huge mass packed into a small space (Newton’s form of Kepler’s third law,
            Ch 2). When the mass is far too large, too compact and too dark to be a cluster of stars, the only explanation is a{' '}
            <strong>supermassive black hole</strong>: millions to billions of solar masses.
          </p>
          <Table
            headers={['Galaxy', 'Type & location', 'Central evidence']}
            rows={[
              ['M32', 'Small elliptical satellite of M31 (Andromeda); both ≈ 2.5 million ly away', 'Hubble shows stars crowded into a nucleus only 175 ly across'],
              ['M87', 'Giant elliptical near the center of the Virgo cluster, ≈ 50 million ly', 'Extraordinarily bright nucleus + jets from a ≈ 3-billion-M⊙ black hole'],
              ['Sombrero (M104)', 'Nearly edge-on spiral in Virgo', 'Spectra show a ≈ 1-billion-M⊙ black hole; bright central region of stars and gas orbiting it'],
              ['Milky Way (Ch 16)', 'Our own barred spiral', 'Sgr A*: ≈ 4 million M⊙ from the orbits of nearby stars']
            ]}
          />
          <AnchorImage
            src="ch18_quasars/ch18_s030_1.jpg"
            alt="Elliptical galaxy M32 next to Andromeda, with a Hubble inset showing a very bright, compact concentration of stars at its center"
            caption="Slide 30 — Fig 18-13: Elliptical galaxy M32 (satellite of M31). Inset: Hubble view of the dense nucleus, only 175 ly across."
          />
          <p>
            In a <strong>Hubble Space Telescope survey of about 30 nearby galaxies</strong>, astronomers found evidence that{' '}
            <strong>almost all galaxies contain supermassive black holes</strong> at their centers, spirals and ellipticals alike.
            Bigger galaxies (bigger central bulges) tend to have bigger black holes, which hints that galaxies and their black holes
            grew up together.
          </p>
          <p>
            That changes the question. Every big galaxy has the engine; what makes a galaxy <em>active</em> is whether the engine is
            being <strong>fed</strong> right now. The Milky Way’s black hole is quiet because little gas is falling into it; M87’s is
            gulping gas and blasting a jet.
          </p>
          <Callout kind="info" title="Beyond the slides: M87’s black hole has been photographed">
            In 2019 the Event Horizon Telescope released the first image of a black hole’s shadow, the one in M87, and measured its
            mass at about 6.5 billion M⊙. The 11th-edition slides say ≈ 3 billion M⊙ (an older estimate); use the slide value on
            the final unless a choice clearly says otherwise.
          </Callout>
          <Callout kind="warn" title="Where supermassive black holes are NOT">
            Not “at the center of the universe” (the universe has no center, Ch 19). Not in supernova remnants: a collapsing massive
            star leaves a <em>stellar-mass</em> black hole of only a few to tens of M⊙. Not orbiting ordinary stars in our Galaxy.
            Supermassive black holes live in the <strong>centers of galaxies</strong>.
          </Callout>
          <Mnemonic
            title="Every galaxy is packing"
            means="Supermassive black holes sit at the centers of (almost) all galaxies: M87 ≈ 3 billion M⊙, Sombrero ≈ 1 billion M⊙, Milky Way ≈ 4 million M⊙."
          >
            Hubble checked the crotch (center) of about 30 galaxies and almost every one was packing a supermassive black hole. M87
            is hung like 3 billion Suns, the Sombrero a billion, and our Milky Way a modest 4 million: it’s not the size, it’s whether
            anyone is feeding it.
          </Mnemonic>
          <ExamTip>
            <strong>Quiz 14 #18</strong>: “Where would you look for a supermassive black hole?” → <strong>in the center of a
            galaxy</strong>. <strong>Quiz 14 #19</strong>: the Hubble survey of ~30 nearby galaxies found that{' '}
            <strong>almost all galaxies contain supermassive black holes</strong>. Variants: how they are detected (fast orbits of
            stars/gas measured by Doppler shifts), M87’s black hole mass (≈ 3 billion M⊙ on the slides).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'engine-jets',
      title: 'The central engine: accretion disks & jets',
      subtitle: 'What actually powers quasars, Seyferts, radio galaxies and BL Lacs',
      images: [
        {
          src: 'ch18_quasars/ch18_s037_1.jpg',
          alt: 'Diagram of an accretion disk around a supermassive black hole with two jets perpendicular to the disk, plus images of NGC 4261 with radio jets and a Hubble inset of a dusty central disk',
          caption: 'Slide 37 — Fig 18-16: (a) Inswirling gas in the accretion disk heats up; some is expelled perpendicular to the disk in two jets. (b) NGC 4261, a double-radio source ~100 million ly away; inset: an 800-ly (250-pc) disk of gas and dust orbiting its supermassive black hole.'
        },
        {
          src: 'ch18_quasars/ch18_s042_1.jpg',
          alt: 'Diagram of magnetic field lines twisted into spring-like spirals above and below a rotating accretion disk, channeling two jets',
          caption: 'Slide 42 — Fig 18-18: Focusing jets by magnetic fields. The spinning, ionized disk twists the magnetic field into spring-shaped tubes above and below; overheated gas is squirted out through them.'
        }
      ],
      content: (
        <>
          <p>
            Here is the single explanation for every object in this chapter. The <strong>fuel for quasars, Seyfert galaxies, BL Lac
            objects, radio galaxies and double-radio sources</strong> is matter in the <strong>accretion disks that surround
            supermassive black holes</strong> at the centers of galaxies.
          </p>
          <ol className="list-decimal ml-6 space-y-1">
            <li>
              <strong>Gas spirals in.</strong> Gas, dust and torn-apart stars near the black hole cannot fall straight in because they
              have angular momentum (sideways motion), so they flatten into a spinning <strong>accretion disk</strong>, just as the
              solar nebula flattened (Ch 6).
            </li>
            <li>
              <strong>The disk heats up.</strong> Inswirling gas rubs against itself, is compressed and heated to millions of kelvins,
              and glows across the spectrum (X-rays from the innermost parts). This is gravitational energy turned into heat and light.
            </li>
            <li>
              <strong>Jets fire.</strong> Some of the overheated gas is <strong>expelled perpendicular to the disk in two oppositely
              directed jets</strong> that carry particles and energy far into intergalactic space, eventually feeding radio lobes.
            </li>
          </ol>
          <p>
            <strong>Why this engine wins:</strong> matter falling toward a black hole can turn roughly 10% or more of its mass into
            energy, versus only 0.7% for hydrogen fusion in stars. It is the most efficient power source known, and the whole thing
            fits in a region the size of the solar system. A typical bright quasar needs only a few Suns’ worth of gas per year.
          </p>
          <p>
            <strong>NGC 4261</strong> shows the parts directly: a giant elliptical in the Virgo cluster (~100 million ly) whose visible
            galaxy emits little radio energy, while its jets do. Hubble zoomed in on the nucleus and found a{' '}
            <strong>disk of gas and dust about 800 ly (250 pc) across orbiting a supermassive black hole</strong>, with the jets coming
            out perpendicular to it.
          </p>
          <AnchorImage
            src="ch18_quasars/ch18_s040_1.jpg"
            alt="Two photos: a jet of water spreading out in air, and a jet staying narrow when it enters water"
            caption="Slide 40 — Fig 18-17: Focusing jets by pressure. (a) A jet meeting little resistance from its surroundings spreads out; (b) a jet surrounded by high pressure (entering water) keeps its column shape longer."
          />
          <p>
            <strong>What keeps the jets narrow?</strong> Two effects:
          </p>
          <Table
            headers={['Focusing mechanism', 'How it works']}
            rows={[
              ['Pressure (Fig 18-17)', 'Dense surrounding gas squeezes the jet. A jet into low-pressure air sprays out; a jet into high-pressure water stays a tight column.'],
              ['Magnetic fields (Fig 18-18)', 'The hot, ionized accretion disk spins around the black hole and twists its magnetic field into spring-shaped spirals above and below the disk. Overheated gas is squirted at high speed into these two magnetic tubes, which keep it moving straight out.']
            ]}
          />
          <Callout kind="warn" title="The light does NOT come out of the black hole">
            Nothing escapes from inside the event horizon. A quasar’s light comes from the hot accretion disk and jets{' '}
            <em>outside</em> the black hole, powered by matter on its way in. The black hole supplies the gravity; the infalling gas
            supplies the glow.
          </Callout>
          <Mnemonic
            title="The black hole is a sloppy, horny drain"
            means="Engine = supermassive black hole + accretion disk; gas heats as it spirals in; jets shoot out perpendicular to the disk, focused by twisted magnetic fields (and pressure)."
          >
            Gas swirls around the rim of the drain (accretion disk) getting rubbed red-hot, and the overflow gets squirted out the top
            and bottom in two jets, aimed by twisted magnetic “straws.” The light show is all rim and squirt; nothing ever comes back
            up out of the drain itself.
          </Mnemonic>
          <ExamTip>
            “What is the energy source of quasars (and other AGNs)?” → <strong>matter in an accretion disk spiraling into a
            supermassive black hole</strong>. Wrong answers to reject: nuclear fusion in a giant star, supernova chains, matter
            colliding with antimatter. Also: jets emerge <strong>perpendicular to the disk</strong>; they are focused by{' '}
            <strong>magnetic fields</strong> and surrounding pressure.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'unified-model',
      title: 'One engine, many faces: the unified model',
      subtitle: 'Viewing angle decides whether we see a blazar, a quasar or a radio galaxy',
      images: [
        {
          src: 'ch18_quasars/ch18_s044_1.jpg',
          alt: 'Artist view of a supermassive black hole with accretion disk, a surrounding torus, and approaching and receding jets, with observers at different angles labeled blazar or BL Lac, quasar, and radio galaxy or double-radio source',
          caption: 'Slide 44 — Fig 18-19: Orientation of the central engine and its jets. Looking down the jet → BL Lac/blazar; somewhat tilted → quasar; side-on → radio galaxy or double-radio source.'
        }
      ],
      content: (
        <>
          <p>
            If every kind of active galaxy runs on the same engine, why do they look so different? The <strong>unified model</strong>{' '}
            says that <strong>BL Lac objects, quasars, active galaxies and double-radio sources are the same type of object viewed from
            different directions</strong>. Picture the engine: a supermassive black hole, its hot accretion disk, a thick doughnut
            (<strong>torus</strong>) of gas and dust around it, and two jets along the spin axis.
          </p>
          <Figure caption="Unified model (schematic, after Fig 18-19). Same engine; the angle between our line of sight and the jets decides what we call it.">
            <UnifiedModel />
          </Figure>
          <Table
            headers={['Our line of sight', 'What we see', 'Why it looks that way']}
            rows={[
              ['Almost straight down one jet', 'BL Lac object / blazar', 'The jet’s near-light-speed glare is aimed at us: very bright, rapidly variable, few spectral features'],
              ['Jet somewhat tilted', 'Quasar', 'We still see the bright inner disk past the edge of the torus'],
              ['Tilted farther', 'Active galaxy (e.g., Seyfert-type nucleus)', 'The torus hides more of the core'],
              ['Jets nearly perpendicular (side view)', 'Radio galaxy / double-radio source', 'The torus blocks the core; we see both jets and their radio lobes in profile']
            ]}
          />
          <p>
            The unified model does not claim angle is the <em>only</em> difference. How much fuel is falling in (power) and the type of
            host galaxy (spiral vs. elliptical) matter too, which is why Seyferts are weaker than quasars. But angle explains why
            objects with the same engine can be classified so differently.
          </p>
          <Mnemonic
            title="Same porno, four camera angles"
            means="Order from looking down the jet to side-on: Blazar/BL Lac → Quasar → Active galaxy → Radio galaxy/double-radio source (B-Q-A-R)."
          >
            <strong>B</strong>lazar is the POV shot, jet straight in your face. <strong>Q</strong>uasar is a quick look slightly
            off-axis. <strong>A</strong>ctive galaxy is angled further away. <strong>R</strong>adio galaxy / double-radio source is the
            side view: you see both jets spraying out sideways into lobes. “<strong>B</strong>last, <strong>Q</strong>uickie,{' '}
            <strong>A</strong>ngle, <strong>R</strong>ear-side.”
          </Mnemonic>
          <ExamTip>
            “In the unified model, what determines whether we see a BL Lac object, a quasar or a double-radio source?” →{' '}
            <strong>the angle between our line of sight and the jets</strong>. Jet at us = BL Lac/blazar; side-on = double-radio
            source/radio galaxy.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'lensing-frb',
      title: 'Gravitationally lensed quasars & fast radio bursts',
      subtitle: 'Einstein crosses and rings; millisecond radio flashes from beyond the Galaxy',
      images: [
        {
          src: 'ch18_quasars/ch18_s047_1.jpg',
          alt: 'Hubble image of the Einstein cross: four bright images of one quasar arranged in a cross around the fuzzy core of a nearer galaxy',
          caption: 'Slide 47 — Fig 18-20: Gravitational lensing of a quasar (Einstein cross, in Pegasus). A quasar ~8 billion ly away appears as four images around a galaxy only 400 million ly away.'
        }
      ],
      content: (
        <>
          <p>
            Mass bends the path of light (Einstein’s general relativity; you met <strong>gravitational lensing</strong> of galaxies in
            Ch 17, Fig 17-30). When a massive galaxy lies almost exactly between us and a far more distant quasar, the galaxy’s gravity
            bends the quasar’s light along several paths around it, and we see <strong>multiple images of the same quasar</strong>.
          </p>
          <p>
            The famous <strong>Einstein cross</strong> in Pegasus is a quasar about <strong>8 billion ly</strong> away that appears as{' '}
            <strong>four separate images</strong> arranged around a galaxy only <strong>400 million ly</strong> away. The diffuse blob
            in the middle is the core of that foreground lensing galaxy. If the alignment is perfect, the light spreads into a complete
            circle called an <strong>Einstein ring</strong>.
          </p>
          <Callout kind="tip" title="Why lensed quasars matter">
            Lensing is independent proof that quasars really are extremely far away: a quasar can only be lensed by a galaxy if it
            lies far <em>behind</em> that galaxy, which is exactly what its huge redshift said. Lensing also lets astronomers weigh
            the lensing galaxy, dark matter included (Ch 17).
          </Callout>
          <p>
            <strong>Fast radio bursts (FRBs)</strong> are intense flashes of radio waves that last <strong>only milliseconds</strong>.
            They have been observed in a <strong>variety of directions on the celestial sphere</strong>, not concentrated along the
            band of the Milky Way. If they came from sources inside our Galaxy, they would cluster toward the Milky Way’s plane, as
            our Galaxy’s stars and gas do. Their even spread across the sky suggests they <strong>come from outside the Milky Way
            Galaxy</strong>. The light-travel argument from block 3 also applies: a flash lasting a millisecond must come from
            something no larger than a few hundred kilometers (a light-millisecond is 300 km), so the source is very compact. (Beyond
            the slides: some FRBs have since been linked to magnetars, highly magnetized neutron stars.)
          </p>
          <Table
            headers={['Lensing term', 'Meaning']}
            rows={[
              ['Gravitational lens', 'A massive foreground object whose gravity bends light from something behind it'],
              ['Einstein cross', 'Four images of one background quasar arranged around the lensing galaxy'],
              ['Einstein ring', 'A complete ring image, formed when source, lens and Earth line up exactly']
            ]}
          />
          <Mnemonic
            title="Einstein cross = gravitational foursome; FRB = premature"
            means="Einstein cross: one distant quasar seen four times around a nearer lensing galaxy. Fast radio bursts: millisecond flashes from all over the sky → from outside the Milky Way."
          >
            The Einstein cross is a gravitational foursome: one quasar shows up four times, with the galaxy that bent the light lying
            in the middle of the pile. Fast radio bursts are the universe’s premature ejaculation: a few milliseconds and done, and
            they come from all over the sky, so they’re not from around here (outside the Milky Way).
          </Mnemonic>
          <ExamTip>
            “The four images in an Einstein cross are caused by…” → <strong>gravitational lensing by a foreground galaxy</strong> (not
            four quasars, not a telescope defect). “Why are fast radio bursts thought to come from outside the Milky Way?” → they
            appear in many directions all over the sky.
          </ExamTip>
        </>
      )
    }
  ],
  keyReview: {
    highYield: [
      <><strong>Quasar</strong> = quasi-stellar radio source: a <strong>bright, starlike</strong> object with an <strong>enormous redshift</strong> → billions of ly away (Hubble law) → extremely energetic.</>,
      <>Quasars show <strong>redshifts, not blueshifts</strong>; 3C 273’s hydrogen lines are shifted ≈ 16% (≈ 2 billion ly); 3C 48 is ≈ 4 billion ly.</>,
      <>A typical quasar emits about as much as <strong>100 ordinary galaxies</strong> from a region about the size of <strong>our solar system</strong>.</>,
      <><strong>Rapid variability → small size</strong>: a source can’t change brightness faster than light can cross it (days → light-days).</>,
      <>Greater redshift = farther = seen <strong>further back in time</strong>. Quasars peaked ~2 billion yr after the Big Bang and are nearly gone now, so <strong>none are nearby</strong>.</>,
      <>The <strong>Lyman-alpha forest</strong> = absorption lines from intergalactic hydrogen clouds between us and a quasar.</>,
      <><strong>AGN</strong> = active galactic nucleus; active galaxies have bright starlike nuclei, non-blackbody spectra, strong emission lines, variability, jets, high luminosity.</>,
      <><strong>Seyfert galaxy</strong> = active <strong>spiral</strong> with a bright, starlike nucleus and strong emission lines.</>,
      <><strong>Radio galaxy</strong> = active <strong>elliptical</strong> with two radio jets in opposite directions; <strong>double-radio source</strong> = AGN between two radio lobes; <strong>head-tail</strong> = jets swept back by motion through intergalactic gas.</>,
      <><strong>BL Lac objects/blazars</strong> = giant ellipticals with quasarlike, rapidly variable nuclei and little gas & dust; we look almost straight down the jet.</>,
      <><strong>Supermassive black holes</strong> sit at the centers of <strong>almost all galaxies</strong> (Hubble survey of ~30 galaxies): M87 ≈ 3 billion M⊙, Sombrero ≈ 1 billion M⊙.</>,
      <><strong>Engine of all AGNs</strong>: gas spiraling through an <strong>accretion disk</strong> into a supermassive black hole heats up and radiates; some is shot out <strong>perpendicular to the disk in two jets</strong> focused by magnetic fields and pressure.</>,
      <><strong>Unified model</strong>: jet at us → BL Lac/blazar; somewhat tilted → quasar; farther → active galaxy; side-on → radio galaxy/double-radio source.</>,
      <><strong>Einstein cross</strong>: one quasar (~8 Bly) lensed into four images by a nearer galaxy (400 Mly). <strong>Fast radio bursts</strong>: millisecond radio flashes from many directions → outside the Milky Way.</>
    ],
    vocab: [
      { term: 'Radio astronomy', def: 'Observing the sky in radio waves; its growth in the late 1940s revealed very powerful, very distant sources.' },
      { term: 'Quasar (quasi-stellar radio source)', def: 'Extremely luminous, starlike object with a huge redshift, billions of ly away; an AGN seen at a moderate angle.', tag: 'core', tagColor: 'red' },
      { term: 'Quasi-stellar object (QSO)', def: 'A starlike, high-redshift object like a quasar but with little radio emission.' },
      { term: 'Active galactic nucleus (AGN)', def: 'The compact powerhouse at the center of an active galaxy: a fed supermassive black hole.', tag: 'core', tagColor: 'red' },
      { term: 'Active galaxy', def: 'A galaxy containing an AGN: bright starlike nucleus, non-stellar spectrum, emission lines, variability, jets.' },
      { term: 'Seyfert galaxy', def: 'Active SPIRAL galaxy with a bright, starlike nucleus and strong emission lines (e.g., NGC 1566).', tag: 'AGN type', tagColor: 'violet' },
      { term: 'Radio galaxy', def: 'Active ELLIPTICAL galaxy with a bright nucleus and two radio-bright jets in opposite directions (e.g., Centaurus A).', tag: 'AGN type', tagColor: 'violet' },
      { term: 'Double-radio source', def: 'An AGN located between two radio lobes (e.g., Cygnus A, NGC 4261).', tag: 'AGN type', tagColor: 'violet' },
      { term: 'Radio lobe', def: 'Huge radio-emitting cloud where a jet runs into intergalactic gas, far outside the visible galaxy.' },
      { term: 'Head-tail source', def: 'Active galaxy moving fast through intergalactic gas so its jets are swept back into a tail (NGC 1265, 3C 75).', tag: 'AGN type', tagColor: 'violet' },
      { term: 'BL Lacertae (BL Lac) object', def: 'Giant elliptical with a bright, quasarlike, rapidly varying nucleus and little gas/dust; jet aimed nearly at us.', tag: 'AGN type', tagColor: 'violet' },
      { term: 'Blazar', def: 'A BL Lac–type object, especially a violently variable one; we look almost straight down its jet.', tag: 'AGN type', tagColor: 'violet' },
      { term: 'Peculiar galaxy (pec)', def: 'Galaxy with an unusual shape that fits no Hubble class (e.g., Centaurus A with its dust lane).' },
      { term: 'Supermassive black hole', def: 'Black hole of millions to billions of M⊙ at a galaxy’s center; found in almost all galaxies.', tag: 'core', tagColor: 'red' },
      { term: 'Accretion disk', def: 'Spinning, heated disk of gas spiraling into the black hole; the AGN’s light source.', tag: 'engine', tagColor: 'amber' },
      { term: 'Jets', def: 'Two oppositely directed beams of particles and energy shot out perpendicular to the accretion disk.', tag: 'engine', tagColor: 'amber' },
      { term: 'Torus', def: 'Thick doughnut of gas and dust around the engine that can hide the core when seen side-on.', tag: 'engine', tagColor: 'amber' },
      { term: 'Unified model', def: 'Idea that blazars, quasars, active galaxies and radio galaxies are the same engine seen at different angles.' },
      { term: 'Lyman-alpha forest', def: 'Many absorption lines blueward of a quasar’s Lα line, from intergalactic hydrogen clouds between us and it.' },
      { term: 'Look-back time', def: 'How long the light has been traveling; far objects are seen as they were long ago.' },
      { term: 'Hubble law', def: 'v = H₀d: recession speed (from redshift) is proportional to distance; turns redshift into distance.' },
      { term: 'Gravitational lensing', def: 'Bending of light by the gravity of a foreground mass, creating distorted or multiple images.' },
      { term: 'Einstein cross', def: 'Four images of one lensed quasar around the foreground lensing galaxy.' },
      { term: 'Einstein ring', def: 'Ring-shaped lensed image formed when source, lens and observer are exactly aligned.' },
      { term: 'Fast radio burst (FRB)', def: 'Radio flash lasting milliseconds, seen in many directions; thought to come from outside the Milky Way.' }
    ],
    laws: [
      { name: 'Luminosity ladder (Table 18-1)', desc: 'Sun 4 × 10²⁶ W · Milky Way 10³⁷ W · Seyferts 10³⁶–10³⁸ W · radio galaxies 10³⁶–10³⁸ W · quasars 10³⁸–10⁴² W' },
      { name: 'Quasar output', desc: 'Typically ≈ 100 ordinary galaxies, from a region not much larger than the solar system' },
      { name: 'Size from variability', desc: 'Maximum size ≈ speed of light × time to vary (1 day → ≤ 1 light-day ≈ 173 au)' },
      { name: 'Hubble law', desc: 'v = H₀d; bigger redshift → faster recession → farther → further back in time' },
      { name: 'Key distances', desc: 'Cygnus A ≈ 750 Mly (v = 5.7% c) · 3C 273 ≈ 2 Bly (lines shifted 16%) · 3C 48 ≈ 4 Bly · BL Lac ≈ 900 Mly · Centaurus A ≈ 11 Mly · NGC 1566 ≈ 60 Mly' },
      { name: 'Black-hole masses (slides)', desc: 'M87 ≈ 3 × 10⁹ M⊙ · Sombrero (M104) ≈ 10⁹ M⊙ · Milky Way’s Sgr A* ≈ 4 × 10⁶ M⊙' },
      { name: 'Quasar era', desc: 'Number of quasars per volume peaked ≈ 2 billion yr after the Big Bang; near zero today' },
      { name: 'Energy efficiency', desc: 'Accretion onto a black hole ≈ 10%+ of mass → energy vs. 0.7% for hydrogen fusion' },
      { name: 'Jet direction', desc: 'Jets always emerge perpendicular to the accretion disk / dust lane (along the spin axis)' },
      { name: 'Einstein cross numbers', desc: 'Quasar ≈ 8 Bly; lensing galaxy ≈ 400 Mly; four images' },
      { name: 'Timeline', desc: 'Radio astronomy late 1940s; 3C 273 redshift understood 1963' }
    ],
    methods: [
      { name: 'Quasar vs. star', expand: 'same look, wildly different spectrum', desc: 'Both look like points of light. A star has a small Doppler shift and a blackbody-like spectrum; a quasar has a huge redshift (lines shifted by 16% or far more), strong emission lines, often radio emission and rapid variability.' },
      { name: 'Identify the AGN type from a description', expand: 'host galaxy + what stands out', desc: 'Spiral + bright starlike nucleus → Seyfert. Elliptical + two radio jets → radio galaxy. Nucleus between two radio lobes → double-radio source. Jets bent back → head-tail. Giant elliptical + violently variable core + little gas → BL Lac/blazar. Point source + huge redshift → quasar.' },
      { name: 'Unified model recipe', expand: 'angle between line of sight and jet', desc: 'Down the jet → BL Lac/blazar. Somewhat tilted → quasar. Tilted farther → active galaxy. Perpendicular → radio galaxy / double-radio source.' },
      { name: 'Size from variability', expand: 'time to vary × c', desc: 'Find how fast the brightness changes, multiply by the speed of light: that is the largest the source can be. Days → light-days → solar-system sized.' },
      { name: 'Redshift → distance → look-back', expand: 'Hubble law', desc: 'Measure the shift of known lines (e.g., hydrogen). Larger shift → faster recession → larger distance (v = H₀d) → light left longer ago → we see a younger universe.' },
      { name: 'Detecting a supermassive black hole', expand: 'Doppler-measured orbital speeds → mass', desc: 'Measure how fast stars and gas orbit close to the center. Huge speeds in a tiny region → huge mass in a tiny, dark volume → supermassive black hole.' },
      { name: 'Active vs. normal galaxy', expand: 'same black hole, different diet', desc: 'Almost every large galaxy has a supermassive black hole. It is active only when lots of gas is falling in through an accretion disk; starved black holes (like the Milky Way’s today) are quiet.' },
      { name: 'Seyfert vs. BL Lac', expand: 'spiral vs. giant elliptical', desc: 'Both have quasarlike nuclei. Seyfert: spiral host, lots of gas/dust, strong emission lines. BL Lac: giant elliptical host, little gas/dust, rapid variability, jet pointed at us.' }
    ],
    mnemonics: [
      { name: 'Quasar ID', mnemonic: 'Quasar = the ultimate catfish: profile pic is a cute little star, but the redshift says it’s billions of light-years away, so it must be hung like a hundred galaxies.', means: 'Starlike appearance + huge redshift → very distant → very energetic (~100 galaxies).' },
      { name: 'Far = long ago', mnemonic: 'Quasars are your ex’s old nudes: you only ever see them as they were billions of years ago, they were hottest ~2 billion years after the Bang, and they’ve all burned out since.', means: 'Look-back time; quasars peaked ~2 Gyr after the Big Bang; none nearby today.' },
      { name: 'Size from flicker', mnemonic: 'If it can flip in a day, it’s no bigger than a light-day. The quasar is solar-system sized but finishes with the output of a hundred galaxies.', means: 'Max size ≈ c × variation time; quasars ≈ solar-system sized, ≈ 100 galaxies of power.' },
      { name: 'AGN family by host', mnemonic: 'Seyfert = Slutty Spiral with a glowing belly button; Radio galaxy = Round elliptical spraying two radio jets; BL Lac Lacks lube (little gas & dust); Quasar = Quite far, all you see is the O-face.', means: 'Seyfert-spiral, radio galaxy-elliptical, BL Lac-giant elliptical with little gas/dust, quasar-starlike and distant.' },
      { name: 'Unified model order', mnemonic: 'Same porno, four camera angles: Blast (blazar, jet in your face), Quickie (quasar, slightly off-axis), Angle (active galaxy), Rear-side (radio galaxy/double-radio, side view of both jets).', means: 'Down the jet → BL Lac/blazar → quasar → active galaxy → radio galaxy/double-radio source (side-on).' },
      { name: 'The engine', mnemonic: 'The black hole is a sloppy, horny drain: gas gets rubbed red-hot circling the rim (accretion disk), and the overflow is squirted out top and bottom (jets) through twisted magnetic straws.', means: 'SMBH + accretion disk powers every AGN; jets perpendicular to the disk, focused by magnetic fields and pressure.' },
      { name: 'Every galaxy is packing', mnemonic: 'Hubble checked ~30 galaxies’ crotches and almost all were packing a supermassive black hole: M87 hung like 3 billion Suns, the Sombrero a billion, ours a modest 4 million.', means: 'SMBHs in the centers of almost all galaxies; M87 ≈ 3 × 10⁹ M⊙, Sombrero ≈ 10⁹ M⊙, Milky Way ≈ 4 × 10⁶ M⊙.' },
      { name: 'Blazar', mnemonic: 'Blazar = blasted right in the face: the jet is aimed straight at you, so it’s the brightest, twitchiest AGN.', means: 'BL Lac/blazar = looking down the jet; rapid variability.' },
      { name: 'Head-tail source', mnemonic: 'A head-tail source is a galaxy streaking naked through the cluster’s hot gas, both jets flapping out behind it.', means: 'Active galaxy moving fast through intergalactic gas → jets swept back.' },
      { name: 'Luminosity exponents', mnemonic: 'Sun 26, Milky Way 37, quasars all the way to 42, the answer to life, the universe and everything is how hard a quasar goes.', means: 'Sun 4 × 10²⁶ W; Milky Way 10³⁷ W; quasars 10³⁸–10⁴² W.' },
      { name: 'Lensing & FRBs', mnemonic: 'Einstein cross = gravitational foursome (one quasar seen four times around the galaxy in the middle). FRBs = premature: milliseconds and done, from all over the sky, so not from around here.', means: 'Einstein cross: lensed quasar ×4. FRBs: millisecond radio flashes from outside the Milky Way.' }
    ],
    diagrams: [
      { title: 'Unified model of active galaxies', visual: <UnifiedModel maxWidth={480} />, caption: 'Down the jet → BL Lac/blazar; tilted → quasar; farther → active galaxy; side-on → radio galaxy/double-radio source.' },
      { title: 'Luminosity ladder (Table 18-1)', visual: <LuminosityLadder maxWidth={480} />, caption: 'Each gridline is 10,000× more powerful; quasars reach 10⁴² W.' }
    ]
  },
  questions: [
    // ===================== Past quiz questions (packet order) =====================
    {
      source: 'Quiz 15–17 #29',
      type: 'mcq',
      q: 'The specific characteristics that identify most quasars are',
      choices: [
        'that they look like elliptical galaxies but with high spectral redshifts.',
        'bright, starlike appearance and very high spectral blueshift, indicating that they are approaching the Sun very fast, and rapid intensity fluctuations, indicating small intrinsic size.',
        'bright, starlike appearance with very high redshifts and hence very large distances, indicating very energetic sources.',
        'spiral galaxy appearance and very high spectral blueshift, indicating that they are coming toward the Sun at high speed.'
      ],
      correct: 2,
      difficulty: 'E',
      explanation:
        'Quasars were discovered as starlike points of light (often radio sources) whose spectral lines are enormously REDshifted. By the Hubble law a huge redshift means a huge distance, billions of light-years, and anything visible from that far must be extremely energetic (typically ~100 galaxies’ worth of power).\n• "look like elliptical galaxies" — quasars look like stars (points), not galaxies; their host galaxies are usually too faint to see.\n• "very high spectral blueshift… approaching the Sun" — a blueshift would mean approach; quasars recede with the expanding universe. (The "rapid fluctuations → small size" part is true, which makes this the tempting trap.)\n• "spiral galaxy appearance and… blueshift" — wrong on both counts: starlike, not spiral, and redshifted, not blueshifted.',
      takeaway:
        'Quasar = starlike + huge redshift → far → very energetic. Any answer that pairs quasars with a blueshift, or says they look like ordinary galaxies, is wrong even if the rest of the sentence sounds right.'
    },
    {
      source: 'Quiz 15–17 #30',
      type: 'mcq',
      q: 'Seyfert galaxies are',
      choices: [
        'active galaxies with bright, starlike nuclei.',
        'irregular galaxies with no shape or structure.',
        'very small elliptical galaxies.',
        'the largest galaxies in the universe.'
      ],
      correct: 0,
      difficulty: 'E',
      explanation:
        'A Seyfert galaxy is an active SPIRAL galaxy whose nucleus is unusually bright and starlike, with strong emission lines from highly ionized gas. The definition is about the active nucleus (an AGN powered by a supermassive black hole), not about the galaxy’s overall shape or size.\n• "irregular galaxies" — Seyfert hosts are spirals with clear structure (e.g., NGC 1566, an Sc spiral).\n• "very small elliptical galaxies" — wrong host type; small ellipticals like M32 are not Seyferts.\n• "the largest galaxies in the universe" — the giants are ellipticals at the centers of rich clusters (cD galaxies), not Seyferts.',
      takeaway:
        'Classify active galaxies by host + nucleus: Seyfert = spiral with a bright starlike nucleus; radio galaxy and BL Lac = ellipticals. A Seyfert is a “mini-quasar in a spiral.”'
    },
    {
      source: 'Quiz 14 #18',
      type: 'mcq',
      q: 'Where would you look for a supermassive black hole?',
      choices: [
        'in the center of a galaxy',
        'at the center of the universe',
        'orbiting a normal star in the Milky Way Galaxy',
        'at the center of a supernova remnant'
      ],
      correct: 0,
      difficulty: 'E',
      explanation:
        'Supermassive black holes (millions to billions of M⊙) sit at the centers of galaxies, where they are detected from the very fast orbits of nearby stars and gas: Sgr A* in the Milky Way (~4 million M⊙), M87 (~3 billion M⊙), the Sombrero (~1 billion M⊙). When fed by an accretion disk they power AGNs.\n• "center of the universe" — the expanding universe has no center (Ch 19).\n• "orbiting a normal star" — black holes in binary systems are stellar-mass (a few to tens of M⊙), not supermassive.\n• "center of a supernova remnant" — a collapsing massive star leaves a neutron star or a stellar-mass black hole, far too small to be supermassive.',
      takeaway:
        'Stellar-mass black holes come from dead stars (supernova remnants, X-ray binaries); SUPERmassive black holes live in galaxy centers. Match the size of the black hole to the size of its home.'
    },
    {
      source: 'Quiz 14 #19',
      type: 'mcq',
      q: 'In a Hubble Space Telescope search for evidence of supermassive black holes in about 30 nearby galaxies, evidence was found that',
      choices: [
        'only one galaxy, the Milky Way Galaxy, contains a supermassive black hole.',
        'no galaxies in the vicinity of Earth contain a supermassive black hole at their centers.',
        'almost all galaxies contain supermassive black holes.',
        'only spiral galaxies contain supermassive black holes.'
      ],
      correct: 2,
      difficulty: 'E',
      explanation:
        'Hubble measured how fast stars and gas move near the centers of ~30 nearby galaxies and found that nearly every one hides a huge, compact, dark mass: a supermassive black hole. That is why astronomers now think the difference between active and normal galaxies is the fuel supply, not whether the black hole exists.\n• "only the Milky Way" — the Milky Way is typical, not special; M87, M32, the Sombrero and others have them too.\n• "no galaxies in the vicinity of Earth" — the opposite of what was found.\n• "only spiral galaxies" — giant ellipticals such as M87 host some of the biggest (≈ 3 billion M⊙).',
      takeaway:
        'Supermassive black holes are the rule, not the exception: almost every galaxy (spiral or elliptical) has one. Answers that make the Milky Way unique or limit them to one galaxy type are wrong.'
    },
    // ===================== New questions (block order) =====================
    // --- Radio astronomy & the discovery of quasars
    {
      source: 'New · Radio astronomy & the discovery of quasars',
      type: 'mcq',
      q: 'Why did astronomers at first mistake the radio source 3C 48 for a peculiar nearby star?',
      choices: [
        'Its spectrum was a perfect blackbody curve, just like the Sun’s.',
        'In visible-light images it looked like a single point of light, with no galaxy visible around it.',
        'It showed a large blueshift, as some nearby stars do.',
        'It moved across the sky over a few months, like a nearby star.'
      ],
      correct: 1,
      difficulty: 'E',
      explanation:
        'Quasars are so far away that the galaxy around the blazing nucleus is too faint and too small to see in ordinary images, so 3C 48 looked like a star: a point of light. Only its spectrum (lines no one could identify at first, later recognized as huge redshifts putting it ~4 billion ly away) gave it away.\n• "perfect blackbody" — quasar spectra are NOT blackbody-like; they have strong emission lines.\n• "large blueshift" — quasars have redshifts, never large blueshifts.\n• "moved across the sky" — at billions of light-years, a quasar shows no measurable motion across the sky.',
      takeaway:
        '“Quasi-stellar” describes appearance only: a point of light. Whenever an object looks like a star but has a huge redshift, it is a distant quasar, not a star.'
    },
    {
      source: 'New · Radio astronomy & the discovery of quasars',
      type: 'mcq',
      q: 'The word “quasar” is a contraction of',
      choices: [
        'quasi-stellar radio source.',
        'quantum star radiation.',
        'quickly-accelerating star.',
        'quiet spiral galaxy remnant.'
      ],
      correct: 0,
      difficulty: 'E',
      explanation:
        'The first quasars were found as radio sources whose visible counterparts looked like stars, so they were called quasi-stellar (“star-like”) radio sources. Similar starlike, high-redshift objects that are radio-quiet are called quasi-stellar objects (QSOs).\n• "quantum star radiation" — invented; quasars are not stars and the name has nothing to do with quantum physics.\n• "quickly-accelerating star" — quasars are not stars and the name doesn’t describe motion.\n• "quiet spiral galaxy remnant" — quasars are among the least quiet objects in the universe.',
      takeaway:
        'Decode names to recall definitions: quasar = quasi-stellar radio source (looks like a star, is a radio source); QSO = quasi-stellar object (same look, little radio).'
    },
    {
      source: 'New · Radio astronomy & the discovery of quasars',
      type: 'mcq',
      q: 'In 1963 the puzzling emission lines in the spectrum of 3C 273 were finally identified. What were they?',
      choices: [
        'Lines of a new element found only in quasars',
        'Absorption lines produced by Earth’s atmosphere',
        'Hydrogen lines shifted to shorter wavelengths because 3C 273 is approaching us',
        'Ordinary hydrogen lines shifted about 16% to longer wavelengths'
      ],
      correct: 3,
      difficulty: 'M',
      explanation:
        'The four bright lines were the familiar hydrogen lines, but redshifted by nearly 16%: every line moved to longer wavelengths by the same fraction. By the Hubble law that redshift puts 3C 273 nearly 2 billion ly away, which means it must be extraordinarily luminous.\n• "a new element" — the lines were ordinary hydrogen; the shift just made them unrecognizable at first.\n• "Earth’s atmosphere" — the lines are bright emission lines from the object, and they move with redshift; atmospheric lines would not.\n• "shorter wavelengths… approaching" — that would be a blueshift; quasars are redshifted.',
      takeaway:
        'A redshift moves ALL of an object’s spectral lines to longer wavelengths by the same fraction, so a familiar pattern (like hydrogen’s) can look alien. Big redshift → big distance via the Hubble law.'
    },
    {
      source: 'New · Radio astronomy & the discovery of quasars',
      type: 'mcq',
      q: 'The redshift of Cygnus A corresponds to a recession speed of 5.7% of the speed of light. How do astronomers turn that speed into its distance of about 750 million ly?',
      choices: [
        'By measuring its parallax',
        'By comparing it with Cepheid variable stars in its radio lobes',
        'By using the Hubble law, v = H₀d',
        'By timing how long its radio waves take to reach Earth'
      ],
      correct: 2,
      difficulty: 'M',
      explanation:
        'For galaxies far beyond our neighborhood, recession speed is proportional to distance (the Hubble law, v = H₀d, Ch 17). Measure v from the redshift, divide by H₀, and you have the distance. This is how all quasar and active-galaxy distances in this chapter were found.\n• "parallax" — parallax works only for nearby stars (hundreds to thousands of ly), hopeless at 750 million ly.\n• "Cepheid variables in its radio lobes" — radio lobes are clouds of gas, not stars, and Cepheids can’t be seen that far.\n• "timing the radio waves" — we only receive the signal; we never know when it left, so there is no travel time to measure.',
      takeaway:
        'For very distant galaxies and quasars, redshift → speed → distance through the Hubble law. Parallax and Cepheids are for much nearer objects.'
    },
    // --- Lookback
    {
      source: 'New · Extreme redshifts, the Lyman-alpha forest & the history of quasars',
      type: 'mcq',
      q: 'Why are there no quasars near the Milky Way, only billions of light-years away?',
      choices: [
        'The Milky Way’s gravity destroys any quasar that comes close.',
        'Nearby quasars are hidden behind the dust of our own Galaxy.',
        'Quasars move away from us so fast that all of them have already left our neighborhood.',
        'Quasars were common when the universe was young; distant ones are seen as they were long ago, and most have since faded.'
      ],
      correct: 3,
      difficulty: 'M',
      explanation:
        'Light takes time to travel, so looking far away means looking back in time. Quasars were most common about 2 billion years after the Big Bang, when galaxies were gas-rich and feeding their central black holes. Since then the fuel has run low and the engines have quieted, so the present-day (nearby) universe has essentially no quasars.\n• "Milky Way’s gravity destroys them" — our Galaxy has no such reach; quasars are in other galaxies billions of ly away.\n• "hidden behind dust" — dust only blocks views along the Milky Way’s plane, yet quasars are absent nearby in every direction.\n• "already left our neighborhood" — expansion carries everything apart, but it doesn’t sort quasars out of our region; the issue is when quasars existed, not where they went.',
      takeaway:
        'Far away = long ago. When a type of object is found only at great distances, the explanation is almost always that it was common in the early universe and has since faded or evolved.'
    },
    {
      source: 'New · Extreme redshifts, the Lyman-alpha forest & the history of quasars',
      type: 'mcq',
      q: 'The many absorption lines of the “Lyman-alpha forest” in a distant quasar’s spectrum are produced by',
      choices: [
        'clouds of intergalactic hydrogen at different distances between us and the quasar.',
        'hydrogen in Earth’s upper atmosphere.',
        'the quasar’s own accretion disk absorbing its jet.',
        'many separate quasars lined up behind one another.'
      ],
      correct: 0,
      difficulty: 'M',
      explanation:
        'Each line in the forest is a separate hydrogen cloud along our line of sight. Every cloud is closer than the quasar, so it has a smaller redshift and absorbs the quasar’s light at its own (less redshifted) Lyman-alpha wavelength. That is why the lines pile up on the short-wavelength side of the quasar’s Lα emission line.\n• "Earth’s upper atmosphere" — atmospheric absorption would not be spread out in redshift, and Lyman-alpha is far-UV light our atmosphere blocks entirely.\n• "its own accretion disk absorbing its jet" — that would give one set of lines at the quasar’s redshift, not a forest at many smaller redshifts.\n• "many quasars lined up" — the lines are absorption features from gas clouds, not emission from more quasars.',
      takeaway:
        'Absorption lines at redshifts SMALLER than a quasar’s come from material between us and the quasar. Quasars work as distant flashlights for studying intergalactic gas.'
    },
    {
      source: 'New · Extreme redshifts, the Lyman-alpha forest & the history of quasars',
      type: 'mcq',
      q: 'Quasar A has a much larger redshift than quasar B. Compared with B, quasar A is',
      choices: [
        'closer to us and seen as it is today.',
        'farther away and seen as it was further back in time.',
        'farther away but seen as it is today.',
        'the same distance away but moving toward us faster.'
      ],
      correct: 1,
      difficulty: 'E',
      explanation:
        'Larger redshift → faster recession → greater distance (Hubble law). Greater distance means the light has been traveling longer, so we see quasar A as it was at an earlier time in cosmic history.\n• "closer… seen as it is today" — larger redshift means farther, and no distant object is seen “as it is today.”\n• "farther but seen as it is today" — half right; distance and look-back time always go together.\n• "moving toward us faster" — moving toward us would cause a blueshift, not a redshift.',
      takeaway:
        'Redshift, distance and look-back time rise together: more redshift = farther = older light = younger universe.'
    },
    {
      source: 'New · Extreme redshifts, the Lyman-alpha forest & the history of quasars',
      type: 'mcq',
      q: 'According to the history of quasar formation (Fig 18-6), when was the number of quasars per volume of space greatest?',
      choices: [
        'Within the first million years after the Big Bang',
        'Right now, in the present-day universe',
        'About 2 billion years after the Big Bang',
        'About 10 billion years after the Big Bang'
      ],
      correct: 2,
      difficulty: 'E',
      explanation:
        'Counting quasars at different redshifts shows their numbers rose during the first ~2 billion years after the Big Bang, peaked, and then fell to nearly zero by about 6–7 billion years. Young galaxies had plenty of gas to feed their central black holes; that supply dwindled.\n• "first million years" — galaxies and their black holes had not formed yet; the first stars appeared only a few hundred million years after the Big Bang.\n• "right now" — today there are essentially no quasars nearby.\n• "10 billion years" — by then quasar numbers had already dropped to almost zero.',
      takeaway:
        'Quasars are a young-universe phenomenon: they peaked roughly 2 billion years after the Big Bang. Fuel supply, not black-hole existence, controls when galaxies are active.'
    },
    // --- Power & size
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'A typical quasar emits about as much energy as ____ ordinary galaxies, from a region roughly the size of ____.',
      choices: [
        '100; our solar system',
        '100; the Milky Way Galaxy',
        '1; a globular cluster',
        '1 million; the Local Group'
      ],
      correct: 0,
      difficulty: 'M',
      explanation:
        'To be visible from billions of light-years away, a quasar must outshine roughly 100 normal galaxies. Yet its brightness varies over days to weeks, and since a source can’t vary faster than light crosses it, the emitting region can be no larger than about our solar system. Enormous power + tiny size = a supermassive black hole engine.\n• "100; the Milky Way Galaxy" — right power, wrong size; a galaxy-sized source could not flicker in days (light takes 100,000 years to cross the Milky Way).\n• "1; a globular cluster" — far too little power; quasars sit at 10³⁸–10⁴² W versus 10³⁷ W for the whole Milky Way.\n• "1 million; the Local Group" — both numbers are wildly too large.',
      takeaway:
        'Memorize the quasar paradox: ~100 galaxies’ worth of power from a solar-system-sized region. The small size comes from rapid variability; the power from huge distance plus apparent brightness.'
    },
    {
      source: 'New · How bright, how small: luminosity & rapid variability',
      type: 'mcq',
      q: 'A quasar’s brightness doubles in about one day. What can astronomers conclude?',
      choices: [
        'The quasar is moving toward us at nearly the speed of light.',
        'The quasar must be about as large as a galaxy.',
        'The light-emitting region can be no more than about one light-day across.',
        'The quasar must be nearby, within our Local Group.'
      ],
      correct: 2,
      difficulty: 'M',
      explanation:
        'An object cannot change its brightness coherently faster than light can travel across it: light from its far side would arrive later than light from its near side and smear out any quick change. A one-day change therefore limits the source to about one light-day (~173 au), only a few times the size of the solar system.\n• "moving toward us" — variability says nothing about approach; quasars are redshifted, i.e., receding.\n• "as large as a galaxy" — a galaxy-sized source would need ~100,000 years to vary coherently.\n• "must be nearby" — variability limits size, not distance; quasars are billions of ly away.',
      takeaway:
        'Maximum size ≈ speed of light × variability time. Fast flickering always means a compact source, which is the key clue that points to a black hole engine.'
    },
    {
      source: 'New · How bright, how small: luminosity & rapid variability',
      type: 'mcq',
      q: 'Using Table 18-1, which list runs from LEAST to MOST luminous?',
      choices: [
        'Quasars, Milky Way Galaxy, Sun',
        'Sun, quasars, Milky Way Galaxy',
        'Milky Way Galaxy, Sun, quasars',
        'Sun, Milky Way Galaxy, quasars'
      ],
      correct: 3,
      difficulty: 'E',
      explanation:
        'Table 18-1: Sun ≈ 4 × 10²⁶ W, Milky Way ≈ 10³⁷ W, quasars 10³⁸–10⁴² W. Each step up in the exponent is a factor of 10, so the Milky Way is about 25 billion Suns and a bright quasar can equal up to 100,000 Milky Ways.\n• "Quasars, Milky Way, Sun" — exactly reversed.\n• "Sun, quasars, Milky Way" — puts quasars below a whole galaxy; quasars outshine ~100 galaxies.\n• "Milky Way, Sun, quasars" — a galaxy of hundreds of billions of stars can’t be dimmer than one star.',
      takeaway:
        'Compare powers by their exponents: 10²⁶ (a star) ≪ 10³⁷ (a galaxy) ≤ 10³⁸–10⁴² (quasars). Seyferts and radio galaxies (10³⁶–10³⁸) overlap with a whole galaxy’s output.'
    },
    // --- AGN & Seyferts
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'Which description best fits a Seyfert galaxy?',
      choices: [
        'A giant elliptical galaxy with two radio lobes',
        'A spiral galaxy with an unusually bright, starlike nucleus and strong emission lines',
        'An irregular galaxy forming stars at a furious rate',
        'An isolated quasar with no host galaxy'
      ],
      correct: 1,
      difficulty: 'E',
      explanation:
        'Seyfert galaxies are active SPIRAL galaxies: the arms and disk look normal, but the nucleus is a blazing, starlike point whose spectrum shows strong emission lines from highly ionized atoms. They are weaker cousins of quasars (10³⁶–10³⁸ W), close enough that we see the host spiral.\n• "giant elliptical with two radio lobes" — that describes a radio galaxy / double-radio source.\n• "irregular galaxy forming stars" — a starburst is powered by young stars, not an active nucleus, and Seyfert hosts are spirals.\n• "isolated quasar with no host" — quasars do have host galaxies (just hard to see), and a Seyfert’s host is clearly visible.',
      takeaway:
        'Host-galaxy shortcut: Seyfert = spiral; radio galaxy and BL Lac = elliptical. The “starlike nucleus” is the AGN signature shared by the whole family.'
    },
    {
      source: 'New · Active galaxies, AGNs & Seyfert galaxies',
      type: 'mcq',
      q: 'Which of the following is NOT a typical property of active galaxies?',
      choices: [
        'An unusually bright, starlike nucleus',
        'Strong emission lines in the spectrum',
        'A spectrum that looks like a star’s blackbody spectrum',
        'Jets of particles and beams of radiation from the core'
      ],
      correct: 2,
      difficulty: 'M',
      explanation:
        'The slides list the AGN traits: bright starlike nuclei, spectra that do NOT look like a star’s blackbody spectrum, strong emission lines, variability, jets, and usually higher luminosity than normal galaxies. A blackbody-like spectrum is what you get from starlight, the light of an ordinary galaxy, so it is the odd one out.\n• "bright, starlike nucleus" — a defining AGN trait.\n• "strong emission lines" — a defining AGN trait (hot, energized gas near the center).\n• "jets of particles and beams" — seen in 3C 273, M87, Centaurus A and many others.',
      takeaway:
        'Active galaxies are defined by NON-stellar light: a compact bright core, emission lines, variability and jets. If a property just describes ordinary starlight, it is not an AGN signature.'
    },
    {
      source: 'New · Active galaxies, AGNs & Seyfert galaxies',
      type: 'mcq',
      q: 'The term AGN refers to',
      choices: [
        'any galaxy that is moving away from the Milky Way.',
        'the compact powerhouse at the center of an active galaxy.',
        'a galaxy that has stopped forming stars.',
        'a cluster of galaxies with an active center.'
      ],
      correct: 1,
      difficulty: 'E',
      explanation:
        'AGN stands for active galactic nucleus: the small, extremely luminous central region of an active galaxy, powered by a supermassive black hole fed through an accretion disk. Quasars, Seyferts, radio galaxies, double-radio sources and BL Lac objects all contain one.\n• "moving away from the Milky Way" — almost all galaxies recede (Hubble law); that has nothing to do with activity.\n• "stopped forming stars" — describes many elliptical galaxies, not AGNs; activity comes from the nucleus, not from star formation.\n• "a cluster of galaxies" — an AGN is the nucleus of a single galaxy.',
      takeaway:
        'AGN = active galactic NUCLEUS: the engine, not the whole galaxy. A galaxy that contains an AGN is an active galaxy.'
    },
    // --- Radio galaxies
    {
      source: 'New · Radio galaxies, double-radio sources & head-tail sources',
      type: 'mcq',
      q: 'A radio galaxy is best described as',
      choices: [
        'a spiral galaxy whose arms glow in 21-cm radio emission.',
        'any galaxy detected by a radio telescope.',
        'a dwarf galaxy that emits radio waves from its star-forming regions.',
        'an active elliptical galaxy with a bright nucleus and two radio-bright jets streaming in opposite directions.'
      ],
      correct: 3,
      difficulty: 'E',
      explanation:
        'In Comins’ terms, a radio galaxy is an active ELLIPTICAL galaxy whose nucleus shoots out a pair of jets in opposite directions that shine brightly in radio waves; when the jets end in big lobes, it is also a double-radio source (Cygnus A, NGC 4261). Centaurus A is a nearby example.\n• "spiral whose arms glow in 21-cm" — 21-cm emission comes from neutral hydrogen in normal spirals (including ours); that isn’t AGN activity.\n• "any galaxy detected by a radio telescope" — most galaxies emit some radio; a radio galaxy is defined by its active nucleus and jets.\n• "dwarf galaxy… star-forming regions" — star formation isn’t the source of a radio galaxy’s power.',
      takeaway:
        'Radio galaxy = active elliptical + twin radio jets. Twin jets in opposite directions are the fingerprint of a spinning accretion disk around a supermassive black hole.'
    },
    {
      source: 'New · Radio galaxies, double-radio sources & head-tail sources',
      type: 'mcq',
      q: 'Why are the two jets of the head-tail source NGC 1265 bent back into a single swept-back tail?',
      choices: [
        'The galaxy is moving at high speed through intergalactic gas, which pushes the jets behind it.',
        'The galaxy’s rotation winds the jets into a spiral.',
        'Gravity from a nearby quasar pulls the jets sideways.',
        'One jet is moving toward us and the other away, so they appear to overlap.'
      ],
      correct: 0,
      difficulty: 'M',
      explanation:
        'NGC 1265 is an active elliptical racing through the hot gas of its galaxy cluster. Like smoke from a moving train, the jets are pushed back by the gas the galaxy plows through, giving a bright “head” and a windswept “tail.” 3C 75 shows the same effect for two merging galaxies.\n• "rotation winds the jets" — rotation would twist jets, not sweep both back in one direction.\n• "gravity from a nearby quasar" — no quasar is involved, and gravity wouldn’t neatly sweep both jets the same way.\n• "one toward us, one away" — orientation changes brightness, but it can’t bend two jets into a single tail.',
      takeaway:
        'Jets travel straight unless something pushes on them. Swept-back (head-tail) jets mean the galaxy is moving fast through surrounding gas, like hair in the wind.'
    },
    {
      source: 'New · Radio galaxies, double-radio sources & head-tail sources',
      type: 'mcq',
      q: 'In the radio galaxy Centaurus A (NGC 5128), the radio-emitting matter and the X-ray jet emerge from the nucleus in which direction?',
      choices: [
        'Along the dark dust lane',
        'In random directions all around the galaxy',
        'Perpendicular to the dust lane',
        'Only toward Earth'
      ],
      correct: 2,
      difficulty: 'M',
      explanation:
        'The radio lobes and the X-ray jet in Centaurus A point perpendicular to its dust lane, while the 21-cm hydrogen emission lies along the lane. This matches the AGN engine: gas settles into a disk around the black hole, and jets are shot out along the disk’s spin axis, perpendicular to it.\n• "along the dust lane" — that is where the cool 21-cm hydrogen is, not the jet.\n• "random directions" — jets are tightly focused into two opposite beams.\n• "only toward Earth" — Cen A’s jets are seen roughly side-on; a jet aimed at Earth would make it look like a blazar.',
      takeaway:
        'Jets always come out perpendicular to the disk of gas around the central engine. If you can see the disk or dust lane, the jets are at right angles to it.'
    },
    // --- BL Lac
    {
      source: 'New · BL Lacertae objects & blazars',
      type: 'mcq',
      q: 'BL Lac objects appear to be',
      choices: [
        'spiral galaxies with bright nuclei and lots of gas and dust.',
        'nearby variable stars in the constellation Lacerta.',
        'clouds of hydrogen between us and distant quasars.',
        'giant elliptical galaxies with bright, quasarlike nuclei and relatively little gas and dust.'
      ],
      correct: 3,
      difficulty: 'M',
      explanation:
        'The fuzz around BL Lacertae has a redshift that places it ~900 million ly away, revealing a giant elliptical host. BL Lac objects are giant ellipticals with bright, quasarlike, rapidly varying nuclei, and they contain much less gas and dust than Seyfert galaxies.\n• "spiral galaxies… lots of gas and dust" — that describes Seyferts, the spiral counterpart.\n• "nearby variable stars" — BL Lacertae was first catalogued as one, but its redshift proved it is a distant galaxy.\n• "clouds of hydrogen" — those make the Lyman-alpha forest, not BL Lac objects.',
      takeaway:
        'Seyfert : spiral :: BL Lac : giant elliptical. Both have quasarlike nuclei; BL Lacs have little gas and dust and vary rapidly because we look down the jet.'
    },
    {
      source: 'New · BL Lacertae objects & blazars',
      type: 'mcq',
      q: 'BL Lacertae was originally catalogued as a variable star. What showed it is actually a distant galaxy’s nucleus?',
      choices: [
        'The redshift of the faint fuzz around it, which places it about 900 million ly away',
        'Its parallax, which turned out to be very large',
        'Its blueshift, showing that it moves toward us',
        'The discovery of planets orbiting it'
      ],
      correct: 0,
      difficulty: 'M',
      explanation:
        'Deep photographs showed faint fuzz (starlight of the host galaxy) around the bright point. The fuzz’s redshift, through the Hubble law, puts BL Lac at about 900 million ly (280 Mpc), far outside the Milky Way. At that distance the bright core must be enormously luminous: a quasarlike nucleus.\n• "large parallax" — a large parallax would mean it is close, the opposite of what was found.\n• "blueshift" — distant galaxies are redshifted; a blueshift would not reveal great distance.\n• "planets orbiting it" — irrelevant and impossible to detect at that distance.',
      takeaway:
        'Redshift of the surrounding galaxy light is how “stars” such as BL Lac and 3C 48 were unmasked as distant active galaxies. Starlike appearance never proves an object is a star.'
    },
    {
      source: 'New · BL Lacertae objects & blazars',
      type: 'mcq',
      q: 'According to the unified model, why do blazars (BL Lac objects) appear so bright and vary so rapidly?',
      choices: [
        'They are much closer to us than quasars.',
        'We are looking almost straight down one of their jets.',
        'They have no supermassive black hole, only very young stars.',
        'Their jets point perpendicular to our line of sight.'
      ],
      correct: 1,
      difficulty: 'M',
      explanation:
        'When a jet of near-light-speed particles is aimed almost directly at Earth, its radiation is concentrated in our direction and its changes are compressed in time, so the source looks extra bright and flickers quickly. That is the BL Lac / blazar view of an ordinary AGN engine.\n• "much closer than quasars" — BL Lac itself is ~900 million ly away; their brightness comes from geometry, not closeness.\n• "no supermassive black hole" — blazars are powered by the same SMBH engine as other AGNs.\n• "perpendicular to our line of sight" — that side-on view gives a radio galaxy / double-radio source.',
      takeaway:
        'In the unified model, “looking down the jet” explains extreme brightness and rapid variability. Side-on views give radio galaxies; in-between angles give quasars.'
    },
    // --- SMBHs
    {
      source: 'New · Supermassive black holes at the centers of galaxies',
      type: 'mcq',
      q: 'How do astronomers detect a supermassive black hole at the center of a galaxy such as M87 or the Sombrero Galaxy?',
      choices: [
        'They photograph the light coming out of the black hole.',
        'They measure, from Doppler shifts, how fast stars and gas orbit a tiny central region, revealing a huge mass in a small space.',
        'They count the supernovae near the galaxy’s center.',
        'They measure the galaxy’s total redshift.'
      ],
      correct: 1,
      difficulty: 'M',
      explanation:
        'Spectra of the central region show large Doppler shifts, meaning stars and gas whirl around the center very fast. Fast orbits at small radii require an enormous mass (Kepler’s third law in Newton’s form). When that mass is billions of M⊙ in a region too small and dark to be stars, it must be a supermassive black hole.\n• "light coming out of the black hole" — nothing escapes from inside a black hole; we see its effects on its surroundings.\n• "count supernovae" — supernovae make stellar-mass remnants and say nothing about a central mass.\n• "total redshift" — the overall redshift gives the galaxy’s distance and recession, not its central mass.',
      takeaway:
        'Mass is weighed by motion: fast orbits around a small region → huge hidden mass. This is how Sgr A*, M87’s black hole and the Sombrero’s black hole were all found.'
    },
    {
      source: 'New · Supermassive black holes at the centers of galaxies',
      type: 'mcq',
      q: 'According to the slides, the black hole that powers the bright nucleus and jet of M87 has a mass of about',
      choices: [
        '10 solar masses.',
        '4 million solar masses.',
        '3 trillion solar masses.',
        '3 billion solar masses.'
      ],
      correct: 3,
      difficulty: 'E',
      explanation:
        'Fig 18-14 says M87’s extraordinarily bright nucleus and jets come from a black hole of about 3 billion M⊙ that makes gas and stars crowd around it. (Beyond the slides: the Event Horizon Telescope image in 2019 gave about 6.5 billion M⊙, but use the slide value of ~3 billion on this exam.)\n• "10 solar masses" — a stellar-mass black hole left by a dead star.\n• "4 million solar masses" — the Milky Way’s Sgr A*, a much smaller supermassive black hole.\n• "3 trillion solar masses" — more than the total mass of most galaxies’ stars; far too big.',
      takeaway:
        'Black-hole size classes: stellar ~10 M⊙; Milky Way’s center ~4 million M⊙; giant ellipticals like M87 ~billions of M⊙. Supermassive = millions to billions.'
    },
    {
      source: 'New · Supermassive black holes at the centers of galaxies',
      type: 'mcq',
      q: 'The Milky Way has a supermassive black hole at its center, yet it is not an active galaxy. What best explains the difference between active and normal galaxies?',
      choices: [
        'Only active galaxies have supermassive black holes.',
        'Active galaxies are always spirals; normal galaxies are ellipticals.',
        'How much gas is currently falling into the central black hole through an accretion disk.',
        'Active galaxies are closer to Earth than normal galaxies.'
      ],
      correct: 2,
      difficulty: 'H',
      explanation:
        'Since almost all galaxies contain a supermassive black hole, the black hole alone can’t be what makes a galaxy active. What matters is the fuel supply: a black hole that is swallowing lots of gas through a hot accretion disk shines as an AGN; a starved one, like the Milky Way’s Sgr A* today, is quiet.\n• "only active galaxies have SMBHs" — the Hubble survey found them in almost all galaxies.\n• "active galaxies are always spirals" — Seyferts are spirals, but radio galaxies and BL Lacs are ellipticals.\n• "closer to Earth" — the opposite trend: quasars are the most distant of all.',
      takeaway:
        'Active vs. normal is about diet, not equipment: every big galaxy has the black hole; only the ones being fed blaze as AGNs.'
    },
    // --- Engine & jets
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'What is believed to be the energy source of quasars and other active galactic nuclei?',
      choices: [
        'Nuclear fusion in a single supermassive star',
        'A rapid chain of supernova explosions',
        'Collisions between matter and antimatter',
        'Matter heated in an accretion disk as it spirals into a supermassive black hole'
      ],
      correct: 3,
      difficulty: 'E',
      explanation:
        'Gas spiraling inward through an accretion disk around a supermassive black hole is compressed and heated to millions of kelvins, converting gravitational energy into light (roughly 10% or more of the mass-energy, versus 0.7% for fusion). Some of it is fired out in two jets. This one engine explains quasars, Seyferts, radio galaxies, double-radio sources and BL Lacs.\n• "fusion in a supermassive star" — fusion is far too inefficient, and no single star could be that luminous and stable.\n• "chain of supernovae" — supernovae can’t supply steady output for millions of years from a solar-system-sized region.\n• "matter–antimatter collisions" — there is no reservoir of antimatter in galaxies to fuel this.',
      takeaway:
        'Whenever a question asks what powers ANY active galaxy (quasar, Seyfert, radio galaxy, blazar), the answer is a supermassive black hole fed by an accretion disk.'
    },
    {
      source: 'New · The central engine: accretion disks & jets',
      type: 'mcq',
      q: 'Why does gas falling toward a supermassive black hole form a flat, spinning accretion disk instead of falling straight in?',
      choices: [
        'The black hole repels gas that comes too close.',
        'The gas has angular momentum (sideways motion), so it swirls around and flattens into a disk as it spirals inward.',
        'Magnetic fields hold the gas at a fixed distance forever.',
        'Radiation pressure from the black hole pushes the gas into a disk.'
      ],
      correct: 1,
      difficulty: 'M',
      explanation:
        'Gas almost never heads straight at the black hole; it has some sideways motion. Conservation of angular momentum makes it circle faster as it moves inward and flatten into a disk, the same reason the solar nebula became a disk (Ch 6). Friction in the disk slowly drains its energy so it spirals in, heating up and glowing.\n• "black hole repels gas" — gravity only attracts.\n• "magnetic fields hold the gas forever" — magnetic fields help launch and focus jets, but gas does keep spiraling in.\n• "radiation pressure from the black hole" — the black hole itself emits nothing; the radiation comes from the hot disk.',
      takeaway:
        'Angular momentum turns infalling matter into a disk, from protostars (Ch 6, Ch 13) to supermassive black holes. Disks, then jets perpendicular to them, are a universal pattern.'
    },
    {
      source: 'New · The central engine: accretion disks & jets',
      type: 'mcq',
      q: 'Which mechanism helps keep AGN jets narrow and pointed directly away from the disk?',
      choices: [
        'Magnetic fields twisted into spring-shaped tubes by the rotating, ionized accretion disk',
        'The gravity of nearby galaxies pulling on the jets',
        'The cold vacuum of space freezing the jet into a column',
        'Light pressure from the host galaxy’s stars'
      ],
      correct: 0,
      difficulty: 'M',
      explanation:
        'The hot, ionized disk spins around the black hole and drags its magnetic field into spring-shaped spirals above and below the disk. Overheated gas is squirted into these two magnetic tubes, which keep it traveling straight outward. Surrounding high-pressure gas also squeezes the jet (Fig 18-17: water keeps a jet narrow, air lets it spray).\n• "gravity of nearby galaxies" — far too weak and would bend jets, not focus them.\n• "cold vacuum freezing the jet" — the jet is extremely hot plasma; low pressure would let it spread, not focus it.\n• "light pressure from stars" — starlight pushes in all directions and is far too weak.',
      takeaway:
        'Jets are focused by twisted magnetic fields (and outside pressure). Low surrounding pressure → jets spread; high pressure → jets stay narrow.'
    },
    {
      source: 'New · The central engine: accretion disks & jets',
      type: 'mcq',
      q: 'Where does the light we see from a quasar actually come from?',
      choices: [
        'From inside the black hole’s event horizon',
        'From billions of ordinary stars in the host galaxy',
        'From hot gas in the accretion disk and jets just outside the black hole',
        'From the radio lobes only'
      ],
      correct: 2,
      difficulty: 'M',
      explanation:
        'Nothing, not even light, escapes from inside the event horizon. The quasar’s light is emitted by gas that is being heated as it spirals through the accretion disk and by particles in the jets, all outside the horizon. The black hole supplies the gravity that makes the infalling gas so hot.\n• "inside the event horizon" — the definition of a black hole is that light can’t get out.\n• "billions of ordinary stars" — starlight can’t produce ~100 galaxies’ worth of power from a solar-system-sized region.\n• "radio lobes only" — lobes add radio emission in some objects, but the dazzling starlike core is the disk and inner jet.',
      takeaway:
        'Black holes are dark; their surroundings are not. AGN light comes from the accretion disk and jets outside the event horizon.'
    },
    // --- Unified model
    {
      source: 'New · One engine, many faces: the unified model',
      type: 'mcq',
      q: 'In the unified model of active galaxies, what would we see if one of the jets were aimed almost directly at Earth?',
      choices: [
        'A double-radio source',
        'A Seyfert galaxy with a faint nucleus',
        'A BL Lac object (blazar)',
        'A normal elliptical galaxy with no activity'
      ],
      correct: 2,
      difficulty: 'E',
      explanation:
        'Fig 18-19: jet aimed almost straight at us → BL Lac object / blazar; somewhat tilted → quasar; tilted farther → active galaxy; jets nearly perpendicular to our line of sight → double-radio source / radio galaxy.\n• "double-radio source" — that is the side-on (perpendicular) view.\n• "Seyfert with a faint nucleus" — looking down the jet gives the BRIGHTEST possible view, not a faint one.\n• "normal elliptical with no activity" — the engine is fully active; only the viewing angle has changed.',
      takeaway:
        'Unified model order from on-axis to side-on: BL Lac/blazar → quasar → active galaxy → radio galaxy/double-radio source.'
    },
    {
      source: 'New · One engine, many faces: the unified model',
      type: 'mcq',
      q: 'If an AGN’s jets lie nearly perpendicular to our line of sight (we see them from the side), the object is classified as',
      choices: [
        'a blazar.',
        'a radio galaxy or double-radio source.',
        'a quasar.',
        'a fast radio burst.'
      ],
      correct: 1,
      difficulty: 'E',
      explanation:
        'From the side we see both jets stretching out in opposite directions into radio lobes, while the dusty torus hides much of the bright core. That is the classic radio galaxy / double-radio source (Cygnus A, Centaurus A, NGC 4261).\n• "a blazar" — requires looking down the jet.\n• "a quasar" — requires a moderate tilt so the bright core is visible.\n• "a fast radio burst" — a millisecond radio flash, not a type of active galaxy.',
      takeaway:
        'Side-on = two jets and lobes visible, core hidden → radio galaxy / double-radio source. Down the jet = blazar.'
    },
    {
      source: 'New · One engine, many faces: the unified model',
      type: 'mcq',
      q: 'What is the central claim of the unified model of active galaxies?',
      choices: [
        'All active galaxies are at the same distance from Earth.',
        'Quasars, BL Lac objects, Seyfert-type active galaxies and radio galaxies are completely unrelated objects.',
        'Active galaxies are powered by many smaller black holes spread throughout the galaxy.',
        'Many different-looking active galaxies are the same kind of black-hole engine seen from different viewing angles.'
      ],
      correct: 3,
      difficulty: 'M',
      explanation:
        'The unified model says one basic structure (supermassive black hole + accretion disk + dusty torus + two jets) can look like a BL Lac, a quasar, an active galaxy or a double-radio source depending on the angle between our line of sight and the jets. Power and host galaxy also matter, but orientation explains much of the zoo.\n• "same distance" — active galaxies range from 11 million ly (Cen A) to billions of ly (quasars).\n• "completely unrelated" — the opposite of “unified.”\n• "many smaller black holes" — each AGN has ONE central supermassive black hole.',
      takeaway:
        'Unified = one engine, many viewpoints. When two AGN types are compared in a question, think “same engine, different angle (and fuel).”'
    },
    // --- Lensing & FRBs
    {
      source: 'New · Gravitationally lensed quasars & fast radio bursts',
      type: 'mcq',
      q: 'The Einstein cross shows four images of a single quasar arranged around a nearer galaxy. What produces the four images?',
      choices: [
        'Four separate quasars that formed together',
        'Reflection of the quasar’s light off four gas clouds',
        'An optical defect in the Hubble Space Telescope',
        'The gravity of the foreground galaxy bending the quasar’s light along several paths'
      ],
      correct: 3,
      difficulty: 'E',
      explanation:
        'Mass bends light (general relativity). The foreground galaxy, only ~400 million ly away, sits almost exactly in front of a quasar ~8 billion ly away; its gravity bends the quasar’s light around it along several paths, so we see four images (an Einstein cross). Perfect alignment would make a ring (Einstein ring).\n• "four separate quasars" — all four images have identical spectra and redshifts: one quasar.\n• "reflection off gas clouds" — gas clouds absorb light (Lyman-alpha forest); they don’t act as mirrors.\n• "optical defect" — the same pattern is seen by different telescopes; it is real.',
      takeaway:
        'Multiple identical images of one distant object = gravitational lensing by mass in between. It also confirms quasars lie far behind the lensing galaxy.'
    },
    {
      source: 'New · Gravitationally lensed quasars & fast radio bursts',
      type: 'mcq',
      q: 'Fast radio bursts last only milliseconds. Why do astronomers think they come from outside the Milky Way Galaxy?',
      choices: [
        'They have been observed in a variety of directions across the celestial sphere, not concentrated along the Milky Way.',
        'They are always seen coming from the direction of the galactic center.',
        'They are much too faint to come from anywhere nearby.',
        'They come only from the direction of the Andromeda Galaxy.'
      ],
      correct: 0,
      difficulty: 'M',
      explanation:
        'Objects inside our Galaxy are concentrated toward the Milky Way’s disk, so they cluster along its band in the sky. FRBs show up in many directions all over the sky, which is what we expect if they come from other galaxies scattered throughout space. Their millisecond duration also means the sources are tiny (a light-millisecond is only 300 km).\n• "always toward the galactic center" — that would point to a source INSIDE our Galaxy.\n• "too faint to be nearby" — FRBs are actually very intense radio flashes; faintness alone doesn’t prove distance.\n• "only from Andromeda" — they come from many different directions, not one galaxy.',
      takeaway:
        'Sky distribution reveals location: sources spread evenly across the sky are extragalactic; sources concentrated along the Milky Way band are inside our Galaxy.'
    }
  ],
  finalExam: [
    {
      source: 'New · final',
      type: 'mcq',
      q: 'A starlike object has emission lines redshifted by about 30%, and its brightness changes noticeably over a few days. What is the best interpretation?',
      choices: [
        'A nearby variable star moving rapidly away from us',
        'A distant quasar whose energy comes from a compact accretion disk around a supermassive black hole',
        'A supernova explosion inside the Milky Way',
        'A spiral galaxy seen face-on'
      ],
      correct: 1,
      difficulty: 'M',
      explanation:
        'A redshift of ~30% is far too large for a star in our Galaxy; through the Hubble law it means billions of light-years, so the object must be enormously luminous. Variation over days means the source is only light-days across. Huge power from a tiny region at great distance = a quasar powered by a supermassive black hole and its accretion disk.\n• "nearby variable star" — no star in the Milky Way moves at ~30% of light speed; that shift is cosmological.\n• "supernova inside the Milky Way" — a Galactic supernova would show no huge redshift.\n• "spiral seen face-on" — a spiral galaxy looks extended, not starlike, and doesn’t vary over days.',
      takeaway:
        'Starlike + huge redshift + rapid variability = quasar. Combine distance (power) with variability (size) to infer a supermassive-black-hole engine.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'Two active galaxies have identical central engines, but one is classified as a blazar and the other as a double-radio source. The most likely reason is that',
      choices: [
        'the blazar’s black hole is much less massive.',
        'the double-radio source is much closer to Earth.',
        'the blazar is a spiral galaxy and the double-radio source is not active.',
        'we view the blazar almost straight down its jet, but see the double-radio source from the side.'
      ],
      correct: 3,
      difficulty: 'M',
      explanation:
        'The unified model explains different AGN classes as the same engine seen at different angles. Looking down the jet gives a bright, rapidly varying blazar; looking at right angles to the jets shows two jets feeding radio lobes, a double-radio source.\n• "less massive black hole" — the engines are stated to be identical.\n• "closer to Earth" — distance changes brightness, not whether we see a jet head-on or two lobes.\n• "blazar is a spiral, other not active" — BL Lac/blazar hosts are giant ellipticals, and a double-radio source is very much active.',
      takeaway:
        'Same engine, different label → think viewing angle first. Down the jet = blazar; side-on = radio galaxy / double-radio source.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'Which pairing of active-galaxy type and host galaxy is correct?',
      choices: [
        'Seyfert galaxy — spiral; BL Lac object — giant elliptical',
        'Seyfert galaxy — giant elliptical; radio galaxy — spiral',
        'BL Lac object — irregular; Seyfert galaxy — dwarf elliptical',
        'Radio galaxy — spiral; BL Lac object — spiral'
      ],
      correct: 0,
      difficulty: 'E',
      explanation:
        'Seyferts are spiral galaxies with bright, quasarlike nuclei. BL Lac objects are giant ellipticals with quasarlike nuclei and little gas and dust. Radio galaxies are active ellipticals with two radio jets.\n• "Seyfert — giant elliptical; radio galaxy — spiral" — both hosts are swapped.\n• "BL Lac — irregular; Seyfert — dwarf elliptical" — neither host is right.\n• "Radio galaxy — spiral; BL Lac — spiral" — both are ellipticals.',
      takeaway:
        'Spiral host → Seyfert. Elliptical host → radio galaxy, double-radio source or BL Lac. Quasars are usually too far away to see the host at all.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'Astronomers find many quasars at large redshifts but essentially none nearby. What does this tell us about the universe?',
      choices: [
        'The Milky Way is at the center of the universe, and quasars avoid the center.',
        'Quasars are an illusion produced by gravitational lensing.',
        'The universe has changed over time: quasars were common billions of years ago and have since faded.',
        'Nearby quasars are all hidden behind their own dust.'
      ],
      correct: 2,
      difficulty: 'M',
      explanation:
        'Large redshift means large distance and therefore an early time in cosmic history. Finding quasars only far away means they were common when the universe was young (peaking about 2 billion years after the Big Bang) and are rare now. The universe evolves; it does not look the same at all times.\n• "Milky Way at the center" — the expanding universe has no center; every observer sees the same pattern.\n• "an illusion from lensing" — only a few quasars are lensed, and lensing needs a real quasar behind the lens.\n• "hidden behind dust" — dust could not hide them in every direction; the unified model explains orientation, not absence.',
      takeaway:
        'Distance is a time machine: if a kind of object appears only at large distances, it belongs to the early universe, and that is direct evidence that the universe has evolved.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'Which observation would provide the strongest evidence that a nearby galaxy contains a supermassive black hole?',
      choices: [
        'The galaxy has a large redshift.',
        'Stars and gas very close to its center orbit extremely fast around a region too small and too dark to be a star cluster.',
        'The galaxy contains many young blue stars in its spiral arms.',
        'The galaxy has a dark dust lane across its face.'
      ],
      correct: 1,
      difficulty: 'H',
      explanation:
        'A black hole is detected by its gravity. Extremely fast orbits close to the center (measured from Doppler shifts) mean a huge mass inside a tiny radius; if that mass gives off almost no light and is too compact for stars, it must be a supermassive black hole. This is how M87, the Sombrero, M32 and Sgr A* were studied.\n• "large redshift" — tells you distance, not central mass (and the question says the galaxy is nearby).\n• "young blue stars in the arms" — evidence of star formation, unrelated to the central mass.\n• "dark dust lane" — dust lanes are common (Cen A, Sombrero) and don’t by themselves reveal a black hole.',
      takeaway:
        'To find any invisible mass (black hole or dark matter), look at how fast things orbit it. Speed + radius → mass.'
    }
  ]
};
