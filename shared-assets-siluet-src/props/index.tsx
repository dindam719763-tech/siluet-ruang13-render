import React from 'react';
import {INK, RIM, Pt} from '../rig/rig';
import {GROUND, PPM} from '../fx/index';
/* SHARED-ASSETS prop resmi skala meter gaya Mendongak (dari aset Ojek/Sumur).
   Episode wajib import dari sini; dilarang bikin prop baru di episode.
   Skala dunia 269 px/m, tanah y=1580. */

/* Lampu jalan 4,5 m: tiang + lengan + kepala amber berkedip. */
export const StreetLamp: React.FC<{x: number; frame: number; flicker?: number; s?: number}> =
({x, frame, flicker = 0, s = 1}) => {
  const t = frame / 30;
  const on = flicker > 0 ? (Math.sin(t * 22) > 0.2 ? 1 : 0.12) : 0.92 + 0.08 * Math.sin(t * 7);
  const h = 4.5 * PPM * s;
  return (
    <g transform={`translate(${x} ${GROUND}) scale(${s})`}>
      <ellipse cx="86" cy={-h + 26} rx={230 * on} ry={200 * on} fill="url(#glow)" />
      <path d={`M0 0 L0 ${-h} Q0 ${-h - 34} 44 ${-h - 36} L96 ${-h - 30}`} stroke="#0d1020" strokeWidth="17" fill="none" strokeLinecap="round" />
      <path d={`M0 0 L0 ${-h}`} stroke="rgba(255,214,130,0.35)" strokeWidth="3" />
      <rect x="-24" y="-16" width="48" height="18" rx="4" fill="#0d1020" />
      <path d={`M58 ${-h - 44} L122 ${-h - 44} L112 ${-h - 16} L68 ${-h - 16} Z`} fill="#0d1020" />
      <ellipse cx="90" cy={-h - 14} rx="24" ry="10" fill="#ffca7a" opacity={on} />
      <path d={`M66 ${-h - 6} L114 ${-h - 6} L176 ${-h + 330} L4 ${-h + 330} Z`} fill="rgba(255,196,100,0.07)" opacity={on} />
    </g>
  );
};

/* Varian arsitektur library (parameterisasi 2026-12-19): atap + bahan
   dinding dipilih dari JSON bgOptions.arsitektur, bukan komponen episode. */
export type RoofKind = 'joglo' | 'limasan' | 'genteng' | 'ijuk' | 'datar' | 'tile' | 'flat';
export type WallKind = 'papan' | 'anyaman' | 'bata' | 'batu';
/* Pola bahan dinding siluet di dalam kotak (x,y,w,h): papan vertikal,
   anyaman silang, bata berbaris, batu tak beraturan. Warna tetap siluet. */
export const WallPattern: React.FC<{x: number; y: number; w: number; h: number; kind: WallKind}> =
({x, y, w, h, kind}) => {
  const clipId = React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const stroke = 'rgba(160,175,220,0.13)';
  if (kind === 'papan') return (<g stroke={stroke} strokeWidth="6">
    {Array.from({length: Math.floor(w / 64)}, (_, i) => (
      <path key={i} d={`M${x + 32 + i * 64} ${y} V${y + h}`} />))}
    <path d={`M${x} ${y + h * 0.34} H${x + w} M${x} ${y + h * 0.7} H${x + w}`} strokeWidth="9" />
  </g>);
  if (kind === 'anyaman') return (<g><defs><clipPath id={clipId}><rect x={x} y={y} width={w} height={h} /></clipPath></defs><g clipPath={`url(#${clipId})`} stroke="rgba(160,175,220,0.07)" strokeWidth="5">
    {Array.from({length: Math.floor(w / 72) + Math.floor(h / 72)}, (_, i) => (
      <path key={`a${i}`} d={`M${x - h + i * 72} ${y + h} L${x - h + i * 72 + h} ${y}`} />))}
    {Array.from({length: Math.floor(w / 72) + Math.floor(h / 72)}, (_, i) => (
      <path key={`b${i}`} d={`M${x - h + i * 72} ${y} L${x - h + i * 72 + h} ${y + h}`} />))}
  </g></g>);
  if (kind === 'bata') return (<g stroke={stroke} strokeWidth="5">
    {Array.from({length: Math.floor(h / 56)}, (_, r) => (
      <path key={r} d={`M${x} ${y + 56 * (r + 1)} H${x + w}`} />))}
    {Array.from({length: Math.floor(h / 56) * Math.ceil(w / 128)}, (_, i) => {
      const r = Math.floor(i / Math.ceil(w / 128)), c = i % Math.ceil(w / 128);
      const px = x + c * 128 + (r % 2 ? 64 : 0);
      return px < x + w ? <path key={`v${i}`} d={`M${px} ${y + r * 56} V${y + (r + 1) * 56}`} /> : null;
    })}
  </g>);
  return (<g stroke={stroke} strokeWidth="6" fill="none">
    {Array.from({length: Math.floor(h / 92)}, (_, r) => (
      <path key={r} d={`M${x} ${y + 92 * (r + 1)} q${w * 0.25} ${r % 2 ? 14 : -12} ${w * 0.5} 0 q${w * 0.25} ${r % 2 ? -12 : 14} ${w * 0.5} 0`} />))}
    {Array.from({length: Math.floor(w / 150)}, (_, i) => (
      <path key={`s${i}`} d={`M${x + 70 + i * 150} ${y + (i % 3) * 92} v92`} />))}
  </g>);
};

/* Rumah/ruko siluet berlapis: pintu 2,05 m, jendela 1,2x0,95 m ambang 0,9 m.
   roof: joglo/limasan/genteng(=tile lama)/ijuk/datar(=flat lama);
   dinding: pola bahan; flip membalik sisi jendela menyala. */
