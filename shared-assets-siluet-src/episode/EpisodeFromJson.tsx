import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Background} from '../backgrounds/index';
import {Character, VARIANT_HEIGHT} from '../characters/index';
import {OilLamp, Lantern, Basket, Bucket, Motor, Helmet, Phone, Money,
  Fence, Gate, Tree, House, Well, Warung, StreetLamp} from '../props/index';
import {KelirScreen, WayangPuppet, BlencongLamp, WayangBox, PendapaPillar, FloorMat,
  DoorFrame, WindowFrame, FramedPhoto, Sesaji, WallClock, Bed, TableChair, Letter, Bag,
  Curtain, InteriorLamp, AlleyHouse, AlleyWall, AnalogCamera, CameraFlash, FilmRoll,
  PhotoPrint, Safelight, PhotoLine, WaterBasin, RitualCandle, PigSilhouette, MudTracks,
  Torch, ClothBundle, Tombstone, GraveMound, FrangipaniTree, BigTree, FlowerBasket,
  CemeteryFence, GroundFog, ShadowFigure} from '../props/remake';
import {KeretaGerbong, PintuGerbong, RelKereta, SinyalKereta, KanopiStasiun, PapanStasiun,
  JamStasiun, LoketStasiun, BangkuPeron, Peron, TiangLampuPeron, Mobil, Becak,
  Perahu, Sepeda, RumahKampung, Sekolah, Masjid, PosRonda, GerbangKampung,
  Jembatan, Beringin, Sawah, Sungai, KebunTeh, Pantai, Dapur, Loteng, Tangga,
  JendelaTerali, CerminBesar, Lemari, Payung, Karcis, Keris, Topeng, Boneka,
  TeleponKabel, Kendi, SapuLidi, Cangkul, PilarForeground,
  DaunPisangForeground, TiangListrik, SemakForeground, Sandal, Jemuran, BayanganPanjang,
  GedungRS, PintuRuang, BelPerawat, BukuRegister, PapanNamaPasien, Senter,
  KunciGantung, KursiRoda, DenahGedung, PapanCatat, Tongkat} from '../props/komponen';
import {CharacterShadow, poseHandWorld, Pose} from '../rig/poses';
import {CHARACTER_SPECS, specHeightPx, PX_PER_M} from '../characters/spec';
import {SpecFigure, SpecPose, specHandWorld, walkPhaseFromDistance} from '../rig/rig2';
import {TitleBar, Subtitle} from '../ui/index';
import {EpisodeJson, EpisodeProp, EpisodeCharacter, episodeDurationSec} from './schema';
import {THEME} from '../theme';

/* Renderer episode resmi: hanya dari JSON + audio + pilihan aset library.
   Tidak ada komponen visual episode di luar library.
   Anchor prop genggam: prop.attach menempelkan prop ke tangan karakter
   (attachTo = index karakter). Offset origin per prop di ATTACH_OFFSET:
   keranjang/baskom/tas origin di bawah gagang -> digeser turun dari tangan;
   lampu/obor/kamera origin = titik genggam/tengah -> tanpa offset. */
const ATTACH_OFFSET: Record<string, {x: number; y: number}> = {
  'basket': {x: 0, y: 150}, 'keranjang-bunga': {x: 0, y: 158},
  'baskom': {x: 0, y: 58}, 'tas': {x: 0, y: 128}, 'bucket': {x: 0, y: 140},
  'wayang': {x: 0, y: 0}, 'obor': {x: 0, y: 10},
};

/* Gerak terinterpolasi 2026-12-20: nilai bergerak selama scene dengan
   jendela progres + profil ease. Tanpa field *End = diam (lama). */
export const moveProg = (progress: number, from = 0, to = 1,
  ease: 'linear' | 'in' | 'out' | 'inout' = 'inout') => {
  const p = Math.max(0, Math.min(1, (progress - from) / Math.max(0.0001, to - from)));
  return ease === 'linear' ? p : ease === 'in' ? p * p
    : ease === 'out' ? 1 - (1 - p) * (1 - p) : p * p * (3 - 2 * p);
};
const lerpN = (a: number, b: number | undefined, p: number) =>
  b === undefined ? a : a + (b - a) * p;
/** progres action tokoh: jendela progressFrom/progressTo menang atas rentang lama */
const actionProgOf = (c: EpisodeCharacter, prog: number) =>
  c.progressFrom !== undefined || c.progressTo !== undefined
    ? moveProg(prog, c.progressFrom ?? 0, c.progressTo ?? 1, 'inout')
    : c.actionProgressFrom !== undefined || c.actionProgressTo !== undefined
      ? lerpN(c.actionProgressFrom ?? 0, c.actionProgressTo ?? 1, prog)
      : c.actionProgress ?? prog;
