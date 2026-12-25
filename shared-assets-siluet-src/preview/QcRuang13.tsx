import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {SpecFigure, specHandWorld} from '../rig/rig2';
import {DAMAR_SPEC, PAK_WIRYO_SPEC, SUSTER_SPEC, LARAS_SPEC, PAK_DARMA_SPEC,
  PX_PER_M, CharacterSpec} from '../characters/spec';
import * as K from '../props/komponen';

/* Sheet QC library episode "Jangan Jawab Bel Ruang 13" (2026-12-25):
   tokoh baru berspek + prop baru, skala sama, garis pintu 2,05 m. */
const Defs = () => (
  <defs>
    <radialGradient id="glow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="rgba(255,190,90,0.55)" />
      <stop offset="100%" stopColor="rgba(255,190,90,0)" />
    </radialGradient>
  </defs>);

const Label: React.FC<{x: number; y: number; text: string; size?: number}> =
({x, y, text, size = 34}) => (
  <text x={x} y={y} textAnchor="middle" fontFamily="Arial" fontWeight="700"
    fontSize={size} fill="#ffe9bd">{text}</text>);

export const QcTokohRuang13: React.FC = () => {
  const frame = useCurrentFrame();
  const cam = 1.15, ppm = PX_PER_M * cam, ground = 780;
  const figs: {spec: CharacterSpec; x: number; label: string}[] = [
    {spec: DAMAR_SPEC, x: 640, label: 'damar 1,72 m'},
    {spec: PAK_WIRYO_SPEC, x: 990, label: 'pak-wiryo 1,63 m'},
    {spec: SUSTER_SPEC, x: 1340, label: 'suster 1,85 m'},
    {spec: LARAS_SPEC, x: 1690, label: 'laras 1,55 m (lama)'},
    {spec: PAK_DARMA_SPEC, x: 2040, label: 'pak-darma 1,68 m (lama)'},
  ];
  const g2 = 1440, cam2 = 0.95;
  const damarHand = specHandWorld(DAMAR_SPEC, 'bawa', 'near',
    {x: 360, groundY: g2, cameraScale: cam2, frame});
  const wiryoHand = specHandWorld(PAK_WIRYO_SPEC, 'bawa', 'near',
    {x: 1080, groundY: g2, cameraScale: cam2, frame});
  const susterHand = specHandWorld(SUSTER_SPEC, 'pegang-dua', 'both',
    {x: 1620, groundY: g2, cameraScale: cam2, frame});
  return (
    <AbsoluteFill style={{background: '#121022'}}>
      <svg viewBox="0 0 2400 1500" style={{width: '100%', height: '100%'}}>
        <Defs />
        <Label x={1200} y={64} text="TOKOH BERSPEK RUANG 13 — skala sama, garis putus = tinggi spek" size={40} />
        {/* pintu acuan 2,05 x 0,9 m */}
        <g>
          <rect x={250 - 0.45 * ppm} y={ground - 2.05 * ppm} width={0.9 * ppm} height={2.05 * ppm}
            fill="#141a38" stroke="#46539a" strokeWidth="5" />
          <circle cx={250 + 0.32 * ppm} cy={ground - 1.02 * ppm} r="9" fill="#ffca7a" />
          <line x1={60} x2={2340} y1={ground - 2.05 * ppm} y2={ground - 2.05 * ppm}
            stroke="rgba(255,214,130,0.5)" strokeWidth="3" strokeDasharray="12 9" />
          <Label x={250} y={ground + 52} text="pintu 2,05 m" />
        </g>
        <line x1={60} x2={2340} y1={ground} y2={ground} stroke="rgba(255,214,130,0.55)" strokeWidth="4" />
        {figs.map(({spec, x, label}) => (
          <g key={spec.id}>
            <ellipse cx={x} cy={ground - spec.heightM * ppm / 2} rx="170"
              ry={spec.heightM * ppm / 2 + 40} fill="url(#glow)" opacity="0.5" />
            <line x1={x - 150} x2={x + 150} y1={ground - spec.heightM * ppm}
              y2={ground - spec.heightM * ppm} stroke="rgba(255,120,120,0.85)"
              strokeWidth="3" strokeDasharray="10 7" />
            <SpecFigure spec={spec} x={x} groundY={ground} cameraScale={cam}
              pose="berdiri" frame={frame} />
            <Label x={x} y={ground + 52} text={label} />
          </g>))}
        {/* baris aksi + prop genggam attach tangan */}
        <line x1={60} x2={2340} y1={g2} y2={g2} stroke="rgba(255,214,130,0.55)" strokeWidth="4" />
        <SpecFigure spec={DAMAR_SPEC} x={360} groundY={g2} cameraScale={cam2}
          pose="bawa" frame={frame} />
        <K.Senter x={damarHand.x} y={damarHand.y} s={cam2} frame={frame} nyala={1} getar />
        <Label x={430} y={g2 + 52} text="damar bawa + senter" />
        <SpecFigure spec={PAK_WIRYO_SPEC} x={1080} groundY={g2} cameraScale={cam2}
          pose="bawa" frame={frame} />
        <K.Tongkat x={wiryoHand.x} y={wiryoHand.y} s={cam2} />
        <Label x={1080} y={g2 + 52} text="pak-wiryo + tongkat" />
        <SpecFigure spec={SUSTER_SPEC} x={1620} groundY={g2} cameraScale={cam2}
          pose="pegang-dua" frame={frame} />
        <K.PapanCatat x={susterHand.x} y={susterHand.y} s={cam2} />
        <Label x={1620} y={g2 + 52} text="suster + papan-catat" />
        <SpecFigure spec={DAMAR_SPEC} x={2120} groundY={g2} cameraScale={cam2}
          pose="jalan" walkPhase={1.15} flip frame={frame} />
        <Label x={2120} y={g2 + 52} text="damar jalan flip" />
      </svg>
    </AbsoluteFill>);
};