export const House: React.FC<{x: number; w?: number; lit?: boolean; dark?: boolean; roof?: RoofKind; dinding?: WallKind; flip?: boolean; s?: number; doorOpen?: number}> =
({x, w = 430, lit, dark, roof = 'tile', dinding, flip, s = 1, doorOpen = 0}) => {
  const wallH = 3.1 * PPM;
  const rk = roof === 'tile' ? 'genteng' : roof === 'flat' ? 'datar' : roof;
  return (
    <g transform={`translate(${x} ${GROUND}) scale(${(flip ? -1 : 1) * s} ${s})`}>
      <rect x={-w / 2} y={-wallH} width={w} height={wallH} fill={dark ? '#070912' : '#11142a'} />
      {dinding && <WallPattern x={-w / 2} y={-wallH} w={w} h={wallH} kind={dinding} />}
      {rk === 'genteng' && (<g>
        <path d={`M${-w / 2 - 56} ${-wallH} L0 ${-wallH - 0.85 * PPM} L${w / 2 + 56} ${-wallH} L${w / 2 + 26} ${-wallH + 34} L${-w / 2 - 26} ${-wallH + 34} Z`} fill="#0a0d1e" />
        {[-0.36, -0.18, 0, 0.18, 0.36].map((f, i) => (
          <path key={i} d={`M${f * w} ${-wallH - 0.85 * PPM * (1 - Math.abs(f) * 1.6)} L${f * w * 1.24} ${-wallH + 26}`}
            stroke="rgba(160,175,220,0.18)" strokeWidth="6" />))}
      </g>)}
      {rk === 'joglo' && <path d={`M${-w / 2 - 60} ${-wallH} L${-w / 4} ${-wallH - 0.8 * PPM} L0 ${-wallH - 1.05 * PPM} L${w / 4} ${-wallH - 0.8 * PPM} L${w / 2 + 60} ${-wallH} Z`} fill="#0a0d1e" />}
      {rk === 'limasan' && (<g>
        <path d={`M${-w / 2 - 64} ${-wallH} L${-w * 0.22} ${-wallH - 0.72 * PPM} L${w * 0.22} ${-wallH - 0.72 * PPM} L${w / 2 + 64} ${-wallH} L${w / 2 + 30} ${-wallH + 36} L${-w / 2 - 30} ${-wallH + 36} Z`} fill="#0a0d1e" />
        <path d={`M${-w * 0.22} ${-wallH - 0.72 * PPM} H${w * 0.22}`} stroke={RIM} strokeWidth="4" opacity="0.6" />
        <path d={`M${-w * 0.22} ${-wallH - 0.72 * PPM} L${-w * 0.3} ${-wallH + 30} M${w * 0.22} ${-wallH - 0.72 * PPM} L${w * 0.3} ${-wallH + 30}`}
          stroke="rgba(160,175,220,0.20)" strokeWidth="6" />
      </g>)}
      {rk === 'ijuk' && (<g>
        <path d={`M${-w / 2 - 72} ${-wallH + 18} L0 ${-wallH - 1.18 * PPM} L${w / 2 + 72} ${-wallH + 18} L${w / 2 + 34} ${-wallH + 62} L${-w / 2 - 34} ${-wallH + 62} Z`} fill="#090c1c" />
        {Array.from({length: 13}, (_, i) => {
          const fx = -w / 2 - 40 + i * (w + 80) / 12;
          return <path key={i} d={`M${fx} ${-wallH + 52} l${(i % 3 - 1) * 7} ${38 + (i % 3) * 14}`}
            stroke="#090c1c" strokeWidth="10" strokeLinecap="round" />;
        })}
        <path d={`M${-w / 2 - 60} ${-wallH + 6} L0 ${-wallH - 1.14 * PPM} L${w / 2 + 60} ${-wallH + 6}`}
          stroke="rgba(255,214,130,0.30)" strokeWidth="4" fill="none" />
      </g>)}
      {rk === 'datar' && <rect x={-w / 2 - 22} y={-wallH - 44} width={w + 44} height="48" fill="#0a0d1e" />}
      <path d={`M${-w / 2} ${-wallH} L${w / 2} ${-wallH}`} stroke={RIM} strokeWidth="3" opacity="0.6" />
      {/* jendela */}
      {[-w / 4 - 40, w / 4 - 40].map((wx, i) => (
        <g key={i}>
          <rect x={wx} y={-(0.9 + 1.2) * PPM} width={0.95 * PPM} height={1.2 * PPM}
            fill={lit && i === 0 ? '#ffca7a' : '#05060f'} opacity={lit && i === 0 ? 0.95 : 1} />
          <path d={`M${wx + 0.475 * PPM} ${-(2.1) * PPM} L${wx + 0.475 * PPM} ${-0.9 * PPM} M${wx} ${-1.5 * PPM} L${wx + 0.95 * PPM} ${-1.5 * PPM}`}
            stroke="#0a0d1e" strokeWidth="9" />
          <rect x={wx - 8} y={-(2.1) * PPM - 8} width={0.95 * PPM + 16} height={1.2 * PPM + 16} fill="none" stroke="#1a1e38" strokeWidth="7" />
        </g>
      ))}
      {/* pintu 2,05 x 0,9 m */}
      <g>
        <rect x={-0.45 * PPM} y={-2.05 * PPM} width={0.9 * PPM} height={2.05 * PPM} fill="#03040a" />
        <path d={`M${-0.45 * PPM} 0 L${-0.45 * PPM + doorOpen * 0.72 * PPM} ${-doorOpen * 40} L${-0.45 * PPM + doorOpen * 0.72 * PPM} ${-2.05 * PPM - doorOpen * 40} L${-0.45 * PPM} ${-2.05 * PPM} Z`}
          fill="#151936" />
        <circle cx={0.32 * PPM - doorOpen * 0.6 * PPM} cy={-1.02 * PPM} r="8" fill="#ffca7a" opacity="0.8" />
      </g>
    </g>
  );
};