/** blend transisi tokoh: jendela blendFrom/blendTo menang atas rentang lama */
const LOCOMOTION = ['jalan', 'lari', 'jinjit', 'menyeret-kaki',
  'terkejut-mundur', 'merangkak', 'naik-tangga', 'melayang'];
/** Tokoh lokomosi dengan jendela travel: sebelum berangkat & sesudah tiba
    ia diam-bernapas (blend 0,35 dtk), bukan membeku di pose langkah dan
    bukan berjalan slow-motion sepanjang scene. Hanya bila episode tidak
    menentukan actionFrom sendiri. */
const effectiveAction = (c: EpisodeCharacter, prog: number, sceneDurSec: number):
  {action?: string; actionFrom?: string; blend?: number} => {
  const base = {action: c.specAction, actionFrom: c.actionFrom,
    blend: actionBlendOf(c, prog)};
  if (!c.specAction || !LOCOMOTION.includes(c.specAction) || c.actionFrom
      || (c.moveFrom === undefined && c.moveTo === undefined)) return base;
  const from = c.moveFrom ?? 0, to = c.moveTo ?? 1;
  const bw = Math.min(0.2, 0.35 / Math.max(0.1, sceneDurSec));
  if (prog < from) return {action: 'diam-bernapas'};
  if (prog < from + bw) return {action: c.specAction,
    actionFrom: 'diam-bernapas', blend: (prog - from) / bw};
  if (prog <= to) return {action: c.specAction};
  if (prog < to + bw) return {action: 'diam-bernapas',
    actionFrom: c.specAction, blend: (prog - to) / bw};
  return {action: 'diam-bernapas'};
};
const actionBlendOf = (c: EpisodeCharacter, prog: number) =>
  c.blendFrom !== undefined || c.blendTo !== undefined
    ? moveProg(prog, c.blendFrom ?? 0, c.blendTo ?? 1, 'inout')
    : c.actionBlend === undefined && c.actionBlendEnd === undefined
      ? undefined : lerpN(c.actionBlend ?? 0, c.actionBlendEnd, prog);

const num = (v: unknown, d: number) => (typeof v === 'number' ? v : d);
const str = <T extends string>(v: unknown, d: T): T => (typeof v === 'string' ? v as T : d);
const bool = (v: unknown, d: boolean) => (typeof v === 'boolean' ? v : d);

export const poseOf = (c: EpisodeCharacter): Pose => {
  if (c.pose) return c.pose as Pose;
  switch (c.action) {
    case 'jalan': return 'jalan';
    case 'menunjuk': return 'menunjuk';
    case 'memegang': return 'pegang-dua';
    case 'membawa': return 'bawa';
    case 'menggendong': return 'gendong';
    case 'menarik': return 'tarik';
    case 'melindungi-api': return 'duduk-bersila';
    default: return c.walk ? 'jalan' : 'berdiri';
  }
};
export const charHeight = (c: EpisodeCharacter) =>
  c.spec && CHARACTER_SPECS[c.spec]
    ? specHeightPx(CHARACTER_SPECS[c.spec], c.cameraScale ?? 1)
    : VARIANT_HEIGHT[c.variant ?? 'laki'] * (c.scale ?? 1);

/** Pose preset rig berspek dari JSON (pose langsung, atau action). */
export const specPoseOf = (c: EpisodeCharacter): SpecPose => {
  if (c.pose) return c.pose as SpecPose;
  switch (c.action) {
    case 'jalan': return 'jalan';
    case 'menunjuk': return 'menunjuk';
    case 'memanggil': return 'memanggil';
    case 'membawa': return 'bawa';
    case 'memegang': return 'pegang-dua';
    default: return c.walk ? 'jalan' : 'berdiri';
  }
};
export const isSpecWalking = (c: EpisodeCharacter) =>
  specPoseOf(c) === 'jalan' || (specPoseOf(c) === 'bawa' && c.action === 'jalan');

const Prop: React.FC<{p: EpisodeProp; frame: number; chars: EpisodeCharacter[];
  charXs?: number[]; travels?: {x: number; walkPhase: number; walking: boolean}[];
  progress?: number; charYs?: number[]; charScales?: number[]}> =
