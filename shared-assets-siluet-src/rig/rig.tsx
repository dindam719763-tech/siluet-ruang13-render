import React from 'react';
/* SHARED-ASSETS rig resmi (dari rig Ojek/Sumur, standar Mendongak).
   Episode wajib import dari sini; dilarang bikin rig baru di episode.
   Rig siluet Mendongak: massa hitam legam, IK lutut/siku arah benar,
   tangan berjari, kaki manusia menapak. Koordinat lokal tinggi 560, tanah y=560. */
export type Pt = {x: number; y: number};
export const INK = '#000000';
export const RIM = 'rgba(255,214,130,0.55)';
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const easeIO = (v: number) => { const t = clamp01(v); return t * t * (3 - 2 * t); };

/* Sendi dua segmen. dir=+1: lutut ke DEPAN (+x) untuk tungkai turun:
   tegak lurus (uy,-ux). dir=-1: siku ke belakang/bawah. */
export const ik = (a: Pt, b: Pt, l1: number, l2: number, dir: 1 | -1): Pt => {
  const dx = b.x - a.x, dy = b.y - a.y;
  const raw = Math.hypot(dx, dy) || 1;
  const d = Math.max(10, Math.min(l1 + l2 - 2, raw));
  const ux = dx / raw, uy = dy / raw;
  const along = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, l1 * l1 - along * along));
  return {x: a.x + ux * along + dir * uy * h, y: a.y + uy * along - dir * ux * h};
};

export const Limb: React.FC<{pts: Pt[]; w: number; far?: boolean}> = ({pts, w, far}) => (
  <path d={`M${pts.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' L')}`}
    stroke={INK} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" fill="none"
    opacity={far ? 0.82 : 1} />
);

/* Tangan berjari: grip melingkari benda di origin, open terulur, free rileks.
   angle = arah lengan bawah supaya pergelangan menyatu. */
export const Hand: React.FC<{p: Pt; angle: number; mode: 'grip' | 'open' | 'free' | 'point'; far?: boolean; s?: number}> =
({p, angle, mode, far, s = 1}) => (
  <g transform={`translate(${p.x} ${p.y}) rotate(${angle}) scale(${s})`} opacity={far ? 0.82 : 1}>
    <path d="M-34 -12 L4 -13 C16 -13 23 -7 23 0 C23 8 15 13 4 13 L-34 12 Z" fill={INK} />
    {mode === 'grip' && (
      <g stroke={INK} strokeLinecap="round" fill="none">
        <path d="M-6 -15 C6 -18 14 -12 12 -3" strokeWidth="9" />
        <path d="M-5 -5 C7 -8 15 -2 12 6" strokeWidth="9" />
        <path d="M-6 5 C5 3 12 8 8 16" strokeWidth="8.5" />
        <path d="M-18 13 C-7 19 5 17 10 9" strokeWidth="8.5" />
        {/* garis rim pemisah antar-jari supaya grip terbaca, bukan gumpalan */}
        <path d="M-4 -10 C6 -12 13 -8 13 -2 M-4 0 C6 -2 13 2 12 8 M-5 10 C4 9 10 12 9 17"
          stroke="rgba(255,214,130,0.55)" strokeWidth="2.2" />
      </g>
    )}
    {mode === 'open' && (
      <g stroke={INK} strokeLinecap="round" fill="none">
        <path d="M19 -11 L40 -18" strokeWidth="8" />
        <path d="M21 -4 L45 -7" strokeWidth="8" />
        <path d="M21 3 L43 4" strokeWidth="8" />
        <path d="M19 10 L36 16" strokeWidth="7.5" />
        <path d="M10 12 L25 24" strokeWidth="8.5" />
      </g>
    )}
    {mode === 'point' && (
      <g stroke={INK} strokeLinecap="round" fill="none">
        {/* telunjuk lurus tegas, jari lain terlipat, ibu jari mengunci */}
        <path d="M18 -9 L58 -13" strokeWidth="9" />
        <path d="M20 -1 C30 -2 34 3 31 9" strokeWidth="8.5" />
        <path d="M19 7 C27 7 30 11 27 16" strokeWidth="8" />
        <path d="M8 12 C16 17 25 15 29 8" strokeWidth="8.5" />
        <path d="M24 -4 C34 -6 44 -8 54 -10" stroke="rgba(255,214,130,0.55)" strokeWidth="2.2" />
      </g>
    )}
    {mode === 'free' && (
      <g stroke={INK} strokeLinecap="round" fill="none">
        <path d="M19 -10 C30 -9 35 -3 34 4" strokeWidth="8" />
        <path d="M21 -2 C31 -1 36 4 34 11" strokeWidth="8" />
        <path d="M19 6 C28 8 31 13 28 19" strokeWidth="7.5" />
        <path d="M9 12 C17 16 24 15 27 10" strokeWidth="8" />
      </g>
    )}
    <path d="M-10 -12 C2 -14 13 -12 20 -7" stroke="rgba(255,225,160,0.5)" strokeWidth="2.5" fill="none" />
  </g>
);
export const handAngle = (elbow: Pt, hand: Pt) =>
  Math.atan2(hand.y - elbow.y, hand.x - elbow.x) * 180 / Math.PI;

