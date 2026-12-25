import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Sky, Fog, Ground, GROUND} from '../fx/index';
import {SpecFigure} from '../rig/rig2';
import {LARAS_SPEC} from '../characters/spec';
import * as K from '../props/komponen';

/* Sheet katalog komponen 2026-12-20 + adegan uji. Label nama di bawah tiap
   sel; skala tokoh Laras 1,55 m sebagai pembanding di adegan uji. */
const Cell: React.FC<{x: number; y: number; w: number; h: number; label: string;
  children: React.ReactNode}> = ({x, y, w, h, label, children}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="4" y="4" width={w - 8} height={h - 8} fill="#121022" stroke="#2c3260" strokeWidth="3" />
    {children}
    <text x={w / 2} y={h - 22} textAnchor="middle" fontFamily="Arial" fontWeight="700"
      fontSize="34" fill="#ffe9bd">{label}</text>
  </g>);

const Sheet: React.FC<{cells: {label: string; node: (f: number) => React.ReactNode}[]}> = ({cells}) => {
  const frame = useCurrentFrame();
  const cols = 3, cw = 800, ch = 600;
  return (
    <AbsoluteFill style={{background: '#02030a'}}>
      <svg viewBox={`0 0 ${cols * cw} ${Math.ceil(cells.length / cols) * ch}`}
        style={{width: '100%', height: '100%'}}>
        <defs>
          <radialGradient id="glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(255,190,90,0.55)" />
            <stop offset="100%" stopColor="rgba(255,190,90,0)" />
          </radialGradient>
        </defs>
        {cells.map((c, i) => (
          <Cell key={c.label} x={(i % cols) * cw} y={Math.floor(i / cols) * ch}
            w={cw} h={ch} label={c.label}>{c.node(frame)}</Cell>))}
      </svg>
    </AbsoluteFill>);
};

const gy = 500; // garis tanah sel katalog
export const KatalogKereta: React.FC = () => <Sheet cells={[
  {label: 'KeretaGerbong doorOpen+passenger', node: (f) => <K.KeretaGerbong x={400} y={gy} s={0.42} frame={f} lengthM={6.4} doorOpen={0.8} passenger nomor="K1 0 12 34" pantograph />},
  {label: 'KeretaGerbong headlamp moving', node: (f) => <K.KeretaGerbong x={380} y={gy} s={0.42} frame={f} lengthM={6.4} headlamp moving={1} lit={0.9} />},
  {label: 'RelKereta samping', node: () => <K.RelKereta x={400} y={gy - 60} s={0.5} wM={5.6} />},
  {label: 'RelKereta perspektif', node: () => <K.RelKereta x={400} y={gy + 30} s={0.62} variant="perspektif" />},
  {label: 'SinyalKereta merah kedip', node: (f) => <K.SinyalKereta x={400} y={gy} s={0.42} frame={f} lampu="merah" kedip />},
  {label: 'KanopiStasiun', node: (f) => <K.KanopiStasiun x={400} y={gy} s={0.42} frame={f} wM={6.4} />},
  {label: 'PapanStasiun', node: () => <K.PapanStasiun x={400} y={gy + 320} s={0.62} text="MANGGARAI" sub="PERON 3" />},
  {label: 'JamStasiun 23.57', node: () => <K.JamStasiun x={400} y={gy} s={0.42} hour={23} minute={57} />},
  {label: 'LoketStasiun petugas', node: (f) => <K.LoketStasiun x={400} y={gy} s={0.5} frame={f} petugas />},
  {label: 'BangkuPeron + Peron', node: () => <g><K.Peron x={400} y={gy - 70} s={0.5} wM={5.6} basah={0.7} /><K.BangkuPeron x={400} y={gy - 110} s={0.62} /></g>},
  {label: 'TiangLampuPeron', node: (f) => <K.TiangLampuPeron x={400} y={gy} s={0.42} frame={f} />},
]} />;