export const Tree: React.FC<{x: number; frame: number; s?: number; banana?: boolean}> = ({x, frame, s = 1, banana}) => {
  const t = frame / 30;
  const sway = Math.sin(t * 0.9 + x) * 1.6;
  return (
    <g transform={`translate(${x} ${GROUND}) scale(${s})`}>
      <path d="M-26 0 C-18 -260 -12 -520 6 -760 L34 -760 C26 -500 30 -240 40 0 Z" fill="#0a0d1e" />
      <g transform={`rotate(${sway} 16 -740)`}>
        {banana ? Array.from({length: 7}, (_, i) => {
          const a = -160 + i * 42;
          return <path key={i} transform={`rotate(${a} 16 -750)`}
            d="M16 -750 C150 -800 300 -790 410 -720 C300 -700 150 -706 16 -726 Z" fill="#0d1126" />;
        }) : (<g fill="#0d1126">
          <ellipse cx="-150" cy="-820" rx="240" ry="150" />
          <ellipse cx="170" cy="-850" rx="260" ry="165" />
          <ellipse cx="10" cy="-960" rx="250" ry="155" />
        </g>)}
      </g>
    </g>
  );
};

/* Pagar 1,1 m. variant: kayu (piket, default lama) / bambu (batang mendatar
   + tiang) / bata (tembok rendah berpola) / besi (jeruji tipis). */
export type FenceKind = 'kayu' | 'bambu' | 'bata' | 'besi';
export const Fence: React.FC<{x: number; w: number; s?: number; variant?: FenceKind}> =
({x, w, s = 1, variant = 'kayu'}) => (
  <g transform={`translate(${x} ${GROUND}) scale(${s})`}>
    {variant === 'kayu' && (<>
      {Array.from({length: Math.floor(w / 64)}, (_, i) => (
        <path key={i} d={`M${i * 64} 0 L${i * 64} ${-1.1 * PPM} L${i * 64 + 15} ${-1.22 * PPM} L${i * 64 + 30} ${-1.1 * PPM} L${i * 64 + 30} 0 Z`} fill="#0d1024" />
      ))}
      <rect x="-10" y={-0.82 * PPM} width={w} height="20" fill="#0d1024" />
      <rect x="-10" y={-0.34 * PPM} width={w} height="20" fill="#0d1024" />
    </>)}
    {variant === 'bambu' && (<g>
      {[0.18, 0.46, 0.74, 1.02].map((hm, i) => (
        <g key={i}>
          <rect x="-8" y={-hm * PPM - 13} width={w + 16} height="26" rx="13" fill="#0d1024" />
          {Array.from({length: Math.floor(w / 118)}, (_, j) => (
            <path key={j} d={`M${40 + j * 118 + (i % 2) * 52} ${-hm * PPM - 13} V${-hm * PPM + 13}`}
              stroke="rgba(255,214,130,0.28)" strokeWidth="6" />))}
        </g>))}
      {Array.from({length: Math.floor(w / 210) + 1}, (_, i) => (
        <rect key={`p${i}`} x={i * 210 - 13} y={-1.24 * PPM} width="26" height={1.24 * PPM} fill="#0a0d1e" />))}
    </g>)}
    {variant === 'bata' && (<g>
      <rect x="-6" y={-0.92 * PPM} width={w + 12} height={0.92 * PPM} fill="#0d1024" />
      <WallPattern x={0} y={-0.92 * PPM} w={w} h={0.92 * PPM} kind="bata" />
      <rect x="-14" y={-1.0 * PPM} width={w + 28} height="24" fill="#11142a" />
      {Array.from({length: Math.floor(w / 260) + 1}, (_, i) => (
        <g key={i}><rect x={i * 260 - 24} y={-1.18 * PPM} width="48" height={1.18 * PPM} fill="#10142c" />
          <path d={`M${i * 260 - 32} ${-1.18 * PPM} L${i * 260} ${-1.32 * PPM} L${i * 260 + 32} ${-1.18 * PPM} Z`} fill="#141836" /></g>))}
    </g>)}
    {variant === 'besi' && (<g>
      {Array.from({length: Math.floor(w / 52)}, (_, i) => (
        <path key={i} d={`M${i * 52 + 8} 0 L${i * 52 + 8} ${-1.08 * PPM} L${i * 52 + 17} ${-1.2 * PPM} L${i * 52 + 26} ${-1.08 * PPM} L${i * 52 + 26} 0 Z`} fill="#0c0f24" />))}
      <rect x="-8" y={-0.86 * PPM} width={w + 16} height="15" fill="#0c0f24" />
      <rect x="-8" y={-0.3 * PPM} width={w + 16} height="15" fill="#0c0f24" />
    </g>)}
  </g>
);

/* MOTOR MATIC solid: wheelbase 1,25 m, roda r 0,31 m, jok 0,78 m.
   Origin = titik tengah tanah di antara roda. Menghadap +x. */