export const Foot: React.FC<{ankle: Pt; roll?: number; far?: boolean}> = ({ankle, roll = 0, far}) => (
  <g transform={`rotate(${roll} ${ankle.x} ${ankle.y})`} opacity={far ? 0.82 : 1}>
    <path d={`M${ankle.x - 18} ${ankle.y + 13} L${ankle.x + 42} ${ankle.y + 13}`}
      stroke={INK} strokeWidth="20" strokeLinecap="round" />
  </g>
);

/* Target kaki jalan: stance menapak bergerak mundur relatif badan,
   swing terangkat melengkung; roll tumit->datar->jari. */
const footTarget = (phase: number, leg: 0 | 1, walkAmt: number) => {
  const s = (((phase / (2 * Math.PI) + leg * 0.5) % 1) + 1) % 1;
  const stride = 150, lift = 42, stanceR = 0.58;
  let fx: number, fy = 0, roll = 0;
  if (s < stanceR) {
    const q = s / stanceR;
    fx = lerp(stride / 2, -stride / 2, q);
    roll = q < 0.18 ? lerp(-9, 0, q / 0.18) : q > 0.78 ? lerp(0, 13, (q - 0.78) / 0.22) : 0;
    fy = q > 0.85 ? -(q - 0.85) / 0.15 * 7 : 0;
  } else {
    const q = (s - stanceR) / (1 - stanceR);
    fx = lerp(-stride / 2, stride / 2, easeIO(q));
    fy = -Math.sin(Math.PI * Math.pow(q, 0.85)) * lift;
    roll = lerp(13, -9, easeIO(q));
  }
  const standX = leg === 0 ? 34 : -30;
  return {x: lerp(standX, fx, walkAmt), y: fy * walkAmt, roll: roll * walkAmt};
};

export type Kind = 'raka' | 'ratna' | 'pakde' | 'bagas' | 'mbah';
/* Varian kepala berparameter (Fase A remake): satu rig, beda penutup kepala/rambut. */
export type HeadStyle = 'standar' | 'blangkon' | 'sanggul' | 'kerudung' | 'kopiah'
  | 'topi' | 'rambut-panjang' | 'rambut-pendek' | 'spiky';
export type Outfit = 'celana' | 'sinjang' | 'rok-panjang' | 'sarung';

