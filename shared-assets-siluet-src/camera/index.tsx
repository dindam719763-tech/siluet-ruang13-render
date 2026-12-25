import React from 'react';
import {easeIO, clamp01} from '../rig/rig';

/* Grammar kamera keluar-masuk Mendongak/Kelir sebagai parameter.
   progress 0..1 sepanjang shot. Episode memilih mode, tidak bikin kamera sendiri.
   Bahasa kamera referensi (Kelir Malam/Kepo Nalar, teknik saja):
   - kamera-masuk: dolly IN menembus foreground (daun/bingkai) ke subjek
   - kamera-keluar: pull-back OUT reveal ruang kosong/subjek mengecil
   - tracking: kamera menyamping mengikuti subjek, latar parallax berlapis
   - frame-in-frame: foreground bingkai jendela/pintu membingkai subjek
   - rack focus: fokus berpindah foreground buram -> subjek tajam
   Semua gerakan berlapis kedalaman (far/mid/subject/fore), bukan zoom datar. */
export type CameraMode = 'diam' | 'push-in' | 'kamera-masuk' | 'kamera-keluar' | 'pan' | 'tracking';

export interface CameraOptions {
  /** titik fokus transform, persen frame (default 50/62) */
  focusX?: number; focusY?: number;
  /** lapisan foreground: daun buram parallax, atau bingkai frame-in-frame */
  foreground?: 'daun' | 'bingkai-jendela' | 'bingkai-pintu';
  /** rack focus: subjek+mid mulai buram, menajam; foreground makin buram */
  rackFocus?: boolean;
  /** tracking: geseran px lapisan subjek sepanjang shot (negatif = kamera
      mengikuti subjek yang jalan ke kanan, subjek tertahan di frame) */
  trackX?: number;
  /** skala kamera awal->akhir shot (jauh->dekat kontinu antar-shot:
      fromScale shot berikutnya = toScale shot sebelumnya, tanpa reset) */
  fromScale?: number; toScale?: number;
}

export const cameraTransform = (mode: CameraMode, progress: number) => {
  const p = easeIO(clamp01(progress));
  switch (mode) {
    case 'push-in': return {scale: 1 + p * 0.06, x: 0, y: 0}; // sabar ±6%/shot
    case 'kamera-masuk': return {scale: 1 + p * 0.55, x: 0, y: p * 90}; // masuk ke subjek/detail
    case 'kamera-keluar': return {scale: 1.55 - p * 0.55, x: 0, y: 90 - p * 90}; // pull-back reveal
    case 'pan': return {scale: 1.08, x: -70 + p * 140, y: 0};
    case 'tracking': return {scale: 1.12, x: 90 - p * 180, y: 0};
    default: return {scale: 1, x: 0, y: 0};
  }
};

export interface LayerTransform {scale: number; x: number; y: number; blur: number}

/** Transform per lapisan kedalaman. Faktor kedalaman mengecilkan gerakan
    lapisan jauh dan membesarkan foreground -> parallax nyata saat kamera
    masuk/keluar/tracking, bukan seluruh gambar di-zoom seragam. */
export const layerTransforms = (
  mode: CameraMode, progress: number, opts: CameraOptions = {},
): {far: LayerTransform; mid: LayerTransform; subject: LayerTransform; fore: LayerTransform} => {
  const p = easeIO(clamp01(progress));
  const rack = opts.rackFocus ? 1 - p : 0;
  const contScale = opts.fromScale !== undefined && opts.toScale !== undefined
    ? opts.fromScale + (opts.toScale - opts.fromScale) * p : undefined;
  if (mode === 'tracking' && opts.trackX !== undefined) {
    const t = opts.trackX * p;
    const sc = contScale ?? 1.12;
    const layerS = (depth: number) => 1 + (sc - 1) * depth;
    return {
      far: {scale: layerS(0.35), x: t * 0.45, y: 0, blur: rack * 2},
      mid: {scale: layerS(0.65), x: t * 1.45, y: 0, blur: rack * 2},
      subject: {scale: sc, x: t, y: 0, blur: rack * 5},
      fore: {scale: layerS(1.7), x: t * 2.3, y: 0, blur: 0},
    };
  }
  const base0 = cameraTransform(mode, progress);
  const base = contScale !== undefined ? {...base0, scale: contScale} : base0;
  const layer = (depth: number, blur: number): LayerTransform => ({
    scale: 1 + (base.scale - 1) * depth,
    x: base.x * depth, y: base.y * depth, blur,
  });
  return {
    far: layer(0.35, rack * 2),
    mid: layer(0.65, rack * 2.5),
    subject: layer(1, rack * 5),
    fore: layer(1.7, 0),
  };
};

