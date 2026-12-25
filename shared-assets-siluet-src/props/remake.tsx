import React from 'react';
import {INK, RIM} from '../rig/rig';
import {GROUND, PPM} from '../fx/index';
import {WallPattern, WallKind, RoofKind} from './index';

/* PROP REMAKE Fase A 23–28 Des — komponen library umum berparameter gaya
   Mendongak (siluet biru-abu, warna hanya aksen cahaya, skala 269 px/m,
   benda hidup). Dibuat ulang sebagai library; BUKAN salinan komponen episode
   lama. Origin tiap prop dicatat di komentarnya. Episode memilih lewat JSON. */
const NEAR = '#0d1126', FAR = '#1a1e38', AMBER = '#ffca7a';
type XY = {x: number; y?: number; s?: number; frame?: number};

/* ---------- WAYANG ---------- */
/* Wayang tongkat generik. Origin = ujung bawah gapit (titik genggam dalang).
   variant arjuna (ramping bermahkota) / semar (gendut) / dalang (blangkon).
   Tinggi tokoh ±0,75 m. sway = ayun derajat. */
export const WayangPuppet: React.FC<XY & {variant?: 'arjuna' | 'semar' | 'dalang'; sway?: number; shadow?: boolean}> =
({x, y = GROUND, s = 1, frame = 0, variant = 'arjuna', sway, shadow}) => {
  const t = frame / 30;
  const rot = sway ?? Math.sin(t * 1.8 + x) * 4;
  const fill = shadow ? 'rgba(20,12,4,0.88)' : INK;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d="M0 0 L0 -118" stroke={fill} strokeWidth="9" strokeLinecap="round" />
      {variant === 'semar' ? (<g fill={fill}>
        <path d="M-8 -118 C-52 -128 -66 -176 -44 -214 C-24 -248 30 -252 52 -224 C72 -196 62 -150 34 -130 C22 -120 4 -116 -8 -118 Z" />
        <circle cx="34" cy="-262" r="30" />
        <path d="M58 -268 L84 -254 L58 -242 Z" />
        <path d="M14 -288 C30 -306 56 -306 66 -288 C48 -296 28 -296 14 -288 Z" />
        <path d="M-30 -196 C-66 -186 -88 -158 -92 -126 L-72 -118 C-62 -146 -44 -166 -20 -176 Z" />
        <path d="M36 -190 C66 -176 82 -148 84 -118 L64 -112 C58 -140 46 -162 28 -172 Z" />
      </g>) : (<g fill={fill}>
        <path d="M-6 -118 C-30 -150 -34 -196 -20 -232 C-10 -256 22 -258 34 -234 C46 -200 40 -152 24 -120 Z" />
        <circle cx="22" cy="-272" r="25" />
        <path d="M42 -278 L68 -264 L42 -252 Z" />
        {variant === 'arjuna' ? (
          <path d="M0 -290 C4 -318 14 -340 24 -348 C34 -338 42 -316 46 -292 C32 -282 12 -282 0 -290 Z" />
        ) : (<g>
          <path d="M-2 -290 C2 -312 40 -314 46 -292 C30 -300 12 -300 -2 -290 Z" />
          <path d="M-2 -296 C-14 -302 -16 -318 -6 -324 C4 -316 4 -304 2 -294 Z" />
        </g>)}
        <path d="M-14 -214 C-48 -200 -70 -172 -78 -140 L-58 -132 C-48 -160 -30 -180 -8 -190 Z" />
        <path d="M28 -210 C58 -196 76 -168 80 -136 L60 -130 C54 -158 42 -178 24 -188 Z" />
        <path d="M-4 -120 L-22 -64 L-4 -58 L8 -104 L24 -60 L40 -68 L24 -120 Z" />
      </g>)}
      {!shadow && <path d="M-18 -226 C-28 -188 -26 -150 -14 -124" stroke={RIM} strokeWidth="3" fill="none" />}
    </g>
  );
};

/* Layar kelir berbingkai 2,3 x 1,6 m, alas layar 0,55 m di atas tanah.
   Origin tengah tanah. shadow = bayangan wayang di layar; lit 0..1. */
export const KelirScreen: React.FC<XY & {lit?: number; shadow?: 'arjuna' | 'semar' | 'dalang' | 'dua' | 'kosong'}> =
({x, y = GROUND, s = 1, frame = 0, lit = 1, shadow = 'dua'}) => {
  const t = frame / 30;
  const flick = (0.9 + 0.1 * Math.sin(t * 9) * Math.sin(t * 3.7)) * lit;
  const w = 2.3 * PPM, top = -2.15 * PPM, bot = -0.55 * PPM;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="8" rx={w * 0.58} ry="20" fill="rgba(0,0,0,0.5)" />
      {lit > 0 && <ellipse cx="0" cy={(top + bot) / 2} rx={w * 0.72} ry={300} fill="url(#glow)" opacity={0.85 * flick} />}
      <rect x={-w / 2} y={top} width={w} height={bot - top}
        fill={lit > 0 ? '#e8b96a' : '#141830'} opacity={lit > 0 ? 0.32 + 0.6 * flick : 1} />
      <rect x={-w / 2} y={top} width={w} height={bot - top} fill="none" stroke="#0a0d1e" strokeWidth="20" />
      <path d={`M${-w / 2} ${top} L${w / 2} ${top}`} stroke={RIM} strokeWidth="4" opacity="0.7" />
      {[-w / 2 + 14, w / 2 - 14].map((px, i) => (
        <rect key={i} x={px - 13} y={top - 30} width="26" height={-top + 30} fill="#0a0d1e" />
      ))}
      <path d={`M${-w / 2 - 30} 0 L${-w / 2 + 40} ${bot} M${w / 2 + 30} 0 L${w / 2 - 40} ${bot}`}
        stroke="#0a0d1e" strokeWidth="18" strokeLinecap="round" />
      {(shadow === 'dua' || shadow === 'arjuna') &&
        <WayangPuppet x={-130} y={bot - 6} s={1.55} frame={frame} variant="arjuna" shadow />}
      {(shadow === 'dua' || shadow === 'semar') &&
        <WayangPuppet x={150} y={bot - 6} s={1.45} frame={frame + 40} variant="semar" shadow />}
      {shadow === 'dalang' &&
        <WayangPuppet x={0} y={bot - 6} s={1.5} frame={frame} variant="dalang" shadow />}
    </g>
  );
};

/* Blencong/lampu dalang: api berdenyut, level 0 padam .. 1 terang.
   Origin tengah bawah. Tinggi ±0,42 m. */
export const BlencongLamp: React.FC<XY & {level?: number}> =
({x, y = GROUND, s = 1, frame = 0, level = 1}) => {
  const t = frame / 30;
  const flick = level * (0.86 + 0.14 * Math.sin(t * 11) * Math.sin(t * 4.3));
  const sway = Math.sin(t * 1.6) * 3 * level;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {level > 0 && <ellipse cx="0" cy="-84" rx={190 * flick + 30} ry={170 * flick + 26} fill="url(#glow)" />}
      <path d="M-52 0 L52 0 L38 -26 L-38 -26 Z" fill="#0b0e22" />
      <path d="M0 -26 L0 -58" stroke="#141836" strokeWidth="13" />
      <path d="M-44 -58 L44 -58 L30 -34 L-30 -34 Z" fill="#10142c" />
      <ellipse cx="0" cy="-58" rx="44" ry="10" fill="#05060f" />
      {level > 0 ? (<g transform={`rotate(${sway} 0 -58)`}>
        <path d={`M0 ${-58 - 58 * flick} C${16 * flick} ${-84} ${14 * flick} -64 0 -56 C${-14 * flick} -64 ${-16 * flick} -84 0 ${-58 - 58 * flick} Z`}
          fill="#ffca7a" opacity={0.95} />
        <ellipse cx="0" cy="-70" rx={7 * flick + 2} ry={14 * flick + 3} fill="#fff2cf" />
      </g>) : (
        <path d={`M0 -60 q${Math.sin(t * 2) * 10} -34 0 -62`} stroke="rgba(220,228,245,0.5)"
          strokeWidth="6" fill="none" strokeLinecap="round" />
      )}
    </g>
  );
};

/* Kotak wayang 1,05 x 0,45 m. Origin tengah tanah. open 0..1 tutup terbuka,
   puppet = wayang baru terlihat di dalam. */
export const WayangBox: React.FC<XY & {open?: number; puppet?: boolean}> =
({x, y = GROUND, s = 1, frame = 0, open = 0, puppet}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx="0" cy="8" rx="170" ry="16" fill="rgba(0,0,0,0.5)" />
    <rect x="-141" y="-121" width="282" height="121" fill="#10142c" />
    <path d="M-141 -92 L141 -92 M-141 -40 L141 -40" stroke="rgba(255,214,130,0.20)" strokeWidth="5" />
    {[-90, -30, 30, 90].map((px) => (
      <path key={px} d={`M${px} -121 L${px} 0`} stroke="rgba(160,175,220,0.12)" strokeWidth="5" />
    ))}
    {puppet && open > 0.3 && <WayangPuppet x={0} y={-96} s={0.72} frame={frame} variant="dalang" sway={2} />}
    <g transform={`translate(-141 -121) rotate(${-open * 104})`}>
      <rect x="0" y="-26" width="282" height="26" fill="#141836" />
      <path d="M0 -13 L282 -13" stroke={RIM} strokeWidth="3" opacity="0.6" />
    </g>
    <rect x="-141" y="-121" width="282" height="14" fill="#0a0d1e" />
  </g>
);