export const Head: React.FC<{kind: Kind; tilt: number; look: number; headStyle?: HeadStyle}> = ({kind, tilt, look, headStyle = 'standar'}) => (
  <g transform={`rotate(${tilt} 4 156)`}>
    <path d="M-30 198 L-22 128 L34 128 L42 198 Z" fill={INK} />
    <path d="M-42 104 C-44 66 -22 40 8 38 C38 36 58 58 58 88 C58 104 52 118 42 128 C30 140 12 144 -4 140 C-26 134 -40 124 -42 104 Z" fill={INK} />
    <path d="M50 84 L69 100 L50 111 Z" fill={INK} />
    {headStyle === 'standar' && kind === 'ratna' && (<g>
      <circle cx="-40" cy="56" r="25" fill={INK} />
      <path d="M-46 84 C-44 46 -8 28 27 37 C45 41 55 55 53 70 C28 53 -20 55 -40 72 Z" fill={INK} />
      <path d="M-58 42 A25 25 0 0 1 -26 38" stroke={RIM} strokeWidth="3.5" fill="none" />
      <circle cx="-4" cy="129" r="4.5" fill="rgba(255,205,130,0.9)" />
    </g>)}
    {headStyle === 'standar' && kind === 'raka' && (<g>
      <path d="M-45 80 C-43 44 -10 26 24 33 C45 37 57 52 55 68 C30 50 -18 51 -41 66 Z" fill={INK} />
      <path d="M-40 58 C-14 42 24 41 50 56" stroke={RIM} strokeWidth="3.5" fill="none" />
    </g>)}
    {headStyle === 'standar' && kind === 'bagas' && (<g>
      <path d="M-45 78 C-40 40 -4 24 26 32 C46 37 56 52 53 66 C26 48 -20 50 -41 64 Z" fill={INK} />
      <path d="M-38 54 C-12 40 22 39 48 52" stroke={RIM} strokeWidth="3" fill="none" />
    </g>)}
    {headStyle === 'standar' && kind === 'pakde' && (<g>
      <path d="M-48 66 C-30 34 30 30 54 56 L66 62 L52 72 C20 56 -22 56 -44 74 Z" fill={INK} />
      <path d="M38 118 C44 132 40 146 28 152 C34 140 34 128 30 118 Z" fill={INK} />
    </g>)}
    {headStyle === 'standar' && kind === 'mbah' && (<g>
      <path d="M-47 74 C-42 38 -6 22 26 30 C46 35 56 50 54 64 C28 47 -18 48 -42 62 Z" fill={INK} />
      <path d="M-44 60 C-16 44 24 43 50 56" stroke="rgba(255,225,170,0.35)" strokeWidth="4" fill="none" />
      <path d="M36 116 C46 134 44 154 30 166 C36 148 34 130 28 118 Z" fill={INK} />
    </g>)}
    {headStyle === 'blangkon' && (<g>
      <path d="M-46 78 C-44 42 -14 24 22 30 C44 34 56 48 54 66 C26 52 -20 54 -42 68 Z" fill={INK} />
      <path d="M-46 70 C-58 62 -60 44 -48 36 C-36 44 -36 62 -42 74 Z" fill={INK} />
      <path d="M-40 58 C-12 44 24 44 50 56 M-44 68 C-16 56 22 56 52 64" stroke={RIM} strokeWidth="3" fill="none" />
    </g>)}
    {headStyle === 'sanggul' && (<g>
      <circle cx="-42" cy="54" r="26" fill={INK} />
      <path d="M-46 84 C-44 46 -8 28 27 37 C45 41 55 55 53 70 C28 53 -20 55 -40 72 Z" fill={INK} />
      <path d="M-60 40 A26 26 0 0 1 -26 36" stroke={RIM} strokeWidth="3.5" fill="none" />
      <circle cx="-4" cy="129" r="4.5" fill="rgba(255,205,130,0.9)" />
    </g>)}
    {headStyle === 'kerudung' && (<g>
      <path d="M-52 196 C-60 130 -58 74 -40 48 C-22 24 28 22 48 44 C58 56 58 72 50 84 C38 66 8 58 -14 66 C-34 74 -40 104 -34 150 C-30 176 -22 192 -12 200 Z" fill={INK} />
      <path d="M-44 196 C-52 128 -48 76 -30 50" stroke={RIM} strokeWidth="3.5" fill="none" />
      <path d="M38 62 C48 72 50 84 44 96" stroke={RIM} strokeWidth="3" fill="none" />
    </g>)}
    {headStyle === 'kopiah' && (<g>
      <path d="M-44 72 L-36 30 C-10 20 30 20 50 34 L54 70 C24 56 -18 56 -44 72 Z" fill={INK} />
      <path d="M-38 44 C-8 32 28 32 50 44" stroke={RIM} strokeWidth="3" fill="none" />
    </g>)}
    {headStyle === 'topi' && (<g>
      <path d="M-46 68 C-40 36 -6 24 26 30 C46 34 54 48 52 62 L72 68 L50 76 C18 62 -20 62 -44 76 Z" fill={INK} />
      <path d="M-38 52 C-10 40 26 40 48 52" stroke={RIM} strokeWidth="3" fill="none" />
    </g>)}
    {headStyle === 'rambut-panjang' && (<g>
      <path d="M-48 190 C-56 120 -52 62 -30 42 C-8 24 34 28 50 50 C56 60 54 70 48 78 C26 58 -18 58 -36 76 C-44 108 -40 152 -30 188 Z" fill={INK} />
      <path d="M-44 170 C-50 116 -46 72 -30 48" stroke={RIM} strokeWidth="3.5" fill="none" />
    </g>)}
    {headStyle === 'rambut-pendek' && (<g>
      <path d="M-45 80 C-43 44 -10 26 24 33 C45 37 57 52 55 68 C30 50 -18 51 -41 66 Z" fill={INK} />
      <path d="M-40 58 C-14 42 24 41 50 56" stroke={RIM} strokeWidth="3.5" fill="none" />
    </g>)}
    {headStyle === 'spiky' && (<g>
      <path d="M-45 78 L-40 40 L-24 58 L-14 24 L2 50 L16 22 L28 50 L46 34 L52 66 C26 50 -20 52 -41 66 Z" fill={INK} />
      <path d="M-34 52 L-14 34 L4 54 L20 34" stroke={RIM} strokeWidth="3" fill="none" />
    </g>)}
    {(kind === 'mbah' || kind === 'pakde') && headStyle !== 'standar' && (
      <path d="M36 116 C46 134 44 154 30 166 C36 148 34 130 28 118 Z" fill={INK} />)}
    <path d="M-40 62 C-44 92 -40 120 -26 138" stroke={RIM} strokeWidth="3.5" fill="none" />
    <rect x="23" y="80" width="16" height="4" rx="2" fill="rgba(255,240,200,0.92)"
      transform={`rotate(${-8 - look * 8} 31 82)`} />
    <ellipse cx={33 + look * 3} cy="94" rx="4" ry="5" fill="rgba(255,240,200,0.95)" />
    <ellipse cx="45" cy="112" rx="5" ry="2.6" fill="rgba(255,240,200,0.8)" />
  </g>
);

