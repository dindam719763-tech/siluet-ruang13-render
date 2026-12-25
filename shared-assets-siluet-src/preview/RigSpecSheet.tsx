import React from 'react';
import {AbsoluteFill} from 'remotion';
import {SpecFigure, SpecPose, LARAS_SPEC, PAK_DARMA_SPEC, PX_PER_M} from '../index';
import {CharacterSpec} from '../characters/spec';

/* Sheet QC rig berspek Laras + Pak Darma (aturan Paduka 2026-12-19).
   Layout konstanta dipakai skrip ukur QC dari hasil render. */
export const RIG_CAM = 1.35;
export const RIG_CELL_W = 300;
export const RIG_GROUND1 = 720;
export const RIG_GROUND2 = 1420;
export const RIG_POSES: (SpecPose | 'flip')[] =
  ['berdiri', 'jalan', 'menunjuk', 'bawa', 'memanggil', 'pegang-dua', 'flip'];
const PPM = PX_PER_M * RIG_CAM;
const CX = [185, 505, 805, 1105, 1405, 1705, 2005, 2265];
const cx = (i: number) => CX[i];

const FigureCell: React.FC<{spec: CharacterSpec; i: number; groundY: number; debug?: boolean; hideCloth?: boolean}> =
({spec, i, groundY, debug, hideCloth}) => {
  const p = RIG_POSES[i];
  return (
    <SpecFigure spec={spec} x={cx(i + 1)} groundY={groundY} cameraScale={RIG_CAM}
      pose={p === 'flip' ? 'berdiri' : p} flip={p === 'flip'}
      walkPhase={1.15} frame={45} debug={debug} debugHideCloth={hideCloth} />
  );
};

const Refs: React.FC<{groundY: number}> = ({groundY}) => (
  <g fontFamily="Arial" fontWeight="700" fontSize="22" fill="rgba(255,217,138,0.85)">
    {[1, 1.5].map((m) => (
      <g key={m}>
        <line x1={30} x2={2370} y1={groundY - m * PPM} y2={groundY - m * PPM}
          stroke="rgba(255,214,130,0.35)" strokeWidth="2" strokeDasharray="10 8" />
        <text x={36} y={groundY - m * PPM - 8}>{m.toString().replace('.', ',')} m</text>
      </g>
    ))}
    <line x1={30} x2={2370} y1={groundY} y2={groundY} stroke="rgba(255,214,130,0.55)" strokeWidth="4" />
  </g>
);

/* Sel acuan: pintu 2,05x0,9 m + keranjang + lentera, satu garis tanah */
const PropCell: React.FC<{groundY: number}> = ({groundY}) => {
  const dw = 0.9 * PPM, dh = 2.05 * PPM, x0 = cx(0) - dw / 2;
  return (
    <g>
      <rect x={x0} y={groundY - dh} width={dw} height={dh} fill="#141a38" stroke="#3a4470" strokeWidth="5" />
      <rect x={x0 + 22} y={groundY - dh + 26} width={dw - 44} height={dh * 0.42} fill="none" stroke="#2a3260" strokeWidth="4" />
      <rect x={x0 + 22} y={groundY - dh * 0.48} width={dw - 44} height={dh * 0.42} fill="none" stroke="#2a3260" strokeWidth="4" />
      <circle cx={x0 + dw - 30} cy={groundY - 1.02 * PPM} r="8" fill="#ffca7a" />
      {/* keranjang 0,62 m di tanah depan pintu */}
      <path d={`M${cx(0) - 118} ${groundY} L${cx(0) - 104} ${groundY - 0.42 * PPM} L${cx(0) - 8} ${groundY - 0.42 * PPM} L${cx(0) + 6} ${groundY} Z`}
        fill="#1c2450" stroke="#46539a" strokeWidth="4" />
      <path d={`M${cx(0) - 104} ${groundY - 0.42 * PPM} A52 52 0 0 1 ${cx(0) - 8} ${groundY - 0.42 * PPM}`}
        fill="none" stroke="#46539a" strokeWidth="7" />
      {/* lentera 0,39 m */}
      <g transform={`translate(${cx(0) + 122} ${groundY})`}>
        <rect x="-26" y={-0.34 * PPM} width="52" height={0.34 * PPM} fill="#0d1126" stroke="#3a4470" strokeWidth="4" />
        <rect x="-16" y={-0.28 * PPM} width="32" height={0.22 * PPM} fill="#ffca7a" />
        <path d={`M-14 ${-0.34 * PPM} A16 16 0 0 1 14 ${-0.34 * PPM}`} fill="none" stroke="#3a4470" strokeWidth="5" />
      </g>
    </g>
  );
};