({p: p0, frame, chars, charXs, travels, progress = 0, charYs, charScales}) => {
  const mp = moveProg(progress, p0.moveFrom ?? 0, p0.moveTo ?? 1, p0.ease ?? 'inout');
  const st: Record<string, number | string | boolean> = {...(p0.state ?? {})};
  for (const [k, v] of Object.entries(p0.stateEnd ?? {}))
    st[k] = lerpN(typeof st[k] === 'number' ? st[k] as number : 0, v, mp);
  const p: EpisodeProp = {...p0, state: st,
    rot: p0.rot === undefined && p0.rotEnd === undefined ? undefined
      : lerpN(p0.rot ?? 0, p0.rotEnd, mp)};
  let x = lerpN(p.x, p.xEnd, mp), y = lerpN(p.y ?? THEME.groundY, p.yEnd, mp);
  const s = lerpN(p.s ?? 1, p.sEnd, mp);
  if (p.attach) {
    const c = chars[p.attachTo ?? 0];
    if (c) {
      const which = p.attach === 'dua-tangan' ? 'both' : p.attach === 'tangan-jauh' ? 'far' : 'near';
      const cx = charXs?.[p.attachTo ?? 0] ?? c.x;
      const anchor = c.spec && CHARACTER_SPECS[c.spec]
        ? specHandWorld(CHARACTER_SPECS[c.spec], specPoseOf(c), which,
            {x: cx, groundY: charYs?.[p.attachTo ?? 0] ?? c.y ?? THEME.groundY,
             cameraScale: charScales?.[p.attachTo ?? 0] ?? c.cameraScale ?? 1,
             flip: c.flip ?? (c.xEnd !== undefined && c.xEnd < c.x),
             walkPhase: travels?.[p.attachTo ?? 0]?.walkPhase ?? 0, frame,
             action: c.specAction ? {action: (effectiveAction(c, progress, 5).action ?? c.specAction) as never,
               progress: actionProgOf(c, progress),
               phase: travels?.[p.attachTo ?? 0]?.walkPhase ?? 0,
               amplitude: c.amplitude} : undefined})
        : poseHandWorld(poseOf(c), which,
            {x: cx, groundY: charYs?.[p.attachTo ?? 0] ?? c.y ?? THEME.groundY, h: charHeight(c), flip: c.flip});
      const off = ATTACH_OFFSET[p.id] ?? {x: 0, y: 0};
      x = anchor.x + off.x * s * (c.flip ? -1 : 1);
      y = anchor.y + off.y * s;
    }
  }
  const flip = p.flip;
  switch (p.id) {
    case 'oil-lamp': return <OilLamp x={x} y={y} frame={frame} s={s} />;
    case 'lantern': return <Lantern x={x} y={y} frame={frame} s={s} />;
    case 'basket': return <Basket x={x} y={y} s={s} />;
    case 'bucket': return <Bucket x={x} y={y} s={s} full={num(st.full, 0.8)} />;
    case 'motor': return <Motor x={x} frame={frame} s={s} />;
    case 'helmet': return <Helmet x={x} y={y} s={s} />;
    case 'phone': return <Phone x={x} y={y} s={s} />;
    case 'money': return <Money x={x} y={y} s={s} />;
    case 'fence': return <Fence x={x} w={num(st.w, 380)} s={s} />;
    case 'gate': return <Gate x={x} s={s} open={num(st.open, 0)} />;
    case 'tree': return <Tree x={x} frame={frame} s={s} banana={bool(st.banana, false)} />;
    case 'house': return <House x={x} lit={bool(st.lit, true)} s={s} doorOpen={num(st.doorOpen, 0)} />;
    case 'well': return <Well x={x} frame={frame} s={s} />;
    case 'warung': return <Warung x={x} frame={frame} s={s} />;
    case 'street-lamp': return <StreetLamp x={x} frame={frame} s={s} flicker={num(st.flicker, 0)} />;
    case 'kelir': return <KelirScreen x={x} y={y} frame={frame} s={s}
      lit={num(st.lit, 1)} shadow={str(st.shadow, 'dua')} />;
    case 'wayang': return <WayangPuppet x={x} y={y} frame={frame} s={s}
      variant={str(st.variant, 'arjuna')} />;
    case 'blencong': return <BlencongLamp x={x} y={y} frame={frame} s={s} level={num(st.level, 1)} />;
    case 'kotak-wayang': return <WayangBox x={x} y={y} frame={frame} s={s}
      open={num(st.open, 0)} puppet={bool(st.puppet, false)} />;
    case 'tiang-pendapa': return <PendapaPillar x={x} y={y} s={s} />;
    case 'tikar': return <FloorMat x={x} y={y} s={s} w={num(st.w, 484)} />;
    case 'pintu': return <DoorFrame x={x} y={y} frame={frame} s={s}
      open={num(st.open, 0)} light={num(st.light, 0)} />;
    case 'jendela': return <WindowFrame x={x} y={y} frame={frame} s={s}
      lit={num(st.lit, 0)} figure={num(st.figure, 0)} curtain={bool(st.curtain, false)} />;
    case 'foto-bingkai': return <FramedPhoto x={x} y={y} s={s}
      variant={str(st.variant, 'perempuan')} tilt={num(st.tilt, 0)} />;
    case 'sesaji': return <Sesaji x={x} y={y} frame={frame} s={s} />;
    case 'jam-dinding': return <WallClock x={x} y={y} frame={frame} s={s}
      hour={num(st.hour, 0)} minute={num(st.minute, 0)} />;
    case 'ranjang': return <Bed x={x} y={y} s={s} blanket={bool(st.blanket, true)} />;
    case 'meja-kursi': return <TableChair x={x} y={y} frame={frame} s={s}
      variant={str(st.variant, 'meja-kursi')} />;
    case 'surat': return <Letter x={x} y={y} s={s} rot={p.rot ?? num(st.rot, -6)} />;
    case 'tas': return <Bag x={x} y={y} frame={frame} s={s} />;
    case 'tirai': return <Curtain x={x} y={y} frame={frame} s={s} open={num(st.open, 0)} />;
    case 'lampu-interior': return <InteriorLamp x={x} y={y} frame={frame} s={s}
      variant={str(st.variant, 'gantung')} level={num(st.level, 1)} />;
    case 'rumah-gang': return <AlleyHouse x={x} y={y} frame={frame} s={s}
      lit={num(st.lit, 1)} windowFigure={num(st.windowFigure, 0)} doorOpen={num(st.doorOpen, 0)} />;
    case 'dinding-gang': return <AlleyWall x={x} y={y} frame={frame} s={s}
      w={num(st.w, 420)} laundry={bool(st.laundry, true)} />;
    case 'kamera-analog': return <AnalogCamera x={x} y={y} frame={frame} s={s}
      flash={num(st.flash, 0)} strap={bool(st.strap, false)} />;
    case 'kilat': return <CameraFlash x={x} y={y} s={s} level={num(st.level, 1)} />;
    case 'rol-film': return <FilmRoll x={x} y={y} s={s} rot={p.rot ?? 0} />;
    case 'foto-cetak': return <PhotoPrint x={x} y={y} s={s}
      variant={str(st.variant, 'jendela-menyala')} rot={p.rot ?? -4} />;
    case 'safelight': return <Safelight x={x} y={y} frame={frame} s={s} level={num(st.level, 1)} />;
    case 'tali-foto': return <PhotoLine x={x} y={y} frame={frame} s={s}
      w={num(st.w, 640)} variant={str(st.variant, 'jendela-menyala')} />;
    case 'baskom': return <WaterBasin x={x} y={y} frame={frame} s={s} ripple={num(st.ripple, 0.5)} />;
    case 'lilin': return <RitualCandle x={x} y={y} frame={frame} s={s} level={num(st.level, 1)} />;
    case 'babi': return <PigSilhouette x={x} y={y} frame={frame} s={s}
      walk={num(st.walk, 0)} flip={flip} />;
    case 'jejak-lumpur': return <MudTracks x={x} y={y} s={s}
      n={num(st.n, 6)} dir={num(st.dir, 1) < 0 ? -1 : 1} />;
    case 'obor': return <Torch x={x} y={y} frame={frame} s={s}
      level={num(st.level, 1)} tilt={num(st.tilt, 8)} />;
    case 'bundel-kain': return <ClothBundle x={x} y={y} frame={frame} s={s} spread={num(st.spread, 0)} />;
    case 'nisan': return <Tombstone x={x} y={y} s={s}
      variant={str(st.variant, 'bulat')} tilt={num(st.tilt, 0)} />;
    case 'gundukan': return <GraveMound x={x} y={y} s={s}
      flowers={num(st.flowers, 0.6)} ribbon={bool(st.ribbon, false)} />;
    case 'kamboja': return <FrangipaniTree x={x} y={y} frame={frame} s={s} bloom={num(st.bloom, 0.85)} />;
    case 'pohon-besar': return <BigTree x={x} y={y} frame={frame} s={s} />;
    case 'keranjang-bunga': return <FlowerBasket x={x} y={y} s={s} full={num(st.full, 1)} />;
    case 'pagar-makam': return <CemeteryFence x={x} y={y} s={s} w={num(st.w, 760)} />;
    case 'kabut-tanah': return <GroundFog x={x} y={y} frame={frame} s={s}
      w={num(st.w, 1200)} density={num(st.density, 1)} />;
    case 'sosok-ancaman': return <ShadowFigure x={x} y={y} frame={frame} s={s}
      opacity={num(st.opacity, 0.72)} hover={num(st.hover, 26)}
      eyes={bool(st.eyes, false)} longHair={bool(st.longHair, true)} flip={flip} />;
    case 'kereta-gerbong': return <KeretaGerbong x={x} y={y} frame={frame} s={s} flip={flip}
      lengthM={num(st.lengthM, 6)} doorOpen={num(st.doorOpen, 0)} lit={num(st.lit, 1)}
      passenger={bool(st.passenger, false)} moving={num(st.moving, 0)}
      headlamp={bool(st.headlamp, false)} nomor={typeof st.nomor === 'string' ? st.nomor : undefined}
      pantograph={bool(st.pantograph, false)} />;
    case 'pintu-gerbong': return <PintuGerbong x={x} y={y} frame={frame} s={s} flip={flip}
      open={num(st.open, 0)} lit={num(st.lit, 1)} interior={bool(st.interior, false)} />;
    case 'rel-kereta': return <RelKereta x={x} y={y} s={s} flip={flip} wM={num(st.wM, 6)}
      variant={str(st.variant, 'samping')} />;
    case 'sinyal-kereta': return <SinyalKereta x={x} y={y} frame={frame} s={s} flip={flip}
      lampu={str(st.lampu, 'merah')} kedip={bool(st.kedip, false)} />;
    case 'kanopi-stasiun': return <KanopiStasiun x={x} y={y} frame={frame} s={s} flip={flip}
      wM={num(st.wM, 6)} lit={num(st.lit, 1)} tiang={num(st.tiang, 3)} />;
    case 'papan-stasiun': return <PapanStasiun x={x} y={y} s={s} flip={flip}
      text={typeof st.text === 'string' ? st.text : 'STASIUN'}
      sub={typeof st.sub === 'string' ? st.sub : undefined} lit={num(st.lit, 1)} />;
    case 'jam-stasiun': return <JamStasiun x={x} y={y} s={s} flip={flip}
      hour={num(st.hour, 23)} minute={num(st.minute, 57)} lit={num(st.lit, 1)} />;
    case 'loket-stasiun': return <LoketStasiun x={x} y={y} frame={frame} s={s} flip={flip}
      lit={num(st.lit, 1)} petugas={bool(st.petugas, false)} tutup={num(st.tutup, 0)}
      text={typeof st.text === 'string' ? st.text : 'LOKET'} />;
    case 'bangku-peron': return <BangkuPeron x={x} y={y} s={s} flip={flip} wM={num(st.wM, 1.8)} />;
    case 'peron': return <Peron x={x} y={y} s={s} flip={flip} wM={num(st.wM, 6)} basah={num(st.basah, 0)} />;
    case 'tiang-lampu-peron': return <TiangLampuPeron x={x} y={y} frame={frame} s={s} flip={flip}
      lit={num(st.lit, 1)} kedip={bool(st.kedip, false)} />;
    case 'mobil': return <Mobil x={x} y={y} frame={frame} s={s} flip={flip}
      variant={str(st.variant, 'sedan')} lampOn={bool(st.lampOn, true)}
      moving={num(st.moving, 0)} penumpang={bool(st.penumpang, false)}
      text={typeof st.text === 'string' ? st.text : undefined} />;
    case 'becak': return <Becak x={x} y={y} frame={frame} s={s} flip={flip}
      moving={num(st.moving, 0)} penumpang={bool(st.penumpang, false)} atap={num(st.atap, 1)} />;
    case 'perahu': return <Perahu x={x} y={y} frame={frame} s={s} flip={flip}
      layar={num(st.layar, 0.6)} lentera={bool(st.lentera, false)}
      ombak={num(st.ombak, 1)} nelayan={bool(st.nelayan, false)} />;
    case 'sepeda': return <Sepeda x={x} y={y} frame={frame} s={s} flip={flip} moving={num(st.moving, 0)} />;
    case 'rumah-kampung': return <RumahKampung x={x} y={y} s={s} flip={flip} wM={num(st.wM, 5)}
      lit={bool(st.lit, true)} atap={str(st.atap, 'limasan')} dinding={str(st.dinding, 'papan')}
      panggung={num(st.panggung, 0.9)} />;
    case 'sekolah': return <Sekolah x={x} y={y} frame={frame} s={s} flip={flip} wM={num(st.wM, 7)}
      lit={num(st.lit, 0.4)} text={typeof st.text === 'string' ? st.text : 'SEKOLAH'}
      bendera={num(st.bendera, 1)} />;
    case 'masjid': return <Masjid x={x} y={y} s={s} flip={flip} wM={num(st.wM, 5.5)}
      lit={num(st.lit, 0.8)} menara={bool(st.menara, true)} />;
    case 'pos-ronda': return <PosRonda x={x} y={y} frame={frame} s={s} flip={flip}
      lit={num(st.lit, 1)} kentongan={bool(st.kentongan, true)} />;
    case 'gerbang-kampung': return <GerbangKampung x={x} y={y} s={s} flip={flip}
      text={typeof st.text === 'string' ? st.text : 'DESA'} wM={num(st.wM, 4.6)} lit={num(st.lit, 0.7)} />;
    case 'jembatan': return <Jembatan x={x} y={y} s={s} flip={flip} wM={num(st.wM, 6)}
      variant={str(st.variant, 'kayu')} />;
    case 'beringin': return <Beringin x={x} y={y} frame={frame} s={s} flip={flip} hM={num(st.hM, 7)} />;
    case 'sawah': return <Sawah x={x} y={y} frame={frame} s={s} flip={flip}
      wM={num(st.wM, 6)} teras={num(st.teras, 3)} />;
    case 'sungai': return <Sungai x={x} y={y} frame={frame} s={s} flip={flip}
      wM={num(st.wM, 6)} arus={num(st.arus, 1)} />;
    case 'kebun-teh': return <KebunTeh x={x} y={y} frame={frame} s={s} flip={flip}
      wM={num(st.wM, 6)} baris={num(st.baris, 4)} />;
    case 'pantai': return <Pantai x={x} y={y} frame={frame} s={s} flip={flip}
      wM={num(st.wM, 6)} kelapa={bool(st.kelapa, true)} />;
    case 'dapur': return <Dapur x={x} y={y} frame={frame} s={s} flip={flip}
      api={num(st.api, 1)} panci={bool(st.panci, true)} />;
    case 'loteng': return <Loteng x={x} y={y} frame={frame} s={s} flip={flip}
      wM={num(st.wM, 5)} lit={num(st.lit, 0.5)} />;
    case 'tangga': return <Tangga x={x} y={y} s={s} flip={flip} langkah={num(st.langkah, 8)} />;
    case 'jendela-terali': return <JendelaTerali x={x} y={y} s={s} flip={flip}
      lit={num(st.lit, 0.7)} sosok={num(st.sosok, 0)} wM={num(st.wM, 1.1)} hM={num(st.hM, 1.5)} />;
    case 'cermin-besar': return <CerminBesar x={x} y={y} s={s} flip={flip}
      pantulan={num(st.pantulan, 0)} retak={num(st.retak, 0)} />;
    case 'lemari': return <Lemari x={x} y={y} s={s} flip={flip}
      buka={num(st.buka, 0)} lit={num(st.lit, 0.4)} />;
    case 'payung': return <Payung x={x} y={y} frame={frame} s={s} flip={flip}
      buka={num(st.buka, 1)} hujan={bool(st.hujan, false)} />;
    case 'karcis': return <Karcis x={x} y={y} s={s} flip={flip}
      text={typeof st.text === 'string' ? st.text : 'MANGGARAI'}
      sub={typeof st.sub === 'string' ? st.sub : '23.57'}
      stempel={bool(st.stempel, false)} rot={p.rot ?? num(st.rot, -6)} />;
    case 'keris': return <Keris x={x} y={y} frame={frame} s={s} flip={flip}
      kilau={num(st.kilau, 0.5)} rot={p.rot ?? num(st.rot, 0)} />;
    case 'topeng': return <Topeng x={x} y={y} s={s} flip={flip}
      variant={str(st.variant, 'seram')} rot={p.rot ?? num(st.rot, 0)} />;
    case 'boneka': return <Boneka x={x} y={y} s={s} flip={flip}
      miring={num(st.miring, 0)} mata={str(st.mata, 'kancing')} />;
    case 'telepon-kabel': return <TeleponKabel x={x} y={y} frame={frame} s={s} flip={flip}
      dering={bool(st.dering, false)} gagangNaik={num(st.gagangNaik, 0)} />;
    case 'kendi': return <Kendi x={x} y={y} s={s} flip={flip} retak={num(st.retak, 0)} />;
    case 'sapu-lidi': return <SapuLidi x={x} y={y} s={s} flip={flip} rot={p.rot ?? num(st.rot, 12)} />;
    case 'cangkul': return <Cangkul x={x} y={y} s={s} flip={flip} rot={p.rot ?? num(st.rot, 18)} />;
    case 'pilar-foreground': return <PilarForeground x={x} y={y} s={s} flip={flip}
      hM={num(st.hM, 4.2)} blur={num(st.blur, 0)} />;
    case 'daun-pisang-foreground': return <DaunPisangForeground x={x} y={y} frame={frame} s={s} flip={flip}
      blur={num(st.blur, 3)} n={num(st.n, 4)} />;
    case 'tiang-listrik': return <TiangListrik x={x} y={y} s={s} flip={flip}
      hM={num(st.hM, 7)} kabelM={num(st.kabelM, 5)} />;
    case 'semak-foreground': return <SemakForeground x={x} y={y} frame={frame} s={s} flip={flip}
      wM={num(st.wM, 2.4)} blur={num(st.blur, 2)} />;
    case 'sandal': return <Sandal x={x} y={y} s={s} flip={flip}
      sepasang={bool(st.sepasang, true)} miring={num(st.miring, 0)} />;
    case 'jemuran': return <Jemuran x={x} y={y} frame={frame} s={s} flip={flip}
      wM={num(st.wM, 3.2)} kain={num(st.kain, 3)} />;
    case 'bayangan-panjang': return <BayanganPanjang x={x} y={y} frame={frame} s={s} flip={flip}
      panjangM={num(st.panjangM, 2.6)} />;
    case 'gedung-rs': return <GedungRS x={x} y={y} frame={frame} s={s} flip={flip}
      wM={num(st.wM, 9)} lit={num(st.lit, 0.35)} jendelaMenyala={num(st.jendelaMenyala, 2)}
      text={typeof st.text === 'string' ? st.text : 'RUMAH SAKIT CAKRA HUSADA'} />;
    case 'pintu-ruang': return <PintuRuang x={x} y={y} frame={frame} s={s} flip={flip}
      nomor={typeof st.nomor === 'string' ? st.nomor : '13'}
      cahayaCelah={num(st.cahayaCelah, 1)} buka={num(st.buka, 0)}
      berdebu={bool(st.berdebu, false)} />;
    case 'bel-perawat': return <BelPerawat x={x} y={y} frame={frame} s={s} flip={flip}
      dering={num(st.dering, 0)} kabelPutus={bool(st.kabelPutus, false)} />;
    case 'buku-register': return <BukuRegister x={x} y={y} s={s} flip={flip}
      namaTampil={num(st.namaTampil, 0)}
      text={typeof st.text === 'string' ? st.text : 'DAMAR'} />;
    case 'papan-nama-pasien': return <PapanNamaPasien x={x} y={y} s={s} flip={flip}
      text={typeof st.text === 'string' ? st.text : 'DAMAR'}
      sub={typeof st.sub === 'string' ? st.sub : undefined} />;
    case 'senter': return <Senter x={x} y={y} frame={frame} s={s} flip={flip}
      nyala={num(st.nyala, 1)} getar={bool(st.getar, false)}
      panjangM={num(st.panjangM, 1.6)} />;
    case 'kunci-gantung': return <KunciGantung x={x} y={y} frame={frame} s={s} flip={flip}
      ayun={num(st.ayun, 1)} />;
    case 'kursi-roda': return <KursiRoda x={x} y={y} s={s} flip={flip}
      karat={num(st.karat, 0.7)} />;
    case 'denah-gedung': return <DenahGedung x={x} y={y} s={s} flip={flip}
      text={typeof st.text === 'string' ? st.text : 'DENAH LANTAI 3'} />;
    case 'papan-catat': return <PapanCatat x={x} y={y} s={s} flip={flip}
      tulisan={num(st.tulisan, 0.7)} />;
    case 'tongkat': return <Tongkat x={x} y={y} s={s} flip={flip}
      panjangM={num(st.panjangM, 0.85)} />;
    default: return null;
  }
};