export type ArmMode = 'swing' | 'grip' | 'open' | 'free' | 'phone' | 'point' | 'carry' | 'rope' | 'lap' | 'offer';
const armTarget = (mode: ArmMode, sh: Pt, frame: number, walkAmt: number, phase: number, near: boolean): Pt => {
  const t = frame / 30;
  switch (mode) {
    case 'grip': return {x: sh.x + 92, y: 302 + Math.sin(t * 1.6) * 2};
    case 'rope': return {x: sh.x + 118 + Math.sin(t * 2.4) * 10, y: 252 + Math.cos(t * 2.4) * 8};
    case 'phone': return {x: sh.x + 84, y: 258 + Math.sin(t * 1.8) * 2};
    case 'point': return {x: sh.x + 132, y: 212};
    case 'open': return {x: sh.x + 118, y: 196 + Math.sin(t * 2.2) * 6};
    case 'offer': return {x: sh.x + 124, y: 286};
    case 'carry': return {x: sh.x + 78, y: 368 + Math.sin(t * 1.7) * 2};
    case 'lap': return {x: sh.x + 62, y: 344};
    case 'free': return {x: sh.x + 26, y: 342 + Math.sin(t * 1.7) * 2};
    default: {
      const sgn = near ? Math.PI : 0;
      return {x: sh.x + walkAmt * 54 * Math.sin(phase + sgn - 0.55) + (near ? 10 : -8),
        y: 340 + walkAmt * 8 * Math.abs(Math.cos(phase + sgn - 0.55)) + Math.sin(t * 1.7) * 2};
    }
  }
};
const handModeOf = (m: ArmMode): 'grip' | 'open' | 'free' | 'point' =>
  m === 'grip' || m === 'rope' || m === 'phone' || m === 'carry' ? 'grip' : m === 'point' ? 'point' : m === 'open' ? 'open' : 'free';