export const KatalogKendaraanBangunan: React.FC = () => <Sheet cells={[
  {label: 'Mobil sedan', node: (f) => <K.Mobil x={400} y={gy} s={0.34} frame={f} penumpang />},
  {label: 'Mobil angkot', node: (f) => <K.Mobil x={400} y={gy} s={0.34} frame={f} variant="angkot" text="KAMPUNG MELAYU" />},
  {label: 'Mobil pikap', node: (f) => <K.Mobil x={400} y={gy} s={0.34} frame={f} variant="pikap" />},
  {label: 'Becak penumpang', node: (f) => <K.Becak x={400} y={gy} s={0.55} frame={f} penumpang />},
  {label: 'Perahu layar+lentera', node: (f) => <K.Perahu x={400} y={gy - 60} s={0.34} frame={f} lentera nelayan />},
  {label: 'Sepeda', node: (f) => <K.Sepeda x={400} y={gy} s={0.62} frame={f} />},
  {label: 'RumahKampung panggung', node: () => <K.RumahKampung x={400} y={gy} s={0.36} wM={5.4} />},
  {label: 'Sekolah', node: (f) => <K.Sekolah x={380} y={gy} s={0.32} frame={f} wM={6.4} text="SDN 03 MELATI" />},
  {label: 'Masjid+menara', node: () => <K.Masjid x={360} y={gy} s={0.3} wM={5.2} />},
  {label: 'PosRonda kentongan', node: (f) => <K.PosRonda x={400} y={gy} s={0.5} frame={f} />},
  {label: 'GerbangKampung', node: () => <K.GerbangKampung x={400} y={gy} s={0.4} text="DESA SUKAMAJU" />},
  {label: 'Jembatan gantung', node: () => <K.Jembatan x={400} y={gy + 40} s={0.42} wM={6.4} variant="gantung" />},
]} />;

export const KatalogAlamInterior: React.FC = () => <Sheet cells={[
  {label: 'Beringin akar gantung', node: (f) => <K.Beringin x={400} y={gy} s={0.24} frame={f} hM={6.4} />},
  {label: 'Sawah teras', node: (f) => <K.Sawah x={400} y={gy - 90} s={0.4} frame={f} wM={6} />},
  {label: 'Sungai', node: (f) => <K.Sungai x={400} y={gy - 90} s={0.46} frame={f} wM={6} />},
  {label: 'KebunTeh', node: (f) => <K.KebunTeh x={400} y={gy - 30} s={0.46} frame={f} wM={6} />},
  {label: 'Pantai kelapa', node: (f) => <K.Pantai x={400} y={gy - 40} s={0.4} frame={f} wM={6} />},
  {label: 'Dapur tungku+panci', node: (f) => <K.Dapur x={330} y={gy} s={0.62} frame={f} />},
  {label: 'Loteng', node: (f) => <K.Loteng x={400} y={gy} s={0.46} frame={f} wM={5.6} />},
  {label: 'Tangga', node: () => <K.Tangga x={180} y={gy} s={0.62} langkah={8} />},
  {label: 'JendelaTerali sosok', node: () => <K.JendelaTerali x={400} y={gy} s={0.62} sosok={0.9} />},
  {label: 'CerminBesar pantulan', node: () => <K.CerminBesar x={400} y={gy} s={0.62} pantulan={0.95} retak={0.7} />},
  {label: 'Lemari buka', node: () => <K.Lemari x={400} y={gy} s={0.62} buka={0.85} />},
]} />;

export const KatalogPropertiForeground: React.FC = () => <Sheet cells={[
  {label: 'Payung hujan', node: (f) => <K.Payung x={400} y={330} s={0.85} frame={f} hujan />},
  {label: 'Karcis stempel', node: () => <K.Karcis x={400} y={300} s={1.5} stempel />},
  {label: 'Keris kilau', node: (f) => <K.Keris x={400} y={360} s={1.1} frame={f} kilau={0.9} rot={14} />},
  {label: 'Topeng seram', node: () => <K.Topeng x={400} y={300} s={1.15} />},
  {label: 'Boneka miring', node: () => <K.Boneka x={400} y={gy} s={0.95} miring={16} mata="merah" />},
  {label: 'TeleponKabel dering', node: (f) => <K.TeleponKabel x={400} y={320} s={1.15} frame={f} dering gagangNaik={0.4} />},
  {label: 'Kendi retak', node: () => <K.Kendi x={400} y={gy} s={1.15} retak={0.9} />},
  {label: 'SapuLidi', node: () => <K.SapuLidi x={360} y={120} s={0.72} />},
  {label: 'Cangkul', node: () => <K.Cangkul x={340} y={110} s={0.72} />},
  {label: 'PilarForeground', node: () => <K.PilarForeground x={400} y={gy + 40} s={0.42} blur={1} />},
  {label: 'DaunPisangForeground', node: (f) => <K.DaunPisangForeground x={60} y={120} s={0.5} frame={f} />},
  {label: 'TiangListrik+kabel', node: () => <K.TiangListrik x={150} y={gy} s={0.26} hM={6.6} kabelM={5.4} />},
  {label: 'SemakForeground', node: (f) => <K.SemakForeground x={400} y={gy + 30} s={0.72} frame={f} />},
]} />;