/* Tiang pendapa 3,4 m + umpak. Origin tengah tanah. */
export const PendapaPillar: React.FC<XY> = ({x, y = GROUND, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-52 0 L52 0 L36 -44 L-36 -44 Z" fill="#141836" />
    <rect x="-24" y={-3.4 * PPM} width="48" height={3.4 * PPM - 44} fill="#0c0f24" />
    <path d={`M-24 -44 L-24 ${-3.4 * PPM}`} stroke={RIM} strokeWidth="3.5" opacity="0.55" />
    <rect x="-40" y={-3.4 * PPM - 8} width="80" height="30" fill="#0c0f24" />
  </g>
);

/* Tikar lantai 1,8 x 0,5 m (perspektif datar). Origin tengah. */
export const FloorMat: React.FC<XY & {w?: number}> = ({x, y = GROUND, s = 1, w = 484}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M${-w / 2} 0 L${w / 2} 0 L${w / 2 - 42} 34 L${-w / 2 + 42} 34 Z`} fill="#141836" />
    {[-0.36, -0.18, 0, 0.18, 0.36].map((f, i) => (
      <path key={i} d={`M${f * w} 2 L${f * w * 0.92} 32`} stroke="rgba(255,214,130,0.20)" strokeWidth="5" />
    ))}
    <path d={`M${-w / 2} 0 L${w / 2} 0`} stroke={RIM} strokeWidth="3.5" opacity="0.6" />
  </g>
);

/* ---------- INTERIOR ---------- */
/* Pintu 2,05 x 0,9 m. Origin tengah tanah di ambang. open 0..1,
   light = celah cahaya amber dari balik pintu. */
export const DoorFrame: React.FC<XY & {open?: number; light?: number}> =
({x, y = GROUND, s = 1, frame = 0, open = 0, light = 0}) => {
  const w = 0.9 * PPM, h = 2.05 * PPM;
  const creak = open > 0 && open < 1 ? Math.sin(frame / 30 * 2.2) * 0.02 : 0;
  const o = Math.max(0, Math.min(1, open + creak));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-w / 2 - 16} y={-h - 16} width={w + 32} height={h + 16} fill="#1a1e38" />
      <rect x={-w / 2} y={-h} width={w} height={h} fill={light > 0 ? '#3a2a12' : '#05060f'} />
      {light > 0 && <rect x={-w / 2} y={-h} width={w * o} height={h} fill={AMBER} opacity={0.85 * light} />}
      <g transform={`translate(${-w / 2} 0) scale(${1 - o * 0.86} 1)`}>
        <rect x="0" y={-h} width={w} height={h} fill="#10142c" />
        <rect x="26" y={-h + 36} width={w - 52} height={h * 0.36} fill="none" stroke="rgba(160,175,220,0.18)" strokeWidth="6" />
        <rect x="26" y={-h * 0.52} width={w - 52} height={h * 0.4} fill="none" stroke="rgba(160,175,220,0.18)" strokeWidth="6" />
        <circle cx={w - 34} cy={-1.02 * PPM} r="10" fill={AMBER} opacity="0.85" />
      </g>
      <path d={`M${-w / 2 - 16} ${-h - 16} L${w / 2 + 16} ${-h - 16}`} stroke={RIM} strokeWidth="3.5" opacity="0.6" />
    </g>
  );
};

/* Jendela 1,2 x 0,95 m ambang 0,9 m. Origin tengah tanah di bawah jendela.
   lit = cahaya amber; figure 0..1 sosok samar di balik kaca; curtain tirai. */
export const WindowFrame: React.FC<XY & {lit?: number; figure?: number; curtain?: boolean}> =
({x, y = GROUND, s = 1, frame = 0, lit = 0, figure = 0, curtain}) => {
  const w = 0.95 * PPM, h = 1.2 * PPM, sill = 0.9 * PPM;
  const t = frame / 30;
  const sway = Math.sin(t * 1.5) * 5;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {lit > 0 && <ellipse cx="0" cy={-sill - h / 2} rx="300" ry="300" fill="url(#glow)" opacity={0.8 * lit} />}
      <rect x={-w / 2 - 15} y={-sill - h - 15} width={w + 30} height={h + 30} fill="#1a1e38" />
      <rect x={-w / 2} y={-sill - h} width={w} height={h}
        fill={lit > 0 ? AMBER : '#0a1024'} opacity={lit > 0 ? 0.92 * lit : 1} />
      {figure > 0 && (
        <g fill="rgba(10,6,2,0.88)" opacity={figure}>
          <circle cx="6" cy={-sill - h + 92} r="42" />
          <path d={`M-52 ${-sill} C-56 ${-sill - 130} -30 ${-sill - h + 128} 6 ${-sill - h + 126} C44 ${-sill - h + 128} 66 ${-sill - 130} 62 ${-sill} Z`} />
          <path d={`M-40 ${-sill - h + 70} C-58 ${-sill - 120} -52 ${-sill - 40} -38 ${-sill} L-20 ${-sill} C-30 ${-sill - 110} -28 ${-sill - h + 84} -18 ${-sill - h + 62} Z`} />
        </g>
      )}
      <path d={`M0 ${-sill - h} L0 ${-sill} M${-w / 2} ${-sill - h / 2} L${w / 2} ${-sill - h / 2}`}
        stroke="#0a0d1e" strokeWidth="11" />
      <rect x={-w / 2 - 26} y={-sill + 12} width={w + 52} height="18" fill="#141836" />
      {curtain && (<g fill="#0d1126">
        <path d={`M${-w / 2 - 8} ${-sill - h - 6} C${-w / 2 + 30 + sway} ${-sill - h / 2} ${-w / 2 + 22} ${-sill - 60} ${-w / 2 + 44 + sway} ${-sill + 6} L${-w / 2 - 8} ${-sill + 6} Z`} />
        <path d={`M${w / 2 + 8} ${-sill - h - 6} C${w / 2 - 30 - sway} ${-sill - h / 2} ${w / 2 - 22} ${-sill - 60} ${w / 2 - 44 - sway} ${-sill + 6} L${w / 2 + 8} ${-sill + 6} Z`} />
      </g>)}
    </g>
  );
};

/* Foto berbingkai dinding 0,48 x 0,62 m. Origin tengah foto.
   variant: perempuan / keluarga / kosong / rumah. */
export const FramedPhoto: React.FC<XY & {variant?: 'perempuan' | 'keluarga' | 'kosong' | 'rumah'; tilt?: number}> =
({x, y = 900, s = 1, variant = 'perempuan', tilt = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`}>
    <rect x="-72" y="-92" width="144" height="184" fill="#141836" />
    <rect x="-58" y="-78" width="116" height="156" fill="#8a94b8" opacity="0.82" />
    <rect x="-58" y="-78" width="116" height="156" fill="rgba(255,202,122,0.18)" />
    {variant === 'perempuan' && (<g fill="#10142c">
      <circle cx="0" cy="-34" r="26" />
      <path d="M-30 78 C-34 22 -18 -6 0 -8 C20 -6 34 24 30 78 Z" />
      <path d="M-26 -52 C-36 -10 -34 34 -24 66 L-12 66 C-20 26 -20 -22 -12 -46 Z" />
    </g>)}
    {variant === 'keluarga' && (<g fill="#10142c">
      <circle cx="-26" cy="-28" r="20" /><path d="M-48 78 C-50 26 -38 0 -26 -2 C-12 0 -4 28 -6 78 Z" />
      <circle cx="24" cy="-22" r="18" /><path d="M4 78 C2 30 12 4 24 2 C38 4 46 32 44 78 Z" />
      <circle cx="0" cy="26" r="13" /><path d="M-14 78 C-14 52 -8 40 0 40 C9 40 14 54 14 78 Z" />
    </g>)}
    {variant === 'rumah' && (<g fill="#10142c">
      <path d="M-46 30 L0 -34 L46 30 L34 30 L34 74 L-34 74 L-34 30 Z" />
      <rect x="-12" y="34" width="24" height="40" fill={AMBER} opacity="0.9" />
    </g>)}
    <rect x="-72" y="-92" width="144" height="184" fill="none" stroke={RIM} strokeWidth="3" opacity="0.55" />
  </g>
);

/* Sesaji: nampan + bunga + dupa berasap. Origin tengah bawah. */
export const Sesaji: React.FC<XY> = ({x, y = GROUND, s = 1, frame = 0}) => {
  const t = frame / 30;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-84 -18 L84 -18 L62 0 L-62 0 Z" fill="#141836" />
      <ellipse cx="0" cy="-18" rx="84" ry="13" fill="#0a0d1e" />
      {[-52, -26, 0, 26, 52].map((px, i) => (
        <g key={i}>
          <circle cx={px} cy={-26 - (i % 2) * 7} r="13" fill="#e8e2d2" opacity="0.9" />
          <circle cx={px} cy={-26 - (i % 2) * 7} r="5" fill={AMBER} />
        </g>
      ))}
      <path d="M18 -24 L30 -78" stroke="#3a2a12" strokeWidth="6" strokeLinecap="round" />
      <circle cx="31" cy="-80" r="5" fill="#ff9a5a" opacity={0.7 + 0.3 * Math.sin(t * 6)} />
      <path d={`M31 -86 q${Math.sin(t * 2.2) * 14} -40 0 -78 q${Math.cos(t * 1.8) * 12} -34 2 -64`}
        stroke="rgba(225,232,245,0.55)" strokeWidth="7" fill="none" strokeLinecap="round" />
    </g>
  );
};

/* Jam dinding r 0,19 m, jarum + pendulum ayun. Origin tengah jam.
   hour 0..12, minute 0..60. */
export const WallClock: React.FC<XY & {hour?: number; minute?: number}> =
({x, y = 880, s = 1, frame = 0, hour = 0, minute = 0}) => {
  const swing = Math.sin(frame / 30 * 3.1) * 16;
  const ha = (hour % 12) * 30 + minute * 0.5 - 90, ma = minute * 6 - 90;
  const pt = (a: number, r: number) => `${Math.cos(a * Math.PI / 180) * r} ${Math.sin(a * Math.PI / 180) * r}`;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-30" y="34" width="60" height="92" fill="#10142c" />
      <g transform={`rotate(${swing} 0 40)`}>
        <path d="M0 40 L0 104" stroke="#3a4176" strokeWidth="6" />
        <circle cx="0" cy="112" r="15" fill={AMBER} opacity="0.9" />
      </g>
      <circle cx="0" cy="0" r="54" fill="#141836" />
      <circle cx="0" cy="0" r="44" fill="#d8d2c2" opacity="0.92" />
      {Array.from({length: 12}, (_, i) => (
        <path key={i} d={`M${pt(i * 30 - 90, 36)} L${pt(i * 30 - 90, 42)}`} stroke="#10142c" strokeWidth="4" />
      ))}
      <path d={`M0 0 L${pt(ha, 24)}`} stroke="#10142c" strokeWidth="7" strokeLinecap="round" />
      <path d={`M0 0 L${pt(ma, 36)}`} stroke="#10142c" strokeWidth="5" strokeLinecap="round" />
      <circle cx="0" cy="0" r="6" fill="#10142c" />
    </g>
  );
};

/* Ranjang 2,0 m, kasur 0,55 m, sandaran 1,05 m. Origin tengah tanah.
   blanket selimut terlipat. Berbaring di y = groundY-148*s.
   variant: kayu (default lama) / besi (tiang+jeruji tipis) /
   tikar-lantai (tanpa ranjang: tikar + bantal + selimut di lantai).
   flip membalik sisi sandaran. */