/* Tokoh berdiri/berjalan. x,groundY dalam px layar; h = tinggi px (560 lokal). */
export const Figure: React.FC<{
  kind: Kind; x: number; groundY: number; h?: number; flip?: boolean; frame: number;
  walkAmt?: number; walkPhase?: number; armNear?: ArmMode; armFar?: ArmMode;
  headTilt?: number; look?: number; lean?: number; hover?: number;
  handNearPt?: Pt; handFarPt?: Pt; headStyle?: HeadStyle; outfit?: Outfit;
}> = ({kind, x, groundY, h = 440, flip, frame, walkAmt = 0, walkPhase = 0,
  armNear = 'swing', armFar = 'swing', headTilt = 0, look = 0, lean = 0, hover = 0,
  handNearPt, handFarPt, headStyle, outfit}) => {
  const t = frame / 30;
  const sc = h / 560;
  const female = kind === 'ratna';
  const cloth = outfit ?? (female ? 'sinjang' : 'celana');
  const skirted = cloth !== 'celana';
  const hipY = 334 + walkAmt * 7 * (0.5 + 0.5 * Math.cos(2 * walkPhase)) + Math.sin(t * 1.7) * 1.6 * (1 - walkAmt);
  const hipX = walkAmt * 7 * Math.sin(walkPhase) + lean * 8;
  const feet = [footTarget(walkPhase, 0, walkAmt), footTarget(walkPhase, 1, walkAmt)];
  const hips: Pt[] = [{x: hipX + 13, y: hipY}, {x: hipX - 13, y: hipY + 3}];
  const ankles: Pt[] = feet.map((f) => ({x: f.x, y: 534 + f.y - hover}));
  const knees = hips.map((hp, i) => ik(hp, ankles[i], 106, 106, 1));
  const hemLag = walkAmt * 10 * Math.sin(walkPhase - 1.05) + Math.sin(t * 1.3) * 2.5;
  const shNear: Pt = {x: hipX + 35, y: 194};
  const shFar: Pt = {x: hipX - 31, y: 198};
  const handNear = handNearPt ?? armTarget(armNear, shNear, frame, walkAmt, walkPhase, true);
  const handFar = handFarPt ?? armTarget(armFar, shFar, frame, walkAmt, walkPhase, false);
  const elbNear = ik(shNear, handNear, 86, 84, -1);
  const elbFar = ik(shFar, handFar, 86, 84, -1);
  const leanDeg = lean * 6 + walkAmt * 3.5;
  return (
    <g transform={`translate(${x} ${groundY}) scale(${flip ? -sc : sc} ${sc}) translate(0 -560)`}>
      <ellipse cx="0" cy="556" rx="86" ry="13" fill="rgba(0,0,0,0.45)" />
      {cloth === 'celana' && (<g>
        <Limb pts={[hips[1], knees[1], ankles[1]]} w={41} far />
        <Foot ankle={ankles[1]} roll={feet[1].roll} far />
      </g>)}
      <Limb pts={[shFar, elbFar, handFar]} w={28} far />
      <Hand p={handFar} angle={handAngle(elbFar, handFar)} mode={handModeOf(armFar)} far />
      {cloth === 'celana' && (<g>
        <Limb pts={[hips[0], knees[0], ankles[0]]} w={45} />
        <Foot ankle={ankles[0]} roll={feet[0].roll} />
      </g>)}
      {skirted && (<g>
        {/* sinjang/sarung SEBETIS (hem y~452, pergelangan 534): kaki terbaca.
            rok-panjang = hem sampai tanah (pilihan eksplisit saja). */}
        {cloth !== 'rok-panjang' && (<g>
          <Limb pts={[hips[1], knees[1], ankles[1]]} w={39} far />
          <Limb pts={[hips[0], knees[0], ankles[0]]} w={43} />
        </g>)}
        <Foot ankle={ankles[1]} roll={feet[1].roll} far />
        <Foot ankle={ankles[0]} roll={feet[0].roll} />
        {(() => { const hemY = cloth === 'rok-panjang' ? 542 - hover : 452 - hover; return (<g>
          <path d={`M${hipX - 56} 308 C${hipX - 70} 360 ${hipX - 68 + hemLag} ${hemY - 52} ${hipX - 64 + hemLag} ${hemY}
            L${hipX + 80 + hemLag} ${hemY} C${hipX + 76 + hemLag} ${hemY - 58} ${hipX + 66} 366 ${hipX + 56} 308 Z`} fill={INK} />
          <path d={`M${hipX - 60 + hemLag} ${hemY - 26} L${hipX + 74 + hemLag} ${hemY - 26}`}
            stroke="rgba(255,225,160,0.28)" strokeWidth="6" />
          {[-32, -6, 22].map((dx, i) => (
            <path key={i} d={`M${hipX + dx} 324 C${hipX + dx - 4 + hemLag * 0.5} 380 ${hipX + dx - 6 + hemLag} ${hemY - 30} ${hipX + dx - 6 + hemLag} ${hemY - 4}`}
              stroke="rgba(255,214,130,0.15)" strokeWidth="3" fill="none" />
          ))}
        </g>); })()}
      </g>)}
      <g transform={`rotate(${leanDeg} ${hipX} ${hipY})`}>
        {female ? (
          <path d={`M${hipX - 60} 320 C${hipX - 66} 262 ${hipX - 62} 218 ${hipX - 46} 188
            C${hipX - 26} 164 ${hipX + 36} 162 ${hipX + 54} 186
            C${hipX + 66} 222 ${hipX + 68} 270 ${hipX + 60} 320 Z`} fill={INK} />
        ) : (
          <path d={`M${hipX - 67} 374 C${hipX - 71} 300 ${hipX - 63} 234 ${hipX - 52} 186
            C${hipX - 32} 162 ${hipX + 38} 160 ${hipX + 57} 184
            C${hipX + 67} 234 ${hipX + 69} 306 ${hipX + 61 + hemLag} 374
            C${hipX + 30} ${386 + hemLag * 0.4} ${hipX - 28} ${386 - hemLag * 0.4} ${hipX - 63} 374 Z`} fill={INK} />
        )}
        <circle cx={shNear.x} cy={shNear.y + 6} r="30" fill={INK} />
        <circle cx={shFar.x} cy={shFar.y + 6} r="28" fill={INK} />
        <path d={`M${hipX + 51} 198 C${hipX + 63} 252 ${hipX + 65} 312 ${hipX + 59 + hemLag} 368`}
          stroke={RIM} strokeWidth="3.5" fill="none" />
        {female && <path d={`M${hipX - 14} 186 L${hipX + 2} 216 L${hipX + 18} 186`} stroke={RIM} strokeWidth="3.5" fill="none" />}
        <g transform={`translate(${hipX} 0)`}>
          <Head kind={kind} tilt={headTilt} look={look} headStyle={headStyle} />
        </g>
      </g>
      <Limb pts={[shNear, elbNear, handNear]} w={30} />
      <Hand p={handNear} angle={handAngle(elbNear, handNear)} mode={handModeOf(armNear)} />
    </g>
  );
};