const Cell: React.FC<{x: number; y: number; label: string; children: React.ReactNode}> =
({x, y, label, children}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="4" y="4" width="792" height="592" fill="#121022" stroke="#2c3260" strokeWidth="3" />
    {children}
    <Label x={400} y={566} text={label} />
  </g>);

export const QcPropRuang13: React.FC = () => {
  const f = useCurrentFrame();
  const cells: {label: string; node: React.ReactNode}[] = [
    {label: 'gedung-rs jendelaMenyala=2', node: <K.GedungRS x={370} y={530} s={0.19} frame={f} wM={9} lit={0.35} jendelaMenyala={2} />},
    {label: 'pintu-ruang 13 cahayaCelah', node: <K.PintuRuang x={400} y={525} s={0.85} frame={f} nomor="13" cahayaCelah={1} />},
    {label: 'pintu-ruang 12 berdebu buka', node: <K.PintuRuang x={400} y={525} s={0.85} frame={f} nomor="12" cahayaCelah={0} buka={0.55} berdebu />},
    {label: 'bel-perawat dering kabelPutus', node: <K.BelPerawat x={360} y={300} s={1.6} frame={f} dering={1} kabelPutus />},
    {label: 'buku-register namaTampil 0,65', node: <K.BukuRegister x={400} y={300} s={1.7} namaTampil={0.65} text="DAMAR" />},
    {label: 'papan-nama-pasien', node: <K.PapanNamaPasien x={400} y={300} s={1.7} text="DAMAR" sub="RUANG 13" />},
    {label: 'senter nyala getar', node: <K.Senter x={170} y={300} s={0.9} frame={f} nyala={1} getar />},
    {label: 'kunci-gantung ayun', node: <K.KunciGantung x={400} y={170} s={2.2} frame={f} />},
    {label: 'kursi-roda karat', node: <K.KursiRoda x={400} y={510} s={1.5} karat={0.8} />},
    {label: 'denah-gedung tanpa 13', node: <K.DenahGedung x={400} y={300} s={1.85} />},
    {label: 'papan-catat', node: <K.PapanCatat x={400} y={490} s={2.4} tulisan={0.7} />},
    {label: 'tongkat', node: <K.Tongkat x={400} y={130} s={1.7} />},
  ];
  return (
    <AbsoluteFill style={{background: '#02030a'}}>
      <svg viewBox="0 0 2400 2400" style={{width: '100%', height: '100%'}}>
        <Defs />
        {cells.map((c, i) => (
          <Cell key={c.label} x={(i % 3) * 800} y={Math.floor(i / 3) * 600} label={c.label}>
            {c.node}
          </Cell>))}
      </svg>
    </AbsoluteFill>);
};