export const Bed: React.FC<XY & {blanket?: boolean; variant?: 'kayu' | 'besi' | 'tikar-lantai'; flip?: boolean}> =
({x, y = GROUND, s = 1, blanket = true, variant = 'kayu', flip}) => variant === 'tikar-lantai' ? (
  <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s})`}>
    <ellipse cx="0" cy="8" rx="300" ry="17" fill="rgba(0,0,0,0.5)" />
    <path d="M-290 0 L290 0 L248 36 L-248 36 Z" fill="#141836" />
    {[-0.36, -0.18, 0, 0.18, 0.36].map((f, i) => (
      <path key={i} d={`M${f * 580} 2 L${f * 500} 34`} stroke="rgba(255,214,130,0.22)" strokeWidth="5" />))}
    <rect x="-272" y="-52" width="140" height="52" rx="22" fill="#232a52" />
    {blanket && (<g>
      <path d="M-110 -6 C-40 -58 160 -62 268 -18 L268 2 L-110 2 Z" fill="#1a1e38" />
      <path d="M-100 -22 C20 -52 170 -50 258 -24" stroke="rgba(255,214,130,0.30)" strokeWidth="5" fill="none" />
    </g>)}
    <path d="M-290 0 L290 0" stroke={RIM} strokeWidth="3.5" opacity="0.55" />
  </g>
) : (
  <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s})`}>
    {variant === 'besi' && (<g stroke="#1c2148" strokeWidth="13" strokeLinecap="round">
      <path d={`M-262 0 V${-1.08 * PPM} M262 0 V${-0.78 * PPM}`} />
      <path d={`M-262 ${-1.08 * PPM} H-180 M-262 ${-0.82 * PPM} H-180`} strokeWidth="10" />
      {[-238, -214, -190].map((px) => (
        <path key={px} d={`M${px} ${-1.08 * PPM} V-150`} strokeWidth="8" />))}
      <circle cx="-262" cy={-1.08 * PPM - 14} r="15" fill="#232a52" stroke="none" />
      <circle cx="262" cy={-0.78 * PPM - 13} r="14" fill="#232a52" stroke="none" />
    </g>)}
    <ellipse cx="0" cy="8" rx="300" ry="17" fill="rgba(0,0,0,0.5)" />
    {variant === 'kayu' && (<>
      <rect x="-272" y={-1.05 * PPM} width="34" height={1.05 * PPM} fill="#0c0f24" />
      <rect x="238" y={-0.72 * PPM} width="30" height={0.72 * PPM} fill="#0c0f24" />
    </>)}
    <rect x="-272" y="-158" width="540" height="58" rx="14" fill="#1a1e38" />
    <rect x="-272" y="-100" width="540" height="86" fill="#10142c" />
    <rect x="-252" y="-196" width="128" height="48" rx="20" fill="#232a52" />
    {blanket && (<g>
      <path d="M-96 -158 L268 -158 L268 -66 C150 -48 20 -52 -96 -70 Z" fill="#0d1126" />
      <path d="M-92 -146 L260 -146" stroke="rgba(255,214,130,0.28)" strokeWidth="5" />
    </g>)}
    <path d="M-272 -158 L268 -158" stroke={RIM} strokeWidth="3.5" opacity="0.55" />
  </g>
);

/* Meja 1,1 x 0,75 m + kursi sandaran. Origin tengah tanah meja.
   variant meja / meja-kursi / nampan (kamar gelap: nampan cairan di meja) /
   dapur (tungku api berdenyut + panci beruap + rak piring, tanpa kursi).
   flip membalik sisi kursi/tungku. */
export const TableChair: React.FC<XY & {variant?: 'meja' | 'meja-kursi' | 'nampan' | 'dapur'; flip?: boolean}> =
({x, y = GROUND, s = 1, frame = 0, variant = 'meja-kursi', flip}) => {
  const t = frame / 30;
  return (
    <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s})`}>
      <ellipse cx="0" cy="8" rx="220" ry="15" fill="rgba(0,0,0,0.5)" />
      {variant !== 'meja' && variant !== 'dapur' && (<g fill="#0c0f24">
        <rect x="196" y="-238" width="20" height="238" />
        <rect x="140" y="-238" width="76" height="18" />
        <rect x="140" y="-196" width="76" height="14" />
        <rect x="136" y="-124" width="88" height="18" rx="6" />
        <rect x="144" y="-106" width="16" height="106" />
        <rect x="200" y="-106" width="16" height="106" />
      </g>)}
      <rect x="-148" y="-202" width="296" height="24" rx="6" fill="#141836" />
      <rect x="-132" y="-178" width="24" height="178" fill="#0c0f24" />
      <rect x="108" y="-178" width="24" height="178" fill="#0c0f24" />
      <path d="M-148 -202 L148 -202" stroke={RIM} strokeWidth="3.5" opacity="0.55" />
      {variant === 'nampan' && (<g>
        <path d="M-112 -202 L112 -202 L96 -168 L-96 -168 Z" fill="#1a1e38" />
        <ellipse cx="0" cy="-202" rx="112" ry="14" fill="#2a1418" />
        <ellipse cx={Math.sin(t * 1.6) * 12} cy="-202" rx="58" ry="8" fill="rgba(255,120,110,0.35)" />
      </g>)}
      {variant === 'dapur' && (<g>
        <ellipse cx="-72" cy="-238" rx="190" ry="170" fill="url(#glow)" opacity="0.85" />
        <rect x="-148" y="-206" width="296" height="10" fill="rgba(255,214,130,0.35)" />
        {/* tungku tanah liat + api berdenyut + panci beruap di atas meja */}
        <path d="M-128 -202 L-16 -202 L-30 -128 L-114 -128 Z" fill="#10142c" />
        <ellipse cx="-72" cy="-202" rx="56" ry="12" fill="#05060f" />
        <path d={`M-72 ${-202 - 44 - Math.sin(t * 11) * 7} C-52 -232 -54 -210 -72 -200 C-90 -210 -92 -232 -72 ${-202 - 44 - Math.sin(t * 11) * 7} Z`}
          fill="#ff9a5a" opacity="0.95" />
        <ellipse cx="-72" cy="-216" rx="9" ry="15" fill="#fff2cf" />
        <path d="M-124 -252 L-20 -252 L-30 -206 L-114 -206 Z" fill="#0b0e22" />
        <ellipse cx="-72" cy="-252" rx="52" ry="11" fill="#1a1e38" />
        <path d={`M-72 -262 q${Math.sin(t * 2.3) * 13} -38 0 -72 q${Math.cos(t * 1.9) * 11} -30 2 -56`}
          stroke="rgba(225,232,245,0.55)" strokeWidth="7" fill="none" strokeLinecap="round" />
        {/* rak piring + kendi di sisi meja */}
        <rect x="52" y="-330" width="14" height="330" fill="#0c0f24" />
        <rect x="128" y="-330" width="14" height="330" fill="#0c0f24" />
        {[-318, -238, -158].map((yy, r) => (<g key={r}>
          <rect x="44" y={yy} width="106" height="13" fill="#141836" />
          {[-26, 2, 30].map((dx, i) => (
            <ellipse key={i} cx={97 + dx} cy={yy - 16} rx="17" ry="21" fill="#232a52" />))}
        </g>))}
        <path d="M96 -202 q-26 4 -24 34 q2 26 24 30 q22 -4 24 -30 q2 -30 -24 -34 Z" fill="#10142c" />
        <ellipse cx="96" cy="-204" rx="15" ry="6" fill="#05060f" />
      </g>)}
    </g>
  );
};

/* Surat/kertas 0,34 x 0,24 m. Origin tengah. lines = baris tulisan samar. */
export const Letter: React.FC<XY & {rot?: number}> = ({x, y = 1200, s = 1, rot = -6}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x="-46" y="-62" width="92" height="124" rx="4" fill="#d8d2c2" opacity="0.94" />
    {[-38, -20, -2, 16, 34].map((yy, i) => (
      <rect key={i} x="-34" y={yy} width={i === 4 ? 40 : 68} height="7" rx="3" fill="#5a6076" opacity="0.8" />
    ))}
    <path d="M-46 -62 L46 -62" stroke={RIM} strokeWidth="3" opacity="0.6" />
  </g>
);

/* Tas jinjing 0,44 m. Origin tengah bawah, gagang di atas (grip di y-150*s). */
export const Bag: React.FC<XY> = ({x, y = GROUND, s = 1, frame = 0}) => {
  const sway = Math.sin(frame / 30 * 1.9) * 2.5;
  return (
    <g transform={`translate(${x} ${y}) rotate(${sway}) scale(${s})`}>
      <path d="M-34 -96 A38 38 0 0 1 34 -96" stroke="#1c2148" strokeWidth="11" fill="none" strokeLinecap="round" />
      <path d="M-62 -96 L62 -96 L52 0 L-52 0 Z" fill="#10142c" />
      <rect x="-62" y="-96" width="124" height="20" fill="#141836" />
      <rect x="-16" y="-88" width="32" height="22" rx="5" fill={AMBER} opacity="0.85" />
      <path d="M-62 -96 L-52 0" stroke={RIM} strokeWidth="4" />
    </g>
  );
};

/* Tirai jendela/pintu 1,3 x 2,1 m berkibar. Origin tengah atas. */
export const Curtain: React.FC<XY & {open?: number}> = ({x, y = 1010, s = 1, frame = 0, open = 0}) => {
  const t = frame / 30;
  const sway = Math.sin(t * 1.4) * 9;
  const w = 0.65 * PPM * (1 - open * 0.55), h = 2.1 * PPM;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M-190 0 L190 0`} stroke="#1c2148" strokeWidth="12" strokeLinecap="round" />
      {[-1, 1].map((sgn) => (
        <path key={sgn} fill="#0d1126"
          d={`M${sgn * 8} 4 L${sgn * (8 + w)} 4 C${sgn * (w + sway)} ${h * 0.4} ${sgn * (w - 18 + sway * 1.6)} ${h * 0.75} ${sgn * (w - 6 + sway * 2)} ${h}
              L${sgn * 26} ${h} C${sgn * 18} ${h * 0.6} ${sgn * 12} ${h * 0.3} ${sgn * 8} 4 Z`} />
      ))}
      {[-120, -60, 60, 120].map((px, i) => (
        <path key={i} d={`M${px} 10 C${px + sway} ${h * 0.5} ${px + sway * 1.6} ${h * 0.8} ${px + sway * 2} ${h - 8}`}
          stroke="rgba(160,175,220,0.16)" strokeWidth="6" fill="none" />
      ))}
    </g>
  );
};

/* Lampu interior: gantung (origin titik gantung) / duduk di meja (origin
   bawah). level 0..1, warna aksen cahaya saja. */