/* Duduk di motor: hip/knee/ankle/shoulder/hand dalam px layar (skala dunia),
   torso+ kepala digambar dari hip ke atas setinggi torsoH. */
export const Seated: React.FC<{
  kind: Kind; hip: Pt; knee: Pt; ankle: Pt; hand: Pt; frame: number;
  torsoH?: number; lean?: number; headTilt?: number; farLeg?: boolean; footRoll?: number; headStyle?: HeadStyle;
}> = ({kind, hip, knee, ankle, hand, frame, torsoH = 250, lean = 8, headTilt = 0, farLeg, footRoll = 0, headStyle}) => {
  const t = frame / 30;
  const bob = Math.sin(t * 9) * 1.6;
  const sh: Pt = {x: hip.x + lean * 2.2, y: hip.y - torsoH + 62 + bob};
  const elb = ik(sh, hand, 86 * (torsoH / 250), 84 * (torsoH / 250), -1);
  const female = kind === 'ratna';
  const sc = torsoH / 250;
  return (
    <g>
      {farLeg && (<g>
        <Limb pts={[{x: hip.x - 14, y: hip.y + 4}, {x: knee.x - 16, y: knee.y + 6}, {x: ankle.x - 14, y: ankle.y + 4}]} w={38 * sc} far />
        <Foot ankle={{x: ankle.x - 14, y: ankle.y + 4}} roll={footRoll} far />
      </g>)}
      <g transform={`translate(${hip.x} ${hip.y + bob}) scale(${sc})`}>
        {female ? (
          <path d="M-58 26 C-66 -40 -62 -96 -44 -128 C-24 -152 38 -154 56 -130 C68 -94 68 -40 60 26 Z" fill={INK} />
        ) : (
          <path d="M-66 34 C-70 -50 -62 -116 -50 -132 C-30 -156 40 -156 58 -132 C68 -80 68 -10 60 34 Z" fill={INK} />
        )}
        <path d="M52 -118 C64 -70 64 -10 58 28" stroke={RIM} strokeWidth="3.5" fill="none" />
        {female && <path d="M-14 -130 L2 -100 L18 -130" stroke={RIM} strokeWidth="3.5" fill="none" />}
        <g transform={`translate(${lean * 1.6} -318)`}>
          <Head kind={kind} tilt={headTilt} look={0} headStyle={headStyle} />
        </g>
      </g>
      <path d={`M${hip.x} ${hip.y} L${knee.x} ${knee.y} L${ankle.x} ${ankle.y}`}
        stroke="#1a1f42" strokeWidth={46 * sc} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d={`M${hip.x + 6} ${hip.y - 14} L${knee.x + 10} ${knee.y - 8} L${ankle.x + 8} ${ankle.y - 12}`}
        stroke="rgba(255,214,130,0.65)" strokeWidth={4 * sc} fill="none" strokeLinecap="round" />
      <Foot ankle={ankle} roll={footRoll} />
      <circle cx={sh.x} cy={sh.y + 6} r={29 * sc} fill={INK} />
      <Limb pts={[sh, elb, hand]} w={30 * sc} />
      <Hand p={hand} angle={handAngle(elb, hand)} mode="grip" s={sc} />
    </g>
  );
};