export const Motor: React.FC<{x: number; groundY?: number; frame: number; moving?: number; s?: number; lampOn?: boolean}> =
({x, groundY = GROUND, frame, moving = 0, s = 1, lampOn = true}) => {
  const t = frame / 30;
  const spin = moving * frame * 14;
  const vib = moving > 0 ? Math.sin(t * 26) * 1.4 : Math.sin(t * 18) * 0.7;
  const wheel = (cx: number) => (
    <g>
      <circle cx={cx} cy={-83} r="83" fill="#05060d" />
      <circle cx={cx} cy={-83} r="83" fill="none" stroke="#232847" strokeWidth="10" />
      <circle cx={cx} cy={-83} r="52" fill="none" stroke="#2c3260" strokeWidth="7" />
      <g transform={`rotate(${spin} ${cx} -83)`} stroke="#3a4176" strokeWidth="9" strokeLinecap="round">
        {[0, 60, 120].map((a) => (
          <path key={a} transform={`rotate(${a} ${cx} -83)`} d={`M${cx - 48} -83 L${cx + 48} -83`} />
        ))}
      </g>
      <circle cx={cx} cy={-83} r="15" fill="#39406e" />
    </g>
  );
  return (
    <g transform={`translate(${x} ${groundY + vib}) scale(${s})`}>
      <ellipse cx="0" cy="8" rx="300" ry="20" fill="rgba(0,0,0,0.5)" />
      {wheel(-168)}
      {wheel(168)}
      {/* bodi belakang + jok panjang */}
      <path d="M-268 -168 C-250 -238 -190 -262 -120 -258 L40 -246 C96 -242 118 -214 104 -178
        C92 -146 40 -132 -30 -134 L-170 -140 C-232 -144 -262 -150 -268 -168 Z" fill="#0b0e22" />
      <path d="M-252 -252 C-170 -272 -40 -268 62 -252 C84 -248 86 -228 62 -222 L-220 -226 C-252 -228 -264 -244 -252 -252 Z" fill="#000000" />
      <path d="M-240 -258 C-150 -274 -30 -270 56 -256" stroke={RIM} strokeWidth="4" fill="none" />
      {/* dek kaki + perisai kaki depan melengkung ke setang */}
      <path d="M-40 -140 L118 -140 C150 -140 168 -158 176 -196 C186 -244 196 -330 214 -402
        C222 -434 252 -448 276 -430 C292 -418 288 -392 268 -380 C244 -366 232 -330 224 -282
        C214 -220 204 -160 176 -128 C150 -98 104 -92 40 -94 L-60 -98 C-92 -100 -96 -136 -40 -140 Z" fill="#0b0e22" />
      <path d="M196 -396 C186 -320 176 -240 160 -176" stroke={RIM} strokeWidth="4" fill="none" opacity="0.8" />
      {/* spatbor depan + garpu */}
      <path d="M196 -250 L150 -96" stroke="#141836" strokeWidth="20" strokeLinecap="round" />
      <path d="M84 -138 A92 92 0 0 1 252 -138 L236 -118 A74 74 0 0 0 100 -118 Z" fill="#0b0e22" />
      <path d="M-258 -150 A92 92 0 0 1 -84 -152 L-96 -128 A74 74 0 0 0 -242 -128 Z" fill="#0b0e22" />
      {/* knalpot */}
      <path d="M-30 -96 L-196 -84 C-228 -82 -232 -52 -202 -46 L-40 -58 C-14 -60 -8 -94 -30 -96 Z" fill="#171b3a" />
      <ellipse cx="-206" cy="-64" rx="12" ry="15" fill="#05060d" />
      {/* setang + grip + spion + lampu depan */}
      <path d="M222 -410 L196 -462" stroke="#141836" strokeWidth="17" strokeLinecap="round" />
      <path d="M150 -470 L238 -478" stroke="#000" strokeWidth="19" strokeLinecap="round" />
      <path d="M196 -466 L168 -528" stroke="#141836" strokeWidth="9" strokeLinecap="round" />
      <ellipse cx="160" cy="-540" rx="34" ry="23" fill="#0b0e22" transform="rotate(-14 160 -540)" />
      <ellipse cx="160" cy="-540" rx="26" ry="16" fill="#8fa3c8" opacity="0.55" transform="rotate(-14 160 -540)" />
      <path d="M238 -452 C268 -446 282 -424 276 -398 C270 -374 244 -362 226 -374 C208 -386 208 -440 238 -452 Z" fill="#0b0e22" />
      <ellipse cx="258" cy="-408" rx="17" ry="24" fill="#ffd98a" opacity={lampOn ? 1 : 0.25} />
      {lampOn && <path d="M272 -424 L560 -330 L560 -210 L272 -388 Z" fill="rgba(255,205,110,0.10)" />}
      {/* lampu belakang merah */}
      <path d="M-272 -196 L-248 -200 L-246 -172 L-268 -168 Z" fill="#c22e2e" opacity="0.9" />
      {/* pijakan penumpang belakang */}
      <rect x="-196" y="-128" width="58" height="13" rx="6" fill="#232847" />
      {/* behel belakang */}
      <path d="M-262 -238 C-292 -232 -296 -204 -272 -192" stroke="#232847" strokeWidth="13" fill="none" strokeLinecap="round" />
    </g>
  );
};
/* titik kunci motor (lokal, s=1): grip setang, jok pengemudi/penumpang, dek, peg */
export const MOTOR_PTS = {
  grip: {x: 196, y: -472} as Pt,
  seatDriver: {x: -6, y: -252} as Pt,
  seatPassenger: {x: -168, y: -256} as Pt,
  floorboard: {x: 66, y: -128} as Pt,
  peg: {x: -168, y: -122} as Pt,
  grab: {x: -282, y: -214} as Pt,
};

export const Helmet: React.FC<{x: number; y: number; s?: number; swing?: number}> = ({x, y, s = 1, swing = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${swing}) scale(${s})`}>
    <path d="M-62 26 C-68 -34 -34 -72 6 -72 C48 -72 74 -36 70 20 L62 34 L-52 34 Z" fill="#0b0e22" />
    <path d="M-56 -6 C-20 -26 34 -26 66 -4 L64 14 C30 -4 -22 -4 -54 12 Z" fill="#8fa3c8" opacity="0.5" />
    <path d="M-52 34 L62 34" stroke={RIM} strokeWidth="4" />
    <path d="M-30 -66 C0 -78 36 -72 56 -48" stroke={RIM} strokeWidth="4" fill="none" />
  </g>
);

export const Phone: React.FC<{x: number; y: number; s?: number; glow?: number; label?: string; sub?: string}> =
({x, y, s = 1, glow = 1, label, sub}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx="0" cy="0" rx="150" ry="190" fill="url(#glow)" opacity={0.7 * glow} />
    <rect x="-46" y="-92" width="92" height="184" rx="16" fill="#05060d" />
    <rect x="-38" y="-80" width="76" height="160" rx="9" fill="#cfe0f4" opacity={0.92 * glow} />
    <rect x="-38" y="-80" width="76" height="34" fill="#2e7d4f" opacity={0.95 * glow} />
    <circle cx="0" cy="-63" r="11" fill="#fff" opacity={glow} />
    {label && <text x="0" y="-16" textAnchor="middle" fontFamily="Arial" fontWeight="800" fontSize="15" fill="#16213a">{label}</text>}
    {sub && <text x="0" y="14" textAnchor="middle" fontFamily="Arial" fontWeight="700" fontSize="13" fill="#5a2e2e">{sub}</text>}
    {[34, 56].map((yy) => <rect key={yy} x="-28" y={yy} width="56" height="9" rx="4" fill="#9db4d4" opacity={glow} />)}
  </g>
);

/* Ember/timba SOLID anyaman-logam berpola (bukan wireframe): 0,38 m. */
export const Bucket: React.FC<{x: number; y: number; s?: number; full?: number; tilt?: number}> =
({x, y, s = 1, full = 0, tilt = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`}>
    <path d="M-52 -96 A58 58 0 0 1 52 -96" stroke="#1c2148" strokeWidth="11" fill="none" strokeLinecap="round" />
    <path d="M-58 -96 L58 -96 L46 8 L-46 8 Z" fill="#12162f" />
    {[-72, -44, -16].map((yy) => (
      <path key={yy} d={`M${-58 + (yy + 96) * 0.11} ${yy} L${58 - (yy + 96) * 0.11} ${yy}`}
        stroke="rgba(255,214,130,0.26)" strokeWidth="5" />
    ))}
    {[-36, -12, 12, 36].map((xx) => (
      <path key={xx} d={`M${xx} -96 L${xx * 0.8} 8`} stroke="rgba(160,175,220,0.20)" strokeWidth="5" />
    ))}
    <ellipse cx="0" cy="-96" rx="58" ry="13" fill="#05060f" />
    {full > 0 && <ellipse cx="0" cy="-96" rx={54 * full} ry={11 * full} fill="#7fa8c9" opacity="0.85" />}
    <path d="M-58 -96 L-46 8" stroke={RIM} strokeWidth="4" />
  </g>
);

