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

/** H-R diagram (200,000 K → 2500 K) tracing a Sun-like star from the main sequence to a cooling white dwarf. */
function HRDeath({ maxWidth = 460 }) {
  const W = 480, H = 392, x0 = 72, x1 = 462, y0 = 338, y1 = 44;
  const lt0 = Math.log10(200000), lt1 = Math.log10(2500);
  const X = (T) => x0 + ((lt0 - Math.log10(T)) / (lt0 - lt1)) * (x1 - x0);
  const Y = (L) => y0 - ((Math.log10(L) + 4) / 10) * (y0 - y1);
  const pts = (arr) => arr.map(([T, L]) => `${X(T).toFixed(1)},${Y(L).toFixed(1)}`).join(' ');
  const ms = [[38000, 2e5], [35000, 8e4], [30000, 1e4], [20000, 1e3], [11000, 60], [7000, 5], [5800, 1], [5000, 0.5], [4000, 0.03], [3000, 0.002], [2700, 5e-4]];
  const ang = (Math.atan2(Y(0.03) - Y(1e4), X(4000) - X(30000)) * 180) / Math.PI;
  const tTicks = [[200000, '200,000'], [100000, '100,000'], [40000, '40,000'], [10000, '10,000'], [5000, '5000'], [2500, '2500']];
  const lTicks = [[1e-4, '10⁻⁴'], [1e-2, '10⁻²'], [1, '1'], [1e2, '10²'], [1e4, '10⁴'], [1e6, '10⁶']];
  const letters = [['O', 40000], ['B', 20000], ['A', 9000], ['F', 6800], ['G', 5600], ['K', 4400], ['M', 3100]];
  const marks = [[440, 185, '1', KEY], [452, 130, '2', KEY], [370, 183, '3', OK], [430, 90, '4', VIO], [X(15000), Y(8000) - 11, '5', AX], [X(40000) - 16, Y(0.1), '6', MSC]];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth }} role="img" aria-label="H-R diagram of a Sun-like star's late evolution">
      <defs>
        <linearGradient id="hr14-grad" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#c7d2fe" />
          <stop offset="40%" stopColor="#93c5fd" />
          <stop offset="70%" stopColor="#f8fafc" />
          <stop offset="82%" stopColor="#fde68a" />
          <stop offset="100%" stopColor="#fca5a5" />
        </linearGradient>
        <marker id="hr14-arrow" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill={KEY} />
        </marker>
        <marker id="hr14-arrow-v" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill={VIO} />
        </marker>
        <marker id="hr14-arrow-b" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill={MSC} />
        </marker>
      </defs>
      <rect x={x0} y={y1 - 28} width={x1 - x0} height="14" fill="url(#hr14-grad)" rx="3" />
      {letters.map(([s, T]) => <text key={s} x={X(T)} y={y1 - 17} fontSize="10" fontWeight="700" textAnchor="middle" fill={AX}>{s}</text>)}
      {lTicks.map(([L]) => <line key={'gl' + L} x1={x0} x2={x1} y1={Y(L)} y2={Y(L)} stroke={GRID} />)}
      {tTicks.map(([T]) => <line key={'gt' + T} x1={X(T)} x2={X(T)} y1={y0} y2={y1} stroke={GRID} />)}
      <line x1={x0} y1={y0} x2={x1} y2={y0} stroke={AX} strokeWidth="1.5" />
      <line x1={x0} y1={y0} x2={x0} y2={y1} stroke={AX} strokeWidth="1.5" />
      {tTicks.map(([T, s]) => <text key={'tt' + T} x={X(T)} y={y0 + 14} fontSize="9.5" textAnchor="middle" fill={AX}>{s}</text>)}
      {lTicks.map(([L, s]) => <text key={'tl' + L} x={x0 - 6} y={Y(L) + 4} fontSize="10" textAnchor="end" fill={AX}>{s}</text>)}
      <text x={(x0 + x1) / 2} y={y0 + 32} fontSize="12" textAnchor="middle" fill={AX}>← hotter    surface temperature (K)    cooler →</text>
      <text x={18} y={(y0 + y1) / 2} fontSize="12" textAnchor="middle" fill={AX} transform={`rotate(-90 18 ${(y0 + y1) / 2})`}>luminosity (L⊙) → brighter</text>
      <rect x={X(30000)} y={Y(8e5)} width={X(3200) - X(30000)} height={Y(4e4) - Y(8e5)} rx="12" fill="#ede9fe" opacity="0.6" />
      <text x={X(9000)} y={Y(1.6e5)} fontSize="10" fontWeight="700" fill={VIO} textAnchor="middle" opacity="0.7">SUPERGIANTS</text>
      <ellipse cx={X(25000)} cy={Y(1e-3)} rx="60" ry="16" fill="#e0f2fe" opacity="0.8" />
      <text x={X(25000)} y={Y(1e-3) + 4} fontSize="10" fontWeight="700" fill={MSC} textAnchor="middle">WHITE DWARFS</text>
      <polyline points={pts(ms)} fill="none" stroke={MSC} strokeWidth="11" strokeLinecap="round" opacity="0.18" />
      <polyline points={pts(ms)} fill="none" stroke={MSC} strokeWidth="2.5" />
      <text x={X(20000)} y={Y(1e3) + 26} fontSize="11" fontWeight="700" fill={MSC} transform={`rotate(${ang.toFixed(1)} ${X(20000)} ${Y(1e3) + 26})`}>MAIN SEQUENCE</text>
      <circle cx={X(5800)} cy={Y(1)} r="5.5" fill="#facc15" stroke={AMB} strokeWidth="1.5" />
      <text x={X(5800) - 8} y={Y(1) + 14} fontSize="10" fontWeight="600" fill={AMB} textAnchor="end">Sun now</text>
      {/* 1 red-giant branch */}
      <polyline points={pts([[5800, 1], [5000, 2.2], [4700, 3], [4400, 12], [3900, 120], [3400, 2000]])} fill="none" stroke={KEY} strokeWidth="2.2" markerEnd="url(#hr14-arrow)" />
      <text x={X(3400) + 3} y={Y(2000) - 2} fontSize="15" fontWeight="700" fill={KEY}>✱</text>
      {/* 3 horizontal branch */}
      <polyline points={pts([[3400, 2000], [5600, 70]])} fill="none" stroke={OK} strokeWidth="1.5" strokeDasharray="4 3" />
      <line x1={X(6500)} x2={X(5000)} y1={Y(70)} y2={Y(70)} stroke={OK} strokeWidth="5" strokeLinecap="round" />
      {/* 4 AGB */}
      <polyline points={pts([[5000, 70], [4300, 350], [3700, 2000], [3250, 6000], [3000, 1.2e4]])} fill="none" stroke={VIO} strokeWidth="2" markerEnd="url(#hr14-arrow-v)" />
      {/* 5 planetary nebula ejection: core moves left at ~constant L */}
      <polyline points={pts([[3000, 1.2e4], [100000, 8000]])} fill="none" stroke={AX} strokeWidth="1.5" strokeDasharray="5 4" />
      {/* 6 white dwarf cooling */}
      <polyline points={pts([[100000, 8000], [110000, 300], [80000, 5], [40000, 0.1], [20000, 0.005], [10000, 4e-4]])} fill="none" stroke={MSC} strokeWidth="2" markerEnd="url(#hr14-arrow-b)" />
      {marks.map(([cx, cy, n, c]) => (
        <g key={'m' + n}>
          <circle cx={cx} cy={cy} r="7" fill="white" stroke={c} strokeWidth="1.5" />
          <text x={cx} y={cy + 3.5} fontSize="9.5" fontWeight="700" textAnchor="middle" fill={c}>{n}</text>
        </g>
      ))}
    </svg>
  );
}

/** Onion-skin structure of an old high-mass star (not to scale). */
function OnionStar({ maxWidth = 460 }) {
  const cx = 135, cy = 128;
  const layers = [
    ['H', 118, '#fef3c7', 'H → He'],
    ['He', 99, '#fde68a', 'He → C, O'],
    ['C', 82, '#fdba74', 'C → Ne, Na, Mg'],
    ['Ne', 67, '#fca5a5', 'Ne → O, Mg'],
    ['O', 53, '#f9a8d4', 'O → Si, S'],
    ['Si', 39, '#c4b5fd', 'Si → Fe  (lasts ≈ 1 day)'],
    ['Fe', 23, '#94a3b8', 'iron core: NO fusion — dead end']
  ];
  return (
    <svg viewBox="0 0 470 286" width="100%" style={{ maxWidth }} role="img" aria-label="Onion-skin structure of an old high-mass star">
      {layers.map(([s, r, c]) => <circle key={s} cx={cx} cy={cy} r={r} fill={c} stroke="#64748b" strokeWidth="1" />)}
      {layers.map(([s, r], i) => {
        const inner = i < layers.length - 1 ? layers[i + 1][1] : 0;
        const y = s === 'Fe' ? cy + 4 : cy - (r + inner) / 2 + 4;
        return <text key={'t' + s} x={cx} y={y} fontSize="11" fontWeight="700" textAnchor="middle" fill={AX}>{s}</text>;
      })}
      {layers.map(([s, , c, rx], i) => (
        <g key={'l' + s}>
          <rect x="285" y={22 + i * 30} width="14" height="14" fill={c} stroke="#64748b" />
          <text x="305" y={33 + i * 30} fontSize="10.5" fill={s === 'Fe' ? KEY : AX} fontWeight={s === 'Fe' ? 700 : 400}>{rx}</text>
        </g>
      ))}
      <text x="235" y="266" fontSize="9.5" textAnchor="middle" fill="#64748b">Not to scale: all the fusing shells fit inside a volume about the size of Earth,</text>
      <text x="235" y="279" fontSize="9.5" textAnchor="middle" fill="#64748b">while the whole supergiant is almost as wide as Jupiter’s orbit.</text>
    </svg>
  );
}

/** Lighthouse model of a pulsar. */
function Lighthouse({ maxWidth = 460 }) {
  const sx = 200, sy = 190;
  const ux = 0.766, uy = -0.643; // magnetic axis direction (tilted ~50° from the rotation axis)
  const cone = (dx, dy, len, half) => {
    const tx = sx + dx * len, ty = sy + dy * len;
    const nx = -dy, ny = dx; // unit perpendicular to the beam direction
    return `${sx},${sy} ${(tx + nx * half).toFixed(1)},${(ty + ny * half).toFixed(1)} ${(tx - nx * half).toFixed(1)},${(ty - ny * half).toFixed(1)}`;
  };
  return (
    <svg viewBox="0 0 460 282" width="100%" style={{ maxWidth }} role="img" aria-label="Lighthouse model of a pulsar">
      <line x1={sx} y1="14" x2={sx} y2="262" stroke={AX} strokeDasharray="5 4" />
      <text x={sx + 6} y="24" fontSize="10" fill={AX}>rotation axis</text>
      <ellipse cx={sx} cy="46" rx="26" ry="7" fill="none" stroke={AX} strokeWidth="1.2" />
      <path d={`M${sx + 22},${42} l6,-3 l-1,7 z`} fill={AX} />
      {/* faded beams: the same beams half a rotation later */}
      <polygon points={cone(-ux, uy, 200, 18)} fill="#fde68a" opacity="0.35" />
      <polygon points={cone(ux, -uy, 80, 10)} fill="#fde68a" opacity="0.35" />
      {/* current beams */}
      <polygon points={cone(ux, uy, 245, 22)} fill="#facc15" opacity="0.85" />
      <polygon points={cone(-ux, -uy, 80, 10)} fill="#facc15" opacity="0.85" />
      <line x1={sx - ux * 95} y1={sy - uy * 95} x2={sx + ux * 255} y2={sy + uy * 255} stroke={KEY} strokeWidth="1.2" strokeDasharray="3 3" />
      <text x="58" y="270" fontSize="10" fill={KEY}>magnetic axis (tilted) ↗</text>
      <circle cx={sx} cy={sy} r="15" fill="#93c5fd" stroke={MSC} strokeWidth="2" />
      <text x={sx - 20} y={sy + 4} fontSize="10" fontWeight="600" textAnchor="end" fill={MSC}>neutron star ≈ 20 km</text>
      <circle cx="398" cy="25" r="11" fill="#38bdf8" stroke={OK} strokeWidth="2" />
      <text x="420" y="29" fontSize="10" fontWeight="600" fill={OK}>Earth</text>
      <text x="455" y="150" fontSize="10" fontWeight="600" textAnchor="end" fill={OK}>Earth lies in this beam’s path:</text>
      <text x="455" y="162" fontSize="10" fontWeight="600" textAnchor="end" fill={OK}>one PULSE per rotation</text>
      <text x="10" y="226" fontSize="9.5" fill="#64748b">faded = half a turn later</text>
      <text x="10" y="238" fontSize="9.5" fill="#64748b">(misses Earth → no pulse)</text>
      <text x="300" y="232" fontSize="9.5" fill={AX}>beams come from the magnetic</text>
      <text x="300" y="244" fontSize="9.5" fill={AX}>poles, not the rotation poles</text>
    </svg>
  );
}

/** Fate of a star by its starting (main-sequence) mass. */
function FateLadder({ maxWidth = 480 }) {
  const boxes = [
    ['under 0.08 M⊙', ['brown dwarf', 'never fuses H', 'fades slowly'], '#d6d3d1'],
    ['0.08–0.4 M⊙', ['red dwarf', 'all H → He', 'never a giant', '(none dead yet)'], '#fecaca'],
    ['0.4–8 M⊙', ['giant → AGB', '→ planetary', '   nebula', '→ WHITE DWARF'], '#fde68a'],
    ['8–25 M⊙', ['supergiant', '→ Type II SN', '→ NEUTRON', '   STAR'], '#bfdbfe'],
    ['over 25 M⊙', ['supergiant', '→ SN/hypernova', '→ BLACK', '   HOLE'], '#c4b5fd']
  ];
  const bw = 90, bx = 15, by = 30, bh = 96;
  return (
    <svg viewBox="0 0 480 176" width="100%" style={{ maxWidth }} role="img" aria-label="Stellar fate by starting mass">
      <text x="240" y="14" fontSize="11" fontWeight="700" textAnchor="middle" fill={AX}>STARTING mass on the main sequence → fate</text>
      {boxes.map(([m, lines, c], i) => (
        <g key={m}>
          <rect x={bx + i * bw} y={by} width={bw - 4} height={bh} rx="6" fill={c} stroke="#64748b" />
          <text x={bx + i * bw + (bw - 4) / 2} y={by + 15} fontSize="10" fontWeight="700" textAnchor="middle" fill={AX}>{m}</text>
          {lines.map((t, j) => <text key={j} x={bx + i * bw + 6} y={by + 33 + j * 14} fontSize="9.5" fill={AX}>{t}</text>)}
        </g>
      ))}
      {['0.08', '0.4', '8', '25'].map((b, i) => <text key={b} x={bx + (i + 1) * bw - 2} y={by - 4} fontSize="9.5" fontWeight="700" textAnchor="middle" fill={KEY}>{b}</text>)}
      <rect x="15" y="136" width="446" height="34" rx="6" fill="#f1f5f9" stroke="#cbd5e1" />
      <text x="238" y="150" fontSize="10" fontWeight="700" textAnchor="middle" fill={VIO}>REMNANT mass limits (a different set of numbers!)</text>
      <text x="238" y="164" fontSize="10" textAnchor="middle" fill={AX}>white dwarf ≤ 1.4 M⊙ (Chandrasekhar limit) · neutron star ≤ ≈ 3 M⊙ · heavier → black hole</text>
    </svg>
  );
}

