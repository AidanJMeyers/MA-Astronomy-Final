import React from 'react';
import { Callout, Table, Figure, ExamTip, Mnemonic, AnchorImage } from '../components/Visual.jsx';

// ---------------------------------------------------------------------------
// Local helpers for this chapter
// ---------------------------------------------------------------------------

const AX = '#334155';
const GRID = '#e2e8f0';
const MSC = '#0284c7';
const KEY = '#e11d48';
const OK = '#059669';
const VIO = '#7c3aed';
const AMB = '#d97706';

/**
 * Schematic H-R diagram (log L vs log T, hot on the LEFT).
 * mode: 'regions' (default) | 'birth' (pre-main-sequence tracks) | 'giant' (Sun's later life) | 'strip' (instability strip)
 */
function HRDiagram({ maxWidth = 460, mode = 'regions' }) {
  const W = 480, H = 392, x0 = 72, x1 = 462, y0 = 338, y1 = 44;
  const lt0 = Math.log10(40000), lt1 = Math.log10(2500);
  const X = (T) => x0 + ((lt0 - Math.log10(T)) / (lt0 - lt1)) * (x1 - x0);
  const Y = (L) => y0 - ((Math.log10(L) + 4) / 10) * (y0 - y1);
  const pts = (arr) => arr.map(([T, L]) => `${X(T).toFixed(1)},${Y(L).toFixed(1)}`).join(' ');
  const ms = [[38000, 2e5], [35000, 8e4], [30000, 1e4], [20000, 1e3], [11000, 60], [7000, 5], [5800, 1], [5000, 0.5], [4000, 0.03], [3000, 0.002], [2700, 5e-4]];
  const ang = (Math.atan2(Y(0.03) - Y(1e4), X(4000) - X(30000)) * 180) / Math.PI;
  const tTicks = [[40000, '40,000'], [20000, '20,000'], [10000, '10,000'], [5000, '5000'], [2500, '2500']];
  const lTicks = [[1e-4, '10⁻⁴'], [1e-2, '10⁻²'], [1, '1'], [1e2, '10²'], [1e4, '10⁴'], [1e6, '10⁶']];
  const letters = [['O', 34000], ['B', 20000], ['A', 9000], ['F', 6800], ['G', 5600], ['K', 4400], ['M', 3100]];
  const faint = mode !== 'regions';
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth }} role="img" aria-label="Schematic Hertzsprung-Russell diagram">
      <defs>
        <linearGradient id="hr13-grad" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#93c5fd" />
          <stop offset="45%" stopColor="#f8fafc" />
          <stop offset="65%" stopColor="#fde68a" />
          <stop offset="100%" stopColor="#fca5a5" />
        </linearGradient>
        <marker id="hr13-arrow" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill={KEY} />
        </marker>
        <marker id="hr13-arrow-ok" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill={OK} />
        </marker>
      </defs>
      {/* colour bar + spectral letters */}
      <rect x={x0} y={y1 - 28} width={x1 - x0} height="14" fill="url(#hr13-grad)" rx="3" />
      {letters.map(([s, T]) => <text key={s} x={X(T)} y={y1 - 17} fontSize="11" fontWeight="700" textAnchor="middle" fill={AX}>{s}</text>)}
      {/* grid + axes */}
      {lTicks.map(([L]) => <line key={'gl' + L} x1={x0} x2={x1} y1={Y(L)} y2={Y(L)} stroke={GRID} />)}
      {tTicks.map(([T]) => <line key={'gt' + T} x1={X(T)} x2={X(T)} y1={y0} y2={y1} stroke={GRID} />)}
      <line x1={x0} y1={y0} x2={x1} y2={y0} stroke={AX} strokeWidth="1.5" />
      <line x1={x0} y1={y0} x2={x0} y2={y1} stroke={AX} strokeWidth="1.5" />
      {tTicks.map(([T, s]) => <text key={'tt' + T} x={X(T)} y={y0 + 14} fontSize="10" textAnchor="middle" fill={AX}>{s}</text>)}
      {lTicks.map(([L, s]) => <text key={'tl' + L} x={x0 - 6} y={Y(L) + 4} fontSize="10" textAnchor="end" fill={AX}>{s}</text>)}
      <text x={(x0 + x1) / 2} y={y0 + 32} fontSize="12" textAnchor="middle" fill={AX}>← hotter    surface temperature (K)    cooler →</text>
      <text x={18} y={(y0 + y1) / 2} fontSize="12" textAnchor="middle" fill={AX} transform={`rotate(-90 18 ${(y0 + y1) / 2})`}>luminosity (L⊙) → brighter</text>
      {/* regions */}
      <rect x={X(26000)} y={Y(8e5)} width={X(3200) - X(26000)} height={Y(4e4) - Y(8e5)} rx="14" fill="#ede9fe" opacity={faint ? 0.5 : 0.9} />
      <text x={X(9000)} y={Y(1.6e5)} fontSize="11" fontWeight="700" fill={VIO} textAnchor="middle" opacity={faint ? 0.6 : 1}>SUPERGIANTS</text>
      <ellipse cx={X(4300)} cy={Y(120)} rx="42" ry="26" fill="#fee2e2" opacity={faint ? 0.5 : 0.9} />
      {mode === 'regions' && <text x={X(4300)} y={Y(120) + 4} fontSize="11" fontWeight="700" fill={KEY} textAnchor="middle">GIANTS</text>}
      <ellipse cx={X(14000)} cy={Y(1.2e-3)} rx="46" ry="15" fill="#e0f2fe" opacity={faint ? 0.5 : 0.9} />
      <text x={X(14000)} y={Y(1.2e-3) + 4} fontSize="10" fontWeight="700" fill={MSC} textAnchor="middle" opacity={faint ? 0.6 : 1}>WHITE DWARFS</text>
      {/* main sequence */}
      <polyline points={pts(ms)} fill="none" stroke={MSC} strokeWidth="11" strokeLinecap="round" opacity="0.18" />
      <polyline points={pts(ms)} fill="none" stroke={MSC} strokeWidth="2.5" />
      <text x={X(16000)} y={Y(300) + 26} fontSize="11" fontWeight="700" fill={MSC} transform={`rotate(${ang.toFixed(1)} ${X(16000)} ${Y(300) + 26})`}>MAIN SEQUENCE</text>
      {/* Sun */}
      <circle cx={X(5800)} cy={Y(1)} r="5.5" fill="#facc15" stroke={AMB} strokeWidth="1.5" />
      <text x={X(5800) - 8} y={Y(1) + 14} fontSize="10" fontWeight="600" fill={AMB} textAnchor="end">Sun</text>
      {mode === 'regions' && (
        <g>
          <text x={X(32000)} y={Y(4e3) + 30} fontSize="10" fill={MSC}>hot, bright,</text>
          <text x={X(32000)} y={Y(4e3) + 42} fontSize="10" fill={MSC}>massive (O, B)</text>
          <text x={X(6500)} y={Y(3e-3)} fontSize="10" fill={MSC} textAnchor="middle">cool, dim, low-mass</text>
          <text x={X(6500)} y={Y(3e-3) + 12} fontSize="10" fill={MSC} textAnchor="middle">(red dwarfs, M) ↗</text>
          <text x={X(4300)} y={Y(120) + 40} fontSize="9.5" fill={KEY} textAnchor="middle">cool but huge</text>
          <text x={X(14000)} y={Y(1.2e-3) + 28} fontSize="9.5" fill={MSC} textAnchor="middle">hot but tiny</text>
        </g>
      )}
      {mode === 'birth' && (
        <g>
          <polyline points={pts([[4300, 25], [4200, 6], [4350, 1.6], [4700, 0.8], [5300, 0.75], [5750, 0.97]])} fill="none" stroke={KEY} strokeWidth="2.2" markerEnd="url(#hr13-arrow)" />
          <text x={470} y={Y(25) - 26} fontSize="10" fontWeight="600" fill={KEY} textAnchor="end">1 M⊙: down, then left</text>
          <text x={470} y={Y(25) - 14} fontSize="9.5" fill={KEY} textAnchor="end">(≈ 10⁷ yr)</text>
          <polyline points={pts([[4600, 2e4], [9000, 2.2e4], [18000, 2.4e4], [31000, 2.4e4]])} fill="none" stroke={KEY} strokeWidth="2.2" markerEnd="url(#hr13-arrow)" />
          <text x={X(10000)} y={Y(2.2e4) - 8} fontSize="10" fontWeight="600" fill={KEY} textAnchor="middle">15 M⊙: almost straight left (≈ 10⁴–10⁵ yr)</text>
        </g>
      )}
      {mode === 'giant' && (
        <g>
          <polyline points={pts([[5800, 1], [5000, 2.2], [4700, 3], [4400, 12], [3900, 120], [3400, 2000]])} fill="none" stroke={KEY} strokeWidth="2.2" markerEnd="url(#hr13-arrow)" />
          <text x={X(3400) + 3} y={Y(2000) - 2} fontSize="15" fontWeight="700" fill={KEY}>✱</text>
          <polyline points={pts([[3400, 2000], [4900, 50]])} fill="none" stroke={OK} strokeWidth="1.6" strokeDasharray="4 3" markerEnd="url(#hr13-arrow-ok)" />
          <line x1={X(5300)} x2={X(4800)} y1={Y(45)} y2={Y(45)} stroke={OK} strokeWidth="5" strokeLinecap="round" />
          <polyline points={pts([[4800, 50], [4300, 250], [3700, 1500], [3200, 5000], [2900, 2e4]])} fill="none" stroke={VIO} strokeWidth="2" markerEnd="url(#hr13-arrow)" />
          <polyline points={pts([[2900, 2e4], [30000, 2e4], [16000, 2e-3]])} fill="none" stroke={AX} strokeWidth="1.4" strokeDasharray="5 4" />
          {[[404, 176, '1', KEY], [405, 111, '2', KEY], [356, 188, '3', OK], [452, 100, '4', VIO], [X(10000), Y(2e4) - 9, '5', AX], [186, 290, '6', AX]].map(([cx, cy, n, c]) => (
            <g key={'mk' + n}>
              <circle cx={cx} cy={cy} r="7" fill="white" stroke={c} strokeWidth="1.5" />
              <text x={cx} y={cy + 3.5} fontSize="9.5" fontWeight="700" textAnchor="middle" fill={c}>{n}</text>
            </g>
          ))}
        </g>
      )}
      {mode === 'strip' && (
        <g>
          <polygon points={pts([[7800, 2], [6900, 3e4], [5300, 3e4], [6200, 2]])} fill="#fef3c7" stroke={AMB} strokeWidth="1.5" opacity="0.95" />
          <text x={X(6000)} y={Y(3e4) - 6} fontSize="10" fontWeight="700" fill={AMB} textAnchor="middle">INSTABILITY STRIP</text>
          <text x={X(7400) - 8} y={Y(2e3)} fontSize="10" fontWeight="600" fill={KEY} textAnchor="end">Cepheids →</text>
          <text x={X(7400) - 8} y={Y(2e3) + 12} fontSize="9" fill={KEY} textAnchor="end">(P ≈ 1–100 days)</text>
          <circle cx={X(6900)} cy={Y(50)} r="9" fill="none" stroke={VIO} strokeWidth="2" />
          <text x={X(6200) + 10} y={Y(50) + 4} fontSize="10" fontWeight="600" fill={VIO}>← RR Lyrae</text>
          <text x={X(6200) + 10} y={Y(50) + 16} fontSize="9" fill={VIO}>(low mass; P under 1 day)</text>
        </g>
      )}
    </svg>
  );
}

/** Bar chart: main-sequence lifetime by mass (Table 13-2), log scale. */
function LifetimeBars({ maxWidth = 460 }) {
  const rows = [['25 M⊙ (O)', 3e6, '3 million yr'], ['15 M⊙ (B)', 1.5e7, '15 million yr'], ['3 M⊙ (A)', 5e8, '500 million yr'], ['1.5 M⊙ (F)', 3e9, '3 billion yr'], ['1 M⊙ Sun (G)', 1e10, '10 billion yr'], ['0.75 M⊙ (K)', 1.5e10, '15 billion yr'], ['0.5 M⊙ (M)', 2e11, '200 billion yr']];
  const W = 470, H = 258, xL = 108, xR = 400, top = 24, rowH = 30;
  const X = (t) => xL + ((Math.log10(t) - 6) / (11.5 - 6)) * (xR - xL);
  const cols = ['#60a5fa', '#93c5fd', '#e2e8f0', '#fef9c3', '#fde047', '#fdba74', '#f87171'];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth }} role="img" aria-label="Main-sequence lifetimes by stellar mass">
      {rows.map(([lab, t, s], i) => (
        <g key={lab}>
          <text x={xL - 6} y={top + i * rowH + 15} fontSize="10.5" textAnchor="end" fill={AX}>{lab}</text>
          <rect x={xL} y={top + i * rowH + 4} width={X(t) - xL} height="16" fill={cols[i]} stroke="#94a3b8" />
          <text x={X(t) + 5} y={top + i * rowH + 16} fontSize="10" fill={AX}>{s}</text>
        </g>
      ))}
      <line x1={X(1.38e10)} x2={X(1.38e10)} y1={top - 2} y2={top + rows.length * rowH} stroke={KEY} strokeDasharray="4 3" opacity="0.6" />
      <text x={X(1.38e10) - 3} y={top + rows.length * rowH + 14} fontSize="9.5" fill={KEY} textAnchor="end">age of universe ≈ 13.8 billion yr ↗</text>
      <text x={xL} y={12} fontSize="9.5" fill="#64748b">(log scale — each step right is ×10 longer)</text>
    </svg>
  );
}