/* Sumur tua: bibir 0,9 m, diameter 1,1 m, tiang 2,2 m, atap 2,35 m.
   Origin tengah tanah. timbaY = posisi timba dari bibir (px, + turun). */
export const Well: React.FC<{x: number; frame: number; timbaY?: number; ropeSlack?: number; s?: number; faceInWater?: number}> =
({x, frame, timbaY = -260, ropeSlack = 0, s = 1, faceInWater = 0}) => {
  const t = frame / 30;
  const rimY = -0.9 * PPM, postTop = -2.2 * PPM;
  const sway = Math.sin(t * 1.4) * 4;
  const timbaX = sway;
  const crankY = postTop + 46;
  return (
    <g transform={`translate(${x} ${GROUND}) scale(${s})`}>
      <ellipse cx="0" cy="10" rx="270" ry="24" fill="rgba(0,0,0,0.5)" />
      {/* tiang + atap ijuk berumbai */}
      <rect x="-196" y={postTop} width="34" height={-postTop} fill="#0c0f24" />
      <rect x="162" y={postTop} width="34" height={-postTop} fill="#0c0f24" />
      <path d={`M-262 ${postTop - 6} L0 ${postTop - 0.82 * PPM} L262 ${postTop - 6} L228 ${postTop + 40} L-228 ${postTop + 40} Z`} fill="#090c1c" />
      {Array.from({length: 17}, (_, i) => {
        const fx = -228 + i * 28.5;
        return <path key={i} d={`M${fx} ${postTop + 38} l${Math.sin(t * 2 + i) * 4} ${34 + (i % 3) * 12}`}
          stroke="#090c1c" strokeWidth="9" strokeLinecap="round" />;
      })}
      <path d={`M-254 ${postTop - 12} L0 ${postTop - 0.8 * PPM} L254 ${postTop - 12}`} stroke={RIM} strokeWidth="3.5" fill="none" opacity="0.7" />
      {/* penggulung kayu + engkol */}
      <rect x="-196" y={crankY - 26} width="392" height="52" rx="24" fill="#141836" />
      {[-140, -80, -20, 40, 100].map((xx) => (
        <path key={xx} d={`M${xx} ${crankY - 24} L${xx} ${crankY + 24}`} stroke="rgba(255,214,130,0.25)" strokeWidth="6" />
      ))}
      <path d={`M196 ${crankY} L252 ${crankY + 44} L252 ${crankY + 96}`} stroke="#1c2148" strokeWidth="15" fill="none" strokeLinecap="round" />
      {/* tali ke timba (kendur = melengkung) */}
      <path d={`M0 ${crankY + 24} Q${ropeSlack * 90 + timbaX / 2} ${(crankY + rimY + timbaY) / 2} ${timbaX} ${Math.min(rimY + timbaY - 150, rimY - 6)}`}
        stroke="#c9b189" strokeWidth="7" fill="none" />
      {/* badan sumur batu solid berpola */}
      <path d={`M-148 ${rimY} L148 ${rimY} L132 0 L-132 0 Z`} fill="#10142c" />
      {[0.22, 0.45, 0.68].map((f, i) => (
        <path key={i} d={`M${-148 + f * 16} ${rimY * (1 - f)} L${148 - f * 16} ${rimY * (1 - f)}`}
          stroke="rgba(160,175,220,0.13)" strokeWidth="5" />
      ))}
      {[-96, -34, 34, 96].map((xx, i) => (
        <path key={i} d={`M${xx} ${rimY + 8} L${xx * 0.9} -6`} stroke="rgba(160,175,220,0.09)" strokeWidth="5" />
      ))}
      <ellipse cx="0" cy={rimY} rx="148" ry="30" fill="#05060f" />
      <ellipse cx="0" cy={rimY} rx="148" ry="30" fill="none" stroke="#232a52" strokeWidth="10" />
      {/* air + wajah samar */}
      <ellipse cx="0" cy={rimY + 4} rx="126" ry="23" fill="#16283e" />
      {faceInWater > 0 && (
        <g opacity={faceInWater}>
          <ellipse cx="0" cy={rimY + 2} rx="46" ry="15" fill="#aeb8c4" opacity="0.45" />
          <ellipse cx="-20" cy={rimY} rx="7" ry="4" fill="#05060d" />
          <ellipse cx="20" cy={rimY} rx="7" ry="4" fill="#05060d" />
        </g>
      )}
      {/* timba solid di atas bibir / di dalam */}
      {timbaY < 30 && <Bucket x={timbaX} y={rimY + timbaY} s={1.12} full={timbaY < -120 ? 0.4 : 1} tilt={sway * 0.7} />}
      {/* lumut + genangan */}
      <ellipse cx="-170" cy="4" rx="86" ry="13" fill="rgba(127,168,201,0.28)" />
      <path d="M-140 -60 q30 14 62 4 M70 -130 q34 10 66 0" stroke="rgba(90,140,90,0.35)" strokeWidth="10" fill="none" strokeLinecap="round" />
    </g>
  );
};