export const InteriorLamp: React.FC<XY & {variant?: 'gantung' | 'duduk'; level?: number}> =
({x, y = 860, s = 1, frame = 0, variant = 'gantung', level = 1}) => {
  const t = frame / 30;
  const flick = level * (0.9 + 0.1 * Math.sin(t * 10) * Math.sin(t * 4.1));
  const sway = variant === 'gantung' ? Math.sin(t * 1.3) * 3 : 0;
  return (
    <g transform={`translate(${x} ${y}) rotate(${sway}) scale(${s})`}>
      {variant === 'gantung' ? (<g>
        {level > 0 && <ellipse cx="0" cy="150" rx={260 * flick + 40} ry={240 * flick + 36} fill="url(#glow)" />}
        <path d="M0 0 L0 104" stroke="#1c2148" strokeWidth="8" />
        <path d="M-72 168 L72 168 L34 104 L-34 104 Z" fill="#0b0e22" />
        <ellipse cx="0" cy="172" rx="58" ry="16" fill={AMBER} opacity={0.95 * flick + 0.05} />
        {level > 0 && <path d="M-58 182 L58 182 L190 560 L-190 560 Z" fill="rgba(255,196,100,0.07)" opacity={flick} />}
      </g>) : (<g>
        {level > 0 && <ellipse cx="0" cy="-64" rx={190 * flick + 30} ry={170 * flick + 26} fill="url(#glow)" />}
        <path d="M-40 0 L40 0 L26 -22 L-26 -22 Z" fill="#0b0e22" />
        <path d="M0 -22 L0 -58" stroke="#141836" strokeWidth="12" />
        <path d="M-58 -58 L58 -58 L34 -116 L-34 -116 Z" fill={level > 0 ? '#e8b96a' : '#141836'} opacity={level > 0 ? 0.55 + 0.4 * flick : 1} />
        <ellipse cx="0" cy="-58" rx="46" ry="11" fill={AMBER} opacity={0.95 * flick + 0.05} />
      </g>)}
    </g>
  );
};

/* ---------- GANG / RUMAH ---------- */
/* Rumah gang dua lantai ±5 x 6,4 m (pakai s 0,62–0,8 di gang sempit).
   Origin tengah tanah. lit = jendela atas amber; windowFigure 0..1 sosok
   samar di jendela atas; doorOpen pintu bawah. */
export const AlleyHouse: React.FC<XY & {lit?: number; windowFigure?: number; doorOpen?: number;
  roof?: RoofKind; dinding?: WallKind; flip?: boolean}> =
({x, y = GROUND, s = 0.72, frame = 0, lit = 1, windowFigure = 0, doorOpen = 0, roof, dinding, flip}) => {
  const w = 5 * PPM, h = 5.6 * PPM;
  return (
    <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s})`}>
      <ellipse cx="0" cy="10" rx={w * 0.56} ry="24" fill="rgba(0,0,0,0.5)" />
      <rect x={-w / 2} y={-h} width={w} height={h} fill="#10142c" />
      {dinding && <WallPattern x={-w / 2} y={-h} w={w} h={h} kind={dinding} />}
      {roof === 'limasan' ? (<g>
        <path d={`M${-w / 2 - 74} ${-h} L${-w * 0.2} ${-h - 0.8 * PPM} L${w * 0.2} ${-h - 0.8 * PPM} L${w / 2 + 74} ${-h} L${w / 2 + 32} ${-h + 46} L${-w / 2 - 32} ${-h + 46} Z`} fill="#0a0d1e" />
        <path d={`M${-w * 0.2} ${-h - 0.8 * PPM} H${w * 0.2}`} stroke={RIM} strokeWidth="4" opacity="0.6" />
      </g>) : roof === 'joglo' ? (
        <path d={`M${-w / 2 - 74} ${-h} L${-w / 4} ${-h - 0.78 * PPM} L0 ${-h - 1.08 * PPM} L${w / 4} ${-h - 0.78 * PPM} L${w / 2 + 74} ${-h} Z`} fill="#0a0d1e" />
      ) : roof === 'ijuk' ? (<g>
        <path d={`M${-w / 2 - 84} ${-h + 22} L0 ${-h - 1.3 * PPM} L${w / 2 + 84} ${-h + 22} L${w / 2 + 38} ${-h + 70} L${-w / 2 - 38} ${-h + 70} Z`} fill="#090c1c" />
        {Array.from({length: 15}, (_, i) => (
          <path key={i} d={`M${-w / 2 - 46 + i * (w + 92) / 14} ${-h + 58} l${(i % 3 - 1) * 8} ${42 + (i % 3) * 15}`}
            stroke="#090c1c" strokeWidth="11" strokeLinecap="round" />))}
      </g>) : (roof === 'datar' || roof === 'flat') ? (
        <rect x={-w / 2 - 30} y={-h - 52} width={w + 60} height="56" fill="#0a0d1e" />
      ) : (
        <path d={`M${-w / 2 - 70} ${-h} L0 ${-h - 0.95 * PPM} L${w / 2 + 70} ${-h} L${w / 2 + 30} ${-h + 44} L${-w / 2 - 30} ${-h + 44} Z`} fill="#0a0d1e" />
      )}
      <path d={`M${-w / 2} ${-h} L${w / 2} ${-h}`} stroke={RIM} strokeWidth="4" opacity="0.6" />
      <path d={`M${-w / 2} ${-2.8 * PPM} L${w / 2} ${-2.8 * PPM}`} stroke="rgba(160,175,220,0.14)" strokeWidth="8" />
      {/* jendela atas menyala + sosok samar */}
      <WindowFrame x={-w / 4} y={-2.8 * PPM} s={1.06} frame={frame} lit={lit} figure={windowFigure} />
      <WindowFrame x={w / 4 + 40} y={-2.8 * PPM} s={1.06} frame={frame} lit={0} />
      {/* bawah: pintu + jendela gelap */}
      <DoorFrame x={-w / 4} y={0} frame={frame} open={doorOpen} light={doorOpen} />
      <WindowFrame x={w / 4 + 40} y={0} frame={frame} lit={0} curtain />
      {/* kabel + jemuran hidup */}
      <path d={`M${-w / 2 - 160} ${-h - 60} Q0 ${-h + 90} ${w / 2 + 160} ${-h - 40}`}
        stroke="#05060f" strokeWidth="7" fill="none" />
    </g>
  );
};

/* Dinding gang bata siluet + kabel + jemuran berkibar. Origin tengah tanah,
   w lebar px. side = arah bayang tepi. */
export const AlleyWall: React.FC<XY & {w?: number; hM?: number; laundry?: boolean; dinding?: WallKind}> =
({x, y = GROUND, s = 1, frame = 0, w = 420, hM = 3.4, laundry = true, dinding}) => {
  const t = frame / 30;
  const h = hM * PPM;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-w / 2} y={-h} width={w} height={h} fill="#0c0f24" />
      {dinding ? <WallPattern x={-w / 2} y={-h} w={w} h={h} kind={dinding} /> : (<>
        {Array.from({length: Math.floor(h / 74)}, (_, r) => (
          <path key={r} d={`M${-w / 2} ${-h + 74 * (r + 1)} L${w / 2} ${-h + 74 * (r + 1)}`}
            stroke="rgba(160,175,220,0.09)" strokeWidth="5" />
        ))}
        {Array.from({length: 14}, (_, i) => (
          <path key={i} d={`M${-w / 2 + ((i * 97) % w)} ${-h + (i % 5) * 150} l0 74`}
            stroke="rgba(160,175,220,0.08)" strokeWidth="5" />
        ))}
      </>)}
      <path d={`M${-w / 2} ${-h} L${w / 2} ${-h}`} stroke={RIM} strokeWidth="3.5" opacity="0.5" />
      <path d={`M${-w / 2 - 60} ${-h - 120} Q0 ${-h - 10} ${w / 2 + 60} ${-h - 90}`}
        stroke="#05060f" strokeWidth="7" fill="none" />
      {laundry && (<g>
        <path d={`M${-w / 2 + 20} ${-h + 150} Q0 ${-h + 196} ${w / 2 - 20} ${-h + 140}`}
          stroke="#3a4176" strokeWidth="5" fill="none" />
        {[-0.32, -0.05, 0.24].map((f, i) => {
          const sway = Math.sin(t * 1.8 + i * 2) * 8;
          return <path key={i} fill="#141836"
            d={`M${f * w - 44} ${-h + 168} L${f * w + 44} ${-h + 162} L${f * w + 38 + sway} ${-h + 282} L${f * w - 38 + sway} ${-h + 288} Z`} />;
        })}
      </g>)}
    </g>
  );
};

/* ---------- MEMOTRET ---------- */
/* Kamera analog tegas: bodi + lensa + tombol rana + viewfinder.
   Origin tengah bodi (titik pegang dua tangan). Lebar 150px; anjuran
   s 0,75–0,95 di scene, s 1,4+ untuk insert. flash 0..1 kilat di lensa. */
export const AnalogCamera: React.FC<XY & {flash?: number; strap?: boolean}> =
({x, y = 1200, s = 0.85, frame = 0, flash = 0, strap}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {strap && <path d="M-72 -34 C-120 -120 -60 -196 0 -206 C60 -196 120 -120 72 -34"
      stroke="#1c2148" strokeWidth="10" fill="none" />}
    {flash > 0 && <ellipse cx="86" cy="-34" rx={230 * flash} ry={230 * flash} fill="rgba(255,250,235,0.85)" opacity={flash} />}
    <rect x="-78" y="-52" width="156" height="104" rx="14" fill="#0b0e22" />
    <rect x="-78" y="-52" width="156" height="30" rx="14" fill="#1a1e38" />
    <path d="M-78 -22 L78 -22" stroke={RIM} strokeWidth="4" opacity="0.7" />
    {/* lensa */}
    <circle cx="18" cy="8" r="40" fill="#05060f" />
    <circle cx="18" cy="8" r="40" fill="none" stroke="#2c3260" strokeWidth="9" />
    <circle cx="18" cy="8" r="24" fill="#16283e" />
    <circle cx="10" cy="0" r="8" fill="#cfe0f4" opacity="0.85" />
    {/* tombol rana + dial + viewfinder + flash shoe */}
    <rect x="48" y="-66" width="26" height="16" rx="5" fill={AMBER} opacity="0.95" />
    <circle cx="-52" cy="-60" r="15" fill="#232a52" />
    <rect x="-30" y="-44" width="34" height="20" rx="4" fill="#8fa3c8" opacity="0.75" />
    <rect x="52" y="-44" width="20" height="20" rx="4" fill="#fff2cf" opacity={0.35 + 0.65 * flash} />
    {[-64, -48].map((px) => (
      <path key={px} d={`M${px} -14 L${px} 44`} stroke="rgba(160,175,220,0.25)" strokeWidth="6" />
    ))}
    <circle cx="-58" cy="34" r="7" fill="#c22e2e" opacity="0.9" />
  </g>
);

/* Kilat kamera sesaat: bintang cahaya putih. Origin titik kilat, level 0..1. */
export const CameraFlash: React.FC<XY & {level?: number}> = ({x, y = 1100, s = 1, level = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={level}>
    <ellipse cx="0" cy="0" rx={340 * level} ry={340 * level} fill="rgba(255,250,235,0.55)" />
    {Array.from({length: 8}, (_, i) => {
      const a = i * Math.PI / 4;
      return <path key={i} d={`M0 0 L${Math.cos(a) * 300 * level} ${Math.sin(a) * 300 * level}`}
        stroke="rgba(255,250,235,0.8)" strokeWidth="10" strokeLinecap="round" />;
    })}
    <circle cx="0" cy="0" r={44 * level + 8} fill="#fffdf4" />
  </g>
);

/* Rol film: silinder + lidah film menjuntai. Origin tengah. */
export const FilmRoll: React.FC<XY & {rot?: number}> = ({x, y = 1200, s = 1, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M18 22 C52 34 66 62 58 96 L30 100 C34 68 26 46 8 34 Z" fill="#10142c" />
    {[44, 62, 80].map((yy) => (
      <rect key={yy} x="34" y={yy} width="18" height="10" fill={AMBER} opacity="0.55" transform="rotate(8 43 60)" />
    ))}
    <rect x="-30" y="-52" width="60" height="104" rx="10" fill="#141836" />
    <ellipse cx="0" cy="-52" rx="30" ry="10" fill="#232a52" />
    <circle cx="0" cy="-54" r="9" fill="#05060f" />
    <rect x="-30" y="-16" width="60" height="34" fill={AMBER} opacity="0.8" />
    <text x="0" y="8" textAnchor="middle" fontFamily="Arial" fontWeight="900" fontSize="19" fill="#241608">36</text>
    <path d="M-30 -52 L-30 52" stroke={RIM} strokeWidth="3.5" opacity="0.6" />
  </g>
);

/* Cetakan foto 0,55 x 0,42 m terbaca. Origin tengah.
   variant: jendela-menyala / jendela-kosong / sosok-di-jendela /
   dari-dalam / keluarga. */
export const PhotoPrint: React.FC<XY & {
  variant?: 'jendela-menyala' | 'jendela-kosong' | 'sosok-di-jendela' | 'dari-dalam' | 'keluarga';
  rot?: number;
}> = ({x, y = 1200, s = 1, variant = 'jendela-menyala', rot = -4}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x="-78" y="-60" width="156" height="120" rx="4" fill="#e8e2d2" opacity="0.97" />
    <rect x="-66" y="-48" width="132" height="84" fill="#10142c" />
    {variant !== 'keluarga' && variant !== 'dari-dalam' && (<g>
      <rect x="-30" y="-40" width="60" height="68" fill={variant === 'jendela-kosong' ? '#05060f' : AMBER}
        opacity={variant === 'jendela-kosong' ? 1 : 0.95} />
      {variant === 'sosok-di-jendela' && (<g fill="#0a0602">
        <circle cx="0" cy="-18" r="13" />
        <path d="M-17 28 C-18 -2 -8 -8 0 -8 C9 -8 17 0 17 28 Z" />
      </g>)}
      <path d="M0 -40 L0 28 M-30 -6 L30 -6" stroke="#0a0d1e" strokeWidth="6" />
      <path d="M-66 28 L66 28 L66 36 L-66 36 Z" fill="#05060f" />
    </g>)}
    {variant === 'dari-dalam' && (<g>
      <rect x="-66" y="-48" width="132" height="84" fill="#1a2038" />
      <path d="M-66 36 L-18 -10 L18 -10 L66 36 Z" fill="#0a0d1e" />
      <rect x="-52" y="-34" width="26" height="34" fill={AMBER} opacity="0.85" />
      <rect x="28" y="-30" width="22" height="30" fill="#05060f" />
      <g fill="#05060f"><circle cx="0" cy="2" r="11" />
        <path d="M-14 36 C-14 14 -6 10 0 10 C7 10 14 16 14 36 Z" /></g>
    </g>)}
    {variant === 'keluarga' && (<g fill="#0d1126">
      <rect x="-66" y="-48" width="132" height="84" fill="#8a94b8" opacity="0.85" />
      <circle cx="-24" cy="-16" r="15" /><path d="M-42 36 C-42 4 -32 -4 -24 -4 C-14 -4 -8 8 -8 36 Z" />
      <circle cx="22" cy="-10" r="13" /><path d="M6 36 C6 10 14 0 22 0 C32 0 38 12 38 36 Z" />
    </g>)}
    <path d="M-78 -60 L78 -60" stroke={RIM} strokeWidth="3" opacity="0.6" />
  </g>
);

/* Safelight kamar gelap: aksen merah HANYA cahaya. Origin titik lampu. */
export const Safelight: React.FC<XY & {level?: number}> = ({x, y = 900, s = 1, frame = 0, level = 1}) => {
  const flick = level * (0.92 + 0.08 * Math.sin(frame / 30 * 7));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="30" rx={330 * flick + 40} ry={300 * flick + 36} fill="rgba(190,40,36,0.30)" opacity={flick} />
      <path d="M0 -90 L0 -26" stroke="#1c2148" strokeWidth="8" />
      <path d="M-58 22 L58 22 L30 -26 L-30 -26 Z" fill="#0b0e22" />
      <ellipse cx="0" cy="26" rx="46" ry="14" fill="#e0483e" opacity={0.95 * flick + 0.05} />
    </g>
  );
};

/* Tali jemuran foto kamar gelap. Origin tengah tali, w lebar px. */
export const PhotoLine: React.FC<XY & {w?: number; variant?: 'jendela-menyala' | 'jendela-kosong' | 'sosok-di-jendela'}> =
({x, y = 980, s = 1, frame = 0, w = 640, variant = 'jendela-menyala'}) => {
  const t = frame / 30;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M${-w / 2} 0 Q0 44 ${w / 2} 0`} stroke="#3a4176" strokeWidth="5" fill="none" />
      {[-0.36, -0.12, 0.12, 0.36].map((f, i) => (
        <g key={i} transform={`translate(${f * w} ${26 - Math.abs(f) * 40}) rotate(${Math.sin(t * 1.6 + i * 2) * 3})`}>
          <PhotoPrint x={0} y={52} s={0.72} variant={i === 2 ? variant : 'jendela-menyala'} rot={0} />
          <rect x="-6" y="-12" width="12" height="22" fill="#232a52" />
        </g>
      ))}
    </g>
  );
};

