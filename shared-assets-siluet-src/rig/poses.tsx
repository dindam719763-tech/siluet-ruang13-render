import React from 'react';
import {Figure, Head, Limb, Hand, Foot, handAngle, INK, RIM, Pt, Kind, ArmMode, HeadStyle, Outfit} from './rig';

/* POSE library Fase A remake 23–28 Des. Semua pose umum berparameter gaya
   Mendongak; episode memilih pose lewat JSON, tidak menggambar pose sendiri.
   Koordinat lokal Figure: tinggi 560, tanah y=560, hadap +x (flip = cermin). */
export type Pose = 'berdiri' | 'jalan' | 'duduk-bersila' | 'berbaring' | 'menunjuk'
  | 'pegang-dua' | 'bawa' | 'gendong' | 'tarik';
export const POSES: Pose[] = ['berdiri', 'jalan', 'duduk-bersila', 'berbaring',
  'menunjuk', 'pegang-dua', 'bawa', 'gendong', 'tarik'];

/* Titik tangan lokal per pose — anchor prop genggam (lihat poseHandWorld).
   grip 127,302 = ujung armTarget 'grip'; carry 113,368; point 167,212. */
export const POSE_HAND_LOCAL: Record<string, {near: Pt; far: Pt; both?: Pt}> = {
  'berdiri': {near: {x: 61, y: 342}, far: {x: -39, y: 340}},
  'jalan': {near: {x: 127, y: 302}, far: {x: -39, y: 340}},
  'menunjuk': {near: {x: 167, y: 212}, far: {x: -5, y: 342}},
  'pegang-dua': {near: {x: 198, y: 248}, far: {x: 96, y: 296}, both: {x: 120, y: 254}},
  'bawa': {near: {x: 113, y: 368}, far: {x: -39, y: 340}},
  'gendong': {near: {x: 108, y: 328}, far: {x: 58, y: 352}},
  'tarik': {near: {x: 152, y: 268}, far: {x: 120, y: 296}},
  'duduk-bersila': {near: {x: 96, y: 468}, far: {x: -42, y: 500}},
  'berbaring': {near: {x: -60, y: 500}, far: {x: -80, y: 512}},
};

/** Anchor dunia titik tangan karakter (untuk prop attach di JSON).
    x/groundY/h/flip = parameter karakter yang sama di JSON. */
export const poseHandWorld = (
  pose: Pose, which: 'near' | 'far' | 'both',
  c: {x: number; groundY: number; h: number; flip?: boolean},
): Pt => {
  const a = POSE_HAND_LOCAL[pose] ?? POSE_HAND_LOCAL['berdiri'];
  const l = which === 'both'
    ? (a.both ?? {x: (a.near.x + a.far.x) / 2, y: (a.near.y + a.far.y) / 2})
    : a[which];
  const sc = c.h / 560;
  return {x: c.x + (c.flip ? -1 : 1) * l.x * sc, y: c.groundY - (560 - l.y) * sc};
};

export interface PoseProps {
  kind: Kind; x: number; groundY: number; h?: number; flip?: boolean; frame: number;
  pose?: Pose; armNear?: ArmMode; armFar?: ArmMode; headTilt?: number; look?: number;
  lean?: number; walkPhase?: number; headStyle?: HeadStyle; outfit?: Outfit;
  handMode?: 'grip' | 'open' | 'free' | 'point' | 'protect';
  blanket?: boolean;
}

/* Duduk bersila grounded: pantat di tikar, kaki terlipat terbaca (lutut
   menyamping, shin menyilang di tanah, telapak terlihat), torso tegak.
   handMode: protect = telapak terbuka melindungi api di depan; grip/open/
   free/point untuk beat lain. Skala: tinggi duduk ±0,62 x h berdiri. */