/* Jalan BENAR-BENAR berpindah: x -> xEnd selama scene, profil kecepatan
   halus (akselerasi/deselerasi ringan), walkPhase dari JARAK TEMPUH.
   Rig: stride lokal 150, stance 0,58 siklus -> jarak per radian fase
   = 150*skala/(0,58*2pi) px, sehingga telapak menapak diam di dunia. */
export const charTravel = (c: EpisodeCharacter, progress: number) => {
  const p = c.moveFrom !== undefined || c.moveTo !== undefined
    ? moveProg(progress, c.moveFrom ?? 0, c.moveTo ?? 1, 'inout')
    : Math.max(0, Math.min(1, progress));
  const eased = p * p * (3 - 2 * p) * 0.35 + p * 0.65; // mostly constant, soft ends
  if (c.spec && CHARACTER_SPECS[c.spec]) {
    // rig berspek: fase langkah dari jarak tempuh meter (telapak menapak);
    // xEnd juga menggerakkan specAction lokomosi (lari/jinjit/dll).
    const locomotion = LOCOMOTION.includes(c.specAction ?? '')
      || LOCOMOTION.includes(c.actionFrom ?? '');
    // xEnd selalu berarti berpindah (mis. lari -> jongkok: travel saat
    // blend belum mulai, specAction akhir bukan lokomosi)
    const walking = isSpecWalking(c) || locomotion || c.xEnd !== undefined;
    if (!walking || c.xEnd === undefined || c.xEnd === c.x)
      return {x: c.x, walkPhase: walking ? progress * 20 : 0, walking};
    const dist = (c.xEnd - c.x) * eased;
    const distM = Math.abs(dist) / (PX_PER_M * (c.cameraScale ?? 1));
    return {x: c.x + dist, walkPhase: walkPhaseFromDistance(distM), walking};
  }
  const pose = poseOf(c);
  const walking = pose === 'jalan' || (pose === 'bawa' && c.action === 'jalan');
  if (!walking || c.xEnd === undefined || c.xEnd === c.x)
    return {x: c.x, walkPhase: walking ? progress * 20 : 0, walking};
  const dist = (c.xEnd - c.x) * eased;
  const sc = charHeight(c) / 560;
  const pxPerRad = 150 * sc / (0.58 * 2 * Math.PI);
  return {x: c.x + dist, walkPhase: Math.abs(dist) / pxPerRad, walking};
};