/* ---------- LILIN ---------- */
/* Baskom air diameter 0,58 m, riak hidup. Origin tengah bawah.
   ripple 0 tenang .. 1 riak kuat (api bereaksi). */
export const WaterBasin: React.FC<XY & {ripple?: number}> =
({x, y = GROUND, s = 1, frame = 0, ripple = 0.5}) => {
  const t = frame / 30;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="8" rx="104" ry="14" fill="rgba(0,0,0,0.5)" />
      <path d="M-78 -52 L78 -52 L58 0 L-58 0 Z" fill="#12162f" />
      <path d="M-70 -30 L70 -30" stroke="rgba(255,214,130,0.22)" strokeWidth="5" />
      <ellipse cx="0" cy="-52" rx="78" ry="16" fill="#05060f" />
      <ellipse cx="0" cy="-52" rx="72" ry="14" fill="#16283e" />
      {[0, 1, 2].map((i) => {
        const ph = (t * (0.5 + ripple * 0.9) + i / 3) % 1;
        return <ellipse key={i} cx="0" cy="-52" rx={12 + ph * 56} ry={2.5 + ph * 10}
          fill="none" stroke={`rgba(190,220,245,${(1 - ph) * (0.25 + ripple * 0.55)})`} strokeWidth="3.5" />;
      })}
      <ellipse cx={Math.sin(t * 1.8) * 10} cy="-54" rx="26" ry="5" fill="rgba(255,202,122,0.5)" />
      <path d="M-78 -52 L-58 0" stroke={RIM} strokeWidth="4" />
    </g>
  );
};

/* Lilin ritual tinggi 0,30 m. Origin tengah bawah. level 1 nyala penuh,
   mengecil mengikuti level, 0 padam + asap. */
export const RitualCandle: React.FC<XY & {level?: number}> =
({x, y = GROUND, s = 1, frame = 0, level = 1}) => {
  const t = frame / 30;
  const flick = level * (0.86 + 0.14 * Math.sin(t * 12) * Math.sin(t * 4.9));
  const sway = Math.sin(t * 2.4) * 5 * level;
  const bodyH = 34 + level * 46;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {level > 0 && <ellipse cx="0" cy={-bodyH - 26} rx={150 * flick + 26} ry={140 * flick + 24} fill="url(#glow)" />}
      <path d="M-40 0 L40 0 L30 -14 L-30 -14 Z" fill="#141836" />
      <path d={`M-17 -14 L-15 ${-14 - bodyH} C-6 ${-20 - bodyH} 8 ${-18 - bodyH} 15 ${-14 - bodyH} L17 -14 Z`} fill="#d8d2c2" opacity="0.94" />
      <path d={`M-15 ${-14 - bodyH} C-18 ${-40 - bodyH * 0.4} -12 -34 -14 -18`} stroke="rgba(255,214,130,0.5)" strokeWidth="4" fill="none" />
      <path d={`M0 ${-16 - bodyH} L0 ${-26 - bodyH}`} stroke="#241608" strokeWidth="5" strokeLinecap="round" />
      {level > 0 ? (<g transform={`rotate(${sway} 0 ${-26 - bodyH})`}>
        <path d={`M0 ${-26 - bodyH - 52 * flick} C${15 * flick} ${-44 - bodyH} ${13 * flick} ${-30 - bodyH} 0 ${-24 - bodyH} C${-13 * flick} ${-30 - bodyH} ${-15 * flick} ${-44 - bodyH} 0 ${-26 - bodyH - 52 * flick} Z`}
          fill="#ffca7a" opacity="0.97" />
        <ellipse cx="0" cy={-36 - bodyH} rx={6 * flick + 2} ry={12 * flick + 3} fill="#fff2cf" />
      </g>) : (
        <path d={`M0 ${-30 - bodyH} q${Math.sin(t * 2.2) * 12} -36 0 -70 q${Math.cos(t * 1.9) * 10} -30 2 -56`}
          stroke="rgba(225,232,245,0.55)" strokeWidth="6" fill="none" strokeLinecap="round" />
      )}
    </g>
  );
};