export const Lantern: React.FC<{x: number; y: number; frame: number; s?: number}> = ({x, y, frame, s = 1}) => {
  const t = frame / 30;
  const sway = Math.sin(t * 1.9) * 5;
  const flick = 0.88 + 0.12 * Math.sin(t * 11);
  return (
    <g transform={`translate(${x} ${y}) rotate(${sway}) scale(${s})`}>
      <ellipse cx="0" cy="52" rx={150 * flick} ry={150 * flick} fill="url(#glow)" />
      <path d="M0 0 L0 22" stroke="#1c2148" strokeWidth="7" />
      <path d="M-30 22 L30 22 L22 34 L-22 34 Z" fill="#0b0e22" />
      <path d="M-24 34 L24 34 L28 92 L-28 92 Z" fill="#ffca7a" opacity={0.92 * flick} />
      <ellipse cx="0" cy="66" rx="10" ry="17" fill="#fff2cf" opacity={flick} />
      <path d="M-24 34 L-28 92 M24 34 L28 92 M0 34 L0 92" stroke="#0b0e22" strokeWidth="6" />
      <rect x="-30" y="92" width="60" height="12" rx="4" fill="#0b0e22" />
    </g>
  );
};

/* Warung berparameter: signText = papan nama episode (default lama
   "WARUNG KOPI"), roof/dinding varian arsitektur, flip membalik bangunan
   (teks papan nama tetap terbaca, tidak ikut terbalik). */
export const Warung: React.FC<{x: number; frame: number; s?: number; lit?: number;
  signText?: string; roof?: RoofKind; dinding?: WallKind; flip?: boolean}> =