/** Satu lapisan dunia dengan transform kamera + blur fokus. */
export const CameraLayer: React.FC<{
  t: LayerTransform; focusX?: number; focusY?: number; children: React.ReactNode;
}> = ({t, focusX = 50, focusY = 62, children}) => (
  <div style={{position: 'absolute', inset: 0,
    transform: `translate(${t.x}px, ${t.y}px) scale(${t.scale})`,
    transformOrigin: `${focusX}% ${focusY}%`,
    filter: t.blur > 0.05 ? `blur(${t.blur.toFixed(2)}px)` : undefined}}>{children}</div>
);

export const CameraRig: React.FC<{
  mode?: CameraMode; progress: number; focusX?: number; focusY?: number;
  children: React.ReactNode;
}> = ({mode = 'diam', progress, focusX = 50, focusY = 62, children}) => {
  const c = cameraTransform(mode, progress);
  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0,
        transform: `translate(${c.x}px, ${c.y}px) scale(${c.scale})`,
        transformOrigin: `${focusX}% ${focusY}%`}}>{children}</div>
    </div>
  );
};

/** Frame-in-frame: siluet bingkai jendela/pintu di foreground membingkai
    subjek (teknik Kelir: melihat lewat bukaan). kamera-masuk = bingkai
    membesar + memudar (kamera menembusnya); kamera-keluar = sebaliknya;
    mode lain bingkai diam sebagai bingkai-dalam-bingkai. */
export const ForegroundFrame: React.FC<{
  kind: 'bingkai-jendela' | 'bingkai-pintu'; mode: CameraMode; progress: number;
}> = ({kind, mode, progress}) => {
  const p = easeIO(clamp01(progress));
  const through = mode === 'kamera-masuk' ? p : mode === 'kamera-keluar' ? 1 - p : 0;
  const scale = 1 + through * 1.1;
  const opacity = mode === 'kamera-masuk' || mode === 'kamera-keluar'
    ? 1 - through * 0.9 : 0.96;
  // bukaan: jendela lebar di tengah-atas, pintu tinggi sempit
  const hole = kind === 'bingkai-jendela'
    ? {x: 225, y: 540, w: 630, h: 800}
    : {x: 270, y: 260, w: 540, h: 1420};
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0,
      width: '100%', height: '100%', opacity, pointerEvents: 'none',
      filter: `blur(${(1 + through * 5).toFixed(1)}px)`}}>
      <g transform={`translate(540 960) scale(${scale.toFixed(3)}) translate(-540 -960)`}>
        <path fillRule="evenodd" fill="#04060e"
          d={`M-300 -300 H1380 V2220 H-300 Z M${hole.x} ${hole.y} h${hole.w} v${hole.h} h${-hole.w} Z`} />
        <rect x={hole.x - 26} y={hole.y - 26} width={hole.w + 52} height={hole.h + 52}
          fill="none" stroke="#0a0d1e" strokeWidth="52" />
        <rect x={hole.x - 4} y={hole.y - 4} width={hole.w + 8} height={hole.h + 8}
          fill="none" stroke="rgba(255,214,130,0.55)" strokeWidth="7" />
        {kind === 'bingkai-jendela' && (<>
          <rect x={hole.x + hole.w / 2 - 14} y={hole.y} width="34" height={hole.h} fill="#04060e" />
          <rect x={hole.x} y={hole.y + hole.h * 0.42} width={hole.w} height="24" fill="#04060e" />
        </>)}
      </g>
    </svg>
  );
};

/** Jumlah foreground daun menurut mode: masuk = daun mendekat lalu lewat,
    keluar = daun masuk frame lagi, tracking = daun melintas cepat. */
export const foregroundAmount = (mode: CameraMode, progress: number) => {
  const p = easeIO(clamp01(progress));
  switch (mode) {
    case 'kamera-masuk': return 0.25 + p * 0.75;
    case 'kamera-keluar': return 0.95 - p * 0.55;
    case 'tracking': return 0.55;
    default: return 0.4;
  }
};