/* Babi siluet profil panjang 1,1 m tinggi 0,75 m. Origin tengah tanah,
   hadap +x (flip via s negatif di JSON tidak didukung: pakai rot 0 dan
   tempatkan; renderer prop flip membalik). walk 0..1 langkah kaki. */
export const PigSilhouette: React.FC<XY & {walk?: number; flip?: boolean}> =
({x, y = GROUND, s = 1, frame = 0, walk = 0, flip}) => {
  const t = frame / 30;
  const ph = t * 7;
  const leg = (lx: number, off: number, far?: boolean) => {
    const sw = walk * Math.sin(ph + off) * 20;
    const lift = walk * Math.max(0, Math.cos(ph + off)) * 12;
    return <path d={`M${lx} -86 L${lx + sw * 0.4} -44 L${lx + sw} ${-lift}`}
      stroke={far ? '#05070f' : INK} strokeWidth="24" strokeLinecap="round" fill="none" opacity={far ? 0.8 : 1} />;
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s})`}>
      <ellipse cx="0" cy="8" rx="168" ry="15" fill="rgba(0,0,0,0.5)" />
      {leg(-104, Math.PI, true)}{leg(96, 0, true)}
      <path d="M-148 -128 C-156 -182 -104 -216 -34 -220 C44 -224 116 -204 140 -164 C154 -138 142 -104 104 -92 C40 -74 -96 -78 -132 -98 C-142 -104 -146 -114 -148 -128 Z" fill={INK} />
      {/* kepala + moncong + telinga */}
      <path d="M118 -196 C152 -202 182 -182 188 -152 L196 -128 C196 -112 182 -104 164 -106 L128 -112 C108 -128 104 -176 118 -196 Z" fill={INK} />
      <ellipse cx="190" cy="-126" rx="17" ry="22" fill={INK} />
      <path d="M126 -200 L112 -238 L146 -222 Z" fill={INK} />
      <circle cx="152" cy="-168" r="5" fill="rgba(255,240,200,0.9)" />
      {/* ekor melingkar berayun */}
      <path d={`M-148 -168 q${-34 + Math.sin(t * 3.2) * 8} -8 -30 -38 q4 -22 24 -18`}
        stroke={INK} strokeWidth="10" fill="none" strokeLinecap="round" />
      {leg(-96, 0)}{leg(104, Math.PI)}
      <path d="M-120 -204 C-40 -226 70 -220 128 -188" stroke={RIM} strokeWidth="3.5" fill="none" opacity="0.7" />
    </g>
  );
};

/* Jejak lumpur: deret tapak kaki/tapak babi memudar. Origin tapak pertama,
   n jumlah, dir arah (+1 kanan). */
export const MudTracks: React.FC<XY & {n?: number; dir?: 1 | -1}> =
({x, y = GROUND, s = 1, n = 6, dir = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({length: n}, (_, i) => (
      <g key={i} transform={`translate(${dir * i * 74} ${(i % 2) * 22}) rotate(${dir * 8})`} opacity={0.85 - i * 0.1}>
        <ellipse cx="0" cy="0" rx="24" ry="10" fill="rgba(0,0,0,0.75)" />
        <ellipse cx={dir * 20} cy="-3" rx="10" ry="6" fill="rgba(0,0,0,0.7)" />
        <ellipse cx={dir * 20} cy="7" rx="10" ry="6" fill="rgba(0,0,0,0.7)" />
        <ellipse cx="0" cy="-3" rx="18" ry="4" fill="rgba(160,190,225,0.28)" />
      </g>
    ))}
  </g>
);

/* Obor: gagang 0,7 m api berdenyut. Origin titik genggam (tengah gagang
   bawah); pasangkan armNear grip / attach tangan-dekat. level 0..1. */
export const Torch: React.FC<XY & {level?: number; tilt?: number}> =
({x, y = 1240, s = 1, frame = 0, level = 1, tilt = 8}) => {
  const t = frame / 30;
  const flick = level * (0.85 + 0.15 * Math.sin(t * 13) * Math.sin(t * 5.1));
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt + Math.sin(t * 1.7) * 2}) scale(${s})`}>
      {level > 0 && <ellipse cx="0" cy="-196" rx={210 * flick + 30} ry={200 * flick + 28} fill="url(#glow)" />}
      <path d="M0 26 L0 -128" stroke="#141836" strokeWidth="17" strokeLinecap="round" />
      <path d="M-24 -128 L24 -128 L17 -168 L-17 -168 Z" fill="#0b0e22" />
      {level > 0 ? (<g>
        <path d={`M0 ${-168 - 96 * flick} C${30 * flick} ${-210} ${26 * flick} -178 0 -164 C${-26 * flick} -178 ${-30 * flick} -210 0 ${-168 - 96 * flick} Z`}
          fill="#ff9a5a" opacity="0.95" />
        <path d={`M0 ${-168 - 62 * flick} C${17 * flick} -196 ${14 * flick} -176 0 -166 C${-14 * flick} -176 ${-17 * flick} -196 0 ${-168 - 62 * flick} Z`}
          fill="#ffca7a" />
        <ellipse cx="0" cy="-186" rx={8 * flick + 2} ry={16 * flick + 3} fill="#fff2cf" />
      </g>) : (
        <path d={`M0 -172 q${Math.sin(t * 2.2) * 12} -38 0 -74`} stroke="rgba(225,232,245,0.5)"
          strokeWidth="7" fill="none" strokeLinecap="round" />
      )}
    </g>
  );
};

/* Bundel/kain hitam: spread 0 terbungkus bundel, 1 terbentang lebar.
   Origin tengah bawah. */
export const ClothBundle: React.FC<XY & {spread?: number}> =
({x, y = GROUND, s = 1, frame = 0, spread = 0}) => {
  const t = frame / 30;
  const wave = Math.sin(t * 1.9) * 7;
  const w = 74 + spread * 150, h = 96 + spread * 130;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="8" rx={w + 26} ry="14" fill="rgba(0,0,0,0.5)" />
      <path d={`M${-w} 0 C${-w - 8} ${-h * 0.55} ${-w * 0.5 + wave} ${-h} 0 ${-h - 8}
        C${w * 0.5 - wave} ${-h} ${w + 8} ${-h * 0.55} ${w} 0 Z`} fill={INK} />
      <path d={`M${-w * 0.62} ${-h * 0.72} C${-w * 0.3} ${-h * 0.92} ${w * 0.3} ${-h * 0.92} ${w * 0.62} ${-h * 0.7}`}
        stroke={RIM} strokeWidth="3.5" fill="none" opacity="0.65" />
      {spread < 0.4 && <path d={`M${-w * 0.7} -34 C0 -52 ${w * 0.7} -34 ${w * 0.82} -18`}
        stroke="rgba(255,214,130,0.35)" strokeWidth="6" fill="none" />}
    </g>
  );
};