/* Adegan uji 1080x1920: komponen dirakit, Laras pembanding skala. */
const Scene: React.FC<{children: (f: number) => React.ReactNode}> = ({children}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#02030a'}}>
      <svg viewBox="0 0 1080 1920" style={{width: '100%', height: '100%'}}>
        <Sky frame={frame} />
        {children(frame)}
        <Fog frame={frame} />
      </svg>
    </AbsoluteFill>);
};
const laras = (x: number, flip = false) => (
  <SpecFigure spec={LARAS_SPEC} pose="berdiri" x={x} groundY={GROUND} cameraScale={1} flip={flip} frame={30} />);

export const AdeganPeronKereta: React.FC = () => <Scene>{(f) => (<g>
  <K.KanopiStasiun x={540} y={GROUND - 30} s={0.8} frame={f} wM={6.8} />
  <K.JamStasiun x={905} y={GROUND} s={0.55} hour={23} minute={57} />
  <K.KeretaGerbong x={560} y={GROUND - 120} s={0.62} frame={f} lengthM={6.6} doorOpen={0.9} passenger nomor="K1 0 12 34" pantograph />
  <K.RelKereta x={560} y={GROUND - 118} s={0.62} wM={6.6} />
  <K.PapanStasiun x={540} y={GROUND + 300} s={0.52} text="MANGGARAI" sub="PERON 3" />
  <K.Peron x={540} y={GROUND + 130} s={0.92} wM={6.8} basah={0.7} />
  <K.BangkuPeron x={180} y={GROUND + 96} s={0.8} />
  <K.SinyalKereta x={985} y={GROUND + 60} s={0.62} frame={f} lampu="merah" kedip />
  {laras(430)}
  <K.PilarForeground x={60} y={GROUND + 190} s={1.05} blur={3} />
  <K.SemakForeground x={930} y={GROUND + 210} s={0.9} frame={f} />
</g>)}</Scene>;

export const AdeganJalanKampung: React.FC = () => <Scene>{(f) => (<g>
  <Ground road />
  <K.TiangListrik x={120} y={GROUND} s={0.78} hM={6.8} kabelM={5.6} />
  <K.RumahKampung x={760} y={GROUND} s={0.72} wM={5.2} />
  <K.PosRonda x={250} y={GROUND} s={0.72} frame={f} />
  <K.Mobil x={540} y={GROUND + 55} s={0.46} frame={f} variant="angkot" text="KAMPUNG MELAYU" penumpang />
  <K.Becak x={185} y={GROUND + 95} s={0.55} frame={f} penumpang />
  {laras(930, true)}
  <K.DaunPisangForeground x={-40} y={60} s={0.95} frame={f} />
  <K.SemakForeground x={150} y={GROUND + 215} s={1} frame={f} />
</g>)}</Scene>;

export const AdeganKuburanBeringin: React.FC = () => <Scene>{(f) => (<g>
  <Ground />
  <K.Beringin x={300} y={GROUND} s={0.85} frame={f} hM={6.6} />
  <K.Masjid x={800} y={GROUND} s={0.5} wM={5} lit={0.35} />
  <K.GerbangKampung x={770} y={GROUND + 30} s={0.5} text="MAKAM DESA" lit={0.4} />
  {laras(560)}
  <K.Boneka x={660} y={GROUND + 40} s={0.8} miring={18} mata="merah" />
  <K.Kendi x={480} y={GROUND + 46} s={0.9} />
  <K.SemakForeground x={920} y={GROUND + 215} s={1.05} frame={f} />
  <K.DaunPisangForeground x={1090} y={50} s={0.9} frame={f} flip />
</g>)}</Scene>;