export default {
  id: 14,
  label: 'Ch 14',
  longLabel: 'Chapter 14',
  title: 'The Deaths of Stars',
  subtitle: 'Horizontal branch & AGB · planetary nebulae · white dwarfs & the Chandrasekhar limit · novae & Type Ia supernovae · high-mass fusion to iron · core collapse & Type II supernovae · remnants, cosmic rays & nucleosynthesis · neutron stars & pulsars · X-ray binaries & unexplained outbursts · fates by mass',
  objective:
    'Chapter 14 finishes the life cycle. Low-mass stars (under 8 M⊙) climb the asymptotic giant branch, puff off planetary nebulae and leave carbon-oxygen white dwarfs held up by electron degeneracy (maximum 1.4 M⊙). White dwarfs in close binaries can flare as novae or blow up as Type Ia supernovae. High-mass stars fuse all the way to iron, then their cores collapse in a fraction of a second, producing Type II supernovae, neutron stars (pulsars) and black holes, and scattering the heavy elements that later stars and planets are made of. Expect the final to test the sequence of stages, which masses do what, the products of each fusion stage, why iron ends fusion, the 1.4 M⊙ and ≈ 3 M⊙ limits, Type Ia vs Type II, novae vs supernovae, and the lighthouse model of pulsars.',
  blocks: [
    // -----------------------------------------------------------------------
    {
      id: 'low-mass-late',
      title: 'Low-mass stars after the helium flash: horizontal branch & AGB',
      subtitle: 'Core helium fusion, a carbon-oxygen core, double-shell fusion and the climb up the asymptotic giant branch',
      images: [
        {
          src: 'ch14_star_deaths/ch14_s003_1.jpg',
          alt: 'Three H-R diagrams: (a) a star leaves the main sequence and climbs the red giant branch to the helium flash; (b) it moves down and left onto the horizontal branch during core helium fusion; (c) it climbs up and right along the asymptotic giant branch and finally sheds its outer layers as a planetary nebula',
          caption: 'Slides 3–4 — Fig 14-1: (a) red-giant branch up to the helium flash (*); (b) core He fusion — core expands, outer layers shrink → horizontal branch; (c) core He used up → shell H + shell He fusion → up the asymptotic giant branch → planetary nebula.'
        },
        {
          src: 'ch14_star_deaths/ch14_s005_1.jpg',
          alt: 'Cutaway of an old low-mass star as a red supergiant about the size of Earth’s orbit, with an Earth-sized central region containing an inert carbon-oxygen core, a helium-fusing shell and a hydrogen-fusing shell',
          caption: 'Slides 5–6 — Fig 14-2: an old low-mass star on the AGB is a red supergiant (the Sun will be about as wide as Earth’s orbit), but its inert core and two fusing shells fit inside a volume about the size of Earth.'
        }
      ],
      content: (
        <>
          <p>
            Ch 13 left a low-mass star (the textbook’s "low-mass" means under 8 M⊙) at the top of the red-giant branch. Here is the rest of the trip, step by step, following Fig 14-1:
          </p>
          <Table
            headers={['Stage', 'Core', 'Shell(s)', 'Motion on H-R diagram', 'What the star is']}
            rows={[
              ['1. Red-giant branch', 'inert helium, shrinking', 'H → He', 'up and right (brighter, cooler)', 'red giant'],
              ['2. Helium flash (≈ 0.4–2 M⊙)', 'degenerate He ignites explosively at 10⁸ K', 'H → He', 'at the tip (*)', 'a few hours of runaway fusion inside the core'],
              ['3. Horizontal branch', 'He → C, O (core expands)', 'H → He (slows)', 'down and left (dimmer, hotter)', 'horizontal-branch star'],
              ['4. Core helium exhausted', 'inert carbon-oxygen, shrinking', 'He → C, O and H → He', 'up and right again', '—'],
              ['5. Asymptotic giant branch (AGB)', 'inert C-O core', 'two fusing shells; helium shell flashes', 'climbs to the top right', 'red supergiant (Sun ≈ size of Earth’s orbit)'],
              ['6. End of AGB', '—', '—', 'outer layers ejected', 'planetary nebula + white dwarf (next blocks)']
            ]}
          />
          <p>
            <strong>Horizontal branch.</strong> After the helium flash, the core expands and becomes non-degenerate. The expansion slows the hydrogen shell fusion, so the outer layers <em>re-contract</em>: the star gets smaller and hotter on its surface, and slightly dimmer, moving down and to the left onto the <strong>horizontal branch</strong>. It now has two energy sources: core helium fusion (making carbon and oxygen) and hydrogen shell fusion. This stage is long and stable, like a second, shorter main sequence.
          </p>
          <p>
            <strong>Climbing the asymptotic giant branch.</strong> When the core helium is gone, the carbon-oxygen core has no fuel it can ignite (a low-mass star never gets hot enough to fuse carbon), so it shrinks and heats again. Helium now fuses in a shell around it (<strong>helium shell fusion</strong>), and hydrogen still fuses in a shell farther out. Energy from the two shells inflates the envelope enormously: the star moves up and to the right along the <strong>asymptotic giant branch (AGB)</strong> — "asymptotic" because its track approaches the red-giant branch it climbed before. The textbook calls an AGB star a <strong>red supergiant</strong>: the Sun will swell to roughly the size of Earth’s orbit. Yet everything that matters — the inert core and both fusing shells — is packed into a region about the size of Earth.
          </p>
          <p>
            <strong>Thermal pulses.</strong> The helium shell is unstable. Helium "ash" rains down from the hydrogen shell and accumulates until it ignites in a burst — a <strong>helium shell flash</strong> (thermal pulse) — then quiets down and builds up again. Each pulse heaves the loosely held outer layers, and powerful stellar winds (sometimes called a <strong>superwind</strong>) carry them off into space. That mass loss is what turns the star into a planetary nebula and a white dwarf.
          </p>
          <Figure caption="A Sun-like star’s life after the main sequence. 1 red-giant branch (shell H) · 2 helium flash (✱) · 3 horizontal branch (core He + shell H) · 4 asymptotic giant branch (shell He + shell H; red supergiant) · 5 outer layers ejected as a planetary nebula; the exposed hot core moves LEFT at nearly constant luminosity · 6 white dwarf cools and fades, moving down and right.">
            <HRDeath />
          </Figure>
          <Callout kind="warn" title="The lowest-mass stars skip all of this">
            Red dwarfs (0.08–0.4 M⊙) are fully convective and never get hot enough to fuse helium, so they never become giants, never have a helium flash and never make planetary nebulae. They slowly turn all their hydrogen into helium over hundreds of billions of years — none has finished yet.
          </Callout>
          <Mnemonic title="A Sun-like star’s whole life, in order" means="Protostar → main sequence → red giant → helium flash → horizontal branch → asymptotic giant branch (red supergiant) → planetary nebula → white dwarf.">
            Puberty (protostar) → Marriage (main sequence, the long boring 90%) → Beer gut (red giant) → Hot flash (helium flash — midlife crisis) → Horizontal nap on the couch (horizontal branch) → Another Giant Boner (AGB, the second swelling, bigger than the first) → Puking his outer layers all over the place (planetary nebula) → Shriveled, white, tiny retiree slowly cooling off (white dwarf).
          </Mnemonic>
          <ExamTip>
            Quiz 13 #1 (helium flash happens in <strong>0.4–2 M⊙</strong> stars), #2 (helium fusion makes <strong>carbon and oxygen</strong>), #3 (an AGB star is a <strong>red supergiant</strong>) and #4 (climbing the AGB = <strong>expanding, cooling, more luminous</strong>) all come from this block. Also expect "what comes right after the helium flash?" (horizontal branch) and "why don’t red dwarfs become giants?" (they can’t fuse helium).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'planetary-nebulae',
      title: 'Planetary nebulae: a gentle goodbye',
      subtitle: 'Ejected outer layers lit by the exposed core; shapes, colors and the misleading name',
      images: [
        {
          src: 'ch14_star_deaths/ch14_s010_1.jpg',
          alt: 'Four planetary nebulae: a nearly spherical shell in globular cluster M15; the Helix Nebula with a red outer ring and blue-green interior; NGC 6826 with red lobes; and the bipolar bubbles of Menzel 3',
          caption: 'Slides 10–12 — Fig 14-4: planetary nebulae come in many shapes — (a) spherical shell in M15, (b) the Helix Nebula (700 ly; red = hydrogen and nitrogen, blue = oxygen), (c) NGC 6826 with nitrogen-rich lobes, (d) bipolar Mz 3.'
        },
        {
          src: 'ch14_star_deaths/ch14_s007_1.jpg',
          alt: 'H-R diagram showing three evolutionary tracks of low-mass supergiants moving left at high luminosity as they eject planetary nebulae and then dropping down to the white dwarf region, with a table of masses: 3.0 to 1.8 ejected to 1.2 white dwarf; 1.5 to 0.7 to 0.8; 0.8 to 0.2 to 0.6',
          caption: 'Slides 7–9 — Fig 14-3: after ejecting their nebulae, the exposed cores (dots = central stars of planetary nebulae) sweep left and then fade down into white dwarfs (crosses). A 3.0 M⊙ supergiant ejects 1.8 M⊙ and leaves a 1.2 M⊙ white dwarf; a 0.8 M⊙ one ejects 0.2 and leaves 0.6.'
        }
      ],
      content: (
        <>
          <p>
            At the end of the AGB, thermal pulses and strong winds push the star’s outer layers off into space. What remains in the middle is the star’s bare carbon-oxygen core — tiny, no longer fusing, and extremely hot (around 100,000 K). Its intense ultraviolet light ionizes the expanding shell of ejected gas and makes it glow. That glowing shell is a <strong>planetary nebula</strong>. It keeps expanding and fades within tens of thousands of years, returning its gas — now enriched with carbon and nitrogen made inside the star — to the interstellar medium.
          </p>
          <p>
            <strong>Why "planetary"?</strong> The name has nothing to do with planets. Through the small telescopes of the 1700s and 1800s, these nebulae looked like small, round, often greenish disks — like the disk of a planet such as Uranus. The name stuck. (The green comes from ionized oxygen; red from hydrogen and nitrogen.)
          </p>
          <AnchorImage src="ch14_star_deaths/ch14_s013_1.jpg" alt="Two-step sketch of a bipolar planetary nebula forming — first a doughnut of gas around the star’s equator, then outflow channeled perpendicular to it — and a Hubble image of the Hourglass Nebula" caption="Slides 13–15 — Fig 14-5: a bipolar planetary nebula may form in two steps: (a) a dense doughnut of gas is ejected around the equator, (b) later outflow is channeled out the two poles. (c) The Hourglass Nebula (8000 ly) is a textbook example." />
          <p>
            <strong>Shapes.</strong> Some planetary nebulae are almost perfect spheres; others are rings (the Helix and the Ring Nebula look like rings because we see through the thin middle of a shell), and many are <strong>bipolar</strong>, with two lobes. The leading idea for bipolar ones: a dense doughnut of gas ejected earlier around the star’s equator pinches later outflow into two opposite lobes. A companion star or magnetic fields probably help shape many of them (Mz 3’s dying star may be in a binary).
          </p>
          <p>
            <strong>Track the mass.</strong> Fig 14-3 shows how much mass is lost: the bigger the star, the more it throws away, which is why every star up to about 8 M⊙ can end up below the white-dwarf mass limit of 1.4 M⊙.
          </p>
          <Table
            headers={['', 'Planetary nebula', 'Supernova remnant']}
            rows={[
              ['Made by', 'low-mass star (under 8 M⊙) gently shedding its envelope', 'massive star (or white dwarf) exploding violently'],
              ['Speed', 'slow (tens of km/s)', 'thousands of km/s'],
              ['Left behind', 'a hot white dwarf at the center', 'a neutron star or black hole (Type II) — or nothing (Type Ia)'],
              ['Glows because', 'UV from the hot central core ionizes it', 'shock-heated gas (X-rays) and fast electrons in magnetic fields (radio)'],
              ['Examples', 'Helix, Ring, Hourglass', 'Crab, Cassiopeia A, Gum, Cygnus Loop']
            ]}
          />
          <Mnemonic title="Planetary nebulae have nothing to do with planets" means="Named only because they looked like round, greenish, planet-like disks in old telescopes; really the ejected outer layers of a dying low-mass star around a hot core (future white dwarf).">
            Calling it a "planetary" nebula is like calling a beer gut a baby bump — it just looked like one from across the room in bad lighting (a 1700s telescope). What it really is: a dying star puking its outer layers out in a big glowing ring while its naked, white-hot core sits in the middle.
          </Mnemonic>
          <ExamTip>
            Quiz 13 #5 (a planetary nebula is an <strong>expanding gas shell around a hot, burned-out core</strong>), #6 (named because they <strong>looked like planets</strong> in old telescopes) and #7 (the star becomes a <strong>white dwarf</strong>). Distractors to recognize: "disk where planets form" (that’s a protoplanetary disk) and "nebula from a supernova" (that’s a supernova remnant).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'white-dwarfs',
      title: 'White dwarfs, electron degeneracy & the Chandrasekhar limit',
      subtitle: 'Earth-sized, Sun-massed, no fusion — slowly cooling embers',
      images: [
        {
          src: 'ch14_star_deaths/ch14_s016_1.jpg',
          alt: 'Left, visible-light image of brilliant Sirius A with tiny Sirius B just below it; right, Chandra X-ray image in which Sirius B is the brighter X-ray source',
          caption: 'Slides 16–17 — Fig 14-6: Sirius B, the white-dwarf companion of the brightest star in the night sky. Nearly invisible next to Sirius A in visible light (a), it outshines Sirius A in X-rays (b) because its surface is hotter (≈ 30,000 K vs 11,000 K per the figure).'
        }
      ],
      content: (
        <>
          <p>
            A <strong>white dwarf</strong> is the exposed core of a dead low-mass star: mostly carbon and oxygen, typically about 0.6 M⊙ (the Sun’s will be about that), compressed into a ball about the <strong>size of Earth</strong>. Its density is about 10⁹ kg/m³ — a teaspoon of white-dwarf matter would weigh about 5 tons on Earth. Nothing fuses inside it. It shines only because it is still hot from its past, and it slowly cools.
          </p>
          <p>
            <strong>What holds it up: electron degeneracy pressure.</strong> Gravity is trying to crush the white dwarf, and there is no fusion to fight back. What stops it is the <strong>Pauli exclusion principle</strong>: no two electrons can occupy the same quantum state, so once electrons are packed as tightly as that rule allows, they resist further squeezing. This <strong>electron degeneracy pressure</strong> does not depend on temperature — so a white dwarf stays the same size as it cools for billions of years.
          </p>
          <p>
            <strong>The Chandrasekhar limit: 1.4 M⊙.</strong> Electron degeneracy pressure has a ceiling. The more massive a white dwarf, the smaller it is (gravity squeezes harder) and the faster its electrons must move. Above about <strong>1.4 M⊙</strong> — the <strong>Chandrasekhar limit</strong> — electron degeneracy can no longer win, and no white dwarf can exist. That is why only stars that shed enough mass end as white dwarfs: stars that start with up to about 8 M⊙ can get their cores under 1.4 M⊙; heavier stars can’t.
          </p>
          <Table
            headers={['Property', 'White dwarf', 'For comparison']}
            rows={[
              ['Mass', 'typically ≈ 0.6 M⊙; never above 1.4 M⊙', 'Sun = 1 M⊙'],
              ['Size', 'about Earth’s diameter', 'Sun is ≈ 100× wider'],
              ['Density', '≈ 10⁹ kg/m³ (teaspoon ≈ 5 tons)', 'iron ≈ 7.5 × 10³ kg/m³'],
              ['Support', 'electron degeneracy pressure', 'main-sequence star: gas pressure from fusion'],
              ['Energy source', 'none — stored heat', 'main-sequence star: core H fusion'],
              ['Surface temperature', 'starts ≈ 100,000 K, cools over billions of years', 'Sun ≈ 5800 K'],
              ['Luminosity', 'low (tiny surface area)', 'lower-left corner of the H-R diagram']
            ]}
          />
          <Callout kind="warn" title="Hot but dim — not a contradiction">
            A fresh white dwarf can be 100,000 K, far hotter than the Sun’s surface, yet it is much dimmer than the Sun. Luminosity depends on surface area × T⁴, and an Earth-sized star has about 1/10,000 of the Sun’s surface area. That is why white dwarfs sit in the lower-LEFT corner of the H-R diagram (hot but dim).
          </Callout>
          <p>
            <strong>Black dwarfs don’t exist yet.</strong> A white dwarf cools forever, fading through yellow and red until it no longer glows — a <strong>black dwarf</strong>. But cooling takes far longer than the 13.8-billion-year age of the universe, so not a single black dwarf exists yet. The oldest white dwarfs we see are still faintly glowing; their temperatures actually help astronomers estimate the age of the Galaxy.
          </p>
          <Mnemonic title="Degeneracy pressure — prudish particles" means="Electron degeneracy pressure (Pauli exclusion principle) holds up white dwarfs up to 1.4 M⊙; neutron degeneracy pressure holds up neutron stars up to ≈ 3 M⊙.">
            Electrons are prudes: the Pauli exclusion principle means no two will share a bed, and that refusal to get any closer is what holds up a white dwarf. Pile on more than 1.4 Suns and even the prudes get crushed together — at which point the neutrons take over being prudes (neutron degeneracy) and hold up a neutron star, until about 3 Suns. After that, nobody’s saying no: black hole.
          </Mnemonic>
          <ExamTip>
            Quiz 13 #8 (the Sun will end as a <strong>white dwarf</strong>) and #9 (white dwarfs come from stars that start below <strong>8 M⊙</strong> — not 1.4, which is the white dwarf’s own maximum mass). The test bank also asks: what supports a white dwarf (electron degeneracy pressure), the Chandrasekhar limit (1.4 M⊙), why a white dwarf is hot but dim (tiny), and why no black dwarfs exist (the universe is too young).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'novae-type-ia',
      title: 'White dwarfs in close binaries: novae & Type Ia supernovae',
      subtitle: 'Stealing gas through the inner Lagrange point — a surface flare-up, or total destruction',
      images: [
        {
          src: 'ch14_star_deaths/ch14_s020_1.jpg',
          alt: 'Light curve of Nova Cygni 1975: brightness rises by many magnitudes in about a day, then declines gradually over weeks and months',
          caption: 'Slide 20 — Fig 14-8: the light curve of Nova Cygni 1975 — a rapid rise followed by a gradual decline.'
        },
        {
          src: 'ch14_star_deaths/ch14_s021_1.jpg',
          alt: 'Light curves of a Type Ia supernova, which peaks brighter and then declines smoothly, and a Type II supernova, which is fainter at peak and shows alternating steep and gradual declines',
          caption: 'Slide 21 — Fig 14-9: supernova light curves. Type Ia (exploding white dwarf in a close binary) declines gradually; Type II (massive star) shows alternating steep and gradual declines.'
        }
      ],
      content: (
        <>
          <p>
            A lone white dwarf just cools. But many white dwarfs orbit a companion. Recall from Ch 13 that each star in a binary has a <strong>Roche lobe</strong>; the two lobes meet at the <strong>inner Lagrange point</strong>. When the companion swells into a giant and fills its Roche lobe, its hydrogen-rich gas spills through that point toward the white dwarf. Because the gas is orbiting, it can’t fall straight in; it spirals around the white dwarf in an <strong>accretion disk</strong> and gradually rains onto its surface.
          </p>
          <p>
            <strong>Novae.</strong> The stolen hydrogen piles up on the white dwarf’s surface, where intense gravity compresses it and heats it. When the layer reaches about 10 million K, it ignites in explosive hydrogen fusion — a thermonuclear flash on the surface. The system brightens by thousands to tens of thousands of times in a day or so, then fades over weeks to months (Fig 14-8). That is a <strong>nova</strong> (plural <strong>novae</strong>; Latin for "new," since it looked like a new star). Only the surface layer is blown off; the white dwarf survives, the companion keeps feeding it, and the whole thing can happen again — novae recur. Novae are named for the constellation and year (Nova Herculis 1934, Nova Cygni 1975).
          </p>
          <AnchorImage src="ch14_star_deaths/ch14_s018_1.jpg" alt="Two photographs of the same star field: Nova Herculis 1934 is a bright star shortly after peak, and two months later it has faded to near invisibility" caption="Slides 18–19 — Fig 14-7: Nova Herculis 1934 shortly after peak brightness (a) and two months later, faded to magnitude +12 (b)." />
          <p>
            <strong>Type Ia supernovae.</strong> If a carbon-oxygen white dwarf keeps gaining mass until it approaches the <strong>1.4 M⊙ Chandrasekhar limit</strong>, its interior gets hot and dense enough for <strong>carbon fusion to ignite explosively throughout the entire degenerate star</strong>. Degenerate matter can’t expand to cool itself (the same "no thermostat" problem as the helium flash), so the fusion runs away and the <em>whole white dwarf</em> is blown apart in seconds. Nothing is left behind. Because a white dwarf has no hydrogen, a Type Ia supernova’s spectrum shows <strong>no hydrogen lines</strong>. Its light curve rises to a very high peak and then declines smoothly, powered by the decay of radioactive nickel and cobalt into iron. Because they all explode near the same 1.4 M⊙, Type Ia supernovae reach nearly the same peak luminosity, which makes them excellent distance markers for faraway galaxies (Ch 17 and 19).
          </p>
          <AnchorImage src="ch14_star_deaths/ch14_s001_1.jpg" alt="Chandra X-ray image of Tycho’s supernova remnant: a round shell of red and green hot gas bounded by a thin blue shell of high-energy electrons" caption="Slide 1 — the remnant of Tycho’s supernova of 1572 (Chandra X-ray image). Tycho’s supernova was a Type Ia: a white dwarf that blew itself apart. Million-kelvin gas expands at ≈ 10 million km/h behind a shell of high-energy electrons." />
          <Table
            headers={['', 'Nova', 'Type Ia supernova', 'Type II supernova (next blocks)']}
            rows={[
              ['Star involved', 'white dwarf in a close binary', 'white dwarf in a close binary', 'single massive star (over 8 M⊙)'],
              ['What explodes', 'thin surface layer of accreted hydrogen', 'the entire white dwarf (runaway carbon fusion)', 'outer layers, after the iron core collapses'],
              ['Hydrogen lines?', 'yes (the accreted gas)', 'NO', 'yes (the star’s envelope)'],
              ['Survivor', 'white dwarf survives → can recur', 'nothing left', 'neutron star or black hole'],
              ['Brightness', 'thousands to ~10⁵× brighter', 'billions of L⊙, highest peak, smooth decline', 'billions of L⊙, steep-and-gradual (plateau) decline']
            ]}
          />
          <Callout kind="warn" title="Nova ≠ supernova">
            Despite the shared name, a nova is a surface hydrogen flash on a white dwarf that survives, while a supernova destroys or transforms a star and is millions of times more powerful. And don’t mix up Type Ia (white dwarf, binary, no hydrogen, no remnant) with Type II (massive star, core collapse, hydrogen present, neutron star or black hole).
          </Callout>
          <Mnemonic title="Nova vs Type Ia vs Type II" means="Nova: surface H explosion on a white dwarf, survives, recurs. Type Ia: white dwarf overfed past ≈ 1.4 M⊙, carbon detonation, destroyed, no H lines. Type II: massive star’s iron core collapses, H lines, leaves NS/BH.">
            A nova is a zit: hydrogen builds up on the white dwarf’s skin, pops, and the face survives to break out again next month. A Type Ia is the white dwarf sucking off its companion until it overdoses past 1.4 Suns and blows itself completely to pieces — no hydrogen in the mess, no body left. A Type II is a fat old massive star whose iron core caves in — hydrogen everywhere, and it leaves a corpse (neutron star or black hole).
          </Mnemonic>
          <ExamTip>
            No past Quiz 13 question covered this, but the test bank does: a nova is a white dwarf in a close binary and can recur; a Type Ia is a white dwarf pushed past the Chandrasekhar limit, with no hydrogen lines; mass flows through the inner Lagrange point into an accretion disk. Also know which light curve declines smoothly (Type Ia).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'high-mass-fusion',
      title: 'High-mass stars: fusing all the way to iron',
      subtitle: 'Carbon, neon, oxygen and silicon fusion; the onion-skin supergiant; each stage shorter than the last',
      images: [
        {
          src: 'ch14_star_deaths/ch14_s022_1.jpg',
          alt: 'Cutaway of an old high-mass supergiant almost as wide as Jupiter’s orbit, with an Earth-sized central zone of concentric fusing shells — hydrogen, helium, carbon, neon, oxygen, silicon — around an iron core',
          caption: 'Slides 22–23 — Fig 14-10: an old high-mass star — a supergiant almost as wide as Jupiter’s orbit, powered by six concentric fusing shells around an inert iron core, all within a volume about the size of Earth.'
        },
        {
          src: 'ch14_star_deaths/ch14_s024_1.jpg',
          alt: 'False-color image of the massive star HD 148937 surrounded by a nebula of ejected gas: orange hydrogen, blue oxygen, red sulfur',
          caption: 'Slides 24–25 — Fig 14-11: the 40 M⊙ star HD 148937 (4200 ly), more than halfway through its 6-million-year life, shedding gas rich in hydrogen, oxygen and sulfur.'
        }
      ],
      content: (
        <>
          <p>
            Stars above about 8 M⊙ never get stuck. After core helium fusion, gravity squeezes the carbon-oxygen core until it is hot enough to fuse carbon, and the pattern repeats: each time a fuel runs out, <strong>gravity</strong> compresses the core, heats it to the next, higher ignition temperature, and a new fuel starts burning while the old one keeps fusing in a shell around it. Higher-mass stars fuse more elements into existence than lower-mass stars, and all stars lose mass through winds throughout their lives (HD 148937, Fig 14-11).
          </p>
          <Table
            headers={['Stage (25 M⊙ star, Table 14-1)', 'Central temperature (K)', 'Central density (kg/m³)', 'Duration', 'Main products']}
            rows={[
              ['Hydrogen fusion', '4 × 10⁷', '5 × 10³', '7 million years', 'helium'],
              ['Helium fusion', '2 × 10⁸', '7 × 10⁵', '500,000 years', 'carbon, oxygen'],
              ['Carbon fusion', '6 × 10⁸', '2 × 10⁸', '600 years', 'neon, sodium, magnesium'],
              ['Neon fusion', '1.2 × 10⁹', '4 × 10⁹', '1 year', 'oxygen, magnesium'],
              ['Oxygen fusion', '1.5 × 10⁹', '1 × 10¹⁰', '6 months', 'silicon, sulfur'],
              ['Silicon fusion', '2.7 × 10⁹', '3 × 10¹⁰', '1 day', 'IRON (and nickel)'],
              ['Core collapse', '5.4 × 10⁹', '3 × 10¹²', '0.2 second', '—'],
              ['Core bounce', '2.3 × 10¹⁰', '4 × 10¹⁷', 'milliseconds', '—'],
              ['Supernova explosion', '≈ 10⁹', 'varies', 'hours', 'heavy elements scattered']
            ]}
          />
          <p>
            <strong>Why does each stage go faster?</strong> Heavier nuclei have more positive charge, so they need much higher temperatures to fuse, and each reaction releases less energy than hydrogen fusion. Meanwhile the hot core leaks huge amounts of energy (much of it as neutrinos that escape straight out of the star). Less payoff per kilogram plus faster losses means each fuel lasts a fraction as long as the one before: millions of years of hydrogen, but silicon is gone in about a day.
          </p>
          <Figure caption="The onion-skin structure of a massive star just before core collapse. Every shell is fusing — except the iron core.">
            <OnionStar />
          </Figure>
          <p>
            <strong>Iron: the dead end.</strong> Iron has the most tightly bound nucleus of any element. Fusing lighter nuclei <em>up</em> to iron releases energy, but fusing iron into anything heavier <em>absorbs</em> energy. So once silicon fusion has built an iron core, that core is inert ash: it cannot produce the energy and pressure needed to support itself, and it just keeps growing as silicon fusion around it adds more iron. The star is now a ticking bomb with about a day left.
          </p>
          <Mnemonic title="Fusion order in a massive star" means="H → He → C → Ne → O → Si → Fe; iron can’t be fused for energy, so the chain ends there.">
            <strong>H</strong>ot <strong>He</strong>-<strong>C</strong>hicks <strong>Ne</strong>ver <strong>O</strong>ffer <strong>S</strong>ex <strong>F</strong>r<strong>e</strong>e (H, He, C, Ne, O, Si, Fe) — and the Fe is where "free" kills you: iron costs energy instead of paying out, the core stops paying its bills, and the whole house collapses.
          </Mnemonic>
          <Mnemonic title="Each stage is a shorter quickie" means="Durations for a 25 M⊙ star: H 7 Myr, He 500,000 yr, C 600 yr, Ne 1 yr, O 6 months, Si 1 day, collapse 0.2 s.">
            Hydrogen is a 7-million-year marriage; helium a half-million-year affair; carbon a 600-year fling; neon a one-year rebound; oxygen a six-month situationship; silicon a one-night stand (literally one day) — and the core collapse is over in 0.2 seconds. Classic.
          </Mnemonic>
          <ExamTip>
            Quiz 13 #10 (between fusion stages, <strong>gravity</strong> squeezes the core), #11 (silicon fusion makes <strong>iron</strong>) and #14 (in the onion, fusion happens everywhere <strong>except the iron core</strong>). Variants: put the fusion stages in order, which stage is shortest (silicon, ≈ 1 day), and why iron can’t power a star (fusing it absorbs energy).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'core-collapse',
      title: 'Core collapse & Type II supernovae',
      subtitle: 'Photodisintegration, neutron creation, core bounce, the neutrino blast — and Supernova 1987A',
      images: [
        {
          src: 'ch14_star_deaths/ch14_s033_1.jpg',
          alt: 'Photo of part of the Large Magellanic Cloud with the bright Tarantula Nebula and Supernova 1987A, with insets of the same star before and after it exploded',
          caption: 'Slides 33–34 — Fig 14-15: Supernova 1987A in the Large Magellanic Cloud, next to the Tarantula Nebula; it was visible to the naked eye from southern latitudes. Insets: before and after.'
        },
        {
          src: 'ch14_star_deaths/ch14_s027_1.jpg',
          alt: 'Computer simulations of turbulent, uneven gas flow deep inside an exploding star, and three Chandra X-ray images of the lopsided supernova remnant Cassiopeia A at different wavelengths',
          caption: 'Slides 27–28 — Fig 14-12: supernovae proceed irregularly. Simulations (a, b) show chaotic flow inside the exploding star, which explains globs of iron flung out from deep inside and the lopsided remnant of Cassiopeia A (c–e, X-ray).'
        }
      ],
      content: (
        <>
          <p>
            The iron core keeps growing. When it passes the mass that electron degeneracy pressure can support (about the Chandrasekhar limit), it collapses. What happens next takes less than a second (Table 14-1):
          </p>
          <ol className="list-decimal ml-5 space-y-1">
            <li><strong>Photodisintegration.</strong> The core is so hot (billions of K) that its gamma rays smash iron nuclei apart into helium nuclei, protons and neutrons. This <em>absorbs</em> energy, robbing the core of pressure and speeding the collapse.</li>
            <li><strong>Neutronization.</strong> Densities become so high that electrons are forced into protons, making neutrons and releasing a flood of <strong>neutrinos</strong>. With the electrons gone, electron degeneracy pressure vanishes too.</li>
            <li><strong>Collapse.</strong> The core, about the size of Earth, falls inward at up to a quarter of the speed of light and shrinks to about 20 km across in roughly 0.2 seconds.</li>
            <li><strong>Core bounce.</strong> When the core reaches nuclear density (≈ 4 × 10¹⁷ kg/m³), the tightly packed neutrons resist (neutron degeneracy pressure plus the strong force). The core stiffens and rebounds, sending a shock wave outward into the infalling layers.</li>
            <li><strong>Explosion.</strong> The shock, re-energized by the enormous burst of neutrinos (they carry about 99% of the energy released), blasts the star’s outer layers into space at thousands of km/s. The star briefly shines with billions of times the Sun’s luminosity — a <strong>Type II supernova</strong>. The collapsed core survives as a <strong>neutron star</strong>, or for the most massive stars, a <strong>black hole</strong>.</li>
          </ol>
          <p>
            Because the exploding star still had its hydrogen envelope, a Type II supernova’s spectrum shows <strong>hydrogen lines</strong>, and its light curve has alternating steep and gradual declines (a "plateau"). The explosion is not neat: simulations and the lopsided remnant Cassiopeia A show turbulent, uneven blasts that fling globs of iron from deep inside.
          </p>
          <p>
            <strong>Other flavors.</strong> If a massive star has already lost its hydrogen-rich outer layers to strong winds or to a companion before its core collapses, the explosion works the same way but shows no hydrogen lines; these are called <strong>Type Ib</strong> (and, if helium is gone too, Type Ic) supernovae — "Type I" by their spectra, core collapse by their physics. The most massive stars may produce a <strong>hypernova</strong>, an extra-energetic core-collapse explosion that leaves a black hole.
          </p>
          <p>
            <strong>Supernova 1987A</strong> was the closest supernova seen in centuries, in the Large Magellanic Cloud (≈ 160,000 ly away), and visible to the naked eye. Hours before the light arrived, detectors on Earth caught a burst of about two dozen <strong>neutrinos</strong> — direct confirmation that a core had collapsed into neutrons, exactly as Type II theory predicted. Surprisingly, the star that exploded was a blue supergiant, not a red one.
          </p>
          <AnchorImage src="ch14_star_deaths/ch14_s035_1.jpg" alt="Hubble image of three glowing rings of gas around Supernova 1987A, and a diagram showing the rings as the waist and ends of an hourglass-shaped shell around the star" caption="Slides 35–37 — Fig 14-16: three rings of gas around SN 1987A, ejected ≈ 20,000 years before the explosion (slow wind as a red supergiant, then a fast wind as a blue supergiant piled gas into an hourglass). The supernova’s UV flash lit them up; the supernova itself still glows from radioactive decay." />
          <Callout kind="tip" title="Gravity pulls, pressure pushes — even here">
            Every stage of this story is gravity against some pressure: gas pressure from fusion (main sequence) → electron degeneracy (stops white dwarfs, fails above ≈ 1.4 M⊙) → neutron degeneracy (stops the collapse at nuclear density, fails above ≈ 3 M⊙) → nothing (black hole).
          </Callout>
          <ExamTip>
            Quiz 13 #12 (at core bounce the density equals <strong>nuclear matter, ≈ 4 × 10¹⁷ kg/m³</strong>) and #13 (collapse is triggered when fusion has built up <strong>iron</strong> in the core). The test bank also asks: what a Type II supernova is (iron-core collapse of a massive star, hydrogen lines), what a Type Ib is (core collapse after the hydrogen envelope was lost), and why the SN 1987A neutrinos mattered.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'remnants-elements',
      title: 'Supernova remnants, cosmic rays & the origin of the elements',
      subtitle: 'Why remnants shine in radio and X-rays, and how stars made almost everything you are made of',
      images: [
        {
          src: 'ch14_star_deaths/ch14_s031_1.jpg',
          alt: 'Cassiopeia A supernova remnant: (a) a radio image from the Very Large Array showing a bright shell; (b) a Chandra X-ray image showing hot gas and opposing jets of silicon',
          caption: 'Slides 31–32 — Fig 14-14: Cassiopeia A in radio (a, VLA) and X-rays (b, Chandra). Supernova remnants are typically strong radio and X-ray sources. Its light first reached Earth ≈ 300 years ago; it is ≈ 10,000 ly away.'
        },
        {
          src: 'ch14_star_deaths/ch14_s055_1.jpg',
          alt: 'Periodic table color-coded by the cosmic origin of each element: Big Bang (H, He), dying low-mass stars (C, N and many heavy elements), exploding massive stars (O through iron), exploding white dwarfs (iron-peak elements), merging neutron stars (most elements heavier than iron, including gold), and cosmic ray fission (Li, Be, B)',
          caption: 'Slides 55–56 — Fig 14-26: where the elements come from (nucleosynthesis). H and He: Big Bang. C, N: dying low-mass stars. O to Fe: exploding massive stars (plus white dwarfs for the iron group). Gold and many heavy elements: merging neutron stars.'
        }
      ],
      content: (
        <>
          <p>
            A <strong>supernova remnant</strong> is the expanding cloud of debris from an explosion, plowing into the surrounding interstellar gas. Remnants are typically strong <strong>radio</strong> and <strong>X-ray</strong> sources. The X-rays come from gas shock-heated to millions of kelvins. The radio waves are mostly <strong>synchrotron radiation</strong>: electrons moving at nearly the speed of light spiral around magnetic field lines and radiate. Because radio waves pass through interstellar dust, most known remnants were discovered with radio telescopes.
          </p>
          <AnchorImage src="ch14_star_deaths/ch14_s029_1.jpg" alt="Wispy red filaments of the Gum Nebula spread across a dense southern star field" caption="Slides 29–30 — Fig 14-13: the Gum Nebula, the largest known supernova remnant: 60° across our sky, ≈ 2300 ly in diameter, its nearest part only ≈ 300 ly away; the explosion happened ≈ 11,000 years ago." />
          <Table
            headers={['Remnant', 'Key facts']}
            rows={[
              ['Crab Nebula', 'supernova seen in 1054 C.E.; ≈ 6000 ly away; ≈ 7 × 10 ly; a pulsar at its center (next block)'],
              ['Cassiopeia A', 'light reached Earth ≈ 300 years ago; ≈ 10,000 ly; bright radio + X-ray source; opposing silicon jets'],
              ['Tycho’s supernova', '1572, a Type Ia; million-K gas expanding at ≈ 10 million km/h'],
              ['Gum Nebula', 'largest known; 60° of sky; ≈ 2300 ly across; ≈ 11,000 years old'],
              ['Cygnus Loop (Ch 13)', '≈ 20,000 years old; ≈ 120 ly across']
            ]}
          />
          <p>
            <strong>Cosmic rays.</strong> Shock waves in supernova remnants act as particle accelerators. They are a major source of <strong>cosmic rays</strong> — atomic nuclei (mostly protons) and electrons zipping through space at nearly the speed of light. A <strong>primary cosmic ray</strong> that hits a nucleus in Earth’s upper atmosphere shatters it, creating a spray of <strong>secondary cosmic rays</strong> — a <strong>cosmic ray shower</strong> that rains particles down to the ground. Cosmic rays splitting heavier nuclei in space are also the main source of beryllium and boron and a major source of lithium.
          </p>
          <p>
            <strong>Nucleosynthesis: we are star stuff.</strong> The Big Bang made only hydrogen and helium (plus a trace of lithium). Every other element was forged later — the process called <strong>nucleosynthesis</strong>. Dying low-mass stars (AGB stars and planetary nebulae) supply most of the universe’s carbon and nitrogen and many heavy elements made by slow neutron capture. Massive stars make oxygen through iron and scatter them in Type II supernovae, while exploding white dwarfs (Type Ia) make much of the iron. Most of the heaviest elements, like gold and platinum, come from <strong>merging neutron stars</strong>. The carbon in your cells, the oxygen you breathe, the calcium in your bones and the iron in your blood were all made inside stars that died before the Sun was born.
          </p>
          <Mnemonic title="Where your atoms came from" means="H, He: Big Bang. C, N: dying low-mass stars. O → Fe: exploding massive stars (+ white dwarfs). Gold etc.: merging neutron stars. Li, Be, B: cosmic-ray fission.">
            You are literally made of star crap: the hydrogen is Big Bang leftovers, your carbon was coughed out by dying low-mass stars, your oxygen and iron were sprayed from exploding massive stars — and that gold ring? Debris from two neutron stars banging into each other. Romantic.
          </Mnemonic>
          <ExamTip>
            Quiz 13 #15 (most supernova remnants were discovered in <strong>radio</strong>) and #16 (the Crab Nebula is a <strong>late</strong>-stage object — a supernova remnant). The test bank also asks what kind of radiation remnants emit (synchrotron radiation from electrons spiraling in magnetic fields) and where heavy elements are made.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'neutron-stars-pulsars',
      title: 'Neutron stars & pulsars',
      subtitle: 'City-sized, ultra-dense, fast-spinning magnets — the lighthouse model, glitches, magnetars and the ≈ 3 M⊙ limit',
      images: [
        {
          src: 'ch14_star_deaths/ch14_s043_1.jpg',
          alt: 'Diagram of a rotating neutron star with its magnetic axis tilted from its rotation axis; two beams of radiation from the magnetic poles sweep around as it rotates, hitting Earth in one position but not half a rotation later',
          caption: 'Slides 43–44 — Fig 14-20: the lighthouse model. Charged particles accelerated near the magnetic poles produce two beams; as the star spins, they sweep the sky. If Earth lies in a beam’s path (a, not b), we see a pulsar.'
        },
        {
          src: 'ch14_star_deaths/ch14_s039_1.jpg',
          alt: 'The Crab Nebula at several wavelengths, with insets of the central Crab pulsar in its on and off states',
          caption: 'Slides 39–41 — Fig 14-18: the Crab Nebula (remnant of the supernova of 1054, ≈ 6000 ly) and its pulsar flashing "on" and "off" 30 times a second (period 0.033 s) in visible light and X-rays.'
        }
      ],
      content: (
        <>
          <p>
            When the core of an 8–25 M⊙ star collapses, it becomes a <strong>neutron star</strong>: a sphere of tightly packed neutrons only about <strong>20 km across</strong> (city-sized) but holding more than the Sun’s mass. Its density is nuclear density, ≈ 4 × 10¹⁷ kg/m³ — a teaspoonful would weigh about as much as a mountain. It is held up by <strong>neutron degeneracy pressure</strong> (the neutron version of the Pauli exclusion effect, helped by the strong force). That support has a limit too: the textbook puts the <strong>maximum mass of a neutron star at about 3 M⊙</strong>. Pile on more and it collapses into a black hole.
          </p>
          <AnchorImage src="ch14_star_deaths/ch14_s045_1.jpg" alt="Cutaway model of a 1.4 solar-mass neutron star showing a thin crust of heavy nuclei and electrons, a mantle of superfluid neutrons and a large superconducting superfluid core" caption="Slide 45 — Fig 14-21: model of a 1.4 M⊙ neutron star: superconducting, superfluid core 9.7 km in radius; 0.6-km mantle of superfluid neutrons; crust only 0.3 km thick (heavy nuclei and free electrons). Layers not to scale." />
          <p>
            <strong>Why so fast and so magnetic?</strong> Shrinking the core from Earth-size to 20 km does two things. Conservation of angular momentum (the spinning-skater effect) speeds its rotation to many times per second. And the collapse drags the star’s magnetic field lines inward, packing them together and amplifying the field to around a trillion times Earth’s — like stalks of wheat gathered from a whole field into one tight bundle (Fig 14-19).
          </p>
          <AnchorImage src="ch14_star_deaths/ch14_s042_1.jpg" alt="Left, a field of growing wheat spread over a large area; right, the same wheat harvested and bound into a tight bundle" caption="Slide 42 — Fig 14-19: analogy for magnetic field amplification. Spread-out field lines (growing wheat) are bundled tightly when the star collapses, so the field becomes far stronger." />
          <p>
            <strong>Pulsars.</strong> In 1967, radio astronomers (graduate student Jocelyn Bell and Antony Hewish) found a source sending out radio pulses so regular — better than most clocks — that it was nicknamed "LGM" (little green men). PSR 0329+54 (Fig 14-17) pulses every 0.714 s; the Crab pulsar every 0.033 s. The explanation is the <strong>lighthouse model</strong>: a <strong>pulsar</strong> is a rapidly rotating neutron star whose powerful magnetic field is tilted relative to its rotation axis. Charged particles accelerated near the magnetic poles produce two beams (mostly radio, sometimes visible light and X-rays). Each time a beam sweeps across Earth, we see a pulse. Pulsars don’t pulse in size at all — the pulses are a rotating searchlight. Neutron stars whose beams never sweep past Earth are invisible to us as pulsars.
          </p>
          <Figure caption="Lighthouse model: beams emerge along the tilted magnetic axis and sweep around the rotation axis; Earth sees one pulse per sweep.">
            <Lighthouse />
          </Figure>
          <AnchorImage src="ch14_star_deaths/ch14_s038_1.jpg" alt="Chart recording of radio intensity from pulsar PSR 0329+54 showing sharp pulses of varying height at perfectly regular intervals" caption="Slide 38 — Fig 14-17: radio pulses from PSR 0329+54, one of the first pulsars found. Pulse heights vary, but the spacing (0.714 s) is more precise than most clocks." />
          <p>
            <strong>Spin-down and glitches.</strong> A pulsar steadily loses rotational energy to its beams and wind (this energy lights up the Crab Nebula), so its period slowly lengthens. Occasionally the rotation suddenly speeds up — a <strong>glitch</strong> — probably when the crust cracks and readjusts ("starquake") or the superfluid interior shifts.
          </p>
          <AnchorImage src="ch14_star_deaths/ch14_s046_1.jpg" alt="Graph of the Vela pulsar’s rotation period increasing steadily with time, interrupted by a sudden drop in 1975" caption="Slide 46 — Fig 14-22: a glitch in 1975 abruptly changed the Vela pulsar’s rotation period, interrupting its steady spin-down." />
          <p>
            <strong>Extremes.</strong> A <strong>magnetar</strong> is a neutron star with an even more intense magnetic field (about a thousand times a normal pulsar’s) that can emit bursts of X-rays and gamma rays. The <strong>double pulsar</strong> PSR J0737-3039 has two pulsars (periods 23 ms and 2.8 s) orbiting each other every 2.4 hours, 1500 ly away — a precise laboratory for testing gravity.
          </p>
          <AnchorImage src="ch14_star_deaths/ch14_s047_1.jpg" alt="Artist’s conception of two pulsars orbiting their common center of mass, each emitting beams" caption="Slides 47–48 — Fig 14-23: the double pulsar PSR J0737-3039 (1500 ly, Puppis): two pulsars orbiting every 2.4 hours." />
          <Mnemonic title="Pulsar = lighthouse" means="A pulsar is a spinning, magnetized neutron star; beams from the MAGNETIC poles (tilted from the spin axis) sweep the sky; we see a pulse only if a beam crosses Earth.">
            A pulsar is a drunk spinning in circles while peeing out of both ends along a tilted axis — you only get splashed (a "pulse") when the stream swings past you, once per spin. Most of the time the stream misses, which is why plenty of neutron stars never show up as pulsars to us.
          </Mnemonic>
          <Mnemonic title="1.4 and 3 — the two remnant limits" means="White dwarf maximum = 1.4 M⊙ (Chandrasekhar); neutron star maximum ≈ 3 M⊙; heavier → black hole.">
            A white dwarf can take 1.4 Suns — feed it more and it blows (Type Ia). A neutron star can take about 3 — feed it more and it doesn’t blow, it gets sucked down the drain into a black hole. "One-point-four or it’s gonna roar; three and it’s gone for free."
          </Mnemonic>
          <ExamTip>
            Quiz 13 #17 (pulsars go with <strong>neutron stars</strong>) and #18 (a pulsar is a <strong>rapidly rotating neutron star producing beams</strong>); Quiz 14 #7 (maximum neutron-star mass <strong>≈ 3 M⊙</strong>) and #9 (a 2.9 M⊙ neutron star that gains 1 M⊙ <strong>collapses into a black hole</strong>). Variants: why some neutron stars aren’t seen as pulsars, why neutron stars spin fast (conservation of angular momentum), and neutron-star size (≈ 20 km).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'xray-binaries-mysteries',
      title: 'Neutron stars in binaries & unexplained outbursts',
      subtitle: 'X-ray pulsars, X-ray bursters, supernova impostors, superluminous supernovae and fast radio bursts',
      images: [
        {
          src: 'ch14_star_deaths/ch14_s058_1.jpg',
          alt: 'Model of a pulsating X-ray source: gas flows from an ordinary star into an accretion disk around a neutron star and is funneled onto its magnetic poles, creating two X-ray hot spots that sweep around as it spins',
          caption: 'Slides 58–59 — Fig 14-28: a pulsating X-ray source. Gas from an ordinary companion is funneled onto the neutron star’s magnetic poles, creating two X-ray hot spots that sweep around as the star spins.'
        },
        {
          src: 'ch14_star_deaths/ch14_s060_1.jpg',
          alt: 'Graph of X-ray intensity from an X-ray burster in globular cluster NGC 6624: a low steady level punctuated by a sudden sharp burst that decays over seconds',
          caption: 'Slide 60 — Fig 14-29: an X-ray burster (in globular cluster NGC 6624, 1975): steady low X-rays punctuated by a sudden powerful burst.'
        }
      ],
      content: (
        <>
          <p>
            Just as white dwarfs in close binaries produce novae, neutron stars in close binaries produce X-ray fireworks. Gas from an ordinary companion that fills its Roche lobe flows toward the neutron star. Falling into such a deep gravity well, it gets extremely hot and glows in X-rays.
          </p>
          <AnchorImage src="ch14_star_deaths/ch14_s057_1.jpg" alt="Graph of X-ray counts from Centaurus X-3 recorded by the Uhuru satellite, showing regular pulses whose heights rise and fall" caption="Slide 57 — Fig 14-27: X-ray pulses from Centaurus X-3 recorded by Uhuru. The short, regular pulse period points to a rotating neutron star." />
          <Table
            headers={['Object', 'What is happening', 'Analogy to white dwarfs']}
            rows={[
              [<strong key="xp">Pulsating X-ray source (X-ray pulsar)</strong>, 'Neutron star’s magnetic field funnels accreted gas onto its magnetic poles → two X-ray hot spots that sweep past us as it spins (Centaurus X-3)', '— (white dwarfs spin too slowly)'],
              [<strong key="xb">X-ray burster</strong>, 'Accreted gas builds up a helium layer on the neutron star’s surface; it ignites in explosive helium fusion → a sudden burst of X-rays, then the cycle repeats', 'like a nova, but helium on a neutron star instead of hydrogen on a white dwarf']
            ]}
          />
          <p>
            <strong>Things that aren’t explained yet.</strong> The deck ends with several outbursts that astronomers still can’t fully account for:
          </p>
          <ul className="list-disc ml-5 space-y-1">
            <li><strong>Supernova impostors</strong> — stars that repeatedly become as bright as, or brighter than, a Type II supernova, yet survive. iPTF14hls stayed bright and kept fluctuating for years, far longer than a normal Type II (and had apparently brightened in 1954 too). Eta Carinae, a massive binary in the Carina Nebula, survived a giant 1800s eruption that threw off the Homunculus Nebula.</li>
            <li><strong>Superluminous supernovae</strong> — explosions much brighter than either Type Ia or Type II supernovae.</li>
            <li><strong>Fast radio bursts (FRBs)</strong> — radio flashes lasting only a few milliseconds. More than 70 were known when the book was written, spread all over the sky, which shows they come from outside our Galaxy. All but one were one-time events; FRB 121102 repeats at random intervals. Their origin was an open question. (Since the textbook, a magnetar in our own Galaxy has produced an FRB-like burst, so magnetars are now a leading suspect.)</li>
          </ul>
          <AnchorImage src="ch14_star_deaths/ch14_s049_1.jpg" alt="Images and light curve of supernova impostor iPTF14hls, which stayed bright and varied for hundreds of days compared with the short, smooth light curve of a typical Type II supernova" caption="Slides 49–50 — Fig 14-24: the supernova impostor iPTF14hls (a) and its long, fluctuating light curve compared with a typical Type II supernova (b)." />
          <AnchorImage src="ch14_star_deaths/ch14_s051_1.jpg" alt="The Carina Nebula with insets of the bipolar Homunculus Nebula and the Eta Carinae binary surrounded by bright beads of gas" caption="Slides 51–52 — Fig 14-25: the Carina Nebula with the Homunculus Nebula (left inset) and the Eta Carinae binary (right inset), surrounded by bright beads of gas." />
          <Callout kind="info" title="Pattern to remember">
            Accretion onto a compact star = trouble. White dwarf + hydrogen → nova (surface) or Type Ia (whole star). Neutron star + gas → X-ray pulsar (hot spots at magnetic poles) or X-ray burster (surface helium explosion). Neutron star + too much mass → black hole.
          </Callout>
          <ExamTip>
            No past quiz question came from these slides, but expect a definition-level question: an X-ray burster is a neutron star in a close binary whose accreted surface helium explodes; a pulsating X-ray source is gas funneled onto a neutron star’s magnetic poles. Supernova impostors, superluminous supernovae and fast radio bursts are all "not yet explained" in the textbook.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'fates-summary',
      title: 'Summary: a star’s fate depends on its mass',
      subtitle: 'The whole life cycle in one picture, and the recycling of matter between stars and gas',
      images: [
        {
          src: 'ch14_star_deaths/ch14_s061_1.jpg',
          alt: 'Illustrated chart of stellar evolution by mass: under 0.08 solar masses a brown dwarf; 0.08 to 0.4 a red dwarf; 0.4 to 8 a giant then red supergiant then planetary nebula and white dwarf; 8 to 25 a giant, supergiant, supernova and neutron star; over 25 a supergiant, supernova and black hole',
          caption: 'Slides 61–62 — Fig 14-30a: stellar evolution by mass. The higher the mass, the shorter the life. Stars under ≈ 8 M⊙ make white dwarfs; 8–25 M⊙ make Type II supernovae and neutron stars; over 25 M⊙ make black holes.'
        },
        {
          src: 'ch14_star_deaths/ch14_s063_1.jpg',
          alt: 'Circular diagram of the cycle of stellar evolution: interstellar clouds form stars, stars evolve and return enriched gas to space through winds, planetary nebulae and supernovae, and that gas forms new stars',
          caption: 'Slides 63–64 — Fig 14-30b: the cycle of stellar evolution — gas → stars → enriched gas returned by winds, planetary nebulae and supernovae → new stars.'
        }
      ],
      content: (
        <>
          <p>
            The one-line summary of Chapters 13 and 14: <strong>a star’s mass decides everything</strong>. Mass sets how hot the core gets, which fuels can burn, how long the star lives, and what is left at the end.
          </p>
          <Figure caption="Fate by STARTING mass (top) versus the maximum masses of the REMNANTS (bottom) — don’t mix up the two sets of numbers.">
            <FateLadder />
          </Figure>
          <Table
            headers={['Starting mass', 'Life story', 'End point', 'Held up by']}
            rows={[
              ['under 0.08 M⊙', 'never ignites hydrogen', 'brown dwarf (fades)', 'electron degeneracy'],
              ['0.08–0.4 M⊙', 'red dwarf; fully convective; all H → He over hundreds of billions of years; never a giant', 'eventually a helium white dwarf (none yet)', 'electron degeneracy'],
              ['0.4–8 M⊙', 'giant → (He flash if ≲ 2 M⊙) → horizontal branch → AGB red supergiant → planetary nebula', 'carbon-oxygen white dwarf (≤ 1.4 M⊙)', 'electron degeneracy'],
              ['8–25 M⊙', 'supergiant; fuses up to iron; core collapse → Type II supernova', 'neutron star (≤ ≈ 3 M⊙), often a pulsar', 'neutron degeneracy'],
              ['over 25 M⊙', 'supergiant; core collapse → supernova (or hypernova)', 'black hole', 'nothing']
            ]}
          />
          <p>
            <strong>The cosmic recycling loop.</strong> Stars are born from interstellar gas, return much of their mass to space through winds, planetary nebulae and supernovae, and that gas — now enriched in heavier elements — forms the next generation of stars and planets (Fig 14-30b). That is why young Population I stars like the Sun are metal-rich and ancient Population II stars are metal-poor (Ch 13), and why Earth has iron, oxygen and carbon to work with.
          </p>
          <Callout kind="warn" title="End points vs stages">
            End points are what a star stays as forever: white dwarf, neutron star, black hole (and the never-lit brown dwarf). Red giants, supergiants, horizontal-branch stars and planetary nebulae are temporary stages. A supernova is the explosive event that ends a massive star’s life.
          </Callout>
          <Mnemonic title="Eight is the magic number" means="Starting mass under 8 M⊙ → gentle death (planetary nebula + white dwarf). Over 8 M⊙ → supernova; 8–25 → neutron star; over 25 → black hole.">
            Eight is the magic inch. Under 8 Suns, you go out with a whimper — a little puke (planetary nebula) and a shriveled white dwarf. Over 8, you go out with a bang (supernova). And over 25, the bang leaves a black hole that swallows everything.
          </Mnemonic>
          <Mnemonic title="Remnants in order of mass" means="White dwarf → neutron star → black hole (increasing mass, increasing density).">
            Whiskey → Neat → Blackout. White dwarf, neutron star, black hole: the heavier you go, the harder it hits and the darker it ends.
          </Mnemonic>
          <ExamTip>
            Quiz 13 #19 (end points in order of increasing mass: <strong>white dwarf, neutron star, black hole</strong>) and #20 (a <strong>red giant</strong> is not an end point). Expect "what will a star of X M⊙ become?" — use the ladder: 0.08 / 0.4 / 8 / 25.
          </ExamTip>
        </>
      )
    }
  ],
  keyReview: {
    highYield: [
      <span key="h1">A Sun-like star’s path: main sequence → <strong>red giant</strong> → <strong>helium flash</strong> → <strong>horizontal branch</strong> → <strong>asymptotic giant branch</strong> (red supergiant) → <strong>planetary nebula</strong> → <strong>white dwarf</strong>.</span>,
      <span key="h2">Helium flash only in stars of ≈ <strong>0.4–2 M⊙</strong> (degenerate cores); helium fusion makes <strong>carbon and oxygen</strong>.</span>,
      <span key="h3">AGB = shell He + shell H fusion around an inert C-O core; star moves <strong>up and right</strong> (expanding, cooling, brighter); thermal pulses and winds eject the envelope.</span>,
      <span key="h4">A <strong>planetary nebula</strong> is an expanding shell of ejected gas lit by the hot exposed core; named only because it looked like a planet in old telescopes.</span>,
      <span key="h5"><strong>White dwarf</strong>: Earth-sized, ≈ 0.6 M⊙, no fusion, held up by <strong>electron degeneracy pressure</strong>; maximum <strong>1.4 M⊙ (Chandrasekhar limit)</strong>; hot but dim; no black dwarfs exist yet.</span>,
      <span key="h6">Stars that START with under <strong>8 M⊙</strong> end as white dwarfs (the Sun included).</span>,
      <span key="h7"><strong>Nova</strong>: accreted hydrogen explodes on a white dwarf’s surface; it survives and can recur. <strong>Type Ia</strong>: white dwarf pushed to 1.4 M⊙ explodes completely; no hydrogen lines.</span>,
      <span key="h8">Massive stars fuse H → He → C → Ne → O → Si → <strong>Fe</strong>; gravity compresses the core between stages; each stage is shorter (silicon ≈ 1 day).</span>,
      <span key="h9"><strong>Iron can’t be fused for energy</strong>; an iron core triggers collapse (0.2 s) → core bounce at nuclear density ≈ 4 × 10¹⁷ kg/m³ → <strong>Type II supernova</strong> (hydrogen lines).</span>,
      <span key="h10">SN 1987A’s <strong>neutrinos</strong> confirmed core-collapse theory. Type Ib = core collapse after the H envelope was lost.</span>,
      <span key="h11">Supernova remnants shine in <strong>radio</strong> (synchrotron) and X-rays; the <strong>Crab Nebula</strong> (1054) is a remnant with a pulsar.</span>,
      <span key="h12"><strong>Neutron star</strong>: ≈ 20 km, nuclear density, neutron degeneracy; max ≈ <strong>3 M⊙</strong> → beyond that a black hole.</span>,
      <span key="h13"><strong>Pulsar</strong> = rapidly rotating, magnetized neutron star; beams from tilted magnetic poles (lighthouse model).</span>,
      <span key="h14">End points by increasing mass: <strong>white dwarf → neutron star → black hole</strong>; mass ladder 0.08 / 0.4 / 8 / 25 M⊙.</span>,
      <span key="h15">Heavy elements are made in stars (nucleosynthesis) and recycled into new stars and planets; gold mostly from merging neutron stars.</span>
    ],
    vocab: [
      { term: 'Horizontal-branch star', def: 'Low-mass star after the helium flash with core He fusion + shell H fusion.', tag: 'low mass', tagColor: 'amber' },
      { term: 'Helium shell fusion', def: 'Helium fusing in a shell around an inert carbon-oxygen core.', tag: 'low mass', tagColor: 'amber' },
      { term: 'Asymptotic giant branch (AGB) star', def: 'Star with an inert C-O core plus He- and H-fusing shells climbing back up toward the red-giant branch; a red supergiant.', tag: 'low mass', tagColor: 'amber' },
      { term: 'Helium shell flash (thermal pulse)', def: 'Periodic explosive ignition of the helium shell in an AGB star; drives mass loss.' },
      { term: 'Superwind', def: 'Very strong stellar wind late on the AGB that strips off the envelope.' },
      { term: 'Planetary nebula', def: 'Expanding shell of gas ejected by a dying low-mass star, ionized by its hot exposed core.' },
      { term: 'White dwarf', def: 'Earth-sized, carbon-oxygen remnant of a low-mass star; no fusion; supported by electron degeneracy pressure.', tag: 'remnant', tagColor: 'sky' },
      { term: 'Electron degeneracy pressure', def: 'Pressure from electrons packed as tightly as the Pauli exclusion principle allows; independent of temperature.' },
      { term: 'Chandrasekhar limit', def: 'Maximum mass of a white dwarf, ≈ 1.4 M⊙.', tag: 'limit', tagColor: 'red' },
      { term: 'Black dwarf', def: 'A white dwarf cooled until it no longer glows; none exist yet (universe too young).' },
      { term: 'Accretion disk / inner Lagrange point', def: 'Disk of gas spiraling onto a star / the point between the two Roche lobes where gas crosses from one star to the other.' },
      { term: 'Nova (pl. novae)', def: 'Explosive hydrogen fusion on the surface of an accreting white dwarf; star survives, can recur.', tag: 'binary', tagColor: 'blue' },
      { term: 'Type Ia supernova', def: 'Accreting white dwarf near 1.4 M⊙ undergoes runaway carbon fusion and is destroyed; no hydrogen lines.', tag: 'binary', tagColor: 'blue' },
      { term: 'Type II supernova', def: 'Core collapse of a massive star (over 8 M⊙) followed by explosion of its outer layers; hydrogen lines.', tag: 'massive', tagColor: 'violet' },
      { term: 'Type Ib supernova', def: 'Core-collapse supernova of a massive star that lost its hydrogen envelope first; no hydrogen lines.', tag: 'massive', tagColor: 'violet' },
      { term: 'Hypernova', def: 'Exceptionally energetic core-collapse explosion of a very massive star, leaving a black hole.', tag: 'massive', tagColor: 'violet' },
      { term: 'Photodisintegration', def: 'Gamma rays breaking iron nuclei apart in a collapsing core, absorbing energy and speeding collapse.' },
      { term: 'Neutron degeneracy pressure', def: 'Pressure of tightly packed neutrons that halts core collapse and supports neutron stars (up to ≈ 3 M⊙).' },
      { term: 'Supernova remnant', def: 'Expanding debris of a supernova; strong radio (synchrotron) and X-ray source.' },
      { term: 'Synchrotron radiation', def: 'Radiation from electrons moving near light speed spiraling around magnetic field lines.' },
      { term: 'Cosmic ray (primary / secondary)', def: 'Particle (mostly protons) moving near light speed / the shower of particles made when a primary hits an atmospheric nucleus.' },
      { term: 'Cosmic ray shower', def: 'Cascade of secondary particles produced when a primary cosmic ray strikes the upper atmosphere.' },
      { term: 'Nucleosynthesis', def: 'Creation of elements by nuclear reactions in the Big Bang, stars, supernovae and neutron-star mergers.' },
      { term: 'Neutron star', def: '≈ 20-km remnant of tightly packed neutrons at nuclear density, left by an 8–25 M⊙ star.', tag: 'remnant', tagColor: 'sky' },
      { term: 'Pulsar', def: 'Rapidly rotating, magnetized neutron star whose beams sweep past Earth, producing regular pulses.', tag: 'remnant', tagColor: 'sky' },
      { term: 'Lighthouse model', def: 'Beams from the tilted magnetic poles of a spinning neutron star sweep the sky like a lighthouse.' },
      { term: 'Glitch', def: 'Sudden speed-up in a pulsar’s rotation interrupting its gradual spin-down.' },
      { term: 'Magnetar', def: 'Neutron star with an exceptionally strong magnetic field that emits X-ray/gamma-ray bursts.' },
      { term: 'X-ray burster', def: 'Neutron star in a close binary whose accreted surface helium periodically explodes, giving X-ray bursts.' },
      { term: 'Supernova impostor', def: 'Star that repeatedly brightens to supernova levels but survives; unexplained.' }
    ],
    laws: [
      { name: 'Mass ladder (starting mass → fate)', desc: 'under 0.08 M⊙ brown dwarf · 0.08–0.4 red dwarf · 0.4–8 → white dwarf · 8–25 → neutron star · over 25 → black hole' },
      { name: 'Remnant mass limits', desc: 'White dwarf ≤ 1.4 M⊙ (Chandrasekhar) · neutron star ≤ ≈ 3 M⊙ (textbook; modern estimates ≈ 2–2.5) · heavier → black hole' },
      { name: 'Helium flash range', desc: '≈ 0.4–2 M⊙ (degenerate cores); helium fusion at ≈ 10⁸ K makes C and O' },
      { name: 'Fusion sequence (massive stars)', desc: 'H → He → C → Ne → O → Si → Fe; iron can’t be fused for energy' },
      { name: 'Stage durations (25 M⊙, Table 14-1)', desc: 'H 7 Myr · He 500,000 yr · C 600 yr · Ne 1 yr · O 6 months · Si 1 day · collapse 0.2 s · bounce ms · explosion hours' },
      { name: 'Density ladder', desc: 'iron 7.5 × 10³ kg/m³ → white dwarf ≈ 10⁹ kg/m³ → nuclear density / neutron star ≈ 4 × 10¹⁷ kg/m³' },
      { name: 'Sizes', desc: 'White dwarf ≈ Earth · neutron star ≈ 20 km · AGB Sun ≈ diameter of Earth’s orbit · massive supergiant ≈ Jupiter’s orbit' },
      { name: 'Pulsar periods', desc: 'ms to a few s: PSR 0329+54 = 0.714 s; Crab = 0.033 s; double pulsar 23 ms & 2.8 s' },
      { name: 'Supernova spectra', desc: 'Type Ia: no H lines (white dwarf) · Type II: H lines (massive star) · Type Ib: no H (envelope lost) but core collapse' },
      { name: 'Benchmark events', desc: 'Crab 1054 C.E. (6000 ly) · Tycho 1572 (Type Ia) · Cas A light ≈ 300 yr ago · SN 1987A in the LMC, neutrinos detected · Gum Nebula ≈ 2300 ly wide' }
    ],
    methods: [
      { name: 'Trace a Sun-like star on the H-R diagram', expand: 'up-right, down-left, up-right, left, down', desc: 'Red giant: up & right. Helium flash at the tip. Horizontal branch: down & left. AGB: up & right again. Planetary nebula ejected: core moves far left at constant L. White dwarf: down & right as it cools.' },
      { name: 'Nova vs Type Ia vs Type II', expand: 'surface flash / whole WD / core collapse', desc: 'Nova: H on a WD surface, WD survives, recurs. Type Ia: WD reaches ≈ 1.4 M⊙, carbon detonation, destroyed, no H lines, smooth decline. Type II: massive star iron-core collapse, H lines, plateau light curve, leaves NS/BH.' },
      { name: 'Planetary nebula vs supernova remnant', expand: 'gentle low-mass vs violent', desc: 'PN: slow, glowing shell from a low-mass star around a hot white dwarf. SNR: fast debris from a supernova, radio + X-rays, may contain a neutron star.' },
      { name: 'What supports each object?', expand: 'gas / electron degeneracy / neutron degeneracy / nothing', desc: 'Main-sequence star: gas pressure from fusion. White dwarf: electron degeneracy (≤ 1.4 M⊙). Neutron star: neutron degeneracy (≤ ≈ 3 M⊙). Above that: nothing → black hole.' },
      { name: 'Starting-mass boundaries vs remnant limits', expand: '0.08/0.4/8/25 vs 1.4/3', desc: '"A star that STARTS with…" → use 0.08, 0.4, 8, 25 M⊙. "The maximum mass of a white dwarf / neutron star" → 1.4 / ≈ 3 M⊙.' },
      { name: 'Why iron ends it', expand: 'binding energy peak', desc: 'Iron has the most tightly bound nucleus; fusing lighter elements toward iron releases energy, fusing iron absorbs it. So an iron core produces no support → collapse.' },
      { name: 'Core-collapse sequence', expand: 'Fe core → photodisintegration → neutrons + neutrinos → bounce → shock', desc: 'Iron core too massive → gamma rays break nuclei (absorbs energy) → e⁻ + p → n + neutrinos → collapse in 0.2 s → bounce at nuclear density → shock + neutrinos blow off envelope → Type II supernova + neutron star/black hole.' },
      { name: 'Lighthouse model', expand: 'tilted magnetic axis + rotation', desc: 'Beams come from the magnetic poles; the magnetic axis is tilted from the spin axis, so beams sweep around. One pulse per sweep across Earth; beams that never cross Earth → no pulsar seen.' },
      { name: 'Accretion onto compact stars', expand: 'WD vs NS outcomes', desc: 'White dwarf: nova (surface H) or Type Ia (whole star). Neutron star: X-ray pulsar (poles) or X-ray burster (surface He). Neutron star over ≈ 3 M⊙: black hole.' }
    ],
    mnemonics: [
      { name: 'Sun-like life cycle', mnemonic: 'Puberty (protostar) → Marriage (main sequence) → Beer gut (red giant) → Hot flash (helium flash) → Horizontal nap (horizontal branch) → Another Giant Boner (AGB) → Puke (planetary nebula) → Shriveled white retiree (white dwarf).', means: 'Protostar → MS → red giant → He flash → HB → AGB → PN → white dwarf.' },
      { name: 'Eight is the magic number', mnemonic: 'Under 8 Suns you go out with a whimper (puke + shriveled white dwarf); over 8 with a bang (supernova); over 25 the bang leaves a black hole.', means: '< 8 M⊙ → WD; 8–25 → NS; > 25 → BH.' },
      { name: 'Fusion order', mnemonic: 'Hot He-Chicks Never Offer Sex Free — H, He, C, Ne, O, Si, Fe — and the Fe is where "free" kills you: iron costs energy, so the core collapses.', means: 'H → He → C → Ne → O → Si → Fe; iron can’t release fusion energy.' },
      { name: 'Shrinking stage durations', mnemonic: '7-million-year marriage (H), half-million-year affair (He), 600-year fling (C), 1-year rebound (Ne), 6-month situationship (O), one-night stand (Si, 1 day), 0.2-second finish (collapse).', means: 'Table 14-1 durations for a 25 M⊙ star.' },
      { name: '1.4 and 3', mnemonic: 'A white dwarf can take 1.4 Suns — more and it blows (Type Ia). A neutron star can take about 3 — more and it gets sucked down the drain into a black hole.', means: 'Chandrasekhar limit 1.4 M⊙; neutron-star max ≈ 3 M⊙.' },
      { name: 'Degenerate prudes', mnemonic: 'Electrons won’t share a bed (Pauli) — that prudishness holds up white dwarfs. Crush past 1.4 Suns and the neutrons become the prudes (neutron stars) until ≈ 3 Suns; after that nobody says no: black hole.', means: 'Electron degeneracy → WD; neutron degeneracy → NS; beyond → BH.' },
      { name: 'Nova vs Ia vs II', mnemonic: 'Nova = a zit: hydrogen on the white dwarf’s skin pops and it lives to break out again. Type Ia = white dwarf sucks off its companion until it ODs past 1.4 Suns and blows itself to bits (no hydrogen, no body). Type II = fat massive star’s iron core caves in — hydrogen everywhere, corpse left behind.', means: 'Nova recurs; Ia destroys WD, no H; II core collapse, H lines, NS/BH.' },
      { name: 'Planetary-nebula misnomer', mnemonic: 'Calling it "planetary" is like calling a beer gut a baby bump — it just looked like one in bad lighting (old telescopes). Really: a dying star puking its outer layers around its naked white-hot core.', means: 'Named for planet-like appearance; actually ejected envelope around a future white dwarf.' },
      { name: 'Pulsar lighthouse', mnemonic: 'A drunk spinning in circles peeing out both ends along a tilted axis — you only get splashed when the stream swings past you.', means: 'Beams from tilted magnetic poles; one pulse per sweep across Earth.' },
      { name: 'Element origins', mnemonic: 'You’re made of star crap: Big Bang hydrogen, carbon coughed out by dying low-mass stars, oxygen and iron sprayed from exploding massive stars, and your gold ring is debris from two neutron stars banging.', means: 'H/He Big Bang; C, N low-mass stars; O–Fe supernovae; gold from neutron-star mergers.' },
      { name: 'Remnants by mass', mnemonic: 'Whiskey → Neat → Blackout: the heavier you go, the darker it ends.', means: 'White dwarf → neutron star → black hole.' }
    ],
    diagrams: [
      { title: 'A Sun-like star’s late life on the H-R diagram', visual: <HRDeath maxWidth={420} />, caption: '1 red giant · 2 helium flash · 3 horizontal branch · 4 AGB · 5 planetary nebula (core moves left) · 6 white dwarf cools (down & right).' },
      { title: 'Onion-skin massive star', visual: <OnionStar maxWidth={420} />, caption: 'H, He, C, Ne, O, Si shells fusing around an inert iron core.' },
      { title: 'Pulsar lighthouse model', visual: <Lighthouse maxWidth={420} />, caption: 'Beams along the tilted magnetic axis sweep past Earth once per rotation.' },
      { title: 'Fate by mass', visual: <FateLadder maxWidth={440} />, caption: 'Starting-mass boundaries 0.08 / 0.4 / 8 / 25 M⊙; remnant limits 1.4 / ≈ 3 M⊙.' }
    ]
  },
  questions: [
    // ===================== Past quiz questions (packet order) =====================
    {
      source: 'Quiz 13 #1',
      type: 'mcq',
      q: 'Consider a group of stars with masses up to 8 times the mass of the Sun. Stars of which masses undergo a helium flash?',
      choices: ['less than 0.4 solar masses', '0.4 to 2 solar masses only', '2 to 8 solar masses only', 'all stars 0.4 to 8 solar masses'],
      correct: 1,
      difficulty: 'M',
      explanation: 'A helium flash happens only when helium ignites in an electron-degenerate core. The cores of stars between about 0.4 and 2 M⊙ become degenerate before they reach 10⁸ K, so helium ignites explosively (the asterisk at the tip of the red-giant branch in Fig 14-1). More massive stars reach helium-ignition temperature while their cores are still ordinary gas, so helium ignites gradually.\n• "less than 0.4 solar masses" — red dwarfs never get hot enough to fuse helium at all, so they never flash (or become giants).\n• "2 to 8 solar masses only" — these cores aren’t degenerate when helium ignites; ignition is smooth.\n• "all stars 0.4 to 8 solar masses" — too broad; only the lower part of that range (up to ≈ 2 M⊙) flashes.',
      takeaway: 'Helium flash = degenerate core = low mass (≈ 0.4–2 M⊙). Below 0.4 M⊙: no helium fusion at all. Above ≈ 2 M⊙: helium ignites smoothly.'
    },
    {
      source: 'Quiz 13 #2',
      type: 'mcq',
      q: 'What are the main products of helium nuclear fusion in red giant stars?',
      choices: [
        'hydrogen nuclei by nuclear fission',
        'energy from the complete transformation of the mass of helium to energy',
        'iron nuclei',
        'carbon and oxygen nuclei'
      ],
      correct: 3,
      difficulty: 'E',
      explanation: 'Core helium fusion (at ≈ 10⁸ K) joins three helium nuclei into carbon, and some carbon captures another helium nucleus to become oxygen. That is why the core left by a Sun-like star — the white dwarf — is made of carbon and oxygen.\n• "hydrogen nuclei by nuclear fission" — stars build heavier nuclei by fusion; they don’t split helium back into hydrogen.\n• "complete transformation of the mass of helium to energy" — fusion converts only a tiny fraction (well under 1%) of the mass into energy; the rest becomes heavier nuclei.\n• "iron nuclei" — iron is the end product of silicon fusion in massive stars, at billions of kelvins.',
      takeaway: 'Each fusion stage has a signature product: H → He; He → C + O; C → Ne, Na, Mg; O → Si, S; Si → Fe. Low-mass stars stop after helium, leaving carbon-oxygen white dwarfs.'
    },
    {
      source: 'Quiz 13 #3',
      type: 'mcq',
      q: 'A star on the asymptotic giant branch (AGB) is a',
      choices: ['cool main-sequence star.', 'blue supergiant.', 'star in its first red-giant phase.', 'red supergiant.'],
      correct: 3,
      difficulty: 'M',
      explanation: 'After core helium runs out, a low-mass star has an inert carbon-oxygen core with a helium-fusing shell and a hydrogen-fusing shell around it. Energy from the two shells inflates the envelope enormously, and the star climbs the asymptotic giant branch to become — in the textbook’s words — a red supergiant; the Sun will grow to about the diameter of Earth’s orbit (Fig 14-2).\n• "cool main-sequence star" — AGB stars left the main sequence long ago; nothing fuses in their cores.\n• "blue supergiant" — AGB stars are cool and red, at the upper right of the H-R diagram.\n• "star in its first red-giant phase" — the first giant phase (shell hydrogen only) is the red-giant branch; the AGB is the SECOND climb, after core helium fusion ends.',
      takeaway: 'Low-mass giant phases in order: red-giant branch (shell H) → helium flash → horizontal branch (core He) → asymptotic giant branch (shell He + shell H) = red supergiant → planetary nebula.'
    },
    {
      source: 'Quiz 13 #4',
      type: 'mcq',
      q: 'In the process of helium shell fusion in a low-mass star near the end of its life, the star moves upward and to the right on the asymptotic giant branch of the Hertzsprung-Russell diagram. In this process, the star is',
      choices: [
        'contracting, cooling, and hence becoming less luminous.',
        'expanding, heating up, and becoming more luminous.',
        'contracting, becoming hotter, and becoming much less luminous.',
        'expanding, cooling, and becoming more luminous.'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'On the H-R diagram up = more luminous and right = cooler. A star climbing the AGB moves up and to the right, so it is brightening while its surface cools — which is only possible if it is expanding enormously (the extra surface area outweighs the lower temperature). Fig 14-1c, step 8: "Luminosity increases and surface temperature decreases."\n• "contracting, cooling, and ... less luminous" — that would be down and to the right.\n• "expanding, heating up, and ... more luminous" — heating up would move the star LEFT, not right.\n• "contracting, becoming hotter, and ... much less luminous" — down and left, like a star turning into a white dwarf.',
      takeaway: 'Up-and-right on the H-R diagram always means swelling: brighter and cooler. Down-and-left means shrinking and heating (toward the horizontal branch or white dwarfs).'
    },
    {
      source: 'Quiz 13 #5',
      type: 'mcq',
      q: 'A planetary nebula is a(n)',
      choices: [
        'contracting spherical cloud of gas surrounding a newly formed star in which planets are forming.',
        'expanding gas shell surrounding a hot, burned-out stellar core.',
        'disk-shaped nebula of dust and gas around a relatively young star, from which planets will eventually form.',
        'nebula caused by the supernova explosion of a massive star.'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'At the end of the AGB, thermal pulses and strong winds push the star’s outer layers away. The ejected shell expands while the exposed core — extremely hot (≈ 100,000 K) and no longer fusing — floods it with ultraviolet light that makes it glow. That glowing shell is a planetary nebula; the core becomes a white dwarf.\n• "contracting spherical cloud ... in which planets are forming" — planetary nebulae expand and have nothing to do with making planets.\n• "disk-shaped nebula ... around a relatively young star" — that is a protoplanetary disk (Ch 6), at the opposite end of a star’s life.\n• "nebula caused by the supernova explosion of a massive star" — that is a supernova remnant; planetary nebulae come from low-mass stars and are gentle.',
      takeaway: 'Planetary nebula = gently ejected outer layers of a dying low-mass star, lit by the hot exposed core (future white dwarf). Supernova remnant = violent debris of an explosion.'
    },
    {
      source: 'Quiz 13 #6',
      type: 'mcq',
      q: 'Planetary nebulae are so named because',
      choices: [
        'they were extended objects, often green-colored, that looked like planets when first seen by nineteenth-century observers through their telescopes.',
        'the ejected material is rich in carbon and oxygen, necessary elements for the manufacture of planets in the nebulae surrounding stars.',
        'they rotate slowly and condense into planetary objects around a central star.',
        'their spectra appear to be similar to the spectra of the giant gas planets in the solar system.'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'Through early telescopes these nebulae looked like small, round, often greenish disks — much like the disk of a planet such as Uranus — so they were called "planetary." The name stuck even though they have nothing to do with planets. (The green is light from ionized oxygen.)\n• "rich in carbon and oxygen, necessary ... for planets" — the ejecta do enrich the ISM, but that isn’t the origin of the name.\n• "rotate slowly and condense into planetary objects" — planetary nebulae expand and disperse; they never form planets.\n• "spectra ... similar to the giant gas planets" — their spectra are bright emission lines of ionized gas, nothing like a planet’s reflected sunlight.',
      takeaway: 'Planetary nebula is a historical misnomer based on appearance. When an astronomical name seems to explain the physics, check whether it is just history (also: "pulsars" don’t pulsate).'
    },
    {
      source: 'Quiz 13 #7',
      type: 'mcq',
      q: 'Stars that have ejected a planetary nebula go on to become',
      choices: ['red giants.', 'supernovae.', 'protostars.', 'white dwarfs.'],
      correct: 3,
      difficulty: 'E',
      explanation: 'Once the outer layers are gone, what remains is the star’s exposed carbon-oxygen core. It fuses nothing, is held up by electron degeneracy pressure, and slowly cools as a white dwarf (Fig 14-3 shows planetary-nebula central stars tracking down into the white-dwarf region).\n• "red giants" — the red-giant and AGB stages come BEFORE the planetary nebula.\n• "supernovae" — stars that make planetary nebulae are low-mass (under 8 M⊙); they don’t explode.\n• "protostars" — protostars are the beginning of a star’s life, not the end.',
      takeaway: 'Low-mass ending in one line: AGB red supergiant → planetary nebula (outer layers) + white dwarf (core).'
    },
    {
      source: 'Quiz 13 #8',
      type: 'mcq',
      q: 'The Sun will end its life by becoming a',
      choices: ['molecular cloud.', 'black hole.', 'white dwarf.', 'pulsar.'],
      correct: 2,
      difficulty: 'E',
      explanation: 'The Sun has 1 M⊙ — well under the 8 M⊙ dividing line. It will become a red giant, have a helium flash, become a horizontal-branch star and then an AGB red supergiant, eject a planetary nebula, and leave a carbon-oxygen white dwarf of about 0.6 M⊙ (Fig 14-3, track C).\n• "molecular cloud" — clouds are stellar birthplaces; the Sun’s ejected gas will mix into the ISM, but the Sun itself won’t become a cloud.\n• "black hole" — only cores of stars that start above about 25 M⊙ become black holes.\n• "pulsar" — pulsars are neutron stars, left by 8–25 M⊙ stars after supernovae.',
      takeaway: 'For any "what will X become" question, use the mass ladder: under 8 M⊙ → white dwarf; 8–25 M⊙ → neutron star; over 25 M⊙ → black hole.'
    },
    {
      source: 'Quiz 13 #9',
      type: 'mcq',
      q: 'The stars that eventually become white dwarfs start life with solar masses less than',
      choices: ['25.', '8.', '1.4.', '3.'],
      correct: 1,
      difficulty: 'M',
      explanation: 'Stars that begin with up to about 8 M⊙ lose so much mass in winds and planetary nebulae that their remaining cores fall below the 1.4 M⊙ Chandrasekhar limit, so they end as white dwarfs (Fig 14-30a). Above 8 M⊙ the cores are too massive; they fuse heavier elements and collapse.\n• "25." — 25 M⊙ is the dividing line between neutron-star and black-hole remnants.\n• "1.4." — 1.4 M⊙ is the maximum mass of the white dwarf ITSELF (Chandrasekhar limit), not the star’s starting mass.\n• "3." — ≈ 3 M⊙ is the maximum mass of a neutron star, another remnant limit.',
      takeaway: 'Keep STARTING-mass boundaries (0.08, 0.4, 8, 25 M⊙) separate from REMNANT-mass limits (white dwarf ≤ 1.4 M⊙, neutron star ≤ ≈ 3 M⊙). "Start life with" → 8.'
    },
    {
      source: 'Quiz 13 #10',
      type: 'mcq',
      q: 'Which force induces the core to contract inward and get hotter in massive stars at the conclusion of each episode of nuclear fusion, such as the carbon-, oxygen-, and silicon-fusion cycles?',
      choices: [
        'gravity',
        'gas pressure produced by the very high gas temperatures',
        'electron degeneracy pressure',
        'nuclear attractive force between nuclei and between neutrons and protons'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'When a fuel runs out in the core, fusion stops supplying pressure, and gravity — the star’s own enormous weight — squeezes the core inward. Compression heats it until the next, harder-to-ignite fuel starts fusing (carbon at ≈ 6 × 10⁸ K, neon at 1.2 × 10⁹ K, and so on).\n• "gas pressure produced by the very high gas temperatures" — pressure pushes OUTWARD; it resists contraction rather than causing it.\n• "electron degeneracy pressure" — also outward; in white dwarfs it halts contraction.\n• "nuclear attractive force" — the strong force acts only over tiny distances between nucleons; it doesn’t squeeze the whole core.',
      takeaway: 'Gravity always pulls inward; every pressure (gas, radiation, degeneracy) pushes outward. Contraction and collapse are gravity’s doing; whatever halts them is a pressure.'
    },
    {
      source: 'Quiz 13 #11',
      type: 'mcq',
      q: 'The main product of silicon fusion reactions in the core of a massive star is',
      choices: ['iron.', 'magnesium.', 'carbon.', 'helium.'],
      correct: 0,
      difficulty: 'E',
      explanation: 'Silicon fusion, the last stage (≈ 2.7 × 10⁹ K, lasting about 1 day in a 25 M⊙ star), builds nuclei up to iron (and nickel). Iron has the most tightly bound nucleus, so fusing it releases no energy; the core becomes an inert iron ball that sets up the collapse.\n• "magnesium" — made mainly by carbon fusion, earlier.\n• "carbon" — made by helium fusion, much earlier.\n• "helium" — made by hydrogen fusion, the very first stage.',
      takeaway: 'Silicon → iron is the final fusion stage; an iron core means the star is about a day from core collapse.'
    },
    {
      source: 'Quiz 13 #12',
      type: 'mcq',
      q: 'In the collapsing core of a high-mass star just before a supernova explosion occurs, the density is about that',
      choices: [
        'of degenerate gases in white dwarf stars, about 10⁹ kg/m³.',
        'of nuclear matter in a normal nucleus, about 4 × 10¹⁷ kg/m³.',
        'of iron, 7.5 × 10³ kg/m³.'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'The collapsing core is crushed until its neutrons are packed as tightly as in an atomic nucleus — about 4 × 10¹⁷ kg/m³ (Table 14-1, core bounce). At that point neutron degeneracy pressure and the strong force make the core extremely stiff, the infalling matter rebounds ("core bounce"), and the supernova shock wave is launched.\n• "of degenerate gases in white dwarf stars, about 10⁹ kg/m³" — the collapsing core blows straight past white-dwarf density, because electron degeneracy can’t support a core this massive.\n• "of iron, 7.5 × 10³ kg/m³" — that is ordinary solid iron on Earth, about a hundred trillion times less dense.',
      takeaway: 'Density ladder: ordinary solids ~10³–10⁴ kg/m³ → white dwarf ~10⁹ kg/m³ (a teaspoon ≈ tons) → neutron star / nuclear density ~4 × 10¹⁷ kg/m³ (a teaspoon ≈ a mountain). Collapse stops only at nuclear density.'
    },
    {
      source: 'Quiz 13 #13',
      type: 'mcq',
      q: 'The core collapse phase at the end of the life of a massive star is triggered when',
      choices: [
        'the helium flash and thermal pulses have expelled the star’s envelope.',
        'the density reaches the threshold for electron degeneracy pressure to become important.',
        'nuclear fusion has produced a significant amount of iron in its core.',
        'the core becomes as dense as an atomic nucleus.'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'Every earlier fuel released energy when it fused. Iron is different: fusing it absorbs energy. Once silicon fusion has built a large iron core, nothing in the core can generate the pressure to hold it up; when the iron core grows past what electron degeneracy can support, it collapses in about 0.2 seconds.\n• "the helium flash and thermal pulses have expelled the star’s envelope" — those happen in low-mass stars, which never reach core collapse.\n• "the density reaches the threshold for electron degeneracy pressure" — degeneracy pressure RESISTS collapse; reaching it doesn’t trigger anything.\n• "the core becomes as dense as an atomic nucleus" — that is the END of the collapse (core bounce), not its trigger.',
      takeaway: 'Iron is the stellar dead end: it can’t be fused for energy. Iron core builds up → support fails → core collapse → Type II supernova.'
    },
    {
      source: 'Quiz 13 #14',
      type: 'mcq',
      q: 'An old high-mass star can have a number of shells (hydrogen, helium, carbon, neon, oxygen, silicon) plus an iron core. Fusion generally takes place everywhere except the',
      choices: ['hydrogen shell.', 'helium shell.', 'silicon shell.', 'iron core.'],
      correct: 3,
      difficulty: 'E',
      explanation: 'In an old high-mass star (Fig 14-10) each shell fuses its fuel into the next element: H → He, He → C/O, C → Ne/Mg, Ne → O/Mg, O → Si/S, Si → Fe. The iron core at the center is the one place nothing fuses, because iron fusion consumes energy instead of releasing it.\n• "hydrogen shell" — hydrogen is fusing to helium there.\n• "helium shell" — helium is fusing to carbon and oxygen there.\n• "silicon shell" — silicon is fusing to iron there, feeding the growing iron core.',
      takeaway: 'Onion model: fusing shells all the way down, but the iron core is inert ash. "Where isn’t fusion happening?" → the iron core.'
    },
    {
      source: 'Quiz 13 #15',
      type: 'mcq',
      q: 'Most supernova remnants have been discovered by observing in which wavelength region?',
      choices: ['gamma ray', 'ultraviolet', 'visible', 'radio'],
      correct: 3,
      difficulty: 'M',
      explanation: 'Supernova remnants contain electrons moving at nearly light speed that spiral around magnetic field lines and emit strong synchrotron radio waves. Radio waves pass through the interstellar dust that hides many remnants from optical telescopes, so most known remnants were found in radio surveys (Cassiopeia A, Fig 14-14a, is one of the brightest radio sources in the sky). Remnants are also strong X-ray sources.\n• "gamma ray" — some remnants emit gamma rays, but these are hard to detect and not how most were found.\n• "ultraviolet" — UV is absorbed by interstellar gas and by Earth’s atmosphere.\n• "visible" — dust blocks visible light across much of the Galaxy, so many remnants are optically invisible.',
      takeaway: 'Supernova remnants = radio (synchrotron) + X-ray (million-K gas). Objects hidden by dust are found at long wavelengths.'
    },
    {
      source: 'Quiz 13 #16',
      type: 'mcq',
      q: 'In terms of the evolutionary life of a star, at what stage is the Crab Nebula?',
      choices: [
        'middle-age: main-sequence star, relatively near the Sun',
        'black hole: very late stage of evolution',
        'beginning: nebula in which stars are forming',
        'late: it is the remnant of a star explosion or supernova'
      ],
      correct: 3,
      difficulty: 'E',
      explanation: 'The Crab Nebula is the debris of a supernova seen in 1054 C.E., about 6000 ly away, with a pulsar (spinning neutron star) at its center. It marks the death of a massive star — the late stage.\n• "middle-age: main-sequence star" — the Crab is an expanding nebula, not a star in equilibrium.\n• "black hole" — its central object is a neutron star flashing 30 times a second, not a black hole.\n• "beginning: nebula in which stars are forming" — it is hot, expanding debris, not a cold molecular cloud.',
      takeaway: 'Crab Nebula = supernova remnant (1054) + pulsar. Remnants are late-stage objects; star-forming nebulae are cold, dark and dusty.'
    },
    {
      source: 'Quiz 13 #17',
      type: 'mcq',
      q: 'Which of the following astronomical objects is most closely associated with a pulsar?',
      choices: ['red giant star', 'neutron star', 'black hole', 'white dwarf star'],
      correct: 1,
      difficulty: 'E',
      explanation: 'A pulsar is a rapidly rotating, strongly magnetized neutron star whose beams sweep past Earth once per rotation. Every pulsar is a neutron star (though not every neutron star is seen as a pulsar).\n• "red giant star" — far too large to spin many times a second; it would fly apart.\n• "black hole" — black holes have no solid surface or fixed magnetic poles to produce steady beams.\n• "white dwarf star" — Earth-sized; it would tear apart long before spinning as fast as most pulsars.',
      takeaway: 'Pulsar = spinning neutron star. Only an object about 20 km across can rotate tens to hundreds of times per second without breaking apart.'
    },
    {
      source: 'Quiz 13 #18',
      type: 'mcq',
      q: 'What is a pulsar?',
      choices: [
        'very hot material orbiting a black hole',
        'Cepheid variable star with a period of a few days',
        'pulsating white dwarf star, fluctuating rapidly in brightness',
        'rapidly rotating neutron star, producing beams of radio energy and occasionally of X rays and visible light'
      ],
      correct: 3,
      difficulty: 'E',
      explanation: 'Pulsars are rapidly rotating neutron stars whose magnetic axes are tilted from their rotation axes. Charged particles accelerated near the magnetic poles produce two beams (mostly radio; some pulsars, like the Crab, also flash in visible light and X-rays). We see a pulse each time a beam sweeps across Earth — the lighthouse model.\n• "very hot material orbiting a black hole" — that is an accretion disk, a different X-ray source.\n• "Cepheid variable star with a period of a few days" — Cepheids physically expand and contract over days; pulsars flash in milliseconds to seconds.\n• "pulsating white dwarf star" — misleading name trap: pulsars don’t pulsate in size, they rotate; and white dwarfs are too big to spin that fast.',
      takeaway: 'Despite the name, pulsars don’t pulse in size — the "pulses" are a rotating beam. Periods of milliseconds to a few seconds = neutron star.'
    },
    {
      source: 'Quiz 13 #19',
      type: 'mcq',
      q: 'Which is the correct sequence for the end points of stellar evolution, in order of increasing mass?',
      choices: ['white dwarf, black hole, neutron star', 'white dwarf, neutron star, black hole', 'neutron star, black hole, white dwarf', 'black hole, neutron star, white dwarf'],
      correct: 1,
      difficulty: 'E',
      explanation: 'Higher starting mass gives denser, more extreme remnants: under 8 M⊙ → white dwarf (electron degeneracy); 8–25 M⊙ → neutron star (neutron degeneracy); over 25 M⊙ → black hole (nothing can stop the collapse). Remnant masses follow the same order: white dwarf ≤ 1.4 M⊙ < neutron star ≤ ≈ 3 M⊙ < black hole.\n• "white dwarf, black hole, neutron star" — black holes come from the MOST massive stars, so they go last.\n• "neutron star, black hole, white dwarf" — white dwarfs come from the least massive stars, so they go first.\n• "black hole, neutron star, white dwarf" — exactly reversed (decreasing mass).',
      takeaway: 'Remnants by mass: white dwarf → neutron star → black hole. Each heavier remnant is smaller and denser.'
    },
    {
      source: 'Quiz 13 #20',
      type: 'mcq',
      q: 'Which of the following objects is not an end point of a star’s evolutionary life?',
      choices: ['red giant', 'supernova', 'black hole', 'neutron star'],
      correct: 0,
      difficulty: 'M',
      explanation: 'A red giant is a passing stage: the star moves on to the horizontal branch, AGB, planetary nebula and white dwarf (or to further fusion and a supernova). Black holes and neutron stars are final remnants, and a supernova is the explosion that ends a massive star’s life.\n• "supernova" — technically an event rather than a lasting object, but it IS how a massive star’s evolution ends, so the test bank counts it as an end point.\n• "black hole" — the end point of the most massive stars.\n• "neutron star" — the end point of 8–25 M⊙ stars.',
      takeaway: 'End points (what a star stays as) = white dwarf, neutron star, black hole, with the supernova as the ending event for massive stars. Giants, supergiants and horizontal-branch stars are temporary stages.',
      keyNote: 'Strictly speaking, a supernova is an event, not an end-state object — its end points are the neutron star or black hole it leaves. But a red giant is clearly NOT an end point (stars evolve out of it), so "red giant" is the best and intended answer. Pick red giant on the final.'
    },
    {
      source: 'Quiz 14 #7',
      type: 'mcq',
      q: 'What is believed to be the maximum mass for a neutron star?',
      choices: ['150 solar masses', '12 solar masses', '1.4 solar mass', '3 solar masses'],
      correct: 3,
      difficulty: 'M',
      explanation: 'Neutron stars are held up by neutron degeneracy pressure (plus the strong force). Like electron degeneracy in white dwarfs, it has a ceiling: the textbook puts the maximum neutron-star mass at about 3 M⊙. A collapsed core heavier than that can’t be supported by anything known and becomes a black hole.\n• "150 solar masses" — that is the range of the most massive STARS (the Pistol star, 100–200 M⊙), not of compact remnants.\n• "12 solar masses" — far too heavy for any neutron star.\n• "1.4 solar mass" — that is the Chandrasekhar limit, the maximum mass of a WHITE DWARF (and also a typical neutron-star mass, as in Fig 14-21).',
      takeaway: 'Two remnant limits: white dwarf ≤ 1.4 M⊙ (electron degeneracy); neutron star ≤ ≈ 3 M⊙ (neutron degeneracy). Beyond ≈ 3 M⊙ → black hole.',
      keyNote: 'Modern measurements suggest the true maximum is somewhat lower — about 2–2.5 M⊙ (the heaviest neutron stars found are ≈ 2–2.3 M⊙). The textbook and test bank use ≈ 3 M⊙, so pick "3 solar masses" on the final.'
    },
    {
      source: 'Quiz 14 #9',
      type: 'mcq',
      q: 'Suppose that a neutron star of 2.9 solar masses is part of a binary star system in which the other star is a normal giant star. What would happen if one solar mass of material were transferred onto the neutron star from its companion?',
      choices: [
        'The neutron star would explode as a supernova.',
        'The neutron degeneracy pressure inside the neutron star would increase to balance the increased gravitational force in the neutron star.',
        'The increased gravitational force would transform the neutrons into quarks, and the neutron star would reestablish equilibrium as a quark star of smaller diameter.',
        'The neutron star would collapse and become a black hole.'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'Adding 1 M⊙ to a 2.9 M⊙ neutron star gives 3.9 M⊙ — more than the ≈ 3 M⊙ that neutron degeneracy pressure can support. Gravity wins and the neutron star collapses into a black hole.\n• "explode as a supernova" — an overloaded neutron star simply collapses further; it is an overloaded WHITE DWARF that explodes (Type Ia).\n• "neutron degeneracy pressure would increase to balance" — degeneracy pressure has a maximum; past ≈ 3 M⊙ it can’t keep up with gravity.\n• "transform the neutrons into quarks ... quark star" — quark stars are speculative and not the textbook answer; the expected result is a black hole.',
      takeaway: 'Overfeed a white dwarf past 1.4 M⊙ → it explodes (Type Ia). Overfeed a neutron star past ≈ 3 M⊙ → it collapses into a black hole.'
    },
    // ===================== New questions (block order) =====================
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'Immediately after the helium flash, a low-mass star settles onto the',
      choices: [
        'main sequence, fusing hydrogen in its core again.',
        'horizontal branch, fusing helium in its core and hydrogen in a shell.',
        'asymptotic giant branch, fusing helium in a shell.',
        'white-dwarf cooling track, with no fusion at all.'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'The helium flash lifts the core’s degeneracy; the core expands and settles into steady helium fusion (making carbon and oxygen) while hydrogen keeps fusing in a shell. The core’s expansion slows the shell fusion, so the outer layers shrink and heat up: the star moves down and to the left onto the horizontal branch (Fig 14-1b).\n• "main sequence" — a star never returns to core hydrogen fusion; that hydrogen is gone.\n• "asymptotic giant branch" — the AGB comes later, after core helium runs out and helium fuses in a shell.\n• "white-dwarf cooling track" — that is the very last stage, after the planetary nebula.',
      takeaway: 'After the flash comes the horizontal branch (core He + shell H); after core He runs out comes the AGB (shell He + shell H). Name each stage by what is fusing where.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'Why do the lowest-mass stars (red dwarfs, under 0.4 M⊙) never become red giants?',
      choices: [
        'They explode as supernovae before they can expand.',
        'Strong magnetic fields hold their outer layers down.',
        'They are fully convective and never get hot enough to fuse helium, so they convert all their hydrogen to helium and simply fade.',
        'They lose all of their mass in T Tauri winds while young.'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'Red dwarfs are stirred top to bottom by convection, so helium never builds up in an isolated core surrounded by a hydrogen shell — the setup that makes a star swell into a giant. Their small mass also can’t squeeze the core to the ≈ 10⁸ K needed for helium fusion. They slowly turn their whole mass into helium over hundreds of billions of years and then fade (eventually as helium white dwarfs — none yet).\n• "explode as supernovae" — only stars above about 8 M⊙ explode.\n• "magnetic fields hold their outer layers down" — magnetic fields don’t prevent the giant phase.\n• "lose all of their mass in T Tauri winds" — T Tauri winds clear the birth cocoon; the star keeps nearly all its mass.',
      takeaway: 'No helium core + no helium fusion = no giant phase. Red dwarfs are the one class of star that skips giants, planetary nebulae and supernovae entirely.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'What removes the outer layers of an AGB star, producing a planetary nebula?',
      choices: [
        'Strong stellar winds — a "superwind" — driven by helium shell flashes (thermal pulses) push the loosely held outer layers into space.',
        'A supernova explosion in the star’s core.',
        'The gravity of orbiting planets strips away the envelope.',
        'The core collapses into a neutron star and the outer layers bounce off it.'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'An AGB star is enormous, so its outer layers are barely held by gravity. Each time the helium shell flashes (a thermal pulse), it heaves the envelope outward, and strong stellar winds (the superwind) carry the layers off. The exposed hot core then lights up the ejected gas as a planetary nebula.\n• "A supernova explosion in the star’s core" — low-mass stars never explode; that is the massive-star ending.\n• "The gravity of orbiting planets" — planets are far too small to strip a star.\n• "core collapses into a neutron star ... bounce" — core collapse and bounce describe a Type II supernova, not a planetary nebula.',
      takeaway: 'Low-mass stars lose their envelopes gently, through winds powered by thermal pulses; massive stars lose theirs violently, in supernovae.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'What supports a white dwarf against further gravitational collapse?',
      choices: [
        'Gas pressure from hydrogen fusion in its core',
        'Electron degeneracy pressure',
        'Neutron degeneracy pressure',
        'Radiation pressure from helium fusion'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'A white dwarf has no fusion at all. Its electrons are packed as tightly as the Pauli exclusion principle allows, and their resistance to being squeezed further — electron degeneracy pressure — holds up the star. Because this pressure doesn’t depend on temperature, the white dwarf stays the same size as it cools.\n• "Gas pressure from hydrogen fusion" — that supports main-sequence stars; white dwarfs fuse nothing.\n• "Neutron degeneracy pressure" — that supports neutron stars, which are much denser.\n• "Radiation pressure from helium fusion" — helium fusion ended before the white dwarf was exposed.',
      takeaway: 'Support ladder: main-sequence star = fusion-driven gas pressure; white dwarf = electron degeneracy; neutron star = neutron degeneracy; black hole = nothing.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'The Chandrasekhar limit is',
      choices: [
        'the maximum mass of a neutron star, about 3 M⊙.',
        'the minimum mass a star needs to fuse hydrogen, about 0.08 M⊙.',
        'the minimum starting mass for a star to explode as a supernova, about 8 M⊙.',
        'the maximum mass of a white dwarf, about 1.4 M⊙.'
      ],
      correct: 3,
      difficulty: 'E',
      explanation: 'Electron degeneracy pressure can hold up only so much mass. Above about 1.4 M⊙ — the Chandrasekhar limit — no white dwarf can exist. An accreting white dwarf pushed toward this limit explodes as a Type Ia supernova; an iron core that exceeds it collapses (Type II).\n• "maximum mass of a neutron star, about 3 M⊙" — a different limit, for neutron degeneracy.\n• "minimum mass ... to fuse hydrogen, about 0.08 M⊙" — the star / brown-dwarf boundary.\n• "minimum starting mass ... supernova, about 8 M⊙" — a starting-mass boundary, not a remnant limit.',
      takeaway: 'Chandrasekhar limit = 1.4 M⊙ = maximum white-dwarf mass. Memorize the remnant pair 1.4 (white dwarf) and ≈ 3 (neutron star).'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'A newly exposed white dwarf can have a surface temperature of about 100,000 K, yet it is far less luminous than the Sun. Why?',
      choices: [
        'It is only about the size of Earth, so its tiny surface area emits little total energy despite the high temperature.',
        'Its light is completely blocked by its planetary nebula.',
        'It emits only radio waves.',
        'It has no energy source, so its temperature reading must be wrong.'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'Luminosity = energy per square meter (∝ T⁴) × surface area. A white dwarf is very hot, so each square meter is brilliant, but an Earth-sized ball has only about 1/10,000 of the Sun’s surface area. The area loses: white dwarfs are hot but dim, in the lower-left corner of the H-R diagram.\n• "blocked by its planetary nebula" — the nebula is thin, glowing gas; we see the central star through it.\n• "emits only radio waves" — a 100,000 K object emits mostly ultraviolet, plus visible light.\n• "no energy source, so its temperature reading must be wrong" — it shines from stored heat, and its high temperature is real; it just cools very slowly.',
      takeaway: 'Hot + dim = tiny (white dwarfs); cool + bright = huge (giants). Always reason with L ∝ R²T⁴.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'Why have astronomers never observed a black dwarf (a white dwarf that has cooled until it no longer glows)?',
      choices: [
        'Black dwarfs quickly collapse into black holes.',
        'They are always hidden inside planetary nebulae.',
        'The universe is not yet old enough: white dwarfs take far longer than 13.8 billion years to cool completely.',
        'They explode as Type Ia supernovae as soon as they stop glowing.'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'A white dwarf has no fuel, so it simply radiates away its stored heat. But its small surface area makes it lose heat extremely slowly — fading to complete darkness takes far longer than the current age of the universe (≈ 13.8 billion years). Even the oldest white dwarfs in the Galaxy are still faintly glowing.\n• "collapse into black holes" — a white dwarf under 1.4 M⊙ is stable forever; cooling doesn’t change its support (degeneracy pressure doesn’t depend on temperature).\n• "hidden inside planetary nebulae" — planetary nebulae disperse within tens of thousands of years.\n• "explode as Type Ia supernovae" — that requires mass from a companion pushing it toward 1.4 M⊙, not cooling.',
      takeaway: 'Black dwarfs are theoretical: no white dwarf has had time to cool completely. Similarly, no red dwarf has left the main sequence yet — the universe is too young for the slowest stellar processes.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'In a close binary, gas flows from a swollen giant onto its white-dwarf companion. The gas crosses from one star to the other at the ___ and usually forms a(n) ___ around the white dwarf.',
      choices: [
        'inner Lagrange point; accretion disk',
        'Chandrasekhar limit; planetary nebula',
        'event horizon; ring system',
        'instability strip; corona'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'Each star’s Roche lobe is the region its gravity controls; the two lobes meet at the inner Lagrange point. When the giant fills its Roche lobe, gas spills through that point. Because the gas is orbiting, it can’t fall straight onto the tiny white dwarf; it spirals inward in a flat accretion disk and gradually lands on the surface — setting up novae and Type Ia supernovae.\n• "Chandrasekhar limit; planetary nebula" — the Chandrasekhar limit is a mass, not a place, and a planetary nebula is ejected gas, not infalling gas.\n• "event horizon; ring system" — event horizons belong to black holes.\n• "instability strip; corona" — the instability strip is a region of the H-R diagram, not of a binary.',
      takeaway: 'Mass transfer recipe: star fills its Roche lobe → gas flows through the inner Lagrange point → accretion disk → gas lands on the companion.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'Which statement about novae is correct?',
      choices: [
        'A nova is the explosion that destroys a massive star.',
        'A nova completely destroys the white dwarf, leaving no remnant.',
        'A nova is a newly born star that has just begun fusing hydrogen.',
        'A nova occurs when hydrogen accreted onto a white dwarf’s surface ignites in explosive fusion; the white dwarf survives, so it can happen again.'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'In a close binary, hydrogen-rich gas from the companion piles up on the white dwarf’s surface, gets compressed and heated, and ignites in a runaway thermonuclear flash. Only the surface layer is blown away; the white dwarf survives and keeps accreting, so novae recur.\n• "destroys a massive star" — that is a Type II supernova.\n• "completely destroys the white dwarf" — that is a Type Ia supernova.\n• "a newly born star" — the name means "new" because it looked like a new star appearing, but it is an old white dwarf flaring.',
      takeaway: 'Nova = surface hydrogen flash on a white dwarf in a binary; survivable and repeatable. Supernova = a whole star destroyed or collapsed.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'A supernova’s spectrum shows no hydrogen lines, and its light fades smoothly after a very bright peak. Which explanation fits best?',
      choices: [
        'A Type II supernova from the core collapse of a red supergiant',
        'A nova on the surface of a white dwarf',
        'A Type Ia supernova: a carbon-oxygen white dwarf pushed to the Chandrasekhar limit by mass from a companion',
        'A planetary nebula ejected by an AGB star'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'A white dwarf is made of carbon and oxygen, with no hydrogen envelope, so when it detonates as a Type Ia supernova the spectrum lacks hydrogen lines. Type Ia supernovae reach the highest peaks and decline gradually (Fig 14-9), powered by radioactive nickel and cobalt decaying to iron.\n• "Type II ... red supergiant" — a red supergiant still has its hydrogen envelope, so Type II spectra show hydrogen; their light curves have steep-and-gradual stretches.\n• "A nova" — far fainter than a supernova, and its accreted gas is hydrogen-rich.\n• "A planetary nebula" — a slow, faint glowing shell, not an explosion.',
      takeaway: 'Spectrum clue: no hydrogen → Type I (Ia = white dwarf); hydrogen → Type II (massive star). Light-curve clue: smooth decline → Ia; plateau/steps → II.'
    },
    {
      source: 'New · High-mass stars: fusing all the way to iron',
      type: 'mcq',
      q: 'In a 25 M⊙ star, core hydrogen fusion lasts about 7 million years. About how long does the final stage, silicon fusion, last?',
      choices: ['about 7 million years as well', 'about 500,000 years', 'about 600 years', 'about 1 day'],
      correct: 3,
      difficulty: 'M',
      explanation: 'Each successive fuel needs a higher temperature, releases less energy per kilogram, and is burned in a core that is losing energy ever faster (largely as escaping neutrinos). Table 14-1: hydrogen 7 million years, helium 500,000 years, carbon 600 years, neon 1 year, oxygen 6 months, silicon about 1 day.\n• "about 7 million years as well" — later stages are never as long as hydrogen fusion.\n• "about 500,000 years" — that is the helium-fusion stage.\n• "about 600 years" — that is carbon fusion.',
      takeaway: 'Massive-star fusion stages speed up dramatically: millions of years → hundreds of thousands → hundreds → 1 year → months → 1 day → 0.2-second collapse.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'A Type II supernova is',
      choices: [
        'the thermonuclear explosion of a white dwarf in a close binary.',
        'the collapse of the iron core of a massive star (above about 8 M⊙) followed by the explosion of its outer layers; its spectrum shows hydrogen.',
        'the ejection of a planetary nebula by a low-mass star.',
        'an explosion of helium on the surface of a neutron star.'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'When a massive star’s iron core can no longer support itself, it collapses to nuclear density in a fraction of a second, bounces, and drives a shock (helped by a flood of neutrinos) that blows off the star’s outer layers. Because the star still had its hydrogen envelope, hydrogen lines appear in the spectrum. A neutron star or black hole is left behind.\n• "thermonuclear explosion of a white dwarf" — that is Type Ia.\n• "ejection of a planetary nebula" — a gentle low-mass ending, not a supernova.\n• "explosion of helium on the surface of a neutron star" — that is an X-ray burster.',
      takeaway: 'Type II = core collapse of a single massive star (iron core, hydrogen lines, leaves a neutron star or black hole).'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'A Type Ib supernova shows no hydrogen lines, yet astronomers think it is a core-collapse explosion of a massive star, like a Type II. How can both be true?',
      choices: [
        'The massive star had already lost its hydrogen-rich outer layers (to strong winds or a companion) before its core collapsed.',
        'The explosion converted all of the star’s hydrogen into iron.',
        'Type Ib supernovae occur only in galaxies that contain no hydrogen.',
        'A white dwarf in the system absorbed the hydrogen lines.'
      ],
      correct: 0,
      difficulty: 'H',
      explanation: 'Supernova "types" are sorted by spectrum, but the physics is sorted by mechanism. A massive star that loses its hydrogen envelope — through very strong winds or by transferring it to a binary companion — still builds an iron core that collapses. Its explosion has no hydrogen to show, so it is classed Type I (Ib), even though it works like a Type II.\n• "converted all of the star’s hydrogen into iron" — the outer hydrogen isn’t fused in the explosion; if present, it shows up as Type II lines.\n• "galaxies that contain no hydrogen" — every star-forming galaxy has plenty of hydrogen; the issue is the individual star’s envelope.\n• "A white dwarf ... absorbed the hydrogen lines" — no white dwarf is involved in a core-collapse supernova.',
      takeaway: 'Supernova labels come from spectra (H present → II; H absent → I), but Ib/Ic are core-collapse events of stripped massive stars. Only Type Ia is an exploding white dwarf.'
    },
    {
      source: 'New · Core collapse & Type II supernovae',
      type: 'mcq',
      q: 'Why was the detection of a burst of neutrinos from Supernova 1987A so important?',
      choices: [
        'It proved that SN 1987A was a Type Ia supernova.',
        'It showed that neutrinos travel far slower than light.',
        'It confirmed that a collapsing stellar core turns into neutrons and releases a huge burst of neutrinos, as Type II supernova theory predicts.',
        'It showed that the explosion happened inside our own solar system.'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'Core-collapse theory says electrons are forced into protons to make neutrons, releasing an enormous burst of neutrinos that carries most of the energy. Detectors on Earth caught about two dozen neutrinos from SN 1987A hours before its light brightened — direct evidence that a massive star’s core had collapsed, exactly as predicted for Type II supernovae.\n• "proved ... Type Ia" — Type Ia explosions don’t involve core collapse, and SN 1987A showed hydrogen (it was a core-collapse supernova).\n• "neutrinos travel far slower than light" — they arrived BEFORE the light (they escape the star immediately while the light has to wait for the shock to reach the surface).\n• "inside our own solar system" — it was in the Large Magellanic Cloud, ≈ 160,000 ly away.',
      takeaway: 'Neutrinos are the fingerprint of core collapse. SN 1987A (LMC, 1987, naked-eye) is the textbook confirmation of Type II supernova theory.'
    },
    {
      source: 'New · test-bank topic',
      type: 'mcq',
      q: 'Much of the radio emission from supernova remnants such as Cassiopeia A and the Crab Nebula is synchrotron radiation. What produces it?',
      choices: [
        'Electrons moving at nearly the speed of light spiraling around magnetic field lines',
        'Cold dust grains glowing at long wavelengths',
        'Neutral hydrogen atoms emitting the 21-cm line',
        'Radio waves from Earth reflected back by the remnant'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'Supernova shocks (and, in the Crab, the central pulsar) accelerate electrons to nearly light speed. As these electrons spiral around magnetic field lines they radiate synchrotron radiation, strongest at radio wavelengths. That is why remnants are bright radio sources and why most were discovered with radio telescopes.\n• "cold dust grains" — dust glows in the infrared from thermal heat; remnants’ radio glow is non-thermal.\n• "21-cm line" — that comes from cold neutral hydrogen (used to map the Milky Way, Ch 16), not from hot remnants.\n• "radio waves from Earth reflected back" — remnants are thousands of light-years away; they emit their own radio waves.',
      takeaway: 'Synchrotron radiation = fast electrons + magnetic fields. It is the signature of supernova remnants, pulsar wind nebulae and jets from active galaxies (Ch 18).'
    },
    {
      source: 'New · Neutron stars & pulsars',
      type: 'mcq',
      q: 'Why are many neutron stars never seen as pulsars from Earth?',
      choices: [
        'They stop rotating within a few years of forming.',
        'Their beams, aimed along their tilted magnetic axes, never sweep across Earth.',
        'Neutron stars emit no radiation at all.',
        'They are always hidden behind their supernova remnants.'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'In the lighthouse model, a pulsar’s beams come out of its magnetic poles and sweep a cone around the rotation axis. We see pulses only if Earth happens to lie in that cone (Fig 14-20, position a). For many neutron stars, the beams sweep through other parts of the sky and never hit us.\n• "stop rotating within a few years" — pulsars slow down gradually over millions of years.\n• "emit no radiation at all" — neutron stars are hot and emit X-rays; pulsars emit beams.\n• "hidden behind their supernova remnants" — remnants are mostly transparent to radio, and they disperse within tens of thousands of years.',
      takeaway: 'Every pulsar is a neutron star, but not every neutron star is a pulsar to us — it depends on beam geometry (lighthouse model).'
    },
    {
      source: 'New · Neutron stars in binaries & unexplained outbursts',
      type: 'mcq',
      q: 'An X-ray burster is best explained as',
      choices: [
        'a red giant whose core helium flash is seen in X-rays.',
        'a black hole swallowing an entire star at once.',
        'a white dwarf whose surface hydrogen explodes as a nova.',
        'a neutron star in a close binary whose accreted surface helium periodically ignites in explosive fusion.'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'Gas from a companion lands on a neutron star, and helium accumulates in a surface layer. When the layer gets hot and dense enough, it ignites all at once in explosive helium fusion, producing a sudden burst of X-rays on top of the steady X-ray glow (Fig 14-29); then the layer builds up again.\n• "a red giant whose core helium flash is seen in X-rays" — the helium flash happens deep inside a giant and isn’t seen as an X-ray burst.\n• "a black hole swallowing an entire star" — black holes have no surface on which fuel can pile up and explode.\n• "a white dwarf whose surface hydrogen explodes as a nova" — the white-dwarf analog, but novae are mainly visible-light outbursts, and the fuel is hydrogen.',
      takeaway: 'Surface explosions on accreting compact stars: hydrogen on a white dwarf → nova; helium on a neutron star → X-ray burster.'
    },
    {
      source: 'New · Summary: a star’s fate depends on its mass',
      type: 'mcq',
      q: 'A star born with 15 M⊙ will most likely end its life as',
      choices: [
        'a white dwarf inside a planetary nebula.',
        'a neutron star, after a Type II supernova.',
        'a black hole, without any explosion.',
        'a brown dwarf.'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'A 15 M⊙ star is in the 8–25 M⊙ range (Fig 14-30a): it will fuse up to iron, its core will collapse, it will explode as a Type II supernova, and its core will remain as a neutron star (possibly seen as a pulsar).\n• "a white dwarf inside a planetary nebula" — the fate of stars under 8 M⊙.\n• "a black hole, without any explosion" — black holes come from stars above about 25 M⊙, and even they normally explode.\n• "a brown dwarf" — brown dwarfs are objects under 0.08 M⊙ that never ignite.',
      takeaway: 'Mass ladder for fates: under 0.08 brown dwarf · 0.08–0.4 red dwarf · 0.4–8 white dwarf · 8–25 neutron star · over 25 black hole.'
    }
  ],
  finalExam: [
    {
      source: 'New · final',
      type: 'mcq',
      q: 'Why can’t a massive star stop its core from collapsing by fusing its iron into heavier elements?',
      choices: [
        'Iron nuclei are too large to fit together.',
        'The core is far too cool to fuse iron.',
        'Fusing iron absorbs energy instead of releasing it, because iron has the most tightly bound nucleus.',
        'Photodisintegration turns the iron back into hydrogen, which then explodes.'
      ],
      correct: 2,
      difficulty: 'H',
      explanation: 'Fusion releases energy only when the product nucleus is more tightly bound than the reactants. Binding energy per nucleon peaks at iron, so fusing up to iron pays out energy, but fusing iron into anything heavier costs energy. An iron core can’t generate the heat and pressure it needs, so gravity wins.\n• "too large to fit together" — size isn’t the issue; heavier elements do form (in supernovae and neutron-star mergers), they just require an energy input.\n• "too cool" — the core is billions of kelvins; temperature isn’t what’s missing.\n• "back into hydrogen, which then explodes" — photodisintegration breaks iron into helium, protons and neutrons and absorbs energy, speeding the collapse; nothing explodes from it.',
      takeaway: 'Iron sits at the peak of the binding-energy curve: lighter nuclei fuse toward it and release energy; iron itself can’t. Iron core = end of the line.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'Which sequence correctly lists the stages the Sun will go through after it leaves the main sequence?',
      choices: [
        'horizontal branch → red giant → supernova → neutron star',
        'red giant → planetary nebula → horizontal branch → white dwarf',
        'asymptotic giant branch → helium flash → red giant → black dwarf',
        'red giant → helium flash → horizontal branch → asymptotic giant branch → planetary nebula → white dwarf'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'Shell hydrogen fusion makes the Sun a red giant; at the tip of the red-giant branch its degenerate helium core ignites in a helium flash; it then fuses helium in its core on the horizontal branch; when core helium runs out, double-shell fusion drives it up the asymptotic giant branch; thermal pulses and winds eject a planetary nebula; the exposed core is a white dwarf.\n• "... supernova → neutron star" — a 1 M⊙ star never explodes.\n• "red giant → planetary nebula → horizontal branch ..." — the horizontal branch comes before the planetary nebula.\n• "asymptotic giant branch → helium flash → red giant → black dwarf" — scrambled order, and no black dwarfs exist yet.',
      takeaway: 'Sun’s future: RG → He flash → HB → AGB → PN → WD. Memorize the order; the test bank scrambles it.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'A typical neutron star has about 1.4 M⊙. Roughly how large is it?',
      choices: [
        'about the size of the Sun',
        'about the size of Earth',
        'about 20 km across — the size of a city',
        'about 1 m across'
      ],
      correct: 2,
      difficulty: 'E',
      explanation: 'A neutron star is matter crushed to nuclear density (≈ 4 × 10¹⁷ kg/m³), so more than a solar mass fits in a sphere about 20 km in diameter (the 1.4 M⊙ model in Fig 14-21 has a radius of about 10.6 km).\n• "the size of the Sun" — that is a normal star supported by gas pressure.\n• "the size of Earth" — that is a white dwarf, which is about a million times less dense.\n• "about 1 m across" — far too small; even nuclear-density matter needs a city-sized ball to hold 1.4 M⊙.',
      takeaway: 'Size ladder of remnants: white dwarf ≈ Earth (10,000 km) → neutron star ≈ 20 km → black hole (smaller still). Heavier remnants are smaller.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'According to the textbook’s chart of element origins (Fig 14-26), most of the gold in a wedding ring was made',
      choices: [
        'in the Big Bang.',
        'by hydrogen fusion in the core of the Sun.',
        'by cosmic rays splitting nuclei in interstellar space.',
        'in merging neutron stars.'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'Elements heavier than iron are made by nuclei rapidly capturing neutrons, which requires an extremely neutron-rich environment. Fig 14-26 color-codes gold (and most of the heaviest elements) as coming from merging neutron stars.\n• "in the Big Bang" — the Big Bang made only hydrogen and helium (plus a trace of lithium).\n• "by hydrogen fusion in the Sun" — the Sun makes only helium; it can’t make anything heavier than iron by fusion.\n• "by cosmic rays splitting nuclei" — cosmic-ray fission makes the light elements lithium, beryllium and boron.',
      takeaway: 'Element origins: H, He → Big Bang; C, N → dying low-mass stars; O–Fe → exploding massive stars (+ white dwarfs); heaviest (gold, platinum) → merging neutron stars; Li, Be, B → cosmic rays.'
    },
    {
      source: 'New · final',
      type: 'mcq',
      q: 'Both novae and Type Ia supernovae involve a white dwarf accreting gas from a companion. What is the key difference?',
      choices: [
        'A nova involves a neutron star, while a Type Ia involves a white dwarf.',
        'In a nova only a surface layer of accreted hydrogen explodes and the white dwarf survives; in a Type Ia the whole white dwarf undergoes runaway carbon fusion and is destroyed.',
        'A nova is far brighter than a Type Ia supernova.',
        'Novae happen only once, while Type Ia supernovae recur in the same system.'
      ],
      correct: 1,
      difficulty: 'H',
      explanation: 'A nova is a thermonuclear flash in a thin hydrogen layer on the white dwarf’s surface; the star survives and can flare again. A Type Ia happens when the white dwarf itself nears the 1.4 M⊙ Chandrasekhar limit: carbon ignites throughout the degenerate star, fusion runs away, and the entire white dwarf is blown apart with nothing left behind.\n• "A nova involves a neutron star" — both involve white dwarfs; helium explosions on neutron stars are X-ray bursters.\n• "A nova is far brighter" — backwards: a Type Ia is millions of times more luminous.\n• "Novae happen only once ..." — backwards: novae recur; a Type Ia destroys the white dwarf, so it can’t repeat.',
      takeaway: 'Nova = skin-deep and survivable; Type Ia = the whole white dwarf detonates. Recurrence and a surviving star point to a nova.'
    }
  ]
};