const SheetBase: React.FC<{debug?: boolean; hideCloth?: boolean}> = ({debug, hideCloth}) => (
  <AbsoluteFill style={{background: debug ? '#222222' : '#0a0c1a'}}>
    <svg viewBox="0 0 2400 1600" style={{width: '100%', height: '100%'}}>
      <defs>
        <radialGradient id="rigbg" cx="50%" cy="36%" r="85%">
          <stop offset="0%" stopColor="#33240f" /><stop offset="55%" stopColor="#121022" />
          <stop offset="100%" stopColor="#02030a" />
        </radialGradient>
        <radialGradient id="rigglow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(255,190,90,0.42)" />
          <stop offset="100%" stopColor="rgba(255,190,90,0)" />
        </radialGradient>
      </defs>
      {!debug && <rect width="2400" height="1600" fill="url(#rigbg)" />}
      <text x="1200" y="64" textAnchor="middle" fontFamily="Arial" fontWeight="900"
        fontSize="46" letterSpacing="4" fill="#ffffff">
        {debug ? 'DEBUG RIG BERSPEK — WARNA PER BAGIAN' : 'TURNAROUND RIG BERSPEK — LARAS + PAK DARMA'}
      </text>
      <text x="1200" y="104" textAnchor="middle" fontFamily="Arial" fontWeight="700"
        fontSize="25" fill="rgba(255,255,255,0.65)">
        spek v1 · Laras 1,55 m · Pak Darma 1,68 m · skala sama prop 269 px/m x kamera 1,35 · pintu acuan 2,05 m
      </text>
      {[RIG_GROUND1, RIG_GROUND2].map((g, row) => (
        <g key={g}>
          {!debug && RIG_POSES.map((_, i) => (
            <ellipse key={i} cx={cx(i + 1)} cy={g - 300} rx="150" ry="310" fill="url(#rigglow)" />
          ))}
          <PropCell groundY={g} />
          <Refs groundY={g} />
          {RIG_POSES.map((p, i) => (
            <FigureCell key={p} spec={row === 0 ? LARAS_SPEC : PAK_DARMA_SPEC}
              i={i} groundY={g} debug={debug} hideCloth={hideCloth} />
          ))}
          <text x={cx(0)} y={g + 44} textAnchor="middle" fontFamily="Arial" fontWeight="800"
            fontSize="23" fill="#ffd98a">{row === 0 ? 'LARAS · PINTU 2,05 m' : 'DARMA · PINTU 2,05 m'}</text>
          {RIG_POSES.map((p, i) => (
            <text key={p} x={cx(i + 1)} y={g + 44} textAnchor="middle" fontFamily="Arial"
              fontWeight="800" fontSize="25" fill="#ffd98a">
              {p === 'flip' ? 'FLIP' : p.toUpperCase()}
            </text>
          ))}
        </g>
      ))}
      <text x="1200" y="1552" textAnchor="middle" fontFamily="Arial" fontWeight="700"
        fontSize="24" fill="rgba(255,255,255,0.6)">
        satu rig berbagian · pose = sudut rotasi · kain mengikuti lutut · verdict 0 Paduka 2026-12-19 — terintegrasi ke EpisodeFromJson (spec/cameraScale)
      </text>
    </svg>
  </AbsoluteFill>
);

export const TurnaroundRig: React.FC = () => <SheetBase />;
export const DebugRig: React.FC = () => <SheetBase debug />;
export const DebugRigNoCloth: React.FC = () => <SheetBase debug hideCloth />;

/* Tes buta: hitam penuh tanpa label, tokoh+pose campur harus bisa dibedakan */
export const BlindRig: React.FC = () => {
  const cells: {spec: CharacterSpec; pose: SpecPose; flip?: boolean}[] = [
    {spec: PAK_DARMA_SPEC, pose: 'berdiri'},
    {spec: LARAS_SPEC, pose: 'bawa'},
    {spec: LARAS_SPEC, pose: 'menunjuk'},
    {spec: PAK_DARMA_SPEC, pose: 'jalan'},
    {spec: LARAS_SPEC, pose: 'berdiri', flip: true},
    {spec: PAK_DARMA_SPEC, pose: 'memanggil'},
    {spec: LARAS_SPEC, pose: 'jalan'},
    {spec: PAK_DARMA_SPEC, pose: 'pegang-dua'},
  ];
  const groundY = 980;
  return (
    <AbsoluteFill style={{background: '#0a0c1a'}}>
      <svg viewBox="0 0 2400 1100" style={{width: '100%', height: '100%'}}>
        <defs>
          <radialGradient id="blindbg" cx="50%" cy="36%" r="85%">
            <stop offset="0%" stopColor="#33240f" /><stop offset="55%" stopColor="#121022" />
            <stop offset="100%" stopColor="#02030a" />
          </radialGradient>
          <radialGradient id="blindglow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(255,190,90,0.42)" />
            <stop offset="100%" stopColor="rgba(255,190,90,0)" />
          </radialGradient>
        </defs>
        <rect width="2400" height="1100" fill="url(#blindbg)" />
        <text x="1200" y="70" textAnchor="middle" fontFamily="Arial" fontWeight="900"
          fontSize="44" letterSpacing="4" fill="#ffffff">TES BUTA — TANPA LABEL</text>
        {cells.map((c, i) => (
          <g key={i}>
            <ellipse cx={160 + i * 285} cy={groundY - 300} rx="150" ry="310" fill="url(#blindglow)" />
            <SpecFigure spec={c.spec} x={160 + i * 285} groundY={groundY}
              cameraScale={RIG_CAM} pose={c.pose} flip={c.flip} walkPhase={1.15} frame={45} />
          </g>
        ))}
        <line x1={30} x2={2370} y1={groundY} y2={groundY} stroke="rgba(255,214,130,0.55)" strokeWidth="4" />
      </svg>
    </AbsoluteFill>
  );
};