({x, frame, s = 1, lit = 1, signText = 'WARUNG KOPI', roof, dinding, flip}) => {
  const t = frame / 30;
  const flick = lit * (0.92 + Math.sin(t * 7.3) * 0.04 + Math.sin(t * 17.1) * 0.03);
  const sway = Math.sin(t * 1.4) * 3;
  const amber = lit > 0.05 ? '#ffca7a' : '#10142c';
  const signW = Math.max(256, signText.length * 25 + 44);
  return (
    <g transform={`translate(${x} ${GROUND}) scale(${(flip ? -1 : 1) * s} ${s})`}>
      <ellipse cx="0" cy={-1.5 * PPM} rx="400" ry="300" fill="url(#glow)" opacity={0.55 * lit} />
      {/* dinding samping (kedalaman) + dinding utama papan berlapis */}
      <path d={`M300 ${-2.55 * PPM} L392 ${-2.3 * PPM} L392 0 L300 0 Z`} fill="#0b0e20" />
      <rect x="-320" y={-2.55 * PPM} width="620" height={2.55 * PPM} fill="#14102a" />
      {dinding ? <WallPattern x={-320} y={-2.55 * PPM} w={620} h={2.55 * PPM} kind={dinding} />
        : Array.from({length: 10}, (_, i) => (
          <path key={i} d={`M${-320 + i * 68} ${-2.55 * PPM} V0`} stroke="rgba(160,175,220,0.08)" strokeWidth="5" />
        ))}
      <rect x="-320" y={-0.5 * PPM} width="620" height="14" fill="rgba(255,214,130,0.14)" />
      {/* atap berlapis + lisplang; varian limasan/ijuk/joglo/datar */}
      {(roof === 'limasan') ? (<g>
        <path d={`M-392 ${-2.55 * PPM} L-150 ${-3.18 * PPM} L140 ${-3.18 * PPM} L372 ${-2.55 * PPM} L322 ${-2.42 * PPM} L-342 ${-2.42 * PPM} Z`} fill="#080b18" />
        <path d={`M-150 ${-3.18 * PPM} H140`} stroke="rgba(255,214,130,0.4)" strokeWidth="5" />
      </g>) : (roof === 'ijuk') ? (<g>
        <path d={`M-404 ${-2.42 * PPM} L-10 ${-3.62 * PPM} L384 ${-2.42 * PPM} L330 ${-2.3 * PPM} L-350 ${-2.3 * PPM} Z`} fill="#070a16" />
        {Array.from({length: 13}, (_, i) => (
          <path key={i} d={`M${-360 + i * 60} ${-2.38 * PPM} l${(i % 3 - 1) * 7} ${40 + (i % 3) * 13}`}
            stroke="#070a16" strokeWidth="11" strokeLinecap="round" />))}
        <path d={`M-392 ${-2.5 * PPM} L-10 ${-3.58 * PPM} L372 ${-2.5 * PPM}`}
          stroke="rgba(255,214,130,0.32)" strokeWidth="4" fill="none" />
      </g>) : (roof === 'joglo') ? (<g>
        <path d={`M-392 ${-2.55 * PPM} L-170 ${-3.05 * PPM} L-10 ${-3.42 * PPM} L150 ${-3.05 * PPM} L372 ${-2.55 * PPM} L322 ${-2.42 * PPM} L-342 ${-2.42 * PPM} Z`} fill="#080b18" />
        <path d={`M-392 ${-2.55 * PPM} L-170 ${-3.05 * PPM} L-10 ${-3.42 * PPM} L150 ${-3.05 * PPM} L372 ${-2.55 * PPM}`}
          stroke="rgba(255,214,130,0.4)" strokeWidth="5" fill="none" />
      </g>) : (roof === 'datar' || roof === 'flat') ? (
        <rect x="-372" y={-2.72 * PPM} width="724" height="52" fill="#080b18" />
      ) : (<>
        <path d={`M-392 ${-2.55 * PPM} L-10 ${-3.25 * PPM} L372 ${-2.55 * PPM} L322 ${-2.42 * PPM} L-342 ${-2.42 * PPM} Z`} fill="#080b18" />
        {[-300, -190, -80, 30, 140, 250].map((xx, i) => (
          <path key={i} d={`M${xx} ${-2.52 * PPM} L${xx + 62} ${-2.94 * PPM}`} stroke="rgba(160,175,220,0.16)" strokeWidth="6" />
        ))}
        <path d={`M-392 ${-2.55 * PPM} L-10 ${-3.25 * PPM} L372 ${-2.55 * PPM}`}
          stroke="rgba(255,214,130,0.4)" strokeWidth="5" fill="none" />
      </>)}
      {/* tiang depan */}
      {[-300, 282].map((xx, i) => (
        <rect key={i} x={xx} y={-2.42 * PPM} width="30" height={2.42 * PPM} fill="#05070f" />
      ))}
      {/* papan nama gantung berayun (hidup) */}
      <g transform={`rotate(${sway} 0 ${-2.42 * PPM})`}>
        <path d={`M${-signW / 2 + 58} ${-2.42 * PPM} V${-2.28 * PPM} M${signW / 2 - 58} ${-2.42 * PPM} V${-2.28 * PPM}`} stroke="#05070f" strokeWidth="7" />
        <rect x={-signW / 2} y={-2.28 * PPM} width={signW} height="62" rx="8" fill="#0d1024" stroke="rgba(255,214,130,0.35)" strokeWidth="3" />
        <g transform={flip ? 'scale(-1 1)' : undefined}>
          <text x="0" y={-2.28 * PPM + 42} textAnchor="middle" fontFamily="Arial" fontWeight="900"
            fontSize={signText.length > 14 ? 27 : 34} letterSpacing="3"
            fill={lit > 0.05 ? '#ffd98a' : '#2a3050'}>{signText}</text>
        </g>
      </g>
      {/* jendela cahaya amber proporsional 0,95x1,05 m + kusen + tirai */}
      <g opacity={flick}>
        <rect x="-272" y={-2.02 * PPM} width={0.95 * PPM} height={1.05 * PPM} fill={amber} />
        <path d={`M-272 ${-2.02 * PPM} h${0.95 * PPM} l-52 120 h-${0.95 * PPM - 104} Z`} fill="rgba(60,32,8,0.55)" />
      </g>
      <rect x="-272" y={-2.02 * PPM} width={0.95 * PPM} height={1.05 * PPM} fill="none" stroke="#05070f" strokeWidth="16" />
      <path d={`M${-272 + 0.475 * PPM} ${-2.02 * PPM} V${-0.97 * PPM} M-272 ${-1.5 * PPM} h${0.95 * PPM}`}
        stroke="#05070f" strokeWidth="11" />
      {/* pintu 0,85x2,0 m gelap, celah cahaya di bawah */}
      <rect x="150" y={-2.0 * PPM} width={0.85 * PPM} height={2.0 * PPM} fill="#0a0d1e" stroke="#05070f" strokeWidth="12" />
      <path d={`M150 ${-1.35 * PPM} h${0.85 * PPM}`} stroke="rgba(160,175,220,0.14)" strokeWidth="7" />
      <circle cx="182" cy={-1.02 * PPM} r="9" fill="rgba(255,214,130,0.7)" />
      {lit > 0.05 && <rect x="156" y="-16" width={0.85 * PPM - 12} height="10" fill="#ffca7a" opacity={0.75 * flick} />}
      {/* lampu gantung berayun + flicker (hidup) */}
      <g transform={`rotate(${Math.sin(t * 1.9) * 5} 40 ${-2.42 * PPM})`}>
        <path d={`M40 ${-2.42 * PPM} V${-2.12 * PPM}`} stroke="#05070f" strokeWidth="6" />
        <path d={`M8 ${-2.12 * PPM} h64 l-12 34 h-40 Z`} fill="#05070f" />
        <circle cx="40" cy={-2.12 * PPM + 42} r="17" fill="#ffd98a" opacity={flick} />
        <ellipse cx="40" cy={-2.12 * PPM + 60} rx="86" ry="70" fill="url(#glow)" opacity={0.8 * flick} />
      </g>
      {/* etalase kaca kecil di meja 0,9 m: toples, bukan rak raksasa */}
      <rect x="-300" y={-0.92 * PPM} width="470" height="26" fill="#0b0e22" />
      <rect x="-282" y={-0.92 * PPM + 26} width="434" height={0.92 * PPM - 26} fill="#0e1128" />
      {[-240, -120, 0].map((xx, i) => (
        <path key={i} d={`M${xx} ${-0.92 * PPM + 26} V0`} stroke="rgba(160,175,220,0.10)" strokeWidth="6" />
      ))}
      <g opacity={0.9}>
        <rect x="-258" y={-1.42 * PPM} width={1.15 * PPM} height={0.5 * PPM} fill={amber} opacity={0.5 * flick + 0.12} />
        {[-218, -148, -78, -8].map((xx, i) => (
          <path key={i} d={`M${xx} ${-0.94 * PPM} v-52 q0 -14 16 -14 h22 q16 0 16 14 v52 Z`} fill="#1c1206" opacity="0.9" />
        ))}
        <rect x="-258" y={-1.42 * PPM} width={1.15 * PPM} height={0.5 * PPM} fill="none" stroke="#05070f" strokeWidth="10" />
      </g>
      {/* ketel + uap hidup, bangku, karung/peti samping */}
      <path d={`M96 ${-0.92 * PPM} q-6 -54 32 -62 q42 4 38 62 Z`} fill="#000" />
      <path d={`M130 ${-0.92 * PPM - 70} q${Math.sin(t * 2.4) * 12} -42 0 -80`}
        stroke="rgba(230,235,245,0.55)" strokeWidth="9" fill="none" strokeLinecap="round" />
      {[-220, -70, 60].map((xx, i) => (
        <g key={i}>
          <rect x={xx} y={-0.46 * PPM} width="104" height="18" rx="6" fill="#05070f" />
          <path d={`M${xx + 14} ${-0.46 * PPM + 18} V0 M${xx + 90} ${-0.46 * PPM + 18} V0`} stroke="#05070f" strokeWidth="13" />
        </g>
      ))}
      <path d="M312 0 q-8 -86 44 -96 q54 8 48 96 Z" fill="#0d1024" />
      <rect x="-386" y="-86" width="86" height="86" fill="#0d1024" />
      <path d="M-386 -86 L-300 0 M-300 -86 L-386 0" stroke="rgba(160,175,220,0.14)" strokeWidth="6" />
    </g>
  );
};