/* ---------- KUBURAN / KAMBOJA ---------- */
/* Nisan tinggi 0,85 m. Origin tengah tanah. variant bulat/lancip/patah. */
export const Tombstone: React.FC<XY & {variant?: 'bulat' | 'lancip' | 'patah'; tilt?: number}> =
({x, y = GROUND, s = 1, variant = 'bulat', tilt = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`}>
    <ellipse cx="0" cy="6" rx="72" ry="11" fill="rgba(0,0,0,0.5)" />
    {variant === 'bulat' && <path d="M-42 0 L-42 -168 C-42 -214 -20 -232 0 -232 C20 -232 42 -214 42 -168 L42 0 Z" fill={NEAR} />}
    {variant === 'lancip' && <path d="M-40 0 L-40 -150 L0 -238 L40 -150 L40 0 Z" fill={NEAR} />}
    {variant === 'patah' && <path d="M-42 0 L-42 -176 L-8 -150 L16 -188 L42 -158 L42 0 Z" fill={NEAR} />}
    <path d="M-24 -196 C-8 -208 14 -208 26 -194" stroke="rgba(200,212,240,0.35)" strokeWidth="4" fill="none" />
    <path d="M-42 -60 L42 -60 M-42 -120 L42 -120" stroke="rgba(160,175,220,0.13)" strokeWidth="5" />
    <rect x="-56" y="-18" width="112" height="18" fill="#10142c" />
  </g>
);

/* Gundukan makam 1,9 m + tabur bunga. Origin tengah tanah.
   flowers 0..1 kepadatan bunga; ribbon pita merah aksen kecil. */
export const GraveMound: React.FC<XY & {flowers?: number; ribbon?: boolean}> =
({x, y = GROUND, s = 1, flowers = 0.6, ribbon}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx="0" cy="8" rx="282" ry="18" fill="rgba(0,0,0,0.5)" />
    <path d="M-256 0 C-220 -72 -120 -104 0 -104 C120 -104 220 -72 256 0 Z" fill="#0c0f24" />
    <path d="M-210 -44 C-120 -84 120 -84 210 -44" stroke="rgba(200,212,240,0.22)" strokeWidth="5" fill="none" />
    {Array.from({length: Math.round(flowers * 16)}, (_, i) => {
      const px = -190 + ((i * 53) % 380), py = -34 - ((i * 37) % 56);
      return <g key={i}><circle cx={px} cy={py} r="8" fill="#e8e2d2" opacity="0.9" />
        <circle cx={px} cy={py} r="3" fill={AMBER} /></g>;
    })}
    {ribbon && (<g>
      <path d="M-150 -66 q16 -20 32 0 q-16 12 -32 0 M-134 -66 q-4 30 -16 46 M-134 -66 q8 28 22 40"
        stroke="#c22e2e" strokeWidth="7" fill="none" strokeLinecap="round" />
    </g>)}
  </g>
);

/* Pohon kamboja ±3,4 m: batang bercabang tumpul, bunga pucat aksen cahaya,
   bunga jatuh. Origin tengah tanah. bloom 0..1 kepadatan bunga. */
export const FrangipaniTree: React.FC<XY & {bloom?: number}> =
({x, y = GROUND, s = 1, frame = 0, bloom = 0.8}) => {
  const t = frame / 30;
  const sway = Math.sin(t * 0.8 + x) * 1.4;
  const tips: [number, number][] = [[-190, -760], [-96, -856], [24, -902], [140, -842], [216, -728], [-252, -640], [268, -612]];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="10" rx="230" ry="18" fill="rgba(0,0,0,0.5)" />
      <g transform={`rotate(${sway} 0 -420)`}>
        <path d="M-30 0 C-24 -200 -16 -360 0 -470 L30 -470 C22 -330 28 -170 38 0 Z" fill="#0a0d1e" />
        {tips.map(([tx, ty], i) => (
          <path key={i} d={`M8 -452 C${tx * 0.45} ${-560 + ty * 0.12} ${tx * 0.82} ${ty + 90} ${tx} ${ty}`}
            stroke="#0a0d1e" strokeWidth={i % 2 ? 30 : 38} strokeLinecap="round" fill="none" />
        ))}
        {/* daun memanjang di ujung cabang */}
        {tips.map(([tx, ty], i) => (
          <g key={`l${i}`} fill={NEAR}>
            {[0, 1, 2, 3].map((j) => (
              <path key={j} transform={`rotate(${-52 + j * 34 + i * 7} ${tx} ${ty})`}
                d={`M${tx} ${ty} C${tx + 52} ${ty - 20} ${tx + 118} ${ty - 12} ${tx + 152} ${ty + 8} C${tx + 104} ${ty + 22} ${tx + 44} ${ty + 18} ${tx} ${ty} Z`} />
            ))}
          </g>
        ))}
        {/* bunga kamboja pucat: aksen cahaya, bukan daun berwarna */}
        {tips.flatMap(([tx, ty], i) =>
          Array.from({length: Math.round(bloom * 5)}, (_, j) => {
            const px = tx + ((j * 47 + i * 31) % 130) - 65;
            const py = ty + ((j * 29 + i * 17) % 76) - 38;
            return <g key={`${i}-${j}`}>
              <circle cx={px} cy={py} r="9" fill="#f2ead8" opacity="0.92" />
              <circle cx={px} cy={py} r="3.5" fill={AMBER} />
            </g>;
          }))}
      </g>
      {/* bunga jatuh melayang turun */}
      {Array.from({length: 6}, (_, i) => {
        const ph = (t * 0.07 + i / 6) % 1;
        const px = -190 + ((i * 83) % 380) + Math.sin(t * 1.4 + i * 2) * 22;
        const py = -760 + ph * 740;
        return <g key={i} opacity={0.35 + bloom * 0.6}>
          <circle cx={px} cy={py} r="9" fill="#f2ead8" />
          <circle cx={px} cy={py} r="3.5" fill={AMBER} />
        </g>;
      })}
      {Array.from({length: Math.round(bloom * 12)}, (_, i) => (
        <g key={`g${i}`}><circle cx={-200 + ((i * 61) % 400)} cy={6 + (i % 3) * 9} r="8" fill="#e8e2d2" opacity="0.85" />
          <circle cx={-200 + ((i * 61) % 400)} cy={6 + (i % 3) * 9} r="3" fill={AMBER} /></g>
      ))}
    </g>
  );
};

/* Pohon besar beringin ±6,5 m akar gantung berayun. Origin tengah tanah. */
export const BigTree: React.FC<XY> = ({x, y = GROUND, s = 1, frame = 0}) => {
  const t = frame / 30;
  const sway = Math.sin(t * 0.7 + x) * 1.2;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-64 0 C-46 -300 -30 -620 -6 -880 L44 -880 C30 -600 42 -300 66 0 Z" fill="#090c1c" />
      <path d="M-64 0 C-110 -8 -150 2 -176 16 L-40 16 Z M66 0 C112 -8 152 2 178 16 L42 16 Z" fill="#090c1c" />
      <g transform={`rotate(${sway} 16 -860)`}>
        <g fill={NEAR}>
          <ellipse cx="-240" cy="-1010" rx="300" ry="190" />
          <ellipse cx="260" cy="-1040" rx="320" ry="200" />
          <ellipse cx="10" cy="-1180" rx="330" ry="200" />
        </g>
        {[-300, -190, -80, 90, 210, 320].map((px, i) => (
          <path key={i} d={`M${px} -920 q${Math.sin(t * 1.1 + i * 1.7) * 16} 190 ${Math.sin(t * 0.9 + i) * 10} ${330 + (i % 3) * 70}`}
            stroke="#0a0d1e" strokeWidth="11" fill="none" strokeLinecap="round" />
        ))}
        <path d="M-420 -1080 C-220 -1210 220 -1210 430 -1070" stroke={RIM} strokeWidth="4" fill="none" opacity="0.45" />
      </g>
    </g>
  );
};

/* Keranjang bunga kamboja (keranjang anyaman + bunga pucat).
   Origin tengah bawah; gagang grip di y-150*s. full 0..1 isi bunga. */
export const FlowerBasket: React.FC<XY & {full?: number}> =
({x, y = GROUND, s = 1, full = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-64 -108 L64 -108 L50 0 L-50 0 Z" fill="#12162f" />
    {[-82, -56, -30].map((yy) => (
      <path key={yy} d={`M${-64 + (yy + 108) * 0.13} ${yy} L${64 - (yy + 108) * 0.13} ${yy}`}
        stroke="rgba(255,214,130,0.28)" strokeWidth="6" />
    ))}
    <ellipse cx="0" cy="-108" rx="64" ry="14" fill="#05060f" />
    {Array.from({length: Math.round(full * 11)}, (_, i) => {
      const px = -46 + ((i * 31) % 92), py = -116 - ((i * 23) % 30);
      return <g key={i}><circle cx={px} cy={py} r="11" fill="#f2ead8" opacity="0.95" />
        <circle cx={px} cy={py} r="4.5" fill={AMBER} /></g>;
    })}
    <path d="M-64 -108 L-50 0" stroke={RIM} strokeWidth="4" />
    <path d="M-56 -108 A62 62 0 0 1 56 -108" stroke="#232a52" strokeWidth="11" fill="none" strokeLinecap="round" />
    <path d="M-56 -112 A62 62 0 0 1 56 -112" stroke="rgba(255,214,130,0.45)" strokeWidth="3" fill="none" />
  </g>
);

/* Pagar makam bata/besi 0,9 m. Origin kiri tanah, w lebar px. */
export const CemeteryFence: React.FC<XY & {w?: number}> = ({x, y = GROUND, s = 1, w = 760}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({length: Math.floor(w / 92) + 1}, (_, i) => (
      <g key={i}>
        <rect x={i * 92 - 17} y={-0.9 * PPM} width="34" height={0.9 * PPM} fill="#10142c" />
        <path d={`M${i * 92 - 24} ${-0.9 * PPM} L${i * 92} ${-1.02 * PPM} L${i * 92 + 24} ${-0.9 * PPM} Z`} fill="#141836" />
      </g>
    ))}
    <rect x="-20" y={-0.72 * PPM} width={w + 40} height="17" fill="#0c0f24" />
    <rect x="-20" y={-0.3 * PPM} width={w + 40} height="17" fill="#0c0f24" />
    {Array.from({length: Math.floor(w / 46)}, (_, i) => (
      <path key={i} d={`M${i * 46 + 22} 0 L${i * 46 + 22} ${-0.78 * PPM} L${i * 46 + 30} ${-0.86 * PPM} L${i * 46 + 38} ${-0.78 * PPM} L${i * 46 + 38} 0 Z`} fill="#0c0f24" />
    ))}
  </g>
);

/* Kabut tanah rendah mengalir (lapisan di atas tanah). Origin tengah. */
export const GroundFog: React.FC<{x?: number; y?: number; s?: number; frame?: number; w?: number; density?: number}> =
({x = 540, y = GROUND - 30, s = 1, frame = 0, w = 1200, density = 1}) => {
  const t = frame / 30;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {Array.from({length: 7}, (_, i) => {
        const px = (((i * 230 + t * (18 + i * 6)) % (w + 360)) - (w + 360) / 2);
        return <ellipse key={i} cx={px} cy={(i % 3) * 26 - 18} rx={210 + i * 26} ry={26 + (i % 2) * 10}
          fill={`rgba(195,205,232,${0.13 * density})`} />;
      })}
    </g>
  );
};

/* Sosok ancaman/bayangan samar TANPA muka detail. Origin tengah tanah.
   opacity 0..1, hover px melayang, eyes mata merah aksen, longHair. */
export const ShadowFigure: React.FC<XY & {opacity?: number; hover?: number; eyes?: boolean; longHair?: boolean; flip?: boolean}> =
({x, y = GROUND, s = 1, frame = 0, opacity = 0.72, hover = 26, eyes, longHair = true, flip}) => {
  const t = frame / 30;
  const bob = Math.sin(t * 1.1 + x) * 7;
  const sway = Math.sin(t * 0.8 + x) * 2.2;
  return (
    <g transform={`translate(${x} ${y - hover + bob}) scale(${(flip ? -1 : 1) * s} ${s}) rotate(${sway})`} opacity={opacity}>
      <ellipse cx="0" cy={hover + 8} rx="96" ry="13" fill="rgba(0,0,0,0.45)" />
      <path d="M-58 0 C-66 -150 -58 -300 -34 -392 C-16 -436 34 -436 50 -392 C66 -300 62 -150 54 0 C24 -16 -28 -16 -58 0 Z" fill="#03040a" />
      <circle cx="8" cy="-430" r="40" fill="#03040a" />
      {longHair && (<g fill="#03040a">
        <path d="M-30 -458 C-52 -380 -50 -270 -36 -186 L-16 -190 C-26 -290 -24 -386 -12 -442 Z" />
        <path d="M44 -452 C60 -378 58 -282 48 -198 L30 -202 C38 -296 36 -386 28 -440 Z" />
      </g>)}
      <path d="M-44 -340 C-84 -280 -102 -200 -100 -124 L-78 -120 C-74 -196 -60 -266 -32 -318 Z" fill="#03040a" />
      <path d="M50 -340 C88 -282 104 -204 102 -128 L80 -124 C76 -198 62 -268 36 -318 Z" fill="#03040a" />
      <path d="M-34 -400 C-52 -300 -54 -160 -46 -30" stroke="rgba(200,212,240,0.35)" strokeWidth="4" fill="none" />
      {eyes && (<g fill="#e0483e">
        <ellipse cx="22" cy="-432" rx="5" ry="3.4" />
        <ellipse cx="40" cy="-432" rx="5" ry="3.4" />
      </g>)}
    </g>
  );
};

/* ---------- PARAMETERISASI TEMPAT (2026-12-19) ---------- */
/* Papan nama tempat: tiang 1,7 m + papan berayun berisi teks episode
   (identitas tempat: studio foto, makam keluarga, pendapa, warung...).
   Origin tengah tanah. text maks ±28 huruf (divalidasi schema).
   variant tiang (berdiri di tanah) / dinding (plakat tanpa tiang,
   origin tengah papan). */
export const PapanNama: React.FC<XY & {text: string; variant?: 'tiang' | 'dinding'; lit?: number}> =
({x, y = GROUND, s = 1, frame = 0, text, variant = 'tiang', lit = 1}) => {
  const sway = Math.sin(frame / 30 * 1.4 + x) * 2.2;
  const w = Math.max(230, text.length * 24 + 52), h = 66;
  const board = (
    <g transform={`rotate(${variant === 'tiang' ? sway : 0} 0 ${variant === 'tiang' ? -1.7 * PPM : 0})`}>
      {variant === 'tiang' && (<>
        <path d={`M${-w / 2 + 52} ${-1.7 * PPM} V${-1.7 * PPM + 44} M${w / 2 - 52} ${-1.7 * PPM} V${-1.7 * PPM + 44}`}
          stroke="#05070f" strokeWidth="7" />
      </>)}
      <rect x={-w / 2} y={variant === 'tiang' ? -1.7 * PPM + 44 : -h / 2} width={w} height={h} rx="9"
        fill="#0d1024" stroke="rgba(255,214,130,0.45)" strokeWidth="3.5" />
      <text x="0" y={(variant === 'tiang' ? -1.7 * PPM + 44 : -h / 2) + 45} textAnchor="middle"
        fontFamily="Arial" fontWeight="900" fontSize={text.length > 15 ? 26 : 32} letterSpacing="2"
        fill={lit > 0.05 ? '#ffd98a' : '#2a3050'}>{text}</text>
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {variant === 'tiang' && (<>
        <ellipse cx="0" cy="8" rx="90" ry="13" fill="rgba(0,0,0,0.5)" />
        <rect x="-13" y={-1.78 * PPM} width="26" height={1.78 * PPM} fill="#0c0f24" />
        <rect x={-w / 2 - 18} y={-1.78 * PPM} width={w + 36} height="20" rx="8" fill="#0c0f24" />
        <path d={`M-13 ${-1.78 * PPM} V0`} stroke={RIM} strokeWidth="3" opacity="0.5" />
      </>)}
      {board}
    </g>
  );
};

/* Rumpun bambu ±4,5 m: batang beruas melengkung + daun sempit berayun.
   Origin tengah tanah. Vegetasi khas tepi sungai/makam tua. */
export const BambuRumpun: React.FC<XY> = ({x, y = GROUND, s = 1, frame = 0}) => {
  const t = frame / 30;
  const stalks = [-120, -72, -26, 22, 70, 118];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="10" rx="190" ry="16" fill="rgba(0,0,0,0.5)" />
      {stalks.map((sx, i) => {
        const hgt = (3.6 + (i % 3) * 0.55) * PPM;
        const bend = sx * 0.55 + Math.sin(t * 0.9 + i * 1.6) * 13;
        return (<g key={i}>
          <path d={`M${sx} 0 C${sx + bend * 0.2} ${-hgt * 0.45} ${sx + bend * 0.7} ${-hgt * 0.8} ${sx + bend} ${-hgt}`}
            stroke="#0a0d1e" strokeWidth={i % 2 ? 19 : 24} fill="none" strokeLinecap="round" />
          {[0.24, 0.46, 0.68, 0.88].map((f, j) => (
            <path key={j} d={`M${sx + bend * f * f - 13} ${-hgt * f} H${sx + bend * f * f + 13}`}
              stroke="rgba(255,214,130,0.30)" strokeWidth="5" />))}
          {[0.62, 0.8, 0.97].map((f, j) => {
            const px = sx + bend * f * f, py = -hgt * f;
            const dir = (i + j) % 2 ? 1 : -1;
            return <path key={`d${j}`} fill={NEAR}
              d={`M${px} ${py} C${px + dir * 74} ${py - 34} ${px + dir * 138} ${py - 26} ${px + dir * 172} ${py + 12}
                  C${px + dir * 116} ${py + 20} ${px + dir * 52} ${py + 14} ${px} ${py} Z`} />;
          })}
        </g>);
      })}
    </g>
  );
};

/* Pohon aren/enau ±7 m: batang berijuk, pelepah melengkung, tandan buah.
   Origin tengah tanah. Vegetasi khas kebun gula aren. */
export const ArenTree: React.FC<XY> = ({x, y = GROUND, s = 1, frame = 0}) => {
  const t = frame / 30;
  const sway = Math.sin(t * 0.8 + x) * 1.5;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="10" rx="150" ry="16" fill="rgba(0,0,0,0.5)" />
      <path d="M-30 0 C-20 -420 -8 -820 8 -1120 L40 -1120 C30 -800 34 -400 44 0 Z" fill="#0a0d1e" />
      {Array.from({length: 9}, (_, i) => (
        <path key={i} d={`M${-24 + (i % 3) * 8} ${-140 - i * 108} q34 20 66 4`}
          stroke="rgba(160,175,220,0.16)" strokeWidth="7" fill="none" />))}
      <g transform={`rotate(${sway} 24 -1120)`}>
        {[-168, -128, -88, -44, 0, 44, 88, 128, 168].map((a, i) => (
          <path key={i} transform={`rotate(${a} 24 -1120)`} fill={NEAR}
            d="M24 -1120 C190 -1190 360 -1180 500 -1080 C360 -1044 180 -1052 24 -1088 Z" />))}
        {/* tandan buah aren menggantung */}
        <path d="M6 -1108 q-16 84 4 150" stroke="#0a0d1e" strokeWidth="12" fill="none" />
        {Array.from({length: 12}, (_, i) => (
          <circle key={i} cx={-6 + (i % 3) * 20} cy={-1036 + Math.floor(i / 3) * 30} r="14" fill="#141836" />))}
      </g>
    </g>
  );
};

/* Set gamelan pendapa: gong ageng berbingkai + bonang + kendang.
   Origin tengah tanah. Penanda ruang dalang/pendapa (Wayang). */
export const GamelanSet: React.FC<XY> = ({x, y = GROUND, s = 1, frame = 0}) => {
  const t = frame / 30;
  const gongSway = Math.sin(t * 0.9) * 1.6;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="8" rx="270" ry="16" fill="rgba(0,0,0,0.5)" />
      {/* bingkai gong */}
      <rect x="-238" y={-1.9 * PPM} width="30" height={1.9 * PPM} fill="#0c0f24" />
      <rect x="-58" y={-1.9 * PPM} width="30" height={1.9 * PPM} fill="#0c0f24" />
      <rect x="-252" y={-1.98 * PPM} width="238" height="30" rx="8" fill="#10142c" />
      <path d={`M-252 ${-1.98 * PPM} H-14`} stroke={RIM} strokeWidth="3.5" opacity="0.55" />
      <g transform={`rotate(${gongSway} -133 ${-1.9 * PPM})`}>
        <path d={`M-133 ${-1.9 * PPM} V${-1.62 * PPM}`} stroke="#232a52" strokeWidth="8" />
        <circle cx="-133" cy={-1.18 * PPM} r={0.44 * PPM} fill="#141836" />
        <circle cx="-133" cy={-1.18 * PPM} r={0.44 * PPM} fill="none" stroke="rgba(255,214,130,0.45)" strokeWidth="5" />
        <circle cx="-133" cy={-1.18 * PPM} r={0.3 * PPM} fill="none" stroke="rgba(160,175,220,0.25)" strokeWidth="5" />
        <circle cx="-133" cy={-1.18 * PPM} r="30" fill="#232a52" />
        <circle cx="-133" cy={-1.18 * PPM} r="13" fill={AMBER} opacity="0.75" />
      </g>
      {/* bonang: dua baris kenong di rancakan */}
      <path d="M16 -96 L252 -96 L236 -34 L32 -34 Z" fill="#10142c" />
      <rect x="28" y="-34" width="22" height="34" fill="#0c0f24" />
      <rect x="218" y="-34" width="22" height="34" fill="#0c0f24" />
      {[0, 1].map((r) => [0, 1, 2, 3, 4].map((c) => (
        <g key={`${r}-${c}`}>
          <ellipse cx={58 + c * 42 + r * 12} cy={-104 - r * 30} rx="24" ry="13" fill="#1a1e38" />
          <circle cx={58 + c * 42 + r * 12} cy={-112 - r * 30} r="8" fill={AMBER} opacity="0.55" />
        </g>)))}
      {/* kendang rebah */}
      <path d="M60 -8 C40 -52 84 -84 138 -78 C196 -72 226 -40 214 -8 Z" fill="#0d1126" />
      <ellipse cx="72" cy="-44" rx="15" ry="32" fill="#232a52" />
      <path d="M86 -72 L200 -64 M84 -20 L202 -26" stroke="rgba(255,214,130,0.28)" strokeWidth="5" />
    </g>
  );
};

/* Etalase foto studio: papan pajang foto cetak + lampu kecil.
   Origin tengah tanah. Identitas gang studio foto (Memotret). */
export const EtalaseFoto: React.FC<XY & {lit?: number}> =
({x, y = GROUND, s = 1, frame = 0, lit = 1}) => {
  const flick = lit * (0.92 + 0.08 * Math.sin(frame / 30 * 8));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="8" rx="190" ry="15" fill="rgba(0,0,0,0.5)" />
      {lit > 0 && <ellipse cx="0" cy={-1.35 * PPM} rx="300" ry="270" fill="url(#glow)" opacity={0.6 * flick} />}
      <rect x="-168" y={-2.15 * PPM} width="336" height={2.15 * PPM} fill="#10142c" />
      <rect x="-168" y={-2.15 * PPM} width="336" height={2.15 * PPM} fill="none"
        stroke="rgba(255,214,130,0.40)" strokeWidth="5" />
      <rect x="-186" y={-2.3 * PPM} width="372" height="34" rx="8" fill="#0c0f24" />
      {/* lampu etalase */}
      <circle cx="0" cy={-2.02 * PPM} r="15" fill={AMBER} opacity={0.4 + 0.6 * flick} />
      {/* deret foto pajang */}
      {[0, 1, 2].map((r) => [0, 1, 2].map((c) => (
        <PhotoPrint key={`${r}-${c}`} x={-104 + c * 104} y={-1.68 * PPM + r * 148} s={0.58}
          variant={(r * 3 + c) % 3 === 1 ? 'keluarga' : (r + c) % 2 ? 'jendela-kosong' : 'jendela-menyala'}
          rot={(r + c) % 2 ? 2 : -2} />)))}
      <path d={`M-168 ${-0.42 * PPM} H168`} stroke="rgba(160,175,220,0.18)" strokeWidth="6" />
      <rect x="-150" y={-0.36 * PPM} width="300" height={0.36 * PPM} fill="#0c0f24" />
    </g>
  );
};