export default {
  id: 13,
  label: 'Ch 13',
  longLabel: 'Chapter 13',
  title: 'The Lives of Stars from Birth Through Middle Age',
  subtitle: 'H-R diagram & OBAFGKM primer · interstellar medium & nebulae · star birth (protostars, T Tauri, clusters) · main-sequence lifetimes & brown/red dwarfs · red giants & the helium flash · Cepheids & the instability strip · cluster ages & Populations I/II · close binaries',
  objective:
    'Chapter 13 follows a star from the cold, dusty clouds of the interstellar medium, through collapse into a protostar, onto the main sequence, and out again as a red giant that ignites helium. Along the way it uses the H-R diagram as a map, so this module also teaches the H-R and spectral-class basics from the "Characterizing Stars" chapter. Expect the final to ask how we observe cold gas (infrared/radio), what triggers star formation, what a protostar and brown dwarf are, the 10-million-K and 100-million-K ignition temperatures, why mass controls lifetime, how stars move on the H-R diagram, and how cluster turnoff points, Cepheids and binaries work.',
  blocks: [
    // -----------------------------------------------------------------------
    {
      id: 'hr-toolkit',
      title: 'Toolkit: spectral classes & the H-R diagram',
      subtitle: 'OBAFGKM, reading the axes, the four regions, and why mass rules everything',
      images: [
        {
          src: 'ch13_star_lives/ch13_s087_1.jpg',
          alt: 'H-R diagram of 41,453 stars measured by the Hipparcos satellite: a dense diagonal main sequence, a clump of giants to the upper right, scattered supergiants at the top and a few white dwarfs at the lower left',
          caption: 'Slide 87 — Fig 13-31a: the real H-R diagram from Hipparcos (41,453 stars). Main sequence, giants, supergiants and white dwarfs are the four regions to know.'
        }
      ],
      content: (
        <>
          <p>
            Chapters 13 and 14 describe a star’s life as a path across one graph, the <strong>Hertzsprung–Russell (H-R) diagram</strong>. The "Characterizing Stars" chapter that introduces it is not a separate exam chapter, but every question about protostars moving "down and to the left" or giants moving "up and to the right" assumes you can read it. So here is the minimum toolkit.
          </p>
          <p>
            <strong>Spectral classes.</strong> Astronomers sort stars by the absorption lines in their spectra, and those lines are controlled by surface temperature. The classes, from hottest to coolest, are <strong>O B A F G K M</strong>. Hot O and B stars look blue-white; cool K and M stars look orange-red (Wien’s law from Ch 4: hotter means a shorter peak wavelength). The Sun is a G star (G2) with a surface of about 5800 K.
          </p>
          <Table
            headers={['Class', 'Color', 'Approx. surface temperature', 'Examples / notes']}
            rows={[
              ['O', 'blue', 'over 30,000 K', 'Trapezium stars in Orion; ionize H II regions; live only a few million years'],
              ['B', 'blue-white', '≈ 10,000–30,000 K', 'Rigel, Spica, the Pleiades'],
              ['A', 'white', '≈ 7500–10,000 K', 'Sirius A, Vega'],
              ['F', 'yellow-white', '≈ 6000–7500 K', 'Procyon, Polaris'],
              ['G', 'yellow', '≈ 5200–6000 K', 'the Sun (≈ 5800 K)'],
              ['K', 'orange', '≈ 3700–5200 K', 'Arcturus, Aldebaran (giants)'],
              ['M', 'red', 'under ≈ 3700 K', 'red dwarfs like Proxima Centauri; red supergiant Betelgeuse']
            ]}
          />
          <Mnemonic title="OBAFGKM — hottest to coolest" means="Spectral classes in order of DECREASING surface temperature: O (hottest, blue) → B → A → F → G (Sun) → K → M (coolest, red).">
            <strong>O</strong>h <strong>B</strong>aby, <strong>A</strong> <strong>F</strong>reaky <strong>G</strong>ood <strong>K</strong>inky <strong>M</strong>assage. It starts with the hottest O-face and ends with the coolest "Mmm, I’m spent." The Sun sits at G — the G-spot right in the middle of the list.
          </Mnemonic>
          <p>
            <strong>Reading the diagram.</strong> The vertical axis is <strong>luminosity</strong> (total power output, in units of the Sun’s, L⊙) or absolute magnitude. The horizontal axis is <strong>surface temperature</strong> or spectral class — and it runs backwards: hot on the left, cool on the right. Both axes are logarithmic, so each grid step is a factor of 10 or 100.
          </p>
          <Figure caption="Schematic H-R diagram. Hot stars are on the LEFT. Up = more luminous. About 90% of stars sit on the main sequence; the giants, supergiants and white dwarfs are later stages of life.">
            <HRDiagram />
          </Figure>
          <Callout kind="warn" title="Classic confusions on H-R questions">
            (1) Temperature increases to the LEFT, so "moving left" means getting hotter. (2) If the vertical axis is absolute magnitude (as in Fig 13-31a), smaller and negative numbers are brighter: −5 is far brighter than +10. (3) A star’s position on the H-R diagram is NOT its location in the sky — it is a plot of two physical properties.
          </Callout>
          <p>
            <strong>The four regions.</strong> The <strong>main sequence</strong> runs diagonally from hot, luminous, massive O stars at the upper left to cool, dim, low-mass M stars (red dwarfs) at the lower right; stars sit there while fusing hydrogen in their cores. <strong>Giants</strong> (upper right) are cool yet very luminous, and <strong>supergiants</strong> (across the top) are even brighter. <strong>White dwarfs</strong> (lower left) are hot yet dim. The reason is the Stefan–Boltzmann law from Ch 4: luminosity depends on surface area times T⁴ (L = 4πR²σT⁴). A cool star can only be very luminous if it is enormous (a giant), and a hot star can only be dim if it is tiny (a white dwarf, about Earth-sized).
          </p>
          <p>
            <strong>Why mass rules.</strong> On the main sequence there is a <strong>mass–luminosity relation</strong>: more massive stars are much more luminous (roughly L ∝ M³ to M⁴) and hotter. Mass sets the core temperature and pressure, so it decides where a star lands on the main sequence, how fast it burns its fuel, how long it lives, what it can fuse, and how it dies. Composition and rotation matter only a little. The rest of this chapter (and all of Ch 14) is really the story of what different masses do.
          </p>
          <ExamTip>
            Quiz 12 #20 asked for "the most important property of a star that governs its evolution and lifetime" — mass. Quiz 12 #12 and many Ch 14 questions describe motion on the H-R diagram ("down and to the left," "up and to the right"), so practice translating: up = brighter, down = dimmer, left = hotter surface, right = cooler surface. Expect a question asking for the order OBAFGKM or where white dwarfs/giants sit.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'ism',
      title: 'The interstellar medium: the raw material between the stars',
      subtitle: 'What it is made of, how we see it (infrared & radio), reddening vs extinction',
      images: [
        {
          src: 'ch13_star_lives/ch13_s005_1.jpg',
          alt: 'Visible-light photo of the constellation Orion; the middle star of the sword is the fuzzy Orion Nebula, and little gas or dust is visible elsewhere',
          caption: 'Slide 5 — Fig 13-2a: Orion in visible light. Only the Orion Nebula (the fuzzy middle "star" of the sword) and a little gas near Alnitak show up.'
        },
        {
          src: 'ch13_star_lives/ch13_s007_1.jpg',
          alt: 'False-color infrared image of the same region of Orion from the IRAS satellite, showing glowing gas and dust spread across most of the field',
          caption: 'Slide 7 — Fig 13-2b: the same patch of sky in infrared (IRAS). Cold gas and dust fill far more of the sky than visible light reveals.'
        }
      ],
      content: (
        <>
          <p>
            Everything ages — stone columns erode, and stars age too. The chapter opens with the material stars are born from. All the matter between the stars is called the <strong>interstellar medium (ISM)</strong>. It contains <strong>at least 10% of the observed mass of our Galaxy</strong>. Spectra show it is made of gas (isolated atoms and molecules) plus tiny solid <strong>dust grains</strong> — specks of silicates, carbon and ice, far smaller than household dust. More than <strong>190 different kinds of molecules</strong> have been found in interstellar space, from H₂ and CO to water, ammonia and alcohol.
          </p>
          <Table
            headers={['Component (Table 13-1)', 'By number of particles', 'By mass']}
            rows={[
              ['Hydrogen (atoms and molecules)', '90%', '74%'],
              ['Helium', '9%', '25%'],
              ['"Metals" (every element heavier than He)', '1%', '1%']
            ]}
          />
          <p>
            Hydrogen and helium dominate because they were made in the Big Bang; heavier elements were added later by stars (Ch 14). Helium atoms are four times heavier than hydrogen atoms, which is why helium is only 9% of the particles but 25% of the mass. Astronomers call everything heavier than helium a "metal," even carbon and oxygen.
          </p>
          <AnchorImage src="ch13_star_lives/ch13_s013_1.jpg" alt="An overcooked, charred piece of beef" caption="Slide 13 — Fig 13-3: the black crust on burnt meat contains polycyclic aromatic hydrocarbons (PAHs) — the same carbon-hydrogen molecules found in interstellar clouds." />
          <p>
            <strong>How we see it.</strong> Most interstellar matter is <em>cold</em> — tens of kelvins or less — so it emits essentially no visible light. By Wien’s law, cold objects glow at long wavelengths: dust glows in the <strong>infrared</strong>, and molecules announce themselves with <strong>radio</strong> spectral lines produced when they change how fast they spin. Infrared and radio also pass through dust that blocks visible light. Compare the two Orion images: in visible light you see stars and one small nebula; in infrared, the whole region is wrapped in gas and dust.
          </p>
          <p>
            <strong>What dust does to starlight.</strong> Dust grains are about the size of a wavelength of blue light, so they scatter short (blue) wavelengths much more than long (red) wavelengths. Two effects follow:
          </p>
          <Table
            headers={['Effect', 'What happens', 'Result']}
            rows={[
              [<strong key="r">Interstellar reddening</strong>, 'Dust scatters blue light out of the beam more than red light', 'Stars and nebulae seen through dust look REDDER than they really are; more dust → redder'],
              [<strong key="e">Interstellar extinction</strong>, 'Dust blocks (absorbs and scatters) light of all colors', 'Objects look DIMMER; a thick enough cloud blocks the light completely (a dark nebula)']
            ]}
          />
          <AnchorImage src="ch13_star_lives/ch13_s021_1.jpg" alt="Diagram: white starlight passing through a dust cloud; blue light is scattered sideways while redder light passes through to the observer" caption="Slide 21 — Fig 13-6a: dust scatters blue light out of the line of sight, so what gets through looks redder." />
          <AnchorImage src="ch13_star_lives/ch13_s022_1.jpg" alt="Two reddish nebulae, NGC 3603 and NGC 3576; the more distant one appears a deeper red" caption="Slide 22 — Fig 13-6b: NGC 3603 is farther away, its light crosses more dust, and so it looks ruddier than NGC 3576." />
          <Callout kind="warn" title="Reddening is NOT redshift">
            Interstellar reddening changes the <em>color</em> of starlight because blue photons are scattered away; the spectral lines do not move. A redshift (Doppler effect, Ch 4/17) moves every spectral line to longer wavelength because the source is receding. This is the same physics that makes the daytime sky blue and sunsets red: Earth’s air scatters blue light too.
          </Callout>
          <Mnemonic title="ISM recipe + what dust does" means="ISM ≈ 90% H, 9% He, 1% metals by number (74/25/1 by mass). Dust steals blue first (reddening) and, if thick enough, steals everything (extinction).">
            Interstellar space is one big cosmic fart: 90% hydrogen gas, 9% helium (the squeaky-voice part), 1% chunky bits (metals and dust). And the dust is a blue-light thief — it swipes the blue first so everything looks red and flushed (reddening); pile on enough of it and it swipes everything, lights out (extinction).
          </Mnemonic>
          <ExamTip>
            Quiz 12 #1 (cold interstellar matter → <strong>infrared</strong>), Quiz 12 #2 (molecules are most easily detected in <strong>radio</strong>) and Quiz 12 #7 (the two most abundant elements → <strong>hydrogen and helium</strong>) all come from this block. Variants: "why do distant stars look redder" (dust scatters blue = reddening) and "what fraction of the Galaxy’s mass is interstellar" (at least 10%).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'nebulae',
      title: 'Nebulae: emission, reflection & dark — plus molecular clouds and supernova remnants',
      subtitle: 'Three ways a gas cloud can look, and where stars are actually born',
      images: [
        {
          src: 'ch13_star_lives/ch13_s018_1.jpg',
          alt: 'Region around Alnitak in Orion’s belt: the red emission nebula NGC 2024, the dark Horsehead Nebula silhouetted against the red glow of IC 434, and the bluish reflection nebula NGC 2023; inset infrared Hubble image of the Horsehead',
          caption: 'Slide 18 — Fig 13-5: all three kinds of nebula in one shot — red emission nebulae (NGC 2024, IC 434), the dark Horsehead Nebula, and the blue reflection nebula NGC 2023. ≈ 1600 ly away.'
        },
        {
          src: 'ch13_star_lives/ch13_s014_1.jpg',
          alt: 'The Pleiades star cluster surrounded by wispy blue reflection nebulosity, with an H-R diagram of its stars',
          caption: 'Slides 14–16 — Fig 13-4a,b: the Pleiades (440 ly, ~100 million years old, ~500 stars). The blue glow is a reflection nebula: starlight scattered by dust the stars happen to be passing through.'
        }
      ],
      content: (
        <>
          <p>
            A <strong>nebula</strong> (plural <strong>nebulae</strong>) is a dense region of interstellar gas and dust. Nebulae are usually embedded in much larger bodies of cold gas called <strong>molecular clouds</strong> (so called because their hydrogen is in H₂ molecules). The largest are <strong>giant molecular clouds</strong> — typically on the order of 100 light-years across, with hundreds of thousands to millions of solar masses of gas at only about 10–20 K. Giant molecular clouds are where new stars form: cold gas has little pressure, so gravity can pull it together.
          </p>
          <p>
            How a nebula looks depends on what is happening to its light:
          </p>
          <Table
            headers={['Type', 'What you see', 'Physical cause', 'Example']}
            rows={[
              [<strong key="em">Emission nebula (H II region)</strong>, 'Glows RED (pink) on its own', 'Ultraviolet light from nearby hot O and B stars ionizes hydrogen; when electrons recombine with protons the gas emits light, mainly red H-alpha (656 nm). Exploding stars and collisions between nebulae can also energize gas.', 'Orion Nebula, Eagle Nebula (M16), NGC 2024, Rosette'],
              [<strong key="re">Reflection nebula</strong>, 'Looks BLUE', 'Dust grains scatter starlight toward us; blue is scattered best (same reason the sky is blue)', 'Pleiades haze, NGC 2023, Toby Jug'],
              [<strong key="dk">Dark nebula</strong>, 'A black silhouette', 'Gas and dust dense enough to block the visible light from stars or glowing gas behind it (interstellar extinction)', 'Horsehead Nebula, Barnard 86, Bok globules']
            ]}
          />
          <AnchorImage src="ch13_star_lives/ch13_s017_1.jpg" alt="The dark nebula Barnard 86, a black blot against a dense star field in Sagittarius, with a bluish star cluster NGC 6520 to its left" caption="Slide 17 — Fig 13-4c: dark nebula Barnard 86. We see it only because it blocks the stars behind it." />
          <p>
            Fig 13-5 is a perfect test image. The Horsehead is a dark dust cloud standing in front of the glowing red emission nebula IC 434; NGC 2024 glows red because young massive stars ionize it; NGC 2023 is blue because its dust reflects starlight. Note that the bright star Alnitak (815 ly) is much closer to us than the nebulae (1600 ly) — stars and nebulae that line up in the sky are not necessarily neighbors. The Pleiades show a subtle point too: the cluster’s stars are not shedding the dust around them; they are drifting through a pre-existing dusty cloud and lighting it up.
          </p>
          <Callout kind="tip" title="Color = cause">
            Red glow = the gas is emitting (ionized hydrogen next to hot stars). Blue glow = dust is reflecting someone else’s starlight. Black = dust is blocking light. If a question describes the color, you can name the mechanism.
          </Callout>
          <p>
            <strong>Supernova remnants.</strong> Not every glowing cloud is a birthplace. A <strong>supernova remnant</strong> is the expanding shell of debris from an exploded star. The Cygnus Loop exploded nearly 20,000 years ago; its shell is now about 120 ly across and six Moon-widths wide in our sky. Its gas is millions of kelvins hot, so it shines in X-rays, and Hubble images show emission from oxygen, sulfur and hydrogen. Remnants matter to star formation in two ways: they sweep up and compress nearby cold clouds (a trigger), and they seed the ISM with heavy elements made in the star (Ch 14).
          </p>
          <AnchorImage src="ch13_star_lives/ch13_s023_1.jpg" alt="X-ray image of the Cygnus Loop, a roughly circular shell, and a Hubble close-up of its filaments color-coded for oxygen, sulfur and hydrogen" caption="Slides 23–24 — Fig 13-7: the Cygnus Loop supernova remnant (≈ 20,000 years old, ≈ 120 ly across) in X-rays and in visible light." />
          <Mnemonic title="Three nebula types by color" means="Emission = red (gas glows, ionized by hot stars’ UV); reflection = blue (dust scatters starlight); dark = blocks light (extinction).">
            Red is getting off on its own — an emission nebula is so hot and bothered by nearby O and B stars that it glows red all by itself. Blue is just watching and reflecting — a reflection nebula only bounces someone else’s light. Dark is the cockblock — a dark nebula stands in front and blocks everything behind it.
          </Mnemonic>
          <ExamTip>
            Quiz 12 #3 asked the typical size of a giant molecular cloud (<strong>≈ 100 ly</strong>), and Quiz 12 #6 asked where new stars form (<strong>huge, cool dust and gas clouds</strong>). Expect to identify a nebula type from a description ("blue haze around the Pleiades" = reflection; "red glow around hot young stars" = emission/H II region; "silhouette against a bright background" = dark) and to know that supernova remnants are hot X-ray sources, not stellar nurseries.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'protostars',
      title: 'From cloud to protostar to main-sequence star',
      subtitle: 'Bok globules, protostars, the birth line, pre–main-sequence tracks and the 10-million-K ignition',
      images: [
        {
          src: 'ch13_star_lives/ch13_s060_1.jpg',
          alt: 'Eight-panel illustrated sequence: a cold dark nebula; clumps forming protostellar cores; cores heating and glowing; a protostar with a disk; accretion stopping as it becomes a pre-main-sequence star whose core reaches 10 million K; a T Tauri stage with two jets; ejected mass triggering new stars; and a main-sequence star with a planet-forming disk',
          caption: 'Slides 60–61 — Fig 13-20: the whole star-formation story for stars under ≈ 1.5 M⊙ — dark nebula → protostellar cores → protostar with disk → pre–main-sequence star (core reaches 10⁷ K) → T Tauri jets → main-sequence star, often with planets.'
        },
        {
          src: 'ch13_star_lives/ch13_s032_1.jpg',
          alt: 'H-R diagram of pre-main-sequence evolutionary tracks for 0.5 to 15 solar masses, with the blue birth line, dashed age lines from 10^4 to 10^7 years, and all tracks ending on the main sequence',
          caption: 'Slides 32–33 — Fig 13-13: pre–main-sequence tracks. Massive stars move left fast (≈ 10⁴ yr); the 1 M⊙ track drops down, then turns left, taking ≈ 10⁷ yr. The blue birth line is where a protostar stops accreting.'
        }
      ],
      content: (
        <>
          <p>
            Every star begins as a tug-of-war between <strong>gravity</strong> (pulling a cloud inward) and <strong>gas pressure</strong> (pushing outward). In a cold, dense region the gas atoms move slowly, pressure is low, and gravity can win; a cloud in that state is called <strong>Jeans unstable</strong> and begins to collapse. In practice, collapse usually needs a push that compresses the gas — a supernova shock wave, radiation and winds from hot stars, a collision between clouds (next block).
          </p>
          <p>
            <strong>Bok globules.</strong> Collapse happens in small, dense, dark clumps inside the giant molecular cloud called <strong>Bok globules</strong> — dark nebulae roughly a light-year across. In the Rosette Nebula you can see them silhouetted against the glowing gas, and stars are forming inside them right now.
          </p>
          <AnchorImage src="ch13_star_lives/ch13_s025_1.jpg" alt="The Rosette Nebula: a red glowing ring of gas with a cavity at its center and small dark Bok globules silhouetted against the glow" caption="Slides 25–26 — Fig 13-8: the Rosette Nebula (≈ 3000 ly). Hot young stars have blown out its center; the small dark blobs are Bok globules where new stars are forming." />
          <p>
            <strong>Protostars.</strong> As a clump collapses, the gas falls inward, speeds up, collides and heats. The result is a <strong>protostar</strong>: a contracting ball of gas and dust that glows from the heat of its own contraction (gravitational energy turned into thermal energy) but has <em>no nuclear fusion yet</em>. Protostars are still wrapped in dust, so they are invisible in visible light but shine in the <strong>infrared</strong>. If the original clump was rotating, some infalling material settles into a disk around the protostar — the same kind of disk that formed our planets (Ch 6).
          </p>
          <AnchorImage src="ch13_star_lives/ch13_s027_1.jpg" alt="Left, a small dark nebula L1014 in visible light; right, the same field in infrared showing a glowing protostar at the center" caption="Slides 27–28 — Fig 13-9: Bok globule L1014 looks empty in visible light (a), but the infrared view (b) reveals a protostar inside." />
          <AnchorImage src="ch13_star_lives/ch13_s029_1.jpg" alt="Spitzer infrared image of the nebula RCW 49 with yellow circles marking more than 300 protostars" caption="Slide 29 — Fig 13-10: Spitzer found 300+ protostars (yellow circles) in RCW 49, 13,700 ly away — hidden by dust in visible light." />
          <p>
            <strong>Birth line → pre–main-sequence star.</strong> When the protostar stops pulling in new matter (it crosses the <strong>birth line</strong>, blue in Fig 13-13), it becomes a <strong>pre–main-sequence star</strong>. Its own radiation and outflows start clearing away its cocoon. It keeps slowly contracting and heating. When its core reaches about <strong>10 million K (10⁷ K)</strong>, hydrogen fusion begins. The energy from fusion supplies the pressure that stops the contraction; the star settles into <strong>hydrostatic equilibrium</strong> (pressure balancing gravity) and arrives on the <strong>zero-age main sequence (ZAMS)</strong> at a point set by its mass, in agreement with the mass–luminosity relation.
          </p>
          <AnchorImage src="ch13_star_lives/ch13_s030_1.jpg" alt="Hubble image of the pre-main-sequence star HBC 1 lighting up a small reflection nebula of shed gas and dust" caption="Slide 30 — Fig 13-11: pre–main-sequence star HBC 1 shedding its cocoon; the shed material forms a small reflection nebula." />
          <Figure caption="Pre–main-sequence tracks (schematic, after Fig 13-13). A 1 M⊙ star shrinks and dims (down) at nearly constant temperature, then heats up (left) onto the main sequence. A 15 M⊙ star moves almost horizontally left, and does it a thousand times faster.">
            <HRDiagram mode="birth" />
          </Figure>
          <Table
            headers={['Stage', 'Energy source', 'Where we see it', 'Ends when…']}
            rows={[
              ['Giant molecular cloud / Bok globule', 'none — cold (10–20 K)', 'radio (molecules), infrared (dust); dark in visible', 'gravity beats pressure; collapse starts'],
              ['Protostar', 'gravitational contraction', 'infrared (hidden by dust)', 'it stops accreting (crosses the birth line)'],
              ['Pre–main-sequence star (T Tauri if G/K/M)', 'gravitational contraction', 'infrared + visible as the cocoon clears', 'core reaches ≈ 10⁷ K and H fusion begins'],
              ['Main-sequence star (ZAMS)', 'core hydrogen fusion', 'visible', 'core hydrogen runs out (Block 7)']
            ]}
          />
          <p>
            <strong>Mass sets the pace.</strong> Fig 13-13 shows that the most massive pre–main-sequence stars (O and B) reach the main sequence in only about 10⁴–10⁵ years, while a 1 M⊙ star takes on the order of 10 million years and the least massive take longest. Objects that never reach 10⁷ K — brown dwarfs under 0.08 M⊙ — are covered in Block 6.
          </p>
          <Callout kind="warn" title="Protostars are not powered by fusion">
            A protostar shines, but not from nuclear reactions. Its light comes from heat released as it contracts. "No fusion yet" = protostar or pre–main-sequence star; "hydrogen fusion in the core" = main sequence. The 11th edition splits the pre-fusion phase into "protostar" (still accreting) and "pre–main-sequence star" (done accreting); older test-bank questions call the whole thing "protostar."
          </Callout>
          <Mnemonic title="Star birth, start to finish" means="Giant molecular cloud → Bok globule → protostar (heat from contraction, no fusion) → pre–main-sequence/T Tauri (jets) → main sequence when the core hits 10 million K.">
            A cold giant cloud gets horny → a Bok globule clumps up and gets hard → the protostar is all foreplay: hot and glowing from squeezing, no actual fusion yet → the T Tauri stage is premature squirting, jets shooting out both ends → and at 10 million degrees it finally goes all the way: hydrogen fusion, main sequence, and it settles into a long, stable relationship.
          </Mnemonic>
          <ExamTip>
            Four past questions live here: Quiz 12 #9 (what a protostar is: <strong>collapsed but no nuclear reactions yet</strong>), #10 (the stage ends when <strong>hydrogen fusion begins</strong>), #11 (<strong>10 million K</strong>) and #12 (a contracting 1 M⊙ protostar moves <strong>downward and to the left</strong>). Expect variants: why protostars are seen in infrared, what a Bok globule is, and which stars reach the main sequence first (the most massive).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'nurseries',
      title: 'Stellar nurseries: T Tauri stars, open clusters, H II regions & triggered star formation',
      subtitle: 'How stars form in groups, light up their birth clouds and set off the next generation',
      images: [
        {
          src: 'ch13_star_lives/ch13_s048_1.jpg',
          alt: 'The Eagle Nebula M16, a red emission nebula around a star cluster; inset Hubble image of dark pillars of gas and dust with newly revealed stars at their tips',
          caption: 'Slides 48–50 — Fig 13-16: the Eagle Nebula (M16), an H II region 7000 ly away. Inset: the famous pillars, where UV from nearby O and B stars is evaporating the dense cores and cutting star formation short.'
        },
        {
          src: 'ch13_star_lives/ch13_s054_1.jpg',
          alt: 'Diagram of an OB association: a molecular cloud with older stars on one side, young O and B stars in the middle driving a shock wave, and new stars forming deeper in the cloud; inset of stars forming around a massive star in the Cone Nebula',
          caption: 'Slides 54–56 — Fig 13-18: sequential star formation. UV radiation and high-speed particles from young O and B stars drive a shock wave deeper into the cloud, triggering new stars and leaving older ones behind.'
        }
      ],
      content: (
        <>
          <p>
            <strong>Stars form in crowds.</strong> A giant molecular cloud often contains hundreds or thousands of dense cores, so hundreds or thousands of stars form together. Such a stellar nursery becomes an <strong>open cluster</strong>: a few hundred to a few thousand young stars in the disk of the Galaxy, often still near the gas they formed from. Open clusters are <strong>gravitationally unbound</strong> — their stars eventually drift apart — and the Sun very likely formed in one. The Pleiades are a typical example: about 500 stars, about 5 ly across, 440 ly away and about 100 million years old.
          </p>
          <AnchorImage src="ch13_star_lives/ch13_s001_1.jpg" alt="The young superstar cluster R136 in the Tarantula Nebula, a dense knot of blue stars surrounded by glowing clouds" caption="Slide 1 — the young superstar cluster R136 in the Tarantula Nebula (Large Magellanic Cloud): stars only a few million years old, still surrounded by their glowing birth clouds." />
          <p>
            <strong>T Tauri stars.</strong> Spectra of pre–main-sequence stars show that many are vigorously ejecting gas, often as two oppositely directed jets, just before they reach the main sequence. Gas-ejecting pre–main-sequence stars of spectral class G, K or M are called <strong>T Tauri stars</strong>, after the first one found in Taurus. Their jets and strong winds blow away the leftover cocoon of gas and dust, exposing the young star, and the ejected gas can trigger more star formation nearby.
          </p>
          <AnchorImage src="ch13_star_lives/ch13_s042_1.jpg" alt="Hubble image of HH 30: a dark edge-on disk of dust with two thin jets shooting out in opposite directions" caption="Slides 42–43 — Fig 13-14: HH 30, a T Tauri star hidden inside an edge-on disk, firing two opposed jets." />
          <p>
            <strong>H II regions and OB associations.</strong> The most massive newborn stars are O and B stars with surfaces of 15,000–35,000 K. They pour out ultraviolet radiation that ionizes the surrounding hydrogen, creating a glowing emission nebula. Because the gas is mostly ionized hydrogen (written H II; neutral hydrogen is H I), these nebulae are called <strong>H II regions</strong>. The group of hot, bright O and B stars producing the ionizing UV is called an <strong>OB association</strong>. The Eagle Nebula and the Orion Nebula are both H II regions.
          </p>
          <AnchorImage src="ch13_star_lives/ch13_s051_1.jpg" alt="The Orion Nebula in visible light, with insets showing the four Trapezium stars at its center and an infrared view revealing many embedded young stars and shock waves" caption="Slides 51–53 — Fig 13-17: the Orion Nebula (1600 ly, ≈ 16 ly across, ≈ 300 M⊙). The four Trapezium stars light it up; the infrared inset reveals protostars and shock waves hidden from visible light." />
          <p>
            <strong>Triggering the next generation.</strong> Massive stars both help and hurt star formation. Their UV radiation and high-speed particles drive shock waves that <em>compress</em> gas farther into the molecular cloud and trigger new stars there, leaving older stars behind (Fig 13-18) — a wave of star formation that eats its way through the cloud. But the same radiation <em>evaporates</em> dense gas right next to the stars: in the Eagle’s pillars it is stopping star formation prematurely. The rule is the same as always: compression helps gravity; heating helps pressure.
          </p>
          <Table
            headers={['Triggers star formation (compresses gas)', 'Does NOT trigger it (raises pressure or removes gas)']}
            rows={[
              ['Shock waves from supernova explosions', 'Heating a cloud (e.g., by young stars embedded in it)'],
              ['Radiation pressure and winds from O and B stars (OB associations)', 'UV evaporating a cloud (the Eagle’s pillars)'],
              ['Collisions between interstellar clouds', 'Strong magnetic fields (they resist collapse)'],
              ['Gas ejected by T Tauri stars; passage through a spiral arm (Ch 16)', '—']
            ]}
          />
          <p>
            <strong>Reading a young cluster’s age.</strong> Because low-mass stars take longest to contract, a very young cluster shows its massive stars already on the main sequence while its cool, low-mass stars still sit <em>above</em> it. In NGC 2264 (about 2 million years old) most low-mass stars have not arrived yet; in the 100-million-year-old Pleiades nearly all have.
          </p>
          <AnchorImage src="ch13_star_lives/ch13_s057_1.jpg" alt="Photo of the red nebulosity and young cluster NGC 2264, with an H-R diagram where the hot stars lie on the main sequence and most cool stars lie above it" caption="Slides 57–59 — Fig 13-19: NGC 2264 (≈ 2600 ly). Its cool, low-mass stars are still above the main sequence, so the cluster is only about 2 million years old." />
          <Mnemonic title="Open clusters" means="Open cluster = a few hundred to a few thousand YOUNG stars, formed together in the disk, often still in gas, gravitationally unbound so they drift apart.">
            An open cluster is an open relationship: a few hundred young things who all hooked up in the same cloud, still sticky with the gas they came out of — and since nobody is gravitationally committed, they all eventually drift apart. (The Sun was probably one of them. It never calls.)
          </Mnemonic>
          <ExamTip>
            Quiz 12 #4 (the key to every trigger is <strong>compressing the gas</strong>) and Quiz 12 #8 (heating by embedded young stars is <strong>not</strong> a trigger) come from here. The test bank also likes: what T Tauri stars are (young G/K/M stars with opposed jets), what an open cluster is (a few hundred young stars, often still in gas, that drift apart), and what makes an H II region glow (UV from O and B stars ionizing hydrogen).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'main-sequence',
      title: 'The main sequence: mass limits, lifetimes & red dwarfs',
      subtitle: 'Brown dwarfs below 0.08 M⊙, monsters above 100 M⊙, and why small stars live longest',
      images: [
        {
          src: 'ch13_star_lives/ch13_s064_1.jpg',
          alt: 'Cutaway drawing of a red dwarf showing convection currents carrying helium from the core outward and hydrogen from the outer layers inward through the whole star',
          caption: 'Slide 64 — Fig 13-21: a fully convective red dwarf. Convection stirs the whole star, so eventually ALL of its hydrogen becomes helium.'
        },
        {
          src: 'ch13_star_lives/ch13_s031_1.jpg',
          alt: 'Infrared image of the brown dwarf 2M1207A with a faint reddish giant planet 2M1207B beside it',
          caption: 'Slide 31 — Fig 13-12: brown dwarf 2M1207A (≈ 0.025 M⊙ ≈ 25 Jupiters, about a third of the mass needed for fusion) with a 5-Jupiter-mass planet in orbit.'
        }
      ],
      content: (
        <>
          <p>
            A <strong>main-sequence star</strong> fuses hydrogen into helium in its core, and the outward pressure from that energy exactly balances the inward pull of gravity (<strong>hydrostatic equilibrium</strong>). That balance is self-regulating, so the star stays nearly unchanged for a long time — about <strong>90% of a star’s total life</strong> is spent on the main sequence, which is also why about 90% of the stars we see are main-sequence stars. It does slowly change: as helium builds up, the core contracts a little and heats, so the star gradually brightens (the Sun is brighter now than when it formed).
          </p>
          <p>
            <strong>The bottom limit: 0.08 M⊙.</strong> An object needs at least about <strong>0.08 M⊙ (≈ 80 Jupiter masses)</strong> to squeeze its core to 10 million K. Below that, contraction is halted by electron degeneracy pressure before ignition, and the object becomes a <strong>brown dwarf</strong>: a "failed star" that glows dimly, mainly in infrared, from its leftover heat and then fades. Brown dwarfs are bigger than planets (tens of Jupiter masses) but are compressed to about Jupiter’s size.
          </p>
          <AnchorImage src="ch13_star_lives/ch13_s034_1.jpg" alt="Hubble image of the star Gliese 229A overexposed at left and its faint companion brown dwarf Gliese 229B at right, with a diffraction spike" caption="Slides 34–36 — Fig GD2-1: Gliese 229B, the first confirmed brown dwarf (18 ly away). Surface ≈ 1000 K, spectrum like Jupiter’s, 20–50 Jupiter masses squeezed into a Jupiter-sized ball, orbiting 43 au from its star." />
          <AnchorImage src="ch13_star_lives/ch13_s037_1.jpg" alt="Spitzer infrared image of the Rho Ophiuchi cloud showing young stars and brown dwarfs embedded in glowing dust" caption="Slides 37–38 — Fig GD2-2: the Rho Ophiuchi cloud (540 ly) contains 100+ young stars and at least 30 brown dwarfs." />
          <p>
            <strong>The top end.</strong> The most massive stars are rare and short-lived. The Pistol Star, in the Quintuplet Cluster 25,000 ly away, formed about 3 million years ago with roughly 100–200 M⊙ and is so luminous that it has been blasting off its outer layers in episodes (6000 and 4000 years ago), creating a nebula more than 4 ly across. Very massive stars lose huge amounts of mass this way.
          </p>
          <AnchorImage src="ch13_star_lives/ch13_s044_1.jpg" alt="The Quintuplet Cluster with an inset of the Pistol Star surrounded by a bright nebula of ejected gas" caption="Slides 44–46 — Fig 13-15: the Pistol Star (originally 100–200 M⊙) and the shell of gas it ejected." />
          <p>
            <strong>Lifetimes: the more massive, the shorter.</strong> A star’s fuel supply grows with its mass, but its luminosity — its rate of burning fuel — grows far faster. A 25 M⊙ star has 25× the Sun’s fuel but burns it 80,000× faster, so it is gone in about 3 million years.
          </p>
          <Table
            headers={['Mass (M⊙)', 'Surface temp (K)', 'Luminosity (L⊙)', 'Time on main sequence', 'Class']}
            rows={[
              ['25', '35,000', '80,000', '3 million yr', 'O'],
              ['15', '30,000', '10,000', '15 million yr', 'B'],
              ['3', '11,000', '60', '500 million yr', 'A'],
              ['1.5', '7000', '5', '3 billion yr', 'F'],
              ['1.0 (Sun)', '6000', '1', '10 billion yr', 'G'],
              ['0.75', '5000', '0.5', '15 billion yr', 'K'],
              ['0.50', '4000', '0.03', '200 billion yr', 'M']
            ]}
          />
          <Figure caption="Table 13-2 as a bar chart. Every M star ever formed is still on the main sequence — the universe is not old enough for any to have left.">
            <LifetimeBars />
          </Figure>
          <p>
            The Sun has been on the main sequence for 4.6 billion years and has about 5 billion to go (10 billion total).
          </p>
          <p>
            <strong>Red dwarfs (0.08–0.4 M⊙).</strong> The lowest-mass main-sequence stars have the lowest core temperatures, produce the least energy and are the dimmest main-sequence stars. They are <strong>fully convective</strong>: convection carries helium out of the core and brings fresh hydrogen in, so eventually the <em>entire</em> star becomes helium, and then fusion simply stops. They never get hot enough to fuse helium, so they never become giants. Their lifetimes are hundreds of billions of years, so none has yet left the main sequence. And they are the <strong>most common stars in the Galaxy</strong>.
          </p>
          <Mnemonic title="Mass vs lifetime" means="Higher mass → much higher luminosity → SHORTER life: 25 M⊙ ≈ 3 million yr; Sun ≈ 10 billion yr; 0.5 M⊙ ≈ 200 billion yr.">
            Massive stars are porn stars: huge, blindingly hot, burn through everything they’ve got and are finished in a few million years. Red dwarfs are tantric monks: dim, slow, fully stirred up, and they go for hundreds of billions of years without ever finishing. The Sun is a middle-aged dad pacing himself for 10 billion.
          </Mnemonic>
          <Mnemonic title="0.08 M⊙ — the line between a star and a brown dwarf" means="Below 0.08 M⊙ (≈ 80 Jupiters) the core never reaches 10 million K → no hydrogen fusion → brown dwarf.">
            Zero-point-zero-eight is the minimum package. Under 80 Jupiters, the core can’t get it up to 10 million degrees — that’s a brown dwarf: lots of heavy breathing (contraction), it gets warm, it glows a little, and then it just goes soft and fades.
          </Mnemonic>
          <ExamTip>
            This is the most-tested block. Quiz 12 #13 (minimum 0.08 M⊙ because the core <strong>never gets hot enough</strong>), #14 (brown dwarf = between planet and star, no fusion), #16 (main sequence = <strong>fusion balances gravity</strong>), #17 and #18 (all main-sequence stars <strong>fuse hydrogen in their cores</strong>), #19 (<strong>smallest-mass stars last longest</strong>) and #20 (<strong>mass</strong> governs evolution). The test bank also asks what fraction of a star’s life is spent on the main sequence (≈ 90%).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'giants',
      title: 'Leaving the main sequence: red giants & helium fusion',
      subtitle: 'Hydrogen shell fusion, swelling into a giant, the helium flash and the horizontal branch',
      images: [
        {
          src: 'ch13_star_lives/ch13_s070_1.jpg',
          alt: 'Three cutaway diagrams: a main-sequence star with core hydrogen fusion; a giant with an inert helium core and a hydrogen-fusing shell; and a giant with core helium fusion plus hydrogen shell fusion',
          caption: 'Slides 70–72 — Fig 13-22: (a) core H fusion on the main sequence; (b) helium core + hydrogen-fusing shell → giant; (c) core reaches 10⁸ K, helium fusion starts, core expands, outer layers contract.'
        },
        {
          src: 'ch13_star_lives/ch13_s076_1.jpg',
          alt: 'Left: graph of the Sun’s luminosity over 12.3 billion years showing contraction, a slow rise on the main sequence, a steep rise as a red giant, a spike at the helium flash and a drop to core helium fusion. Right: H-R diagram of evolutionary tracks for 1 to 9 solar masses leaving the zero-age main sequence, with helium flash marked for low masses',
          caption: 'Slides 76–77 — Fig 13-25: (a) the Sun’s luminosity history — core H fusion, shell H fusion (red giant), helium flash, core He fusion; (b) post–main-sequence tracks for 1–9 M⊙ (helium flash for the low-mass ones; smooth helium ignition for the massive ones).'
        },
        {
          src: 'ch13_star_lives/ch13_s074_1.jpg',
          alt: 'Comparison of today’s Sun with its hydrogen-fusing core and the Sun as a giant, 100 times larger, with a tiny helium core and hydrogen-fusing shell; photo of a red giant in cluster M103',
          caption: 'Slides 74–75 — Fig 13-24: the Sun as a giant in ≈ 5 billion years — 100× wider, ≈ 2000× more luminous, powered by a hydrogen shell around a compact 30,000-km helium core.'
        }
      ],
      content: (
        <>
          <p>
            <strong>Core hydrogen runs out.</strong> In stars above 0.4 M⊙, convection does not mix the core with the rest of the star, so helium "ash" piles up in the center. When the core hydrogen is mostly gone, core fusion drastically slows. The core is not yet hot enough to fuse helium, so it can no longer hold up the weight above it. The core contracts and heats, and the hydrogen-rich gas just outside it is squeezed and heated enough to fuse: <strong>hydrogen shell fusion</strong>. Each new batch of helium from the shell sinks onto the core, which keeps contracting and heating.
          </p>
          <p>
            <strong>Why the star swells.</strong> Photons made in the shell are produced closer to the outer layers than photons from the core were, and they have less overlying mass to push through, so they push the outer layers outward. The star expands enormously, its surface cools to about 3000–6000 K, and it becomes a <strong>red giant</strong>. Even though its surface is cooler, it is far <em>more</em> luminous than before, because it has vastly more surface area (L ∝ R²T⁴). On the H-R diagram the star moves <strong>up and to the right</strong>. Giants are so big that their outer layers are weakly held and constantly leak into space.
          </p>
          <AnchorImage src="ch13_star_lives/ch13_s073_1.jpg" alt="The Toby Jug Nebula, IC 2220, a bluish reflection nebula formed from gas and dust shed by a hidden red giant" caption="Slide 73 — Fig 13-23: the Toby Jug Nebula — a red giant (hidden inside) shedding its outer layers, which reflect its light." />
          <p>
            <strong>The Sun’s turn.</strong> In about 5 billion years the Sun will become a giant with a radius of about ½ au (100× today’s diameter) and about 2000× today’s luminosity. It will vaporize Mercury, perhaps make Venus spiral in, and scorch Earth to a cinder.
          </p>
          <p>
            <strong>Helium ignites at 100 million K.</strong> When the contracting core reaches about <strong>10⁸ K</strong>, <strong>core helium fusion</strong> begins: helium fuses into carbon (three ⁴He → ¹²C) and then some carbon captures another helium to make oxygen. That new energy makes the core expand, which <em>slows</em> the hydrogen shell fusion, so the outer layers contract: the star gets smaller, hotter on the surface and somewhat dimmer. How helium ignites depends on mass:
          </p>
          <Table
            headers={['', 'Massive giants (above ≈ 2–3 M⊙)', 'Less massive giants (≈ 0.4 to 2 M⊙)']}
            rows={[
              ['State of the core', 'ordinary hot gas — pressure rises when temperature rises', 'electron-degenerate — pressure does NOT depend on temperature'],
              ['Helium ignition', 'gradual and smooth (track turns smoothly)', 'sudden runaway: the HELIUM FLASH'],
              ['Afterwards', 'core helium fusion + hydrogen shell fusion', 'horizontal-branch star: core helium fusion + hydrogen shell fusion']
            ]}
          />
          <p>
            <strong>Why the flash?</strong> The <strong>Pauli exclusion principle</strong> says no two electrons can occupy the same state. Squeeze a gas dense enough and the electrons are packed as tightly as that rule allows; they then resist further compression with <strong>electron degeneracy pressure</strong>, which does not depend on temperature. In a degenerate core, when helium starts fusing, the extra heat does not make the core expand and cool (the normal safety valve), so the temperature and fusion rate run away. Within a few hours a huge burst of energy is released inside the core (Fig 13-25a’s spike), until the core is hot enough to stop being degenerate, expand and settle down. Afterwards, low-mass stars sit on the <strong>horizontal branch</strong> of the H-R diagram, fusing helium in the core and hydrogen in a shell.
          </p>
          <Figure caption="The Sun’s life after the main sequence (schematic). 1 red giant: shell H fusion, moves up and right · 2 helium flash at the tip (✱) · 3 horizontal branch: core He + shell H · 4 asymptotic giant branch (Ch 14) · 5 planetary nebula ejected, hot core exposed (dashed) · 6 white dwarf.">
            <HRDiagram mode="giant" />
          </Figure>
          <Table
            headers={['Phase (Fig 13-25a)', 'Core', 'Shell(s)', 'What the star looks like']}
            rows={[
              ['1. Main sequence', 'H → He', '—', 'stable; slowly brightening'],
              ['2. Red giant', 'inert He, contracting', 'H → He', 'huge, cool, very luminous; up and right'],
              ['Helium flash (low mass)', 'He ignites explosively', 'H → He', 'brief internal burst'],
              ['3. Horizontal branch / He-burning giant', 'He → C, O', 'H → He', 'smaller, hotter surface, a bit dimmer']
            ]}
          />
          <Mnemonic title="Shell fusion = the beer gut" means="When core H runs out: core contracts & heats, H fuses in a shell, outer layers expand and cool → red giant; bigger surface → more luminous.">
            Hydrogen shell fusion is a middle-age beer gut: the core gets smaller and denser while everything outside bloats and cools off. Bigger, redder, sweatier — and louder (more luminous), because there’s just so much more of him.
          </Mnemonic>
          <Mnemonic title="The helium flash" means="Low-mass (≈ 0.4–2 M⊙) giants have degenerate cores: helium ignites at 10⁸ K all at once (helium flash). Massive giants ignite helium smoothly.">
            Low-mass cores are degenerate tight-asses: when helium finally gets turned on at 100 million degrees, they can’t loosen up (expand) to cool things down, so they blow it all at once — the helium flash, the stellar premature ejaculation. Big massive stars ease into it smoothly. Afterwards everyone lies down on the horizontal branch.
          </Mnemonic>
          <ExamTip>
            Quiz 12 #15 (stars of different mass <strong>leave the main sequence at different times</strong>) and #17 (shell H fusion is NOT main sequence) connect here; Quiz 12 #5 (massive stars normally <strong>explode</strong>) previews Ch 14. Expect: what happens first when core H runs out (core contracts, shell fusion, star expands), why a cool giant is so luminous (surface area), helium fusion temperature (10⁸ K), what helium fuses into (carbon and oxygen), and which stars have a helium flash (low-mass, degenerate cores).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'variables',
      title: 'Pulsating variable stars: the instability strip & Cepheids',
      subtitle: 'Why some giants breathe in and out, and the period–luminosity relation',
      images: [
        {
          src: 'ch13_star_lives/ch13_s078_1.jpg',
          alt: 'H-R diagram showing the instability strip as a narrow band between the main sequence and the giant branch, with Cepheids high in the strip and RR Lyrae variables lower down',
          caption: 'Slide 78 — Fig 13-26: the instability strip, between the main sequence and the giant branch. Stars whose tracks cross it pulsate.'
        },
        {
          src: 'ch13_star_lives/ch13_s081_1.jpg',
          alt: 'Graph of average luminosity versus pulsation period for Cepheids: Type I Cepheids form an upper line and Type II Cepheids a lower line, both rising with longer period; RR Lyrae variables at short periods',
          caption: 'Slide 81 — Fig 13-28: the period–luminosity relation. Longer period = more luminous. Type I Cepheids (δ Cephei stars) are brighter than Type II at the same period.'
        }
      ],
      content: (
        <>
          <p>
            <strong>Variable stars</strong> change brightness. In this chapter the important ones are <strong>pulsating variables</strong>: stars that actually swell and shrink, changing their size, surface temperature and luminosity in a regular cycle. A star becomes a pulsator when its evolutionary track carries it through the <strong>instability strip</strong>, a narrow region on the H-R diagram between the main sequence and the giant branch. Post–main-sequence stars cross the strip, sometimes several times, as they loop back and forth during helium fusion.
          </p>
          <AnchorImage src="ch13_star_lives/ch13_s079_1.jpg" alt="Four photos of a pot on a stove: pressure builds and lifts the lid, steam escapes, the lid falls, and the cycle repeats" caption="Slides 79–80 — Fig 13-27: the pot-lid analogy for a Cepheid. Pressure builds under the lid (the star’s outer layers), lifts it, lets energy escape, and the lid drops back — over and over." />
          <p>
            <strong>Why they pulsate.</strong> In a star in the strip, a layer of gas traps energy flowing up from inside (like a lid on a boiling pot). Pressure builds, pushes the outer layers outward, and the expansion lets the trapped energy escape. The layer then cools, loses its pressure support and falls back, trapping energy again. The cycle repeats with a steady period, and the star’s luminosity and temperature rise and fall with it.
          </p>
          <p>
            <strong>Cepheid variables</strong> are luminous, relatively massive yellow giants and supergiants with periods of about 1 to 100 days. Their key property is the <strong>period–luminosity relation</strong>: <em>the more luminous the Cepheid, the longer its period</em> (bigger, brighter stars pulsate more slowly). There are two kinds: <strong>Type I Cepheids</strong> (δ Cephei stars — young, metal-rich Population I, more massive) are brighter than <strong>Type II Cepheids</strong> (older, metal-poor Population II) of the same period. <strong>RR Lyrae variables</strong> are low-mass horizontal-branch stars in the lower part of the strip, with short periods (less than a day) and all with about the same luminosity.
          </p>
          <Figure caption="The instability strip (schematic): Cepheids high in the strip, RR Lyrae stars where the horizontal branch crosses it.">
            <HRDiagram mode="strip" />
          </Figure>
          <Table
            headers={['', 'Cepheid variables', 'RR Lyrae variables']}
            rows={[
              ['Mass / stage', 'higher mass; luminous yellow giants/supergiants', 'low mass; horizontal-branch stars'],
              ['Period', '≈ 1–100 days', 'less than 1 day'],
              ['Luminosity', 'hundreds to tens of thousands of L⊙; rises with period', 'all about the same (≈ 50 L⊙)'],
              ['Where found', 'Type I: disk (young); Type II: halo & globular clusters (old)', 'globular clusters, halo (old)']
            ]}
          />
          <Callout kind="info" title="Why astronomers care: a cosmic yardstick">
            Measure a Cepheid’s period (easy — just watch it), read its true luminosity off the period–luminosity relation, then compare that with how bright it appears. The dimmer it looks for its luminosity, the farther away it is (inverse-square law). Cepheids are how Hubble showed that "spiral nebulae" are distant galaxies (Ch 17), and RR Lyrae stars help map the Milky Way (Ch 16). Mixing up Type I and Type II Cepheids once caused astronomers to underestimate galaxy distances by a factor of 2.
          </Callout>
          <Mnemonic title="Cepheid period–luminosity" means="Longer pulsation period ↔ higher average luminosity; Type I (δ Cephei) brighter than Type II at the same period.">
            Cepheids are like guys in the bedroom: the big, bright studs take long, slow strokes; the dimmer little guys go quick. Measure how long each pump takes and you know exactly how much he’s packing (luminosity) — and from how faint he looks, how far away he is. Type I is the bigger-endowed model.
          </Mnemonic>
          <ExamTip>
            No past quiz question in the packet covered variables, but the test bank uses the period–luminosity relation in Ch 17 too (Cepheid distances). Expect: "a star crossing the instability strip will…" (pulsate), "a Cepheid with a longer period is…" (more luminous), "RR Lyrae stars are…" (low-mass, short-period pulsators) and Type I vs Type II.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'clusters-ages',
      title: 'Star clusters, turnoff points & stellar populations',
      subtitle: 'Globular vs open clusters, dating a cluster from its H-R diagram, metal-rich vs metal-poor stars',
      images: [
        {
          src: 'ch13_star_lives/ch13_s089_1.jpg',
          alt: 'H-R diagram with black bands showing where various star clusters lie, each peeling off the main sequence at a different turnoff point labeled with ages from millions to billions of years',
          caption: 'Slides 89–90 — Fig 13-31b: each cluster peels off the main sequence at its own turnoff point; the lower the turnoff, the older the cluster (ages labeled in yellow).'
        },
        {
          src: 'ch13_star_lives/ch13_s091_1.jpg',
          alt: 'Eight H-R diagrams of a simulated 100-star cluster at ages from 0 years to 4.25 billion years: protostars arrive on the main sequence massive-first, then the upper main sequence empties as stars become red giants',
          caption: 'Slides 91–92 — Fig 13-31c–j: a simulated cluster of 100 stars aging from 0 yr to 4¼ billion yr. Massive stars reach the main sequence first AND leave it first, so the main sequence erodes from the top down.'
        }
      ],
      content: (
        <>
          <p>
            <strong>Globular clusters.</strong> Many giants live in <strong>globular clusters</strong>, named for their spherical shape: up to a million stars packed into a volume about 200 ly across. Like open clusters, all their stars formed at about the same time from one cloud. Unlike open clusters, globular clusters are <strong>gravitationally bound</strong> groups of <strong>old</strong> stars (about 12–13 billion years) from which few stars escape. They orbit in the Galaxy’s halo.
          </p>
          <AnchorImage src="ch13_star_lives/ch13_s083_1.jpg" alt="Hubble image of globular cluster M10, a dense ball of thousands of yellow, red and blue stars" caption="Slides 83–84 — Fig 13-29: globular cluster M10 (≈ 85 ly across, 16,000 ly away). Most bright stars are red giants or blue horizontal-branch stars." />
          <Table
            headers={['', 'Open cluster', 'Globular cluster']}
            rows={[
              ['Number of stars', 'a few hundred to a few thousand', 'hundreds of thousands to about a million'],
              ['Shape', 'loose, irregular', 'dense sphere (≈ 200 ly)'],
              ['Age', 'young (millions to a few billion yr)', 'old (≈ 12–13 billion yr)'],
              ['Bound?', 'no — stars drift apart', 'yes — few stars escape'],
              ['Where', 'Galactic disk, often still in gas', 'Galactic halo, no gas'],
              ['Composition', 'metal-rich (Population I)', 'metal-poor (Population II)'],
              ['Examples', 'Pleiades, NGC 2264', 'M10, M55']
            ]}
          />
          <p>
            <strong>Turnoff point = cluster age.</strong> All stars in a cluster are the same age, but they evolve at different rates. Plot a cluster on an H-R diagram and the main sequence is missing its top: the most massive stars have already used up their core hydrogen and become giants. The <strong>turnoff point</strong> is where the remaining main sequence bends off toward the giants; the stars there are just now leaving. Because lifetime depends on mass (Table 13-2), the mass at the turnoff tells the age. A high turnoff (blue O/B stars still present) = young; a low turnoff (only G, K, M stars left) = old. The thickness of the field-star main sequence in Fig 13-31a is partly caused by stars of different ages turning off at different places.
          </p>
          <AnchorImage src="ch13_star_lives/ch13_s085_1.jpg" alt="H-R diagram of globular cluster M55 plotted as absolute magnitude versus temperature: a lower main sequence, a turnoff, a red giant branch and a horizontal branch, with the upper main sequence missing" caption="Slides 85–86 — Fig 13-30: globular cluster M55. The upper half of the main sequence is gone; the horizontal-branch stars (under 2 M⊙) recently had the helium flash and now fuse helium in their cores." />
          <Table
            headers={['Simulated cluster age (Fig 13-31)', 'What the H-R diagram shows']}
            rows={[
              ['0 years', 'all 100 stars are protostars to the right of the main sequence'],
              ['100,000 years', 'the most massive stars have already reached the main sequence'],
              ['3 million years', 'most stars are on the main sequence; the least massive still have not arrived'],
              ['30 million years', 'the top of the main sequence is empty — the most massive stars are now red giants'],
              ['100 million – 4¼ billion years', 'the main sequence keeps eroding downward; only the least massive stars remain']
            ]}
          />
          <p>
            <strong>Population I vs Population II.</strong> Each generation of stars forges heavier elements and returns them to the ISM (Ch 14), so later generations are born with more "metals." <strong>Population I</strong> stars, like the Sun, are relatively young and <strong>metal-rich</strong>; they live in the disk and in open clusters. <strong>Population II</strong> stars are ancient and <strong>metal-poor</strong>; they live in globular clusters and the halo. You can tell them apart by their spectra: at the same temperature, a Population II star’s lines of heavy elements are weak or missing, while both show strong hydrogen lines (Hγ and Hδ).
          </p>
          <AnchorImage src="ch13_star_lives/ch13_s093_1.jpg" alt="Two spectra side by side: a metal-poor Population II star with few absorption lines and the Sun, a metal-rich Population I star, with many strong metal lines; both show hydrogen lines H-gamma and H-delta" caption="Slides 93–95 — Fig 13-32: a metal-poor Population II star (top) vs the metal-rich Sun (Population I). Same temperature, but the metal lines are weak or missing in the old star." />
          <Mnemonic title="Open vs globular & Population I vs II" means="Open = young, few hundred, unbound, disk, metal-rich (Pop I). Globular = old, up to a million, bound, halo, metal-poor (Pop II). Lower turnoff = older cluster.">
            Open clusters are a frat party: young, a few hundred kids, loose, everybody wanders off by morning. Globular clusters are a retirement-home swingers’ club: up to a million old-timers packed in tight, and nobody ever leaves. Population I = "I’m young and dirty" (full of metal); Population II = the old farts born before the metal got invented. And you date the crowd by checking who’s still up: the lower the turnoff, the older the party.
          </Mnemonic>
          <ExamTip>
            Quiz 12 #15 (stars of different mass leave the main sequence at different times) is the idea behind turnoff dating. Expect: "how do astronomers estimate a cluster’s age?" (turnoff point), "which cluster is older?" (the one with the lower, cooler turnoff), globular vs open properties, and what distinguishes Population II stars (old, metal-poor, weak metal lines).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'binaries',
      title: 'Close binaries: Roche lobes & mass transfer',
      subtitle: 'Detached, semidetached, contact and overcontact binaries; Algol; how a companion rewrites a star’s life',
      images: [
        {
          src: 'ch13_star_lives/ch13_s096_1.jpg',
          alt: 'Four sketches of binary stars with figure-eight Roche lobes: detached (neither star fills its lobe), semidetached (one fills its lobe and transfers gas), contact (both fill their lobes) and overcontact (both overflow and share an envelope)',
          caption: 'Slides 96–97 — Fig 13-33: detached, semidetached, contact and overcontact binaries, defined by how full each star’s Roche lobe is.'
        },
        {
          src: 'ch13_star_lives/ch13_s101_1.jpg',
          alt: 'Six-panel cartoon of the binary φ Persei: two normal stars; the more massive one swells into a giant; it dumps mass onto its companion; it is stripped to a hot core; the companion becomes a massive, rapidly spinning star surrounded by a ring of gas',
          caption: 'Slides 101–102 — Fig 13-35: mass exchange in φ Persei. The originally heavier star swells first, dumps its mass on its partner, and both stars end up with lives very different from what they would have had alone.'
        }
      ],
      content: (
        <>
          <p>
            Most stars have companions, and when two stars orbit close together, they can change each other’s lives. Around each star is a teardrop-shaped region called its <strong>Roche lobe</strong>, inside which that star’s gravity controls the gas. The two lobes form a figure-eight and touch at a point between the stars called the <strong>inner Lagrange point</strong>. If a star swells (for example, by becoming a giant) until it fills its Roche lobe, gas spills through that point onto its companion — <strong>mass transfer</strong>. The gas often swirls into an <strong>accretion disk</strong> before landing.
          </p>
          <Table
            headers={['Binary type', 'Roche lobes', 'Example']}
            rows={[
              [<strong key="d">Detached</strong>, 'neither star fills its Roche lobe — they evolve independently', 'most wide binaries'],
              [<strong key="s">Semidetached</strong>, 'ONE star fills its Roche lobe; mass transfer is common', 'Algol (β Persei), β Lyrae'],
              [<strong key="c">Contact</strong>, 'BOTH stars fill their Roche lobes', '—'],
              [<strong key="o">Overcontact</strong>, 'both OVERFLOW their lobes and share one outer atmosphere', 'W Ursae Majoris (period only 8 hours)']
            ]}
          />
          <AnchorImage src="ch13_star_lives/ch13_s098_1.jpg" alt="Sketches and light curves for three eclipsing binaries: Algol with a deep and a shallow eclipse; Beta Lyrae with a thick accretion disk; W Ursae Majoris with two stars sharing an envelope and continuously varying light" caption="Slides 98–100 — Fig 13-34: three eclipsing binaries. Algol (semidetached; the deep eclipse is when the giant blocks the smaller but more luminous main-sequence star); β Lyrae (an opaque accretion disk hides the secondary); W Ursae Majoris (overcontact, 8-hour period)." />
          <p>
            <strong>Algol and its paradox.</strong> In Algol, the less massive star is a giant while the more massive star is still on the main sequence — backwards, since heavier stars should evolve first. Mass transfer solves it: the giant <em>was</em> the heavier star, evolved first, swelled to fill its Roche lobe, and handed much of its mass to its companion. The φ Persei sequence (Fig 13-35) shows the same thing — the donor is stripped to a hot exposed core while the receiver becomes a massive, hot, rapidly spinning star with a ring of gas.
          </p>
          <Callout kind="info" title="Why this matters for Ch 14">
            Mass transfer onto a white dwarf in a close binary produces <strong>novae</strong> (surface hydrogen explosions) and <strong>Type Ia supernovae</strong> (the white dwarf blows up completely). Mass transfer onto a neutron star produces <strong>X-ray pulsars and X-ray bursters</strong>. Same Roche-lobe physics, deadlier partners.
          </Callout>
          <Mnemonic title="Four kinds of close binary" means="Detached: neither fills its Roche lobe. Semidetached: one fills it (mass transfer). Contact: both fill. Overcontact: both overflow and share an atmosphere.">
            Detached = two people at the bar not touching. Semidetached = one is all over the other, slobbering mass onto them through the inner Lagrange point (mass transfer). Contact = both pressed together, filling their personal space completely. Overcontact = so far gone they’re sharing one sweaty atmosphere — W UMa, getting it on every 8 hours.
          </Mnemonic>
          <ExamTip>
            No past quiz question covered binaries, but the test bank asks about Roche lobes, the inner Lagrange point and accretion disks (often in the Ch 14 nova questions). Expect: classify a binary from a description, explain why mass transfer happens (a star swells to fill its Roche lobe), and explain the Algol paradox.
          </ExamTip>
        </>
      )
    }
  ],
  keyReview: {
    highYield: [
      <span key="h1"><strong>Mass</strong> is the property that governs a star’s luminosity, temperature, lifetime and fate.</span>,
      <span key="h2">Spectral classes from hottest to coolest: <strong>O B A F G K M</strong>; the Sun is a G star (≈ 5800 K). On an H-R diagram hot is LEFT and luminous is UP.</span>,
      <span key="h3">The ISM is at least 10% of the Galaxy’s observed mass: ≈ 74% H, 25% He, 1% metals by mass. Cold gas/dust is seen in <strong>infrared</strong>; molecules in <strong>radio</strong>.</span>,
      <span key="h4">Dust scatters blue light → <strong>interstellar reddening</strong>; blocking of light → <strong>extinction</strong>. Emission nebula = red (ionized H); reflection = blue (dust); dark = blocks light.</span>,
      <span key="h5">Stars form in cold, dense <strong>giant molecular clouds</strong> (≈ 100 ly) inside <strong>Bok globules</strong>; triggers all <strong>compress</strong> gas (supernova shocks, O/B-star radiation, cloud collisions). Heating is not a trigger.</span>,
      <span key="h6">A <strong>protostar</strong> glows from gravitational contraction (no fusion), mainly in infrared. Hydrogen fusion begins at <strong>10 million K</strong> → main sequence.</span>,
      <span key="h7">A contracting 1 M⊙ protostar moves <strong>down and to the left</strong> on the H-R diagram; massive protostars reach the main sequence first.</span>,
      <span key="h8"><strong>T Tauri stars</strong> = pre–main-sequence G/K/M stars ejecting gas in opposed jets. <strong>Open clusters</strong> = a few hundred young stars, unbound, drift apart.</span>,
      <span key="h9">Below <strong>0.08 M⊙</strong> the core never reaches 10⁷ K → <strong>brown dwarf</strong> (no fusion).</span>,
      <span key="h10">Main sequence = core H fusion in hydrostatic equilibrium; ≈ <strong>90%</strong> of a star’s life. Bigger mass → shorter life (25 M⊙: 3 Myr; Sun: 10 Gyr; 0.5 M⊙: 200 Gyr).</span>,
      <span key="h11"><strong>Red dwarfs</strong> (0.08–0.4 M⊙): fully convective, most common stars, never become giants, none has left the main sequence yet.</span>,
      <span key="h12">When core H runs out: core contracts, <strong>hydrogen shell fusion</strong>, star swells into a cool but luminous <strong>red giant</strong> (up and right).</span>,
      <span key="h13">Core <strong>helium fusion at 100 million K</strong> makes carbon and oxygen; in low-mass (degenerate) cores it starts with the <strong>helium flash</strong> → horizontal branch.</span>,
      <span key="h14">Cepheids: <strong>longer period = more luminous</strong> → distances. Cluster age = <strong>turnoff point</strong>; Pop I young & metal-rich, Pop II old & metal-poor.</span>,
      <span key="h15">Close binaries exchange mass when a star fills its <strong>Roche lobe</strong>; this explains Algol and sets up novae and Type Ia supernovae.</span>
    ],
    vocab: [
      { term: 'Spectral class (OBAFGKM)', def: 'Classification of stars by spectral lines, i.e., surface temperature: O hottest … M coolest.', tag: 'primer', tagColor: 'sky' },
      { term: 'H-R diagram', def: 'Plot of luminosity (or absolute magnitude) vs surface temperature (or spectral class), hot on the left.', tag: 'primer', tagColor: 'sky' },
      { term: 'Interstellar medium', def: 'All the gas (atoms, molecules) and dust between the stars; ≥ 10% of the Galaxy’s observed mass.' },
      { term: 'Interstellar reddening', def: 'Dust scatters blue light more than red, so objects seen through dust look redder.' },
      { term: 'Interstellar extinction', def: 'Dimming/blocking of starlight by intervening gas and dust.' },
      { term: 'Nebula (pl. nebulae)', def: 'A dense region of interstellar gas and dust.' },
      { term: 'Molecular cloud / giant molecular cloud', def: 'Large cold cloud of mostly H₂ in which nebulae are embedded; the largest (≈ 100 ly) are giant molecular clouds — stellar birthplaces.', tag: 'birth', tagColor: 'green' },
      { term: 'Emission nebula', def: 'Gas glowing on its own (mostly red H-alpha) because nearby hot stars, explosions or collisions energize it.' },
      { term: 'H II region', def: 'Emission nebula of hydrogen ionized by UV from O and B stars.' },
      { term: 'Reflection nebula', def: 'Dust scattering starlight toward us; looks blue.' },
      { term: 'Dark nebula', def: 'Cloud dense enough to block visible light from behind it.' },
      { term: 'Supernova remnant', def: 'Expanding, hot (X-ray-emitting) debris shell of an exploded star, e.g., Cygnus Loop.' },
      { term: 'Jeans unstable', def: 'A cloud cold and dense enough that its gravity beats its gas pressure, so it collapses.' },
      { term: 'Bok globule', def: 'Small, dense, dark cloud (≈ 1 ly) where individual stars form.', tag: 'birth', tagColor: 'green' },
      { term: 'Protostar', def: 'Collapsing, accreting clump heated by contraction; no fusion yet; seen in infrared.', tag: 'birth', tagColor: 'green' },
      { term: 'Birth line', def: 'Line on the H-R diagram where a protostar stops accreting and becomes a pre–main-sequence star.' },
      { term: 'Pre–main-sequence star', def: 'Contracting young star no longer accreting; becomes a main-sequence star when its core reaches 10⁷ K.' },
      { term: 'Evolutionary track', def: 'The path a star of given mass traces across the H-R diagram as it ages.' },
      { term: 'Zero-age main sequence (ZAMS)', def: 'Where newly ignited stars of each mass first land on the main sequence.' },
      { term: 'T Tauri star', def: 'Pre–main-sequence G, K or M star vigorously ejecting gas, often in two opposed jets.', tag: 'birth', tagColor: 'green' },
      { term: 'Open cluster', def: 'A few hundred to a few thousand young stars formed together in the disk; gravitationally unbound.' },
      { term: 'OB association', def: 'Group of hot, bright O and B stars whose UV ionizes an H II region and drives triggered star formation.' },
      { term: 'Brown dwarf', def: 'Object under 0.08 M⊙ (≈ 13–80 Jupiter masses) that never ignites hydrogen fusion.', tag: 'limit', tagColor: 'amber' },
      { term: 'Red dwarf', def: 'Main-sequence star of 0.08–0.4 M⊙; fully convective, dimmest and most common, lives hundreds of billions of years.', tag: 'limit', tagColor: 'amber' },
      { term: 'Hydrogen shell fusion', def: 'Hydrogen fusing in a shell around an inert helium core; makes a star swell into a giant.', tag: 'giant', tagColor: 'red' },
      { term: 'Core helium fusion', def: 'Helium → carbon (and oxygen) in the core at ≈ 10⁸ K.', tag: 'giant', tagColor: 'red' },
      { term: 'Pauli exclusion principle', def: 'No two electrons can occupy the same quantum state.' },
      { term: 'Electron degeneracy pressure', def: 'Pressure from electrons packed as tightly as the Pauli principle allows; independent of temperature.' },
      { term: 'Helium flash', def: 'Explosive onset of helium fusion in the degenerate core of a low-mass (≈ 0.4–2 M⊙) giant.', tag: 'giant', tagColor: 'red' },
      { term: 'Horizontal-branch star', def: 'Low-mass star after the helium flash, fusing He in its core and H in a shell.' },
      { term: 'Variable star / instability strip', def: 'Star that changes brightness / H-R region between main sequence and giants where stars pulsate.', tag: 'variable', tagColor: 'violet' },
      { term: 'Cepheid variable', def: 'Luminous pulsating giant (period ≈ 1–100 days) obeying the period–luminosity relation.', tag: 'variable', tagColor: 'violet' },
      { term: 'Period–luminosity relation', def: 'For Cepheids, longer period ↔ greater average luminosity.', tag: 'variable', tagColor: 'violet' },
      { term: 'Type I vs Type II Cepheid', def: 'Type I (δ Cephei): metal-rich, more massive, brighter; Type II: metal-poor, dimmer at the same period.' },
      { term: 'RR Lyrae variable', def: 'Low-mass horizontal-branch pulsator with a period under a day.' },
      { term: 'Globular cluster', def: 'Spherical, gravitationally bound group of up to a million old stars in the halo.' },
      { term: 'Turnoff point', def: 'Where a cluster’s main sequence bends toward the giants; its location gives the cluster’s age.' },
      { term: 'Population I / Population II star', def: 'Young, metal-rich (disk) / old, metal-poor (halo, globular clusters).' },
      { term: 'Roche lobe', def: 'Teardrop region around each star in a binary where its gravity dominates; lobes meet at the inner Lagrange point.', tag: 'binary', tagColor: 'blue' },
      { term: 'Accretion disk', def: 'Disk of gas spiraling onto a star or compact object (e.g., from a companion).', tag: 'binary', tagColor: 'blue' },
      { term: 'Detached / semidetached binary', def: 'Neither star fills its Roche lobe / one star fills its lobe (mass transfer).', tag: 'binary', tagColor: 'blue' },
      { term: 'Contact / overcontact binary', def: 'Both stars fill their Roche lobes / both overflow and share an atmosphere.', tag: 'binary', tagColor: 'blue' }
    ],
    laws: [
      { name: 'Spectral sequence', desc: 'O (over 30,000 K, blue) → B → A → F → G (Sun ≈ 5800 K) → K → M (under ≈ 3700 K, red)' },
      { name: 'Stefan–Boltzmann on the H-R diagram', desc: 'L = 4πR²σT⁴ → cool + luminous means huge (giants); hot + dim means tiny (white dwarfs)' },
      { name: 'ISM composition (Table 13-1)', desc: 'By number: 90% H, 9% He, 1% metals. By mass: 74% H, 25% He, 1% metals. ≥ 10% of Galaxy’s observed mass; 190+ molecules' },
      { name: 'Giant molecular cloud', desc: '≈ 100 ly across (tens to a few hundred), ≈ 10–20 K; stars form in Bok globules ≈ 1 ly' },
      { name: 'Ignition temperatures', desc: 'Hydrogen fusion ≈ 10⁷ K (10 million K) → main sequence; helium fusion ≈ 10⁸ K (100 million K) → carbon & oxygen' },
      { name: 'Stellar mass limits', desc: 'Minimum ≈ 0.08 M⊙ (≈ 80 M_Jupiter; below = brown dwarf); very massive stars ≈ 100–200 M⊙ (the Pistol) shed mass violently' },
      { name: 'Main-sequence lifetimes (Table 13-2)', desc: '25 M⊙: 3 Myr · 15 M⊙: 15 Myr · 3 M⊙: 500 Myr · 1.5 M⊙: 3 Gyr · Sun: 10 Gyr · 0.75 M⊙: 15 Gyr · 0.5 M⊙: 200 Gyr' },
      { name: 'Time on the main sequence', desc: '≈ 90% of a star’s life; Sun: 4.6 Gyr so far, ≈ 5 Gyr to go' },
      { name: 'Red dwarf range', desc: '0.08–0.4 M⊙: fully convective, never become giants. Stars above 0.4 M⊙ build an unmixed helium core' },
      { name: 'Helium flash range', desc: 'Low-mass giants (≈ 0.4–2 M⊙, degenerate cores); horizontal-branch stars are under 2 M⊙' },
      { name: 'Sun as a giant', desc: 'In ≈ 5 billion yr: radius ≈ ½ au (100× diameter), ≈ 2000× luminosity, helium core 30,000 km wide' },
      { name: 'Period–luminosity relation', desc: 'Cepheids: longer period → more luminous (periods ≈ 1–100 d); RR Lyrae: periods under 1 d, similar luminosities' },
      { name: 'Benchmark objects', desc: 'Pleiades 440 ly, ~100 Myr, ~500 stars · Orion Nebula 1600 ly, 16 ly, 300 M⊙ · NGC 2264 ≈ 2 Myr · Cygnus Loop ≈ 20,000 yr old, 120 ly' }
    ],
    methods: [
      { name: 'Reading an H-R diagram', expand: 'up = brighter, left = hotter', desc: 'Up = more luminous; down = dimmer; left = hotter surface; right = cooler. Upper left = hot massive O/B stars; lower right = red dwarfs; upper right = giants/supergiants (huge); lower left = white dwarfs (tiny). With absolute magnitude, smaller numbers are brighter.' },
      { name: 'Emission vs reflection vs dark nebula', expand: 'red glow / blue haze / silhouette', desc: 'Emission (H II): red, gas ionized by UV from O/B stars. Reflection: blue, dust scattering starlight. Dark: blocks light from behind (extinction).' },
      { name: 'Reddening vs extinction vs redshift', expand: 'color vs dimming vs line shift', desc: 'Reddening: dust removes blue → redder color. Extinction: dust dims all light. Redshift: motion shifts every spectral line to longer wavelength — not caused by dust.' },
      { name: 'Does it trigger star formation?', expand: 'compress = yes, heat = no', desc: 'Yes: supernova shocks, O/B radiation and winds, cloud collisions, T Tauri outflows, spiral-arm passage. No: heating a cloud, UV evaporation, magnetic fields.' },
      { name: 'Low-mass vs high-mass pre–main-sequence tracks', expand: 'down-then-left vs straight left', desc: '1 M⊙: drops nearly straight down (shrinking, dimming), then turns left (heating) onto the main sequence in ≈ 10⁷ yr. 15 M⊙: moves almost horizontally left in ≈ 10⁴–10⁵ yr.' },
      { name: 'Star vs brown dwarf vs white dwarf', expand: '0.08 M⊙ and "never lit" vs "burned out"', desc: 'Star: ≥ 0.08 M⊙, fuses H. Brown dwarf: under 0.08 M⊙, never ignited. White dwarf: dead core of a low-mass star after fusion ended.' },
      { name: 'Red dwarf (0.08–0.4 M⊙) vs Sun-like star (above 0.4 M⊙)', expand: 'fully convective vs helium core', desc: 'Red dwarf: convection mixes the whole star, all H → He, then fusion stops; never a giant. Above 0.4 M⊙: helium core builds up, shell fusion, giant phase.' },
      { name: 'Gradual helium ignition vs helium flash', expand: 'normal gas vs degenerate core', desc: 'Massive giants: core is normal gas, helium ignites smoothly. Low-mass giants: core is electron-degenerate, can’t expand to cool → runaway helium flash → horizontal branch.' },
      { name: 'Dating a cluster', expand: 'find the turnoff', desc: 'Plot the cluster on an H-R diagram; find where the main sequence bends off (turnoff). The lifetime of stars at that mass = the cluster’s age. Lower turnoff = older.' },
      { name: 'Open vs globular clusters', expand: 'young/loose/disk vs old/bound/halo', desc: 'Open: hundreds–thousands of young, metal-rich stars, unbound, in the disk. Globular: up to a million old, metal-poor stars, bound, in the halo.' },
      { name: 'Using a Cepheid to measure distance', expand: 'period → luminosity → distance', desc: 'Measure the period; read the luminosity from the P–L relation; compare with apparent brightness; the inverse-square law gives the distance.' },
      { name: 'Classifying a close binary', expand: 'how full are the Roche lobes?', desc: 'Neither full = detached; one full = semidetached (mass transfer, e.g., Algol); both full = contact; both overflowing with a shared atmosphere = overcontact (W UMa).' }
    ],
    mnemonics: [
      { name: 'OBAFGKM (hottest → coolest)', mnemonic: 'Oh Baby, A Freaky Good Kinky Massage — starts with the hottest O-face, ends with the coolest "Mmm, I’m spent." The Sun is the G-spot in the middle.', means: 'O → B → A → F → G (Sun) → K → M, decreasing surface temperature.' },
      { name: 'ISM recipe + dust', mnemonic: 'Interstellar space is a cosmic fart: 90% hydrogen, 9% helium (squeaky voice), 1% chunky bits. Dust is a blue-light thief: steals blue first (reddening), steals it all if it’s thick (extinction).', means: '90/9/1 by number (74/25/1 by mass); reddening vs extinction.' },
      { name: 'Nebula colors', mnemonic: 'Red is getting off on its own (emission, ionized by hot stars). Blue is just watching and reflecting (reflection). Dark is the cockblock (dark nebula blocks the light behind).', means: 'Emission = red H II; reflection = blue dust scattering; dark = extinction.' },
      { name: 'Star birth sequence', mnemonic: 'Cold cloud gets horny → Bok globule gets hard → protostar is all foreplay (hot from squeezing, no fusion) → T Tauri premature squirting out both ends → at 10 million degrees it finally goes all the way (main sequence).', means: 'GMC → Bok globule → protostar → pre–MS/T Tauri jets → main sequence at 10⁷ K.' },
      { name: '0.08 M⊙ minimum', mnemonic: 'Under 80 Jupiters the core can’t get it up to 10 million degrees — brown dwarf: heavy breathing, a little glow, then it goes soft and fades.', means: 'Below 0.08 M⊙ no hydrogen fusion → brown dwarf.' },
      { name: 'Mass vs lifetime', mnemonic: 'Massive stars are porn stars — huge, blindingly hot, finished in a few million years. Red dwarfs are tantric monks going for hundreds of billions. The Sun is a dad pacing himself for 10 billion.', means: 'More mass → shorter main-sequence life (3 Myr for 25 M⊙ … 200 Gyr for 0.5 M⊙).' },
      { name: 'Open clusters', mnemonic: 'Open relationship: a few hundred young things who hooked up in the same cloud, still sticky with gas, nobody gravitationally committed — they all drift apart.', means: 'Open cluster = few hundred young stars, often still in gas, unbound.' },
      { name: 'Shell fusion = beer gut', mnemonic: 'Core gets smaller and denser while everything outside bloats and cools — bigger, redder, sweatier, and louder (more luminous) because there’s more of him.', means: 'Core H exhausted → core contracts, H shell fusion, envelope expands & cools → luminous red giant.' },
      { name: 'Helium flash', mnemonic: 'Low-mass cores are degenerate tight-asses: helium turns on at 100 million degrees and they can’t loosen up to cool off, so they blow it all at once — stellar premature ejaculation. Then everyone lies down on the horizontal branch.', means: 'Degenerate core (≈ 0.4–2 M⊙) → explosive He ignition at 10⁸ K → horizontal branch.' },
      { name: 'Cepheid period–luminosity', mnemonic: 'Big bright studs take long slow strokes; little guys go quick. Time the strokes and you know how much he’s packing — and how far away he is from how faint he looks.', means: 'Longer period ↔ higher luminosity → distance.' },
      { name: 'Open vs globular, Pop I vs II', mnemonic: 'Open cluster = frat party (young, loose, everyone wanders off). Globular = retirement-home swingers’ club (a million old-timers, nobody leaves). Pop I = "I’m young and dirty" (metal-rich); Pop II = old farts born before the metal was invented.', means: 'Open: young, unbound, Pop I. Globular: old, bound, Pop II.' },
      { name: 'Close binaries', mnemonic: 'Detached = not touching; semidetached = one slobbering mass onto the other through the inner Lagrange point; contact = pressed together; overcontact = sharing one sweaty atmosphere.', means: 'Roche-lobe filling: none / one (mass transfer) / both / both overflowing.' }
    ],
    diagrams: [
      { title: 'H-R diagram regions', visual: <HRDiagram maxWidth={420} />, caption: 'Hot on the left, luminous at the top; main sequence, giants, supergiants, white dwarfs.' },
      { title: 'Pre–main-sequence tracks', visual: <HRDiagram mode="birth" maxWidth={420} />, caption: '1 M⊙: down then left (≈ 10⁷ yr). 15 M⊙: straight left (≈ 10⁴–10⁵ yr).' },
      { title: 'The Sun after the main sequence', visual: <HRDiagram mode="giant" maxWidth={420} />, caption: '1 red giant (shell H) → 2 helium flash → 3 horizontal branch (core He + shell H) → 4 AGB → 5 planetary nebula → 6 white dwarf.' },
      { title: 'Instability strip', visual: <HRDiagram mode="strip" maxWidth={420} />, caption: 'Stars crossing the strip pulsate: Cepheids high, RR Lyrae on the horizontal branch.' },
      { title: 'Main-sequence lifetimes', visual: <LifetimeBars maxWidth={420} />, caption: 'Table 13-2: higher mass → shorter life.' }
    ]
  },
  questions: [
    // ===================== Past quiz questions (packet order) =====================
    {
      source: 'Quiz 12 #1',
      type: 'mcq',
      q: 'Most interstellar matter is too cold to be observed optically. Its radiation can be detected in which part of the electromagnetic spectrum?',
      choices: ['gamma ray', 'ultraviolet', 'infrared', 'X ray'],
      correct: 2,
      difficulty: 'E',
      explanation: 'Interstellar gas and dust are cold — tens of kelvins or less. Wien’s law (Ch 4) says the colder an object, the longer the wavelength at which it glows, so cold dust radiates mainly in the infrared (and cold molecules in the radio). That is why the infrared image of Orion (Fig 13-2b) shows gas and dust spread across far more of the sky than the visible-light photo.\n• "gamma ray" — gamma rays come from the most violent, highest-energy events (nuclear processes, supernovae), not from cold clouds.\n• "ultraviolet" — UV comes from very hot sources (tens of thousands of K), like the O and B stars that light up H II regions.\n• "X ray" — X-rays need gas at millions of kelvins, like the Cygnus Loop supernova remnant or the solar corona.',
      takeaway: 'Match temperature to wavelength: cold (tens of K) → infrared/radio; thousands of K → visible; tens of thousands of K → ultraviolet; millions of K → X-rays. Questions about "cold" interstellar matter point to infrared or radio.'
    },
    {
      source: 'Quiz 12 #2',
      type: 'mcq',
      q: 'In which part of the electromagnetic spectrum are molecules most easily detected?',
      choices: ['visible light', 'radio waves', 'X rays', 'ultraviolet light'],
      correct: 1,
      difficulty: 'E',
      explanation: 'Molecules in cold clouds spin, and each change in their spin rate emits or absorbs a photon of a specific, very low energy — a radio (millimeter-to-centimeter) wavelength. Radio waves also pass straight through dust, so radio telescopes see molecules deep inside clouds. Most of the 190+ known interstellar molecules (CO, H₂O, NH₃, even alcohol) were identified by their radio spectral lines.\n• "visible light" — cold molecules don’t emit visible light, and the dust in molecular clouds blocks it anyway.\n• "X rays" — gas hot enough to emit X-rays (millions of K) would tear molecules apart.\n• "ultraviolet light" — UV photons break molecules apart; molecules survive only inside dark clouds shielded from UV.',
      takeaway: 'Molecules → radio; dust → infrared; hot ionized gas → visible/UV emission lines. If a question asks how we detect molecules or map molecular clouds, answer radio.'
    },
    {
      source: 'Quiz 12 #3',
      type: 'mcq',
      q: 'What is a typical size for a giant molecular cloud?',
      choices: ['100 ly across', '1000 ly across', 'anything up to about 1 ly across', '10 ly across'],
      correct: 0,
      difficulty: 'M',
      explanation: 'Giant molecular clouds are the largest cold-gas structures where stars form: typically tens to a few hundred light-years across (≈ 100 ly is the standard figure), holding hundreds of thousands to millions of solar masses of gas at 10–20 K. Inside them are smaller nebulae (≈ 10 ly, like the 16-ly Orion Nebula) and tiny dense cores and Bok globules (≈ 1 ly) where individual stars form.\n• "1000 ly across" — too large; that is the scale of a chunk of a spiral arm (or an old, spread-out supernova remnant like the 2300-ly Gum Nebula).\n• "anything up to about 1 ly across" — that is a Bok globule or dense core, the seed of one star or a small group.\n• "10 ly across" — that is the size of a single nebula such as the Orion Nebula, not a giant molecular cloud.',
      takeaway: 'Keep a size ladder: Bok globule/dense core ≈ 1 ly → nebula ≈ 10 ly → giant molecular cloud ≈ 100 ly → Milky Way disk ≈ 100,000 ly.'
    },
    {
      source: 'Quiz 12 #4',
      type: 'mcq',
      q: 'There are several mechanisms that can trigger star formation in a cold, dark nebula. In each mechanism, the key to star formation is',
      choices: [
        'bathing the cold, dark nebula in ultraviolet radiation and sweeping away some of the colder material.',
        'compressing the gas and dust so that gravitation will overcome the gas pressure.',
        'heating the gas so that gas pressure will overcome gravitation.',
        'subjecting the dark nebula to an intense magnetic field so that supersonic jets will form.'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'A cloud collapses only when its own gravity beats the outward push of its gas pressure (a "Jeans unstable" cloud). Squeezing the gas raises its density, which strengthens gravity more than it raises pressure, so every trigger — a supernova shock, O/B-star radiation and winds, a collision between clouds, passage through a spiral arm — works by compressing the gas.\n• "bathing ... in ultraviolet radiation and sweeping away ..." — UV heats and evaporates gas; in the Eagle Nebula’s pillars it is actually shutting star formation down.\n• "heating the gas so that gas pressure will overcome gravitation" — the opposite of what’s needed; if pressure wins, the cloud stays puffed up.\n• "intense magnetic field so that supersonic jets will form" — magnetic fields resist collapse, and jets are a result of star formation (T Tauri stars), not its cause.',
      takeaway: 'Star formation is a tug-of-war: gravity pulls in, pressure pushes out. Anything that compresses or cools a cloud helps gravity win; anything that heats it helps pressure win and stops star formation.'
    },
    {
      source: 'Quiz 12 #5',
      type: 'mcq',
      q: 'How do massive stars normally end their lives?',
      choices: [
        'Massive stars gradually shrink to the size of Earth.',
        'We don’t know how massive stars normally end their lives since their lifetimes are longer than the age of the universe.',
        'Massive stars collapse and become black holes.',
        'Massive stars explode.'
      ],
      correct: 3,
      difficulty: 'E',
      explanation: 'Stars born with more than about 8 M⊙ fuse elements all the way up to iron; then the iron core collapses in a fraction of a second and the rest of the star is blown apart in a Type II supernova (Ch 14). The collapsed core survives as a neutron star or, for the most massive stars, a black hole — but the normal ending is an explosion.\n• "gradually shrink to the size of Earth" — that is the fate of low-mass stars like the Sun, whose exposed cores become Earth-sized white dwarfs.\n• "lifetimes are longer than the age of the universe" — backwards: that describes red dwarfs. Massive stars live only millions of years (25 M⊙: 3 million years).\n• "collapse and become black holes" — only the cores of the most massive stars become black holes, and even those stars normally explode first; simple collapse is not the normal ending.',
      takeaway: 'Under about 8 M⊙ a star goes out with a whimper (planetary nebula + white dwarf); over 8 M⊙ it goes out with a bang (supernova, leaving a neutron star or black hole).'
    },
    {
      source: 'Quiz 12 #6',
      type: 'mcq',
      q: 'New stars are formed from',
      choices: ['hot supernova remnants.', 'activity around black holes in the centers of galaxies.', 'huge, cool dust and gas clouds.', 'pure energy in free space.'],
      correct: 2,
      difficulty: 'E',
      explanation: 'Stars form inside giant molecular clouds — enormous, cold (≈ 10–20 K), dense clouds of gas and dust. Cold is the key: slow-moving atoms create little pressure, so gravity can pull clumps (Bok globules) together into protostars.\n• "hot supernova remnants" — hot gas has high pressure and resists collapse; a remnant’s shock wave can trigger star formation in a nearby cold cloud, but the hot remnant itself doesn’t make stars.\n• "activity around black holes in the centers of galaxies" — black holes heat and disrupt gas; stars form throughout the disk wherever cold clouds exist.\n• "pure energy in free space" — stars are built from existing matter (mostly hydrogen and helium from the Big Bang), not conjured out of energy.',
      takeaway: 'Stellar birthplaces are always cold, dense, dusty molecular clouds — dark in visible light, bright in infrared and radio.'
    },
    {
      source: 'Quiz 12 #7',
      type: 'mcq',
      q: 'What are the two most abundant elements in the universe?',
      choices: ['hydrogen and carbon', 'hydrogen and oxygen', 'hydrogen and helium', 'nitrogen and oxygen'],
      correct: 2,
      difficulty: 'E',
      explanation: 'Hydrogen and helium were made in the Big Bang and still dominate: the interstellar medium is ≈ 74% hydrogen and 25% helium by mass (90% and 9% by number), with everything heavier ("metals") only ≈ 1%. Stars have the same basic mix.\n• "hydrogen and carbon" — carbon is a common heavy element but far behind helium.\n• "hydrogen and oxygen" — oxygen is the most common heavy element, yet still around the 1% level, not second place.\n• "nitrogen and oxygen" — that is Earth’s air (78% N₂, 21% O₂), an Earth-centric trap.',
      takeaway: 'Cosmic composition is ≈ ¾ hydrogen, ¼ helium, and a 1–2% sprinkle of everything else. Any "most abundant" question about stars, gas clouds or the universe = hydrogen, then helium.'
    },
    {
      source: 'Quiz 12 #8',
      type: 'mcq',
      q: 'Which of the following mechanisms is not considered to be a way in which star formation is triggered or started?',
      choices: [
        'collisions between interstellar clouds',
        'heating of an interstellar cloud by radiation from embedded young stars',
        'compression of an interstellar cloud by the shock waves from supernova explosion',
        'compression of an interstellar cloud by the pressure of light from nearby stars'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'Star formation needs compression so gravity can overcome gas pressure. Heating a cloud does the opposite: it speeds up the atoms, raises the pressure and helps the cloud resist collapse (young stars embedded in a cloud actually disperse it). The other three all squeeze gas.\n• "collisions between interstellar clouds" — a real trigger: gas is compressed where the clouds meet.\n• "shock waves from supernova explosion" — a real trigger: the blast wave piles up gas ahead of it.\n• "pressure of light from nearby stars" — a real trigger: radiation and high-speed particles from O and B stars push on nearby gas and drive shock waves deeper into the cloud (Fig 13-18, OB associations).',
      takeaway: 'Triggers COMPRESS (supernova shocks, O/B-star radiation and winds, cloud collisions, spiral-arm passage, T Tauri outflows). HEATING alone is never a trigger because it raises the pressure that resists gravity.'
    },
    {
      source: 'Quiz 12 #9',
      type: 'mcq',
      q: 'What is a protostar?',
      choices: [
        'sphere of gas after collapse from an interstellar cloud but before nuclear reactions have begun',
        'small interstellar cloud before it collapses to become a star',
        'star near the end of its life before it explodes as a supernova',
        'shell of gas left behind from the explosion of a star as a supernova'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'A protostar is a clump that has collapsed out of a molecular cloud and is still contracting and pulling in matter, but whose core is not yet hot enough for nuclear fusion. It glows (mostly in infrared) only because contraction turns gravitational energy into heat.\n• "small interstellar cloud before it collapses" — that is a dense core or Bok globule, the stage before a protostar.\n• "star near the end of its life before it explodes" — that is a red supergiant, the opposite end of a massive star’s life.\n• "shell of gas left behind from the explosion" — that is a supernova remnant, like the Cygnus Loop.',
      takeaway: 'Pro- means "before": a protostar is a star-to-be powered by contraction, not fusion. No fusion yet = protostar or pre–main-sequence star; core hydrogen fusion = main sequence.'
    },
    {
      source: 'Quiz 12 #10',
      type: 'mcq',
      q: 'What event occurs at the end of the protostar stage of a star’s life?',
      choices: [
        'The star explodes, forming a supernova remnant.',
        'Gas is spun off from the star’s equator, from which planets may form.',
        'Nuclear reactions begin in the star’s core, converting hydrogen into helium.',
        'The star begins a long period of contraction in which gravitational energy is converted into heat.'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'The pre-stellar phase ends when the contracting object’s core reaches about 10 million K and hydrogen fusion turns on. Fusion supplies the pressure that halts contraction; the star settles into hydrostatic equilibrium and joins the main sequence.\n• "The star explodes, forming a supernova remnant" — explosions end the lives of massive stars, not their infancy.\n• "Gas is spun off from the star’s equator ..." — a disk does form around protostars, but it forms during the protostar stage from the rotating cloud; it doesn’t mark the end of the stage.\n• "begins a long period of contraction ..." — contraction powered by gravity is what the protostar has been doing all along; it ENDS when fusion starts.',
      takeaway: 'Every stellar stage ends when one energy source runs out or a new one switches on. The end of star birth = hydrogen fusion igniting at about 10⁷ K.',
      keyNote: 'The 11th-edition slides split the pre-fusion phase in two: a protostar becomes a pre–main-sequence star when it stops accreting, and fusion begins at the end of the pre–main-sequence stage. This older test-bank question uses "protostar" for the whole pre-fusion phase, so the intended — and best — answer is still "Nuclear reactions begin in the star’s core." Pick that on the final.'
    },
    {
      source: 'Quiz 12 #11',
      type: 'mcq',
      q: 'At what temperature do nuclear reactions begin in the core of a pre-main-sequence star?',
      choices: ['100 million K', '1 million K', '10 million K', '100,000 K'],
      correct: 2,
      difficulty: 'E',
      explanation: 'Protons repel each other electrically. Only at core temperatures of about 10 million K (10⁷ K) are they moving fast enough to get close enough for the strong force to fuse them. When a pre–main-sequence star’s core reaches that temperature, hydrogen fusion begins and the star joins the main sequence.\n• "100 million K" — that is the ignition temperature for helium fusion in giants (helium nuclei have twice the charge, so they need far more heat).\n• "1 million K" — too cool for core fusion; that’s about the temperature of the Sun’s corona.\n• "100,000 K" — far too cool for any fusion.',
      takeaway: 'Two ignition temperatures to memorize: hydrogen fusion ≈ 10 million K (10⁷ K, start of the main sequence); helium fusion ≈ 100 million K (10⁸ K, inside giants).'
    },
    {
      source: 'Quiz 12 #12',
      type: 'mcq',
      q: 'A protostar of about 1 solar mass is gradually contracting and becoming hotter. This activity causes its position in the Hertzsprung-Russell diagram to shift slowly',
      choices: ['upward and toward the right.', 'downward and toward the left.', 'upward and toward the left.', 'downward and toward the right.'],
      correct: 1,
      difficulty: 'M',
      explanation: 'On the H-R diagram, up = more luminous and left = hotter. A contracting 1 M⊙ protostar shrinks a lot, so its surface area — and its luminosity — drops (down), while its surface heats up (left). Fig 13-13 shows the 1 M⊙ track dropping nearly straight down and then curving left onto the main sequence.\n• "upward and toward the right" — brighter and cooler is a star swelling into a red giant.\n• "upward and toward the left" — brighter and hotter; a contracting 1 M⊙ protostar doesn’t brighten.\n• "downward and toward the right" — dimmer and cooler is an object simply cooling off, like a fading brown dwarf.',
      takeaway: 'Translate H-R motion into physics: down = dimmer (often shrinking), up = brighter (often swelling), left = hotter surface, right = cooler surface. Contracting toward the main sequence = down and/or left; expanding into a giant = up and right.'
    },
    {
      source: 'Quiz 12 #13',
      type: 'mcq',
      q: 'A main-sequence star can be no smaller than 0.08 solar mass. The reason is that',
      choices: [
        'thermonuclear reactions begin so suddenly in stars of less than 0.08 solar mass that the star is disrupted by an explosion.',
        'protostars of less than 0.08 solar mass cannot form.',
        'protostars of less than 0.08 solar mass are not massive enough to contract.',
        'the temperature in a contracting protostar of less than 0.08 solar mass does not become high enough for nuclear reactions to start.'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'Below about 0.08 M⊙ (≈ 80 Jupiter masses), gravity can’t squeeze the core hard enough to reach the 10 million K needed to fuse hydrogen — contraction is halted by electron degeneracy pressure first. The object glows dimly from leftover heat of contraction and fades: a brown dwarf.\n• "reactions begin so suddenly ... disrupted by an explosion" — in small objects fusion never begins at all.\n• "cannot form" — they do form; brown dwarfs are observed (Gliese 229B, 2M1207A, 30+ in the Rho Ophiuchi cloud).\n• "not massive enough to contract" — they do contract and heat up; they just stop short of ignition temperature.',
      takeaway: 'Mass sets core temperature. 0.08 M⊙ divides stars (core reaches 10⁷ K and fuses hydrogen) from brown dwarfs (never ignite).'
    },
    {
      source: 'Quiz 12 #14',
      type: 'mcq',
      q: 'A brown dwarf is a(n)',
      choices: [
        'object intermediate between a planet and a star, with not enough mass to begin nuclear reactions in its core.',
        'general name for an object similar to the planet Jupiter.',
        'star whose blackbody spectrum peaks in the brown region of the visible spectrum.',
        'star of less than about 1.5 solar masses at the very end of its life, after it has cooled to near invisibility.'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'A brown dwarf is a "failed star": more massive than a giant planet (roughly 13 to 80 Jupiter masses) but under the 0.08 M⊙ needed to sustain hydrogen fusion. It glows dimly, mostly in infrared, from heat left over from contraction (Gliese 229B’s surface is only ≈ 1000 K).\n• "general name for an object similar to Jupiter" — Jupiter is a planet; brown dwarfs are tens of times more massive (though squeezed to about Jupiter’s size).\n• "spectrum peaks in the brown region" — there is no "brown" region of the spectrum; brown dwarfs peak in the infrared. "Brown" just means very dim and cool.\n• "at the very end of its life, after it has cooled to near invisibility" — that describes a cooling white dwarf (a dead star), not an object that never ignited.',
      takeaway: 'Brown dwarf = never lit (born too small). White dwarf = burned out (the dead core of a low-mass star). Don’t confuse the two "dwarfs."'
    },
    {
      source: 'Quiz 12 #15',
      type: 'mcq',
      q: 'In a group of stars with a range of masses, stars with different mass',
      choices: [
        'leave the main sequence of the Hertzsprung-Russell diagram at different times after their birth.',
        'have about the same age, as massive stars burn their fuel more rapidly than low-mass stars.',
        'all go through the supernova phase of evolution at varying times after their births.',
        'all pass, at some stage in their evolution, through one particular point on the Hertzsprung-Russell diagram, occupied at present by the Sun.'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'Stars in a cluster are born at about the same time but evolve at rates set by mass: the most massive stars use up their core hydrogen first and peel off the main sequence first, followed by progressively lower-mass stars. That is exactly why a cluster’s turnoff point reveals its age.\n• "have about the same age, as massive stars burn their fuel more rapidly" — the reasoning is garbled: faster fuel use makes massive stars die younger; it doesn’t make stars the same age.\n• "all go through the supernova phase" — only stars above about 8 M⊙ become supernovae.\n• "all pass ... through one particular point ... occupied by the Sun" — each mass follows its own track (Figs 13-13, 13-25b); a 9 M⊙ star never passes the Sun’s spot.',
      takeaway: 'Same birthday, different death dates: in a cluster the high-mass stars leave the main sequence first, so the most massive star still on the main sequence (the turnoff) gives the cluster’s age.'
    },
    {
      source: 'Quiz 12 #16',
      type: 'mcq',
      q: 'The definition of a main-sequence star is a star',
      choices: [
        'with a surface temperature equal to that of the Sun.',
        'in which nuclear fusion reactions generate sufficient energy to oppose further condensation of the star.',
        'whose age after birth is about 1 million years.',
        'with a luminosity precisely equal to that of the Sun.'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'A main-sequence star is defined by its energy source and balance: core hydrogen fusion supplies exactly enough pressure to hold up the star’s weight, so contraction stops (hydrostatic equilibrium). That stable balance lasts about 90% of a star’s life.\n• "surface temperature equal to that of the Sun" — main-sequence stars range from ≈ 3000 K (M) to 35,000+ K (O).\n• "age after birth is about 1 million years" — main-sequence stars range from newborn to over 13 billion years old.\n• "luminosity precisely equal to that of the Sun" — main-sequence luminosities range from ≈ 10⁻³ to over 10⁵ L⊙.',
      takeaway: 'Main sequence = core hydrogen fusion + hydrostatic equilibrium (pressure balances gravity). It is defined by physics, not by any particular temperature, luminosity or age.'
    },
    {
      source: 'Quiz 12 #17',
      type: 'mcq',
      q: 'What major physical process is taking place inside stars that are on the main sequence in the Hertzsprung-Russell diagram?',
      choices: [
        'Hydrogen is being converted to helium in their cores.',
        'Hydrogen is being converted to helium in a shell around the helium-rich core.',
        'Helium is being converted to carbon in their cores.',
        'The gas is contracting gravitationally without nuclear reactions taking place.'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'Every main-sequence star, O through M, is converting hydrogen into helium in its core — that is what puts it on the main sequence.\n• "in a shell around the helium-rich core" — hydrogen shell fusion is the red-giant stage, after core hydrogen runs out.\n• "Helium is being converted to carbon in their cores" — core helium fusion comes later, in giants and horizontal-branch stars, at ≈ 10⁸ K.\n• "contracting gravitationally without nuclear reactions" — that is a protostar or pre–main-sequence star.',
      takeaway: 'Label each stage by WHERE and WHAT is fusing: core H = main sequence; shell H = red giant; core He + shell H = horizontal branch / helium-burning giant; no fusion = protostar or dead remnant.'
    },
    {
      source: 'Quiz 12 #18',
      type: 'mcq',
      q: 'All stars on the main sequence',
      choices: [
        'generate energy by hydrogen fusion in their centers.',
        'have approximately the same age, to within a few million years.',
        'are changing slowly in size, by gravitational contraction.',
        'are at a late stage of evolution, after the red giant stage.'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'The one thing all main-sequence stars share is core hydrogen fusion. They differ in mass, temperature, luminosity, size and age, but they are all in the same longest phase of life.\n• "approximately the same age" — the main sequence includes newborn O stars and 10-billion-year-old red dwarfs.\n• "changing slowly in size, by gravitational contraction" — contraction powers pre–main-sequence stars; main-sequence stars are in equilibrium.\n• "late stage ... after the red giant stage" — the main sequence is middle age, BEFORE the giant phase.',
      takeaway: 'If a question says "all main-sequence stars …", the safe common thread is "fuse hydrogen into helium in their cores, in hydrostatic equilibrium."'
    },
    {
      source: 'Quiz 12 #19',
      type: 'mcq',
      q: 'The stars that last longest are the stars',
      choices: [
        'with the largest luminosity and highest temperature since they take the longest to cool down to invisibility.',
        'with the largest mass, that is, the largest amount of fuel.',
        'with the smallest mass.',
        'of intermediate mass; small-mass stars have little fuel and burn out quickly, while very massive stars burn their fuel very rapidly.'
      ],
      correct: 2,
      difficulty: 'E',
      explanation: 'A star’s fuel grows with its mass, but its luminosity (rate of fuel use) grows much faster — roughly as M³ to M⁴. A 25 M⊙ star has 25× the Sun’s fuel but shines 80,000× brighter, so it lasts ≈ 3 million years; a 0.5 M⊙ red dwarf shines at 0.03 L⊙ and lasts ≈ 200 billion years (Table 13-2).\n• "largest luminosity and highest temperature ..." — high luminosity means the fuel is burning fastest; these stars die youngest.\n• "largest mass, that is, the largest amount of fuel" — more fuel, but burned disproportionately faster.\n• "intermediate mass ..." — a tempting compromise, but lifetime keeps increasing all the way down to the smallest stars.',
      takeaway: 'Lifetime ≈ fuel ÷ burn rate ≈ M ÷ L, and L rises much faster than M. The smaller the star, the longer it lives — always.'
    },
    {
      source: 'Quiz 12 #20',
      type: 'mcq',
      q: 'What is the most important property of a star that governs its evolution and lifetime?',
      choices: ['mass', 'surface temperature', 'abundance of heavy elements', 'speed of rotation'],
      correct: 0,
      difficulty: 'E',
      explanation: 'A star’s mass at birth sets its core temperature and pressure, and therefore its luminosity, surface temperature, place on the main sequence, lifetime, which elements it can fuse and how it dies (white dwarf, neutron star or black hole).\n• "surface temperature" — a result of mass (on the main sequence, more mass → hotter), not the cause.\n• "abundance of heavy elements" — composition (Population I vs II) has only a modest effect.\n• "speed of rotation" — affects details (shape, mass loss), not the main evolutionary path.',
      takeaway: 'When asked what controls a star’s life, lifetime, luminosity or fate, the answer is MASS; composition and rotation are second-order details.'
    },
    // ===================== New questions (block order) =====================
    {
      source: 'New · Toolkit: spectral classes & the H-R diagram',
      type: 'mcq',
      q: 'Which list puts the spectral classes in order from hottest to coolest?',
      choices: ['M K G F A B O', 'O B A F G K M', 'A B F G K M O', 'O B F A G M K'],
      correct: 1,
      difficulty: 'E',
      explanation: 'The spectral sequence runs O (hottest, over 30,000 K, blue) → B → A → F → G (the Sun, ≈ 5800 K) → K → M (coolest, red). The letters are a historical leftover, but the order follows surface temperature, which controls which absorption lines appear.\n• "M K G F A B O" — correct letters, but coolest-to-hottest (reversed).\n• "A B F G K M O" — alphabetical-ish; O belongs at the hot end, not the cool end.\n• "O B F A G M K" — scrambled: A is hotter than F, and K is hotter than M.',
      takeaway: 'OBAFGKM is always hottest → coolest. If a question lists stars by class, O/B are hot, blue and (on the main sequence) massive and short-lived; K/M are cool, red and long-lived.'
    },
    {
      source: 'New · The interstellar medium: the raw material between the stars',
      type: 'mcq',
      q: 'Why do stars seen through a dusty interstellar cloud look redder than they really are?',
      choices: [
        'The dust absorbs red light and re-emits it as blue light.',
        'The stars are moving away from us, so their light is redshifted.',
        'Dust grains scatter short-wavelength blue light out of the beam more than long-wavelength red light.',
        'Cold interstellar hydrogen emits red light that adds to the starlight.'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'Interstellar dust grains are about the size of a wavelength of blue light, so they scatter blue light out of the line of sight far more effectively than red light. What reaches us is depleted in blue and looks redder — interstellar reddening. More dust in the way (e.g., the more distant NGC 3603) means redder light.\n• "absorbs red light and re-emits it as blue light" — backwards; red light passes through more easily, and that would make objects look bluer.\n• "moving away from us, so their light is redshifted" — redshift is a Doppler shift of spectral lines caused by motion, not by dust; reddening doesn’t move the lines.\n• "cold interstellar hydrogen emits red light" — cold neutral hydrogen doesn’t glow red; red H-alpha comes from ionized gas near hot stars (emission nebulae).',
      takeaway: 'Dust picks on blue: it scatters blue light (reddening, and blue reflection nebulae) and, in bulk, blocks all light (extinction). Don’t confuse dust reddening with Doppler redshift.'
    },
    {
      source: 'New · Nebulae: emission, reflection & dark — plus molecular clouds and supernova remnants',
      type: 'mcq',
      q: 'The Pleiades are surrounded by a faint bluish haze. What kind of nebula is it, and why is it blue?',
      choices: [
        'An emission nebula; hydrogen atoms ionized by the stars glow blue.',
        'A reflection nebula; dust grains scatter the stars’ blue light toward us more effectively than red light.',
        'A dark nebula; it absorbs every color except blue.',
        'A supernova remnant; hot expanding gas emits blue X-rays.'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'The Pleiades are drifting through a pre-existing dusty cloud. The dust doesn’t glow on its own; it scatters the stars’ light, and blue is scattered most (the same reason Earth’s sky is blue). That is a reflection nebula.\n• "emission nebula; ... glow blue" — emission nebulae glow mainly RED (H-alpha) and need ionizing UV from O stars; the Pleiades’ B stars light a reflection nebula instead.\n• "dark nebula; it absorbs every color except blue" — dark nebulae block light and appear black; they don’t pick out blue.\n• "supernova remnant; ... blue X-rays" — X-rays are invisible to the eye and have no color; the Pleiades are a young open cluster, not an explosion site.',
      takeaway: 'Blue haze around stars = reflection nebula (dust scattering starlight). Red glow = emission nebula (ionized hydrogen). Black silhouette = dark nebula.'
    },
    {
      source: 'New · Nebulae: emission, reflection & dark — plus molecular clouds and supernova remnants',
      type: 'mcq',
      q: 'The Horsehead Nebula appears as a dark silhouette against a glowing red background (IC 434). Why does the background glow red?',
      choices: [
        'Dust grains scatter red light from distant galaxies toward us.',
        'It reflects light from the red supergiant Betelgeuse.',
        'It is a supernova remnant heated to millions of kelvins.',
        'Ultraviolet light from young, hot O and B stars ionizes its hydrogen, which glows red as electrons recombine with protons.'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'IC 434 is an emission nebula (an H II region). Ultraviolet photons from hot young stars knock electrons off hydrogen atoms; when electrons recombine with protons they cascade down energy levels and emit light, most strongly the red H-alpha line at 656 nm. The Horsehead is a cold, dense dust cloud standing in front of it and blocking that light.\n• "Dust grains scatter red light from distant galaxies" — dust scatters blue best, and that would make a faint reflection nebula, not a bright red glow.\n• "reflects light from ... Betelgeuse" — reflection nebulae look blue, and the nebula is energized by nearby hot stars, not a distant red supergiant.\n• "supernova remnant heated to millions of kelvins" — gas that hot shines mainly in X-rays (like the Cygnus Loop); IC 434 is a star-forming region.',
      takeaway: 'Red nebular glow = hydrogen ionized by UV from hot O/B stars (emission/H II region). It is the gas itself emitting light, not reflecting it.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'Bok globules are',
      choices: [
        'small, dense, dark clouds of gas and dust in which stars are forming.',
        'shells of gas ejected by dying red giants.',
        'hot, ionized hydrogen regions surrounding O and B stars.',
        'spherical clusters of old stars in the galactic halo.'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'Bok globules are small (≈ 1 ly), dense, cold dark nebulae inside larger molecular clouds. They are dense enough to collapse, and infrared images (like L1014 in Fig 13-9) show protostars forming inside them. In the Rosette Nebula they appear as dark blobs silhouetted against glowing gas.\n• "shells of gas ejected by dying red giants" — that describes planetary nebulae or mass-loss shells (Ch 14).\n• "hot, ionized hydrogen regions" — that is an H II region (emission nebula), the opposite of a cold dark globule.\n• "spherical clusters of old stars in the halo" — that is a globular cluster.',
      takeaway: 'Bok globule = a small, dark, dense cocoon where a star (or a few) is being born. Dark + dense + cold = star formation.'
    },
    {
      source: 'New · From cloud to protostar to main-sequence star',
      type: 'mcq',
      q: 'Why are protostars usually studied with infrared telescopes rather than visible-light telescopes?',
      choices: [
        'Protostars are too hot to emit any visible light.',
        'Protostars emit only radio waves.',
        'The cool protostar emits mostly infrared, and infrared passes through the surrounding dust that blocks visible light.',
        'Visible light from protostars is Doppler-shifted into the infrared by their rapid motion through space.'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'A protostar is buried in the dusty cloud it formed from. Dust absorbs and scatters visible light but lets longer infrared wavelengths through; the warm dust and the protostar itself also radiate mostly in the infrared. That is why L1014 looks empty in visible light but shows a protostar in infrared, and why Spitzer found 300+ protostars in RCW 49.\n• "too hot to emit any visible light" — protostars are relatively cool, and hot objects emit plenty of visible light anyway.\n• "emit only radio waves" — molecules in the surrounding cloud emit radio, but the protostar and warm dust are infrared sources.\n• "Doppler-shifted into the infrared" — protostars don’t move nearly fast enough for that; the issue is dust and temperature.',
      takeaway: 'Anything hidden in dust (protostars, the Galactic center, star-forming regions) is best seen in infrared (or radio), because longer wavelengths slip past dust grains.'
    },
    {
      source: 'New · From cloud to protostar to main-sequence star',
      type: 'mcq',
      q: 'Pre–main-sequence stars of many different masses begin contracting at about the same time in a cluster. Which of them reach the main sequence first?',
      choices: [
        'The most massive ones (O and B stars), in only about 10⁴–10⁵ years.',
        'The least massive ones (M stars), because they have less material to heat.',
        'All of them arrive together, about 10 million years later.',
        'Sun-like G stars, because they have the ideal temperature for fusion.'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'Stronger gravity in massive protostars compresses and heats their cores much faster, so O and B stars reach 10 million K and join the main sequence within about 10⁴–10⁵ years (Fig 13-13). A 1 M⊙ star takes on the order of 10 million years, and the least massive stars take longest — which is why young clusters like NGC 2264 still have their cool, low-mass stars sitting above the main sequence.\n• "The least massive ones" — backwards; less mass means weaker gravity and slower contraction.\n• "All of them arrive together" — the dashed age lines in Fig 13-13 show very different arrival times.\n• "Sun-like G stars" — there is no "ideal" temperature advantage; arrival time depends on mass.',
      takeaway: 'Massive stars do everything fast: they reach the main sequence first, leave it first and die first. Low-mass stars are slow at every stage.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'Young pre–main-sequence stars of spectral classes G, K and M that are vigorously ejecting gas, often in two oppositely directed jets, are called',
      choices: ['Cepheid variables.', 'RR Lyrae stars.', 'T Tauri stars.', 'horizontal-branch stars.'],
      correct: 2,
      difficulty: 'E',
      explanation: 'T Tauri stars (named for the first example, in Taurus) are pre–main-sequence G, K and M stars in the final stage of contraction. They throw off large amounts of matter in strong winds and opposed jets (HH 30, Fig 13-14), clearing away the gas and dust cocoon around them.\n• "Cepheid variables" — luminous pulsating giants, much later in life.\n• "RR Lyrae stars" — low-mass horizontal-branch pulsators, also late in life.\n• "horizontal-branch stars" — stars fusing helium in their cores after the helium flash, not newborns.',
      takeaway: 'Jets + young + G/K/M + not yet on the main sequence = T Tauri star. The jets and winds help clear the birth cocoon and can trigger more star formation.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'Which description best fits an open cluster such as the Pleiades?',
      choices: [
        'Up to a million old, metal-poor stars held tightly together in a spherical swarm.',
        'A few hundred to a few thousand young stars that formed together in the disk, often still near their gas, and that will gradually drift apart.',
        'Two stars that share a common outer atmosphere.',
        'A loose group of white dwarfs left over from planetary nebulae.'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'Open clusters form when a giant molecular cloud produces hundreds or thousands of stars together. They are young, sit in the Galaxy’s disk, are often still associated with the gas they formed from, and are gravitationally unbound — their stars eventually drift apart. The Pleiades: ≈ 500 stars, ≈ 100 million years old.\n• "Up to a million old, metal-poor stars ..." — that is a globular cluster.\n• "Two stars that share a common outer atmosphere" — that is an overcontact binary.\n• "A loose group of white dwarfs" — white dwarfs are dead remnants, not a cluster type.',
      takeaway: 'Open cluster = young, few hundred to few thousand stars, disk, unbound. Globular cluster = old, up to a million stars, halo, bound.'
    },
    {
      source: 'New · Stellar nurseries: T Tauri stars, open clusters, H II regions & triggered star formation',
      type: 'mcq',
      q: 'How can a group of young O and B stars (an OB association) trigger the formation of new stars?',
      choices: [
        'Their ultraviolet radiation and high-speed particles drive shock waves that compress gas deeper in the molecular cloud.',
        'Their gravity pulls the entire molecular cloud into a single giant star.',
        'They heat the surrounding cloud so its gas pressure overcomes gravity.',
        'They absorb the cloud’s dust, making the remaining gas cold enough to collapse.'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'O and B stars emit intense UV and powerful winds. These push on and shock the neighboring gas, compressing it until gravity wins and new stars form. The wave of star formation works its way deeper into the cloud, leaving older stars behind (Fig 13-18; Cone Nebula inset).\n• "pull the entire molecular cloud into a single giant star" — clouds fragment into many stars; no star gathers a whole cloud.\n• "heat the surrounding cloud so its gas pressure overcomes gravity" — that would PREVENT collapse (and near the stars, UV does evaporate gas, as in the Eagle pillars).\n• "absorb the cloud’s dust" — stars don’t vacuum up dust; their radiation heats and disperses it.',
      takeaway: 'Massive stars trigger star formation only by COMPRESSING gas (shock waves); where they merely heat or evaporate gas, they shut star formation down.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'A typical star spends about what fraction of its total lifetime as a main-sequence star?',
      choices: ['about 1%', 'about 10%', 'about 50%', 'about 90%'],
      correct: 3,
      difficulty: 'E',
      explanation: 'Core hydrogen fusion is the longest, most stable phase of a star’s life because hydrogen is the most plentiful fuel and fusing it releases the most energy per kilogram. Every later stage (shell fusion, helium fusion, and so on) burns less efficient fuel faster, so together they take only about 10% of the life. That is also why about 90% of the stars we see lie on the main sequence.\n• "about 1%" — that is closer to the time spent as a protostar or in the giant stages’ fastest phases.\n• "about 10%" — that is roughly the post–main-sequence share, not the main-sequence share.\n• "about 50%" — far too low; the Sun will spend ≈ 10 of its ≈ 11–12 billion active years on the main sequence.',
      takeaway: 'Main sequence ≈ 90% of a star’s life → ≈ 90% of stars are main-sequence stars. Later stages are brief by comparison, which is why giants are rarer.'
    },
    {
      source: 'New · The main sequence: mass limits, lifetimes & red dwarfs',
      type: 'mcq',
      q: 'A 25 M⊙ O star stays on the main sequence for about 3 million years, while the Sun stays about 10 billion years. Why does the star with 25 times more fuel die thousands of times sooner?',
      choices: [
        'It fuses helium instead of hydrogen on the main sequence.',
        'Its fuel is mostly heavy elements that cannot fuse.',
        'Massive stars lose most of their mass in their first million years.',
        'Its luminosity is about 80,000 times the Sun’s, so it burns fuel far faster than its extra fuel can make up for.'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'Lifetime ≈ fuel ÷ rate of use. The 25 M⊙ star has 25× the fuel, but its much hotter, denser core fuses hydrogen so fast that it shines ≈ 80,000 L⊙ (Table 13-2). 25 ÷ 80,000 ≈ 1/3000 of the Sun’s lifetime → about 3 million years.\n• "It fuses helium instead of hydrogen" — all main-sequence stars, including O stars, fuse hydrogen in their cores.\n• "Its fuel is mostly heavy elements" — massive stars are made of the same ≈ 74% hydrogen mix as everything else.\n• "lose most of their mass in their first million years" — very massive stars do lose mass in winds, but that isn’t why they die young; their enormous burn rate is.',
      takeaway: 'More mass → disproportionately more luminosity → shorter life. When comparing lifetimes, divide fuel (mass) by burn rate (luminosity).'
    },
    {
      source: 'New · The main sequence: mass limits, lifetimes & red dwarfs',
      type: 'mcq',
      q: 'Red dwarfs (0.08–0.4 M⊙) differ from the Sun in that they',
      choices: [
        'are fully convective, so eventually all their hydrogen becomes helium, and they never become giants.',
        'fuse helium in their cores from birth.',
        'have the hottest cores of all main-sequence stars.',
        'are the rarest stars in the Galaxy.'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'In red dwarfs, convection reaches all the way through the star, carrying helium out of the core and fresh hydrogen in (Fig 13-21). They convert their entire mass to helium over hundreds of billions of years and then stop — they never get hot enough to fuse helium, so they never become giants. None has yet left the main sequence.\n• "fuse helium in their cores from birth" — they fuse hydrogen like all main-sequence stars, and they never reach helium-fusion temperatures.\n• "have the hottest cores" — they have the LOWEST core temperatures, which is why they are so dim.\n• "are the rarest stars" — they are the MOST common stars in the Galaxy.',
      takeaway: 'Red dwarfs: smallest, coolest, dimmest, most common, fully convective, longest-lived, and they never become giants.'
    },
    {
      source: 'New · Leaving the main sequence: red giants & helium fusion',
      type: 'mcq',
      q: 'When a 1 M⊙ star runs out of hydrogen in its core, what happens next?',
      choices: [
        'Helium immediately begins to fuse in the core.',
        'The star explodes as a supernova.',
        'The core contracts and heats while hydrogen fusion begins in a shell around it, and the outer layers expand into a red giant.',
        'The whole star shrinks directly into a white dwarf.'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'With core fusion fading, the helium core can’t support the star’s weight, so it contracts and heats. That heats the hydrogen just outside the core enough to fuse (hydrogen shell fusion). Energy from the shell pushes the outer layers outward; the star swells, its surface cools, and it becomes a luminous red giant.\n• "Helium immediately begins to fuse" — the core is far below the 10⁸ K helium needs; it must contract and heat for a long time first.\n• "explodes as a supernova" — only stars above about 8 M⊙ end that way, and only after fusing up to iron.\n• "shrinks directly into a white dwarf" — the white dwarf comes at the very end, after the giant stages and the planetary nebula.',
      takeaway: 'Core fuel gone → core contracts and heats → fusion moves to a shell → envelope expands. This "core shrinks, envelope swells" pattern repeats at every later stage.'
    },
    {
      source: 'New · Leaving the main sequence: red giants & helium fusion',
      type: 'mcq',
      q: 'A red giant has a cooler surface than it had on the main sequence, yet it is far more luminous. Why?',
      choices: [
        'Its surface area is enormously larger, so it emits more total energy even though each square meter emits less.',
        'Red giants are always closer to Earth than main-sequence stars.',
        'Its outer layers are fusing helium.',
        'Cooler gas emits more energy per square meter than hotter gas.'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'Luminosity = (energy per square meter) × (surface area), and energy per square meter goes as T⁴ (Stefan–Boltzmann). A giant’s surface is cooler, so each square meter emits less, but its radius may be 100× larger, giving 10,000× the area. The area wins: the Sun as a giant will be ≈ 2000× more luminous.\n• "always closer to Earth" — luminosity is the true power output; distance affects only apparent brightness.\n• "outer layers are fusing helium" — fusion happens deep inside (shell and core), never in the outer layers.\n• "Cooler gas emits more energy per square meter" — backwards; hotter gas emits far more per square meter (T⁴).',
      takeaway: 'On the H-R diagram, cool-but-luminous means HUGE (giants), hot-but-dim means TINY (white dwarfs). Always think L ∝ R²T⁴.'
    },
    {
      source: 'New · Leaving the main sequence: red giants & helium fusion',
      type: 'mcq',
      q: 'Why does helium ignite explosively (the helium flash) in the cores of low-mass giants but smoothly in massive giants?',
      choices: [
        'Low-mass cores contain no hydrogen to absorb the energy.',
        'In low-mass giants the core is supported by electron degeneracy pressure, which doesn’t rise with temperature, so the core can’t expand and cool to regulate the reaction.',
        'Massive stars have no helium in their cores.',
        'Strong magnetic fields in low-mass stars trap the fusion energy.'
      ],
      correct: 1,
      difficulty: 'H',
      explanation: 'Normally, extra heat raises gas pressure, the core expands and cools, and fusion slows — a built-in thermostat. In a low-mass giant (≈ 0.4–2 M⊙) the core is so dense that it is electron-degenerate: its pressure comes from the Pauli exclusion principle and doesn’t depend on temperature. When helium ignites at ≈ 10⁸ K, the core can’t expand, so temperature and fusion rate run away in a few hours — the helium flash — until the core stops being degenerate and expands. Massive giants have non-degenerate cores, so their thermostat works and helium ignites gradually.\n• "contain no hydrogen to absorb the energy" — hydrogen doesn’t "absorb" fusion energy; the issue is the type of pressure.\n• "Massive stars have no helium in their cores" — they have plenty; that’s what they fuse next.\n• "magnetic fields ... trap the fusion energy" — magnetism plays no role in the flash.',
      takeaway: 'Degenerate matter has no thermostat: heating it doesn’t make it expand. That single fact explains the helium flash here and, in Ch 14, novae and Type Ia supernovae on white dwarfs.'
    },
    {
      source: 'New · Pulsating variable stars: the instability strip & Cepheids',
      type: 'mcq',
      q: 'Two Type I Cepheids are observed. Cepheid A pulsates with a period of 30 days; Cepheid B with a period of 3 days. Which statement must be true?',
      choices: [
        'A is intrinsically more luminous than B.',
        'B is intrinsically more luminous than A.',
        'A and B have the same luminosity.',
        'A is closer to Earth than B.'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'The period–luminosity relation says that, for the same type of Cepheid, a longer period means a higher average luminosity (bigger, brighter stars pulsate more slowly). So the 30-day Cepheid is intrinsically brighter.\n• "B is more luminous" — backwards: the short-period Cepheid is the dimmer one.\n• "the same luminosity" — that would only hold if they had the same period.\n• "A is closer to Earth" — the period tells you true luminosity, not distance; to get distance you must also measure how bright each one appears.',
      takeaway: 'Cepheids: longer period → more luminous. Period gives true luminosity; true luminosity + apparent brightness gives distance.'
    },
    {
      source: 'New · Star clusters, turnoff points & stellar populations',
      type: 'mcq',
      q: 'How do astronomers estimate the age of a star cluster from its H-R diagram?',
      choices: [
        'By counting the faintest red dwarfs in the cluster.',
        'By locating the turnoff point, where the most massive remaining stars are just leaving the main sequence.',
        'By counting how many white dwarfs the cluster contains.',
        'By measuring the color of the single brightest star.'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'All of a cluster’s stars formed at about the same time, and the main sequence erodes from the top down as successively less massive stars run out of core hydrogen. The turnoff point marks the mass of the stars leaving right now; the main-sequence lifetime of that mass (Table 13-2) equals the cluster’s age. A lower, cooler turnoff = an older cluster.\n• "counting the faintest red dwarfs" — red dwarfs stay on the main sequence for hundreds of billions of years, so they’re present in every cluster.\n• "counting how many white dwarfs" — white dwarfs are faint and hard to count, and their number isn’t the standard age method.\n• "color of the single brightest star" — the brightest star may be a giant; one star’s color doesn’t pin down the age.',
      takeaway: 'Cluster age = main-sequence lifetime of the stars at the turnoff. Find the turnoff; lower turnoff → older cluster.'
    },
    {
      source: 'New · Star clusters, turnoff points & stellar populations',
      type: 'mcq',
      q: 'Compared with the Sun (a Population I star), a Population II star of the same surface temperature has',
      choices: [
        'stronger hydrogen lines because it is younger.',
        'no hydrogen lines at all.',
        'a higher metal content because it is older.',
        'weak or absent lines of elements heavier than helium, because it formed long ago from gas that had not yet been enriched with metals.'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'Population II stars are ancient; they formed before many generations of stars had enriched the interstellar medium with heavy elements. Their spectra (Fig 13-32a) show the same hydrogen lines as the Sun but weak or missing lines of metals. The Sun, a younger Population I star, formed from recycled, metal-enriched gas.\n• "stronger hydrogen lines because it is younger" — Population II stars are OLDER, and at the same temperature both show similar hydrogen lines.\n• "no hydrogen lines at all" — both spectra in Fig 13-32 show strong Hγ and Hδ lines; hydrogen is still the main ingredient.\n• "higher metal content because it is older" — backwards: older = fewer metals, because less stellar recycling had happened.',
      takeaway: 'Population I = young, metal-rich, disk (the Sun). Population II = old, metal-poor, halo and globular clusters. Metals build up over cosmic time.'
    },
    {
      source: 'New · Close binaries: Roche lobes & mass transfer',
      type: 'mcq',
      q: 'In a semidetached binary such as Algol,',
      choices: [
        'neither star fills its Roche lobe.',
        'both stars overflow their Roche lobes and share an atmosphere.',
        'one star fills its Roche lobe and can transfer mass to its companion.',
        'the stars are too far apart to affect each other’s evolution.'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'Each star in a binary sits inside its own Roche lobe, the region its gravity controls. In a semidetached binary, one star (usually one that has swollen into a giant) fills its lobe, so gas spills through the inner Lagrange point onto the companion. Mass transfer is common in these systems — that is how Algol’s giant ended up less massive than its main-sequence partner.\n• "neither star fills its Roche lobe" — that is a detached binary.\n• "both overflow and share an atmosphere" — that is an overcontact binary (W Ursae Majoris).\n• "too far apart to affect each other" — that describes a wide detached pair, not Algol.',
      takeaway: 'Classify binaries by Roche-lobe filling: none = detached, one = semidetached (mass transfer), both = contact, both overflowing = overcontact.'
    }
  ],
  finalExam: [
    {
      source: 'New · final',
      type: 'mcq',
      q: 'Stars in the lower-left corner of the H-R diagram are',
      choices: [
        'cool and dim, so they must be red dwarfs.',
        'hot and luminous, so they must be blue supergiants.',
        'cool and luminous, so they must be red giants.',
        'hot but dim, so they must be very small — white dwarfs.'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'On the H-R diagram, left = hot and down = dim. A hot star can only be dim if it has very little surface area (L ∝ R²T⁴), so lower-left stars are tiny: white dwarfs, about the size of Earth.\n• "cool and dim — red dwarfs" — those sit at the lower RIGHT end of the main sequence.\n• "hot and luminous — blue supergiants" — those are at the upper left/top.\n• "cool and luminous — red giants" — those are at the upper right.',
      takeaway: 'H-R corners: upper left = hot & bright (O/B), lower right = cool & dim (red dwarfs), upper right = cool & bright (giants, huge), lower left = hot & dim (white dwarfs, tiny).'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'Core helium fusion begins in a giant when the core reaches about ___, and it produces mainly ___.',
      choices: ['10 million K; hydrogen', '100 million K; carbon and oxygen', '1 million K; iron', '1 billion K; neon and magnesium'],
      correct: 1,
      difficulty: 'M',
      explanation: 'Helium nuclei carry twice the charge of protons, so they repel more strongly and need about 10⁸ K (100 million K) to fuse. Three helium nuclei make carbon, and carbon capturing another helium makes oxygen — so a giant’s core fills with carbon and oxygen.\n• "10 million K; hydrogen" — 10⁷ K is the hydrogen-fusion temperature, and fusion never produces hydrogen.\n• "1 million K; iron" — far too cool for any core fusion; iron is the end product of silicon fusion in massive stars (Ch 14).\n• "1 billion K; neon and magnesium" — those temperatures and products belong to carbon fusion in massive stars late in life.',
      takeaway: 'Fusion ladder: H → He at 10⁷ K; He → C, O at 10⁸ K; heavier stages need ever higher temperatures, which only massive stars reach.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'In one cluster, every star hotter than about 10,000 K has already left the main sequence. In a second cluster, stars as hot as 30,000 K are still on the main sequence. Compared with the second cluster, the first cluster is',
      choices: ['older.', 'younger.', 'the same age, but farther away.', 'richer in heavy elements.'],
      correct: 0,
      difficulty: 'H',
      explanation: 'The main sequence erodes from the hot, massive top downward as a cluster ages. If only stars cooler than 10,000 K remain, the massive B stars have already died, so the cluster must be older than their lifetimes (hundreds of millions of years). A cluster still holding 30,000 K stars is only a few million years old.\n• "younger" — backwards: a young cluster still has its hottest, most massive stars.\n• "the same age, but farther away" — distance changes apparent brightness, not which stars have left the main sequence.\n• "richer in heavy elements" — composition has only a small effect on the turnoff; age controls it.',
      takeaway: 'The lower and cooler the turnoff point, the older the cluster. Hot blue main-sequence stars present = young.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'Compared with a visible-light photograph, an infrared image of the Orion region reveals',
      choices: [
        'less gas and dust, because infrared light is absorbed by the gas.',
        'only stars, because gas and dust emit no infrared light.',
        'gas and dust spread over far more of the sky, plus young stars and protostars hidden inside dusty clouds.',
        'exactly the same thing, because dust is transparent to all light.'
      ],
      correct: 2,
      difficulty: 'E',
      explanation: 'Cold dust glows in the infrared, and infrared light passes through dust that blocks visible light. So the IRAS image (Fig 13-2b) shows gas and dust across most of the field, and infrared views of the Orion Nebula (Fig 13-17) reveal protostars and shock waves invisible in visible light.\n• "less gas and dust" — backwards; infrared reveals MORE of the ISM.\n• "only stars" — dust is one of the strongest infrared emitters.\n• "exactly the same" — dust blocks visible light (extinction and reddening) but not infrared.',
      takeaway: 'Infrared = the dust-piercing, cold-matter-revealing view: use it for the ISM, protostars and anything buried in clouds.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'In the binary Algol, the less massive star is a giant while the more massive star is still on the main sequence — the opposite of what single-star evolution predicts. The best explanation is that',
      choices: [
        'the giant formed hundreds of millions of years before its companion.',
        'giants always lose mass to interstellar space faster than they gain it.',
        'the main-sequence star is actually a brown dwarf.',
        'the giant was originally the more massive star; it evolved first, swelled to fill its Roche lobe and transferred much of its mass to its companion.'
      ],
      correct: 3,
      difficulty: 'H',
      explanation: 'Both stars formed together, so the originally more massive one evolved first and swelled into a giant. Once it filled its Roche lobe, gas flowed through the inner Lagrange point onto its partner (semidetached binary). The donor ended up lighter; the receiver became the more massive star — exactly the φ Persei story in Fig 13-35.\n• "formed hundreds of millions of years before" — stars in a binary form together from the same cloud.\n• "giants always lose mass to space" — giants do lose some mass in winds, but that doesn’t explain why the companion is now heavier.\n• "actually a brown dwarf" — brown dwarfs are tiny and dim; Algol’s partner is the MORE luminous main-sequence star.',
      takeaway: 'In close binaries, mass transfer can reverse which star is heavier and rewrite both stars’ futures — a star’s fate depends on its mass AND its companion.'
    }
  ]
};