export const DudukBersila: React.FC<PoseProps> = ({
  kind, x, groundY, h = 440, flip, frame, headTilt = 0, look = 0,
  headStyle, outfit, handMode = 'protect',
}) => {
  const t = frame / 30;
  const s = h / 440;
  const female = kind === 'ratna';
  const cloth = outfit ?? (female ? 'sinjang' : 'celana');
  const breath = Math.sin(t * 1.7) * 2;
  const shNear: Pt = {x: 30, y: -212 + breath};
  const shFar: Pt = {x: -28, y: -208 + breath};
  const handNear: Pt = handMode === 'protect' ? {x: 118, y: -104 + Math.sin(t * 2.1) * 3}
    : handMode === 'grip' ? {x: 96, y: -92}
    : handMode === 'open' ? {x: 122, y: -196 + Math.sin(t * 2.2) * 5}
    : handMode === 'point' ? {x: 132, y: -200}
    : {x: 58, y: -96};
  const handFar: Pt = {x: -52, y: -64};
  const elbNear: Pt = {x: 66, y: -150 + breath};
  const elbFar: Pt = {x: -58, y: -138 + breath};
  return (
    <g transform={`translate(${x} ${groundY}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx="0" cy="4" rx="150" ry="16" fill="rgba(0,0,0,0.45)" />
      {/* tikar */}
      <path d="M-158 2 L158 2 L138 16 L-138 16 Z" fill="#141836" />
      <path d="M-150 8 L150 8" stroke="rgba(255,214,130,0.30)" strokeWidth="4" />
      {/* kaki terlipat: paha ke lutut samping, shin menyilang di tanah */}
      <Limb pts={[{x: -18, y: -72}, {x: -104, y: -34}, {x: 26, y: -14}]} w={42} far />
      <Foot ankle={{x: 26, y: -26}} far />
      <Limb pts={[{x: 20, y: -76}, {x: 108, y: -38}, {x: -30, y: -12}]} w={45} />
      <g transform="scale(-1 1)"><Foot ankle={{x: 30, y: -24}} /></g>
      {/* sinjang/sarung menutup paha, shin + telapak tetap terbaca */}
      {cloth !== 'celana' && (<g>
        <path d="M-62 -118 C-88 -92 -98 -66 -94 -44 L94 -44 C90 -68 80 -94 56 -118 Z" fill={INK} />
        <path d="M-90 -54 L90 -54" stroke="rgba(255,225,160,0.30)" strokeWidth="6" />
      </g>)}
      {/* garis rim shin menyilang + telapak: kaki terlipat terbaca, bukan gumpalan */}
      <path d="M-92 -40 L14 -24 M96 -44 L-18 -22" stroke="rgba(255,214,130,0.32)" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <path d="M20 -22 q16 -8 30 0 M-52 -20 q16 -8 30 0" stroke="rgba(255,214,130,0.45)" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      {/* lengan jauh ke lutut */}
      <Limb pts={[shFar, elbFar, handFar]} w={28} far />
      <Hand p={handFar} angle={handAngle(elbFar, handFar)} mode="free" far />
      {/* torso massa padat */}
      <path d={`M-62 -66 C-68 -128 -62 -182 -44 -214 C-24 -238 36 -240 54 -216
        C66 -182 68 -124 60 -66 C28 -52 -30 -52 -62 -66 Z`} fill={INK} />
      <circle cx={shNear.x} cy={shNear.y + 6} r="29" fill={INK} />
      <circle cx={shFar.x} cy={shFar.y + 6} r="27" fill={INK} />
      <path d="M50 -206 C62 -160 62 -110 56 -72" stroke={RIM} strokeWidth="3.5" fill="none" />
      {female && <path d="M-14 -220 L2 -190 L18 -220" stroke={RIM} strokeWidth="3.5" fill="none" />}
      <g transform={`translate(0 ${-398 + breath}) scale(0.94)`}>
        <Head kind={kind} tilt={headTilt} look={look} headStyle={headStyle} />
      </g>
      {/* lengan dekat */}
      <Limb pts={[shNear, elbNear, handNear]} w={30} />
      <Hand p={handNear} angle={handAngle(elbNear, handNear)}
        mode={handMode === 'protect' ? 'open' : handMode} />
    </g>
  );
};

/* Berbaring menyamping profil: kepala di bantal, badan horizontal di alas,
   lutut sedikit menekuk, tangan dekat dada. Panjang badan ± h. */
export const Berbaring: React.FC<PoseProps> = ({
  kind, x, groundY, h = 440, flip, frame, headTilt = 0, look = 0,
  headStyle, blanket = true,
}) => {
  const t = frame / 30;
  const s = h / 440;
  const breath = Math.sin(t * 1.4) * 2.5;
  return (
    <g transform={`translate(${x} ${groundY}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx="0" cy="6" rx="238" ry="15" fill="rgba(0,0,0,0.45)" />
      {/* bantal */}
      <rect x="-242" y="-68" width="112" height="56" rx="20" fill="#2c3260" />
      <path d="M-230 -52 L-142 -52" stroke="rgba(255,214,130,0.25)" strokeWidth="4" />
      {/* tungkai jauh + dekat: lutut menekuk ke atas (arah hadap badan) */}
      <Limb pts={[{x: -6, y: -46}, {x: 96, y: -58}, {x: 196, y: -30}]} w={40} far />
      <Limb pts={[{x: 0, y: -40}, {x: 104, y: -66}, {x: 204, y: -26}]} w={44} />
      <g transform={`rotate(-72 204 -26)`}><Foot ankle={{x: 204, y: -38}} /></g>
      {/* torso horizontal massa padat, napas naik-turun */}
      <path d={`M-168 -18 C-172 ${-72 + breath} -128 ${-96 + breath} -70 ${-94 + breath}
        C-24 ${-90 + breath} 22 -72 30 -44 C34 -24 16 -12 -22 -10
        C-84 -8 -164 -8 -168 -18 Z`} fill={INK} />
      <path d={`M-150 ${-84 + breath} C-90 ${-96 + breath} -20 -88 18 -58`}
        stroke={RIM} strokeWidth="3.5" fill="none" />
      {blanket && (<g>
        <path d={`M-38 ${-88 + breath} C30 -86 76 -78 104 -60 L108 -16 C50 -6 -6 -8 -44 -12 Z`} fill="#0d1126" />
        <path d="M-34 -78 C28 -76 70 -68 98 -54" stroke="rgba(255,214,130,0.30)" strokeWidth="5" fill="none" />
      </g>)}
      {/* kepala profil di bantal */}
      <g transform={`translate(-176 ${-152 + breath * 0.5}) rotate(-10 8 90) scale(0.94)`}>
        <Head kind={kind} tilt={headTilt} look={look} headStyle={headStyle} />
      </g>
      {/* lengan dekat menekuk, tangan rileks di dada */}
      <Limb pts={[{x: -128, y: -72 + breath}, {x: -84, y: -34}, {x: -44, y: -52 + breath}]} w={29} />
      <Hand p={{x: -44, y: -52 + breath}} angle={-24} mode="free" />
    </g>
  );
};

/* Bayangan tokoh di tanah: normal / hilang (nyaris tak ada) / berbeda
   (siluet bayangan berlengan panjang berkepala lain — ancaman Rumah Tanpa
   Bayangan). Dirender SEBELUM karakter. */
export const CharacterShadow: React.FC<{
  x: number; groundY: number; h?: number; flip?: boolean;
  mode?: 'normal' | 'hilang' | 'berbeda'; frame?: number;
}> = ({x, groundY, h = 440, flip, mode = 'normal', frame = 0}) => {
  const s = h / 440;
  const sway = Math.sin(frame / 30 * 1.3) * 4;
  if (mode === 'hilang') return (
    <g transform={`translate(${x} ${groundY}) scale(${s})`} opacity="0.35">
      <ellipse cx="30" cy="6" rx="52" ry="8" fill="rgba(0,0,0,0.35)" />
      <ellipse cx="96" cy="8" rx="26" ry="6" fill="rgba(0,0,0,0.25)" />
    </g>
  );
  return (
    <g transform={`translate(${x} ${groundY}) scale(${(flip ? -1 : 1) * s} ${s})`}>
      <ellipse cx="86" cy="8" rx="128" ry="15" fill="rgba(0,0,0,0.55)" />
      {mode === 'berbeda' && (
        <g fill="rgba(0,0,0,0.55)" transform={`translate(${sway} 0) scale(1.5 0.3) skewX(-14)`}>
          <path d="M-24 0 C-30 -150 -24 -300 0 -392 C10 -420 34 -420 40 -392 C52 -300 48 -150 42 0 Z" />
          <circle cx="8" cy="-428" r="34" />
          <path d="M30 -330 C86 -300 128 -238 142 -160 L122 -152 C104 -224 66 -278 22 -302 Z" />
          <path d="M-14 -330 C-64 -296 -96 -230 -102 -152 L-84 -146 C-74 -218 -44 -272 -6 -300 Z" />
        </g>
      )}
      {mode === 'normal' && (
        <g fill="rgba(0,0,0,0.45)" transform="scale(1.5 0.3) skewX(-16)">
          <path d="M-26 0 C-32 -140 -26 -286 0 -372 C12 -398 36 -398 42 -372 C52 -286 48 -140 44 0 Z" />
          <circle cx="8" cy="-404" r="32" />
        </g>
      )}
    </g>
  );
};

/* Dispatcher pose: berdiri/jalan/menunjuk/pegang-dua/bawa/gendong/tarik
   memakai Figure dengan target tangan pose; duduk/berbaring komponen khusus. */
export const PoseFigure: React.FC<PoseProps> = (p) => {
  const pose = p.pose ?? 'berdiri';
  if (pose === 'duduk-bersila') return <DudukBersila {...p} />;
  if (pose === 'berbaring') return <Berbaring {...p} />;
  const a = POSE_HAND_LOCAL[pose];
  const base = {
    kind: p.kind, x: p.x, groundY: p.groundY, h: p.h, flip: p.flip, frame: p.frame,
    headTilt: p.headTilt, look: p.look, headStyle: p.headStyle, outfit: p.outfit,
  };
  switch (pose) {
    case 'jalan':
      return <Figure {...base} walkAmt={1} walkPhase={p.walkPhase ?? 0}
        armNear={p.armNear ?? 'swing'} armFar={p.armFar ?? 'swing'} lean={p.lean} />;
    case 'menunjuk':
      return <Figure {...base} armNear="point" armFar={p.armFar ?? 'free'}
        look={p.look ?? 1} lean={p.lean ?? 0.35} />;
    case 'pegang-dua':
      return <Figure {...base} armNear="grip" armFar="grip"
        handNearPt={a.near} handFarPt={a.far} lean={p.lean ?? 0.25} />;
    case 'bawa':
      return <Figure {...base} walkAmt={p.walkPhase ? 1 : 0} walkPhase={p.walkPhase ?? 0}
        armNear="carry" armFar={p.armFar ?? 'swing'} lean={p.lean ?? 0.2} />;
    case 'gendong':
      return <Figure {...base} armNear="grip" armFar="grip"
        handNearPt={a.near} handFarPt={a.far} lean={p.lean ?? -0.35} />;
    case 'tarik':
      return <Figure {...base} armNear="grip" armFar="grip"
        handNearPt={a.near} handFarPt={a.far} lean={p.lean ?? -1.6} />;
    default:
      return <Figure {...base} armNear={p.armNear ?? 'free'} armFar={p.armFar ?? 'swing'}
        lean={p.lean} />;
  }
};