export const AdeganInteriorKamar: React.FC = () => <Scene>{(f) => (<g>
  <rect x="-100" y="240" width="1280" height={GROUND - 240} fill="#0e1229" />
  <rect x="-100" y={GROUND} width="1280" height="420" fill="#0a0c16" />
  <K.JendelaTerali x={250} y={GROUND} s={0.95} sosok={0.85} lit={0.5} />
  <K.CerminBesar x={830} y={GROUND} s={0.95} pantulan={0.95} retak={0.6} />
  <K.Lemari x={580} y={GROUND} s={0.85} buka={0.7} />
  <K.Dapur x={135} y={GROUND + 60} s={0.5} frame={f} />
  <K.TeleponKabel x={900} y={GROUND - 560} s={0.55} frame={f} dering />
  {laras(430)}
  <K.Payung x={690} y={GROUND - 720} s={0.6} frame={f} buka={0.35} />
  <K.Topeng x={120} y={520} s={0.85} rot={-8} />
</g>)}</Scene>;

/* ===== KATALOG ACTION 2026-12-20: 3 frame (awal-tengah-akhir) per action.
   Siklus (jalan/lari/kayuh/dll) memakai phase; satu-kali memakai progress. */
import {SPEC_ACTIONS, SpecAction} from '../rig/rig2';
import {PAK_DARMA_SPEC} from '../characters/spec';
const CYCLIC: SpecAction[] = ['jalan', 'lari', 'melambai', 'merangkak', 'naik-tangga',
  'mengayuh-sepeda', 'mendayung-perahu', 'jinjit', 'menyeret-kaki', 'melayang',
  'merayap-dinding', 'merayap-langit-langit', 'menggendong', 'menangis'];
const ActionSheet: React.FC<{from: number; to: number}> = ({from, to}) => {
  const frame = useCurrentFrame();
  const acts = SPEC_ACTIONS.slice(from, to);
  const cols = 3, cw = 800, ch = 620;
  return (
    <AbsoluteFill style={{background: '#02030a'}}>
      <svg viewBox={`0 0 ${cols * cw} ${Math.ceil(acts.length / cols) * ch}`}
        style={{width: '100%', height: '100%'}}>
        {acts.map((a, i) => {
          const cx = (i % cols) * cw, cy = Math.floor(i / cols) * ch;
          const spec = i % 2 === 0 ? LARAS_SPEC : PAK_DARMA_SPEC;
          return (
            <Cell key={a} x={cx} y={cy} w={cw} h={ch} label={a}>
              <rect x="10" y="10" width={cw - 20} height={ch - 80} fill="#1a1730" />
              {[0, 0.5, 1].map((q, j) => (
                <g key={j}>
                  <line x1={55 + j * 245} y1={ch - 110} x2={285 + j * 245} y2={ch - 110}
                    stroke="#3a4070" strokeWidth="4" />
                  <SpecFigure spec={spec} x={165 + j * 245} groundY={ch - 110}
                    cameraScale={0.7} frame={frame + j * 7}
                    action={a}
                    actionProgress={CYCLIC.includes(a) ? 1 : q}
                    actionPhase={CYCLIC.includes(a) ? q * Math.PI * 1.4 : 0} />
                </g>))}
            </Cell>);
        })}
      </svg>
    </AbsoluteFill>);
};
export const KatalogActionA: React.FC = () => <ActionSheet from={0} to={12} />;
export const KatalogActionB: React.FC = () => <ActionSheet from={12} to={24} />;
export const KatalogActionC: React.FC = () => <ActionSheet from={24} to={40} />;