export const EpisodeFromJson: React.FC<{episode: EpisodeJson}> = ({episode}) => {
  const frame = useCurrentFrame();
  const fps = THEME.fps;
  let start = 0;
  const sceneStarts = episode.scenes.map((s) => { const v = start; start += s.durationSec; return v; });
  const tSec = frame / fps;
  const sub = episode.subtitles.find((s) => tSec >= s.fromSec && tSec < s.fromSec + s.durationSec);
  return (
    <AbsoluteFill style={{background: '#02030a'}}>
      {episode.scenes.map((scene, i) => {
        const from = Math.round(sceneStarts[i] * fps);
        const dur = Math.round(scene.durationSec * fps);
        const local = frame - from;
        if (local < 0 || local >= dur) return null;
        const chars = scene.characters ?? [];
        const prog = dur ? local / dur : 0;
        const travels = chars.map((c) => charTravel(c, prog));
        const charXs = travels.map((t) => t.x);
        const charYs = chars.map((c) => lerpN(c.y ?? THEME.groundY, c.yEnd, prog));
        const charScales = chars.map((c) => lerpN(c.cameraScale ?? 1, c.cameraScaleEnd, prog));
        return (
          <Background key={i} id={scene.background} frame={frame}
            camera={scene.camera ?? 'push-in'} progress={prog}
            options={scene.bgOptions} cameraOptions={scene.cameraOptions}>
            {(scene.props ?? []).filter((p) => !p.attach)
              .map((p, j) => <Prop key={`p${j}`} p={p} frame={frame} chars={chars} charXs={charXs} travels={travels} progress={prog} charYs={charYs} charScales={charScales} />)}
            {(scene.threats ?? []).map((th, j) => {
              const tp = moveProg(prog, th.moveFrom ?? 0, th.moveTo ?? 1, th.ease ?? 'inout');
              return (
              <ShadowFigure key={`t${j}`} x={lerpN(th.x, th.xEnd, tp)}
                y={lerpN(th.y ?? THEME.groundY, th.yEnd, tp)} frame={frame}
                s={lerpN(th.scale ?? 1, th.scaleEnd, tp)} flip={th.flip}
                opacity={lerpN(th.opacity ?? 0.72, th.opacityEnd, tp)}
                hover={th.hover ?? 26} eyes={th.eyes} longHair={th.longHair ?? true} />
              );
            })}
            {chars.map((c, j) => c.shadow && c.shadow !== 'normal' ? (
              <CharacterShadow key={`s${j}`} x={charXs[j]} groundY={c.y ?? THEME.groundY}
                h={charHeight(c)} flip={c.flip} mode={c.shadow} frame={frame} />
            ) : null)}
            {chars.map((c, j) => {
              if (c.spec && CHARACTER_SPECS[c.spec]) {
                // tokoh berspek verdict 0 Paduka 2026-12-19: tinggi dari spek,
                // hanya cameraScale seragam; flip eksplisit menang, selain itu
                // arah jalan x->xEnd menentukan hadap.
                const eff = effectiveAction(c, prog, scene.durationSec);
                return (
                  <SpecFigure key={`c${j}`} spec={CHARACTER_SPECS[c.spec]}
                    x={charXs[j]} groundY={charYs[j]}
                    cameraScale={charScales[j]}
                    flip={c.flip ?? (c.xEnd !== undefined && c.xEnd < c.x)}
                    pose={isSpecWalking(c) && specPoseOf(c) === 'bawa' ? 'jalan' : specPoseOf(c)}
                    walkPhase={travels[j].walkPhase} frame={frame}
                    action={eff.action as never}
                    actionProgress={actionProgOf(c, prog)}
                    amplitude={c.amplitude}
                    actionFrom={eff.actionFrom as never}
                    actionBlend={eff.blend} />
                );
              }
              const pose = poseOf(c);
              return (
                <Character key={`c${j}`} variant={c.variant ?? 'laki'} x={charXs[j]}
                  groundY={c.y ?? THEME.groundY} h={charHeight(c)} frame={frame}
                  flip={c.flip} pose={pose}
                  walkPhase={travels[j].walkPhase}
                  armNear={c.armNear ?? (c.action === 'memanggil' ? 'open' : undefined)}
                  armFar={c.armFar} headTilt={c.headTilt} look={c.look} lean={c.lean}
                  headStyle={c.headStyle} outfit={c.outfit}
                  handMode={c.handMode ?? (c.action === 'melindungi-api' ? 'protect' : undefined)}
                  blanket={c.blanket} />
              );
            })}
            {(scene.props ?? []).filter((p) => p.attach)
              .map((p, j) => <Prop key={`a${j}`} p={p} frame={frame} chars={chars} charXs={charXs} travels={travels} progress={prog} charYs={charYs} charScales={charScales} />)}
          </Background>
        );
      })}
      <TitleBar title={episode.title} handle={episode.handle} />
      {sub && <Subtitle speaker={sub.speaker} text={sub.text} />}
      {episode.audio && (
        <Sequence from={0} durationInFrames={Math.round(episodeDurationSec(episode) * fps)}>
          <Audio src={staticFile(episode.audio)} />
        </Sequence>
      )}
    </AbsoluteFill>
  );
};