export const Gate: React.FC<{x: number; open?: number; s?: number}> = ({x, open = 0, s = 1}) => (
  <g transform={`translate(${x} ${GROUND}) scale(${s})`}>
    <rect x="-238" y={-1.9 * PPM} width="44" height={1.9 * PPM} fill="#0d1024" />
    <rect x="194" y={-1.9 * PPM} width="44" height={1.9 * PPM} fill="#0d1024" />
    <circle cx="-216" cy={-1.98 * PPM} r="24" fill="#0d1024" />
    <circle cx="216" cy={-1.98 * PPM} r="24" fill="#0d1024" />
    <g transform={`translate(-194 0) scale(${1 - open * 0.72} 1)`}>
      {Array.from({length: 6}, (_, i) => (
        <path key={i} d={`M${i * 64} 0 L${i * 64} ${-1.62 * PPM} L${i * 64 + 14} ${-1.76 * PPM} L${i * 64 + 28} ${-1.62 * PPM} L${i * 64 + 28} 0 Z`} fill="#10142e" />
      ))}
      <rect x="0" y={-1.34 * PPM} width="388" height="22" fill="#10142e" />
      <rect x="0" y={-0.4 * PPM} width="388" height="22" fill="#10142e" />
    </g>
    <rect x="-330" y={-1.28 * PPM} width="92" height={1.28 * PPM} fill="#0d1024" />
    <rect x="238" y={-1.28 * PPM} width="92" height={1.28 * PPM} fill="#0d1024" />
  </g>
);

export const Money: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = -8}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x="-110" y="-52" width="220" height="104" rx="8" fill="#b9c4a8" />
    <rect x="-98" y="-41" width="196" height="82" rx="6" fill="none" stroke="#5c6b4c" strokeWidth="5" />
    <circle cx="0" cy="0" r="30" fill="none" stroke="#5c6b4c" strokeWidth="5" />
    <text x="0" y="12" textAnchor="middle" fontFamily="Arial" fontWeight="900" fontSize="34" fill="#43543a">LAMA</text>
    {[0, 1, 2].map((i) => <rect key={i} x={-104 + i * 4} y={-58 - i * 7} width="208" height="8" rx="4" fill="#93a37e" opacity="0.8" />)}
  </g>
);

/* Lampu minyak tangan 0,25 m gaya Mendongak: origin = titik genggam gagang atas.
   Api berdenyut + glow krem. Pasangkan dengan armNear='grip'. */
export const OilLamp: React.FC<{x: number; y: number; frame: number; s?: number}> = ({x, y, frame, s = 1}) => {
  const t = frame / 30;
  const sway = Math.sin(t * 1.9) * 4;
  const flick = 0.88 + 0.12 * Math.sin(t * 11) * Math.sin(t * 4.7);
  return (
    <g transform={`translate(${x} ${y}) rotate(${sway}) scale(${s})`}>
      <ellipse cx="0" cy="86" rx={170 * flick} ry={170 * flick} fill="url(#glow)" />
      <path d="M0 0 C-26 18 -34 34 -30 52 M0 0 C26 18 34 34 30 52" stroke="#1c2148" strokeWidth="8" fill="none" strokeLinecap="round" />
      <path d="M-34 52 L34 52 L26 118 L-26 118 Z" fill="#0b0e22" />
      <path d="M-24 60 L24 60 L19 110 L-19 110 Z" fill="#ffca7a" opacity={0.95 * flick} />
      <ellipse cx="0" cy="88" rx="9" ry="16" fill="#fff2cf" opacity={flick} />
      <rect x="-38" y="118" width="76" height="14" rx="5" fill="#0b0e22" />
      <path d="M-34 52 L34 52" stroke={RIM} strokeWidth="4" />
    </g>
  );
};

/* Keranjang anyaman solid 0,45 m: origin tengah bawah. Pola anyaman gelap-terang halus. */
export const Basket: React.FC<{x: number; y: number; s?: number; tilt?: number}> = ({x, y, s = 1, tilt = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`}>
    <path d="M-58 -104 A64 64 0 0 1 58 -104" stroke="#1c2148" strokeWidth="11" fill="none" strokeLinecap="round" />
    <path d="M-66 -104 L66 -104 L52 0 L-52 0 Z" fill="#12162f" />
    {[-80, -54, -28].map((yy) => (
      <path key={yy} d={`M${-66 + (yy + 104) * 0.13} ${yy} L${66 - (yy + 104) * 0.13} ${yy}`}
        stroke="rgba(255,214,130,0.28)" strokeWidth="6" />
    ))}
    {[-42, -14, 14, 42].map((xx) => (
      <path key={xx} d={`M${xx} -104 L${xx * 0.8} 0`} stroke="rgba(160,175,220,0.20)" strokeWidth="6" />
    ))}
    <ellipse cx="0" cy="-104" rx="66" ry="14" fill="#05060f" />
    <path d="M-66 -104 L-52 0" stroke={RIM} strokeWidth="4" />
  </g>
);

/* Prop remake Fase A (src/props/remake.tsx) — ekspor publik lewat index. */
export {WayangPuppet, KelirScreen, BlencongLamp, WayangBox, PendapaPillar, FloorMat,
  DoorFrame, WindowFrame, FramedPhoto, Sesaji, WallClock, Bed, TableChair, Letter, Bag,
  Curtain, InteriorLamp, AlleyHouse, AlleyWall, AnalogCamera, CameraFlash, FilmRoll,
  PhotoPrint, Safelight, PhotoLine, WaterBasin, RitualCandle, PigSilhouette, MudTracks,
  Torch, ClothBundle, Tombstone, GraveMound, FrangipaniTree, BigTree, FlowerBasket,
  CemeteryFence, GroundFog, ShadowFigure, PapanNama, BambuRumpun, ArenTree,
  GamelanSet, EtalaseFoto} from './remake';