/* Crop kaki+tangan action kunci (zoom) */
export const CropKakiTangan: React.FC = () => {
  const frame = useCurrentFrame();
  const cells: {label: string; node: React.ReactNode}[] = [
    {label: 'jalan kaki', node: <SpecFigure spec={LARAS_SPEC} x={400} groundY={560} cameraScale={1.5} frame={frame} action="jalan" actionPhase={1.1} />},
    {label: 'lari kaki', node: <SpecFigure spec={LARAS_SPEC} x={400} groundY={560} cameraScale={1.5} frame={frame} action="lari" actionPhase={2.2} />},
    {label: 'jongkok lutut', node: <SpecFigure spec={PAK_DARMA_SPEC} x={400} groundY={560} cameraScale={1.5} frame={frame} action="jongkok" />},
    {label: 'menggenggam tangan', node: <SpecFigure spec={LARAS_SPEC} x={330} groundY={900} cameraScale={1.7} frame={frame} action="menggenggam" actionProgress={1} />},
    {label: 'meraih tangan', node: <SpecFigure spec={LARAS_SPEC} x={300} groundY={900} cameraScale={1.7} frame={frame} action="meraih" actionProgress={0.9} />},
    {label: 'berdoa tangan', node: <SpecFigure spec={PAK_DARMA_SPEC} x={380} groundY={920} cameraScale={1.7} frame={frame} action="berdoa" />},
  ];
  return (
    <AbsoluteFill style={{background: '#02030a'}}>
      <svg viewBox="0 0 2400 1240" style={{width: '100%', height: '100%'}}>
        {cells.map((c, i) => (
          <Cell key={c.label} x={(i % 3) * 800} y={Math.floor(i / 3) * 620} w={800} h={620} label={c.label}>
            <rect x="10" y="10" width="780" height="540" fill="#1a1730" />
            {c.node}
          </Cell>))}
      </svg>
    </AbsoluteFill>);
};

/* Clip uji gerakan gabungan 14 dtk: jalan->berhenti->menoleh->meraih->
   menggenggam->duduk->berdiri->lari, blend antar-action. */
const CLIP_SEQ: {a: SpecAction; dur: number}[] = [
  {a: 'jalan', dur: 75}, {a: 'berhenti-mendadak', dur: 45},
  {a: 'menoleh-belakang', dur: 45}, {a: 'meraih', dur: 45},
  {a: 'menggenggam', dur: 40}, {a: 'jongkok', dur: 45},
  {a: 'berdiri-dari-jongkok', dur: 40}, {a: 'lari', dur: 75},
];
export const CLIP_ACTION_FRAMES = CLIP_SEQ.reduce((n, s) => n + s.dur, 0);
export const ClipUjiAction: React.FC = () => {
  const frame = useCurrentFrame();
  let acc = 0, idx = 0, local = frame;
  for (let i = 0; i < CLIP_SEQ.length; i++) {
    if (frame < acc + CLIP_SEQ[i].dur) { idx = i; local = frame - acc; break; }
    acc += CLIP_SEQ[i].dur; idx = i; local = CLIP_SEQ[i].dur - 1;
  }
  const cur = CLIP_SEQ[idx];
  const p = local / cur.dur;
  const blend = idx > 0 && local < 12 ? local / 12 : 1;
  const moving = cur.a === 'jalan' || cur.a === 'lari';
  const x = 300 + (idx === 0 ? p * 260 : idx === CLIP_SEQ.length - 1 ? 260 + p * 340 : 260);
  return (
    <AbsoluteFill style={{background: '#0d0b1e'}}>
      <svg viewBox="0 0 1080 1920" style={{width: '100%', height: '100%'}}>
        <Sky frame={frame} />
        <Ground />
        <K.Beringin x={150} y={GROUND} frame={frame} s={0.75} hM={6} />
        <K.TiangLampuPeron x={930} y={GROUND} frame={frame} s={0.9} lit={1} />
        <SpecFigure spec={LARAS_SPEC} x={x} groundY={GROUND} cameraScale={1.35}
          frame={frame} action={cur.a}
          actionProgress={moving ? 1 : p}
          actionPhase={frame / 30 * (cur.a === 'lari' ? 9.5 : 5.6)}
          actionFrom={idx > 0 ? CLIP_SEQ[idx - 1].a : undefined}
          actionBlend={blend} />
        <text x="540" y="240" textAnchor="middle" fontFamily="Arial" fontWeight="700"
          fontSize="54" fill="#ffe9bd">{cur.a}</text>
        <Fog frame={frame} />
      </svg>
    </AbsoluteFill>);
};
