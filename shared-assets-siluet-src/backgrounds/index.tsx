import React from 'react';
import {Sky, Fog, Fireflies, Ground, GROUND, KelirGlow, AmberRays, Vignette, ForegroundLeaves} from '../fx/index';
import {House, Tree, Fence, Gate, Warung, Well, StreetLamp, Basket, Bucket, Lantern,
  RoofKind, WallKind, FenceKind, WallPattern} from '../props/index';
import {KelirScreen, BlencongLamp, WayangBox, PendapaPillar, FloorMat, DoorFrame,
  WindowFrame, FramedPhoto, Sesaji, WallClock, Bed, TableChair, InteriorLamp,
  AlleyHouse, AlleyWall, Safelight, PhotoLine, Tombstone, GraveMound, FrangipaniTree,
  BigTree, CemeteryFence, GroundFog, FlowerBasket, PapanNama, BambuRumpun, ArenTree,
  GamelanSet, EtalaseFoto} from '../props/remake';
import {CameraOptions, CameraLayer, ForegroundFrame, layerTransforms, foregroundAmount, CameraMode} from '../camera/index';

/* Background library = KOMPONEN TERPARAMETER, bukan set jadi terkunci
   (Paduka 2026-12-19 "tempat aset studio jangan template" + audit
   audit-template-tempat-2026-12-19). Episode merakit tempatnya dari JSON
   scene.bgOptions: arsitektur (atap/dinding/lantai), layout (flip/geser/
   skala bangunan utama), vegetasi + pohon utama, papan nama tempat,
   pagar, waktu/cahaya, dan per-ruang: interior (perabot/dekor pilihan),
   pendapa (eksterior/kelir/gamelan/tiang), gang (lebar/etalase/jemuran),
   makam (nisan/gerbang/pagar/pohon/gundukan).
   TANPA bgOptions baru = komposisi lama persis (backward compatible).
   Nilai tak dikenal / field tak berlaku di background itu DITOLAK
   validateEpisode (src/episode/schema.ts) dengan pesan jelas.
   Koordinat dunia 1080x1920, tanah 1580, skala 269 px/m. */
export type BackgroundId = 'rumah-jalan-malam' | 'kampung-warung' | 'sumur-kebun'
  | 'pendapa-kelir' | 'interior-kamar' | 'gang-kampung' | 'kuburan-kamboja' | 'kebun-pohon';
export const BACKGROUND_IDS: BackgroundId[] = ['rumah-jalan-malam', 'kampung-warung', 'sumur-kebun',
  'pendapa-kelir', 'interior-kamar', 'gang-kampung', 'kuburan-kamboja', 'kebun-pohon'];

export type BgWaktu = 'malam' | 'magrib' | 'fajar' | 'siang-mendung';
export type BgAtap = 'joglo' | 'limasan' | 'genteng' | 'ijuk' | 'datar';
export type BgDinding = WallKind;
export type BgLantai = 'papan' | 'tanah' | 'semen' | 'tikar';
export type BgVegetasi = 'pisang' | 'beringin' | 'kamboja' | 'bambu' | 'aren' | 'semak' | 'campur' | 'tanpa';
export type BgPohonUtama = 'beringin' | 'kamboja' | 'pisang' | 'aren' | 'bambu' | 'tanpa';
export type BgPagar = FenceKind | 'tanpa';
export type BgSisi = 'kiri' | 'tengah' | 'kanan';
export const BG_WAKTU: BgWaktu[] = ['malam', 'magrib', 'fajar', 'siang-mendung'];
export const BG_ATAP: BgAtap[] = ['joglo', 'limasan', 'genteng', 'ijuk', 'datar'];
export const BG_DINDING: BgDinding[] = ['papan', 'anyaman', 'bata', 'batu'];
export const BG_LANTAI: BgLantai[] = ['papan', 'tanah', 'semen', 'tikar'];
export const BG_VEGETASI: BgVegetasi[] = ['pisang', 'beringin', 'kamboja', 'bambu', 'aren', 'semak', 'campur', 'tanpa'];
export const BG_POHON_UTAMA: BgPohonUtama[] = ['beringin', 'kamboja', 'pisang', 'aren', 'bambu', 'tanpa'];
export const BG_PAGAR: BgPagar[] = ['kayu', 'bambu', 'bata', 'besi', 'tanpa'];
export const BG_SISI: BgSisi[] = ['kiri', 'tengah', 'kanan'];

/* Opsi background dari JSON scene.bgOptions (semua opsional).
   Field lama (lit/windowFigure/doorOpen/darkroom/bloom/shadow) tetap. */
export interface BgOptions {
  lit?: number;          // cahaya jendela/lampu utama 0..1 (kebun/sumur/kuburan: lentera pohon)
  windowFigure?: number; // sosok samar di jendela 0..1 (rumah/gang/interior)
  doorOpen?: number;     // pintu terbuka 0..1 (pendapa: tutup kotak wayang)
  darkroom?: boolean;    // interior-kamar jadi kamar gelap safelight merah
  bloom?: number;        // kepadatan bunga kamboja 0..1
  shadow?: 'arjuna' | 'semar' | 'dalang' | 'dua' | 'kosong'; // bayangan kelir
  /* --- parameterisasi tempat 2026-12-19 --- */
  waktu?: BgWaktu;       // malam (default) / magrib / fajar / siang-mendung
  arsitektur?: {atap?: BgAtap; dinding?: BgDinding; lantai?: BgLantai};
  layout?: {flip?: boolean; geserX?: number; skala?: number}; // bangunan/pohon utama
  vegetasi?: BgVegetasi; // vegetasi pendamping sisi (default per background)
  pohonUtama?: BgPohonUtama; // rumah/sumur/kebun/kuburan
  pagar?: BgPagar;       // kayu (default) / bambu / bata / besi / tanpa
  papanNama?: string;    // teks identitas tempat, maks 28 huruf
  papanNamaPosisi?: BgSisi;
  interior?: {
    ranjang?: boolean | 'kayu' | 'besi' | 'tikar-lantai';
    meja?: boolean | 'meja-kursi' | 'meja' | 'nampan' | 'dapur';
    foto?: 'perempuan' | 'keluarga' | 'kosong' | 'rumah' | 'tanpa';
    fotoBesar?: boolean; fotoX?: number;
    jam?: boolean; sesaji?: boolean;
    pintu?: 'kiri' | 'kanan' | 'tanpa';
    jendela?: 'kiri' | 'kanan' | 'tanpa'; tirai?: boolean;
    lampu?: 'gantung' | 'duduk' | 'tanpa';
    taliFoto?: boolean;
  };
  pendapa?: {eksterior?: boolean; kelir?: BgSisi; gamelan?: boolean; tiang?: 2 | 4};
  gang?: {lebar?: 'sempit' | 'lebar'; jemuran?: boolean; etalaseFoto?: boolean};
  makam?: {
    nisan?: 'bulat' | 'lancip' | 'patah' | 'campur';
    gerbang?: boolean; pagar?: boolean;
    pohon?: 'kamboja' | 'beringin' | 'tanpa';
    gundukan?: number; // 0..6 (kebun-pohon: 0 = tanpa makam)
  };
}
export const BG_OPTION_KEYS = ['lit', 'windowFigure', 'doorOpen', 'darkroom', 'bloom', 'shadow',
  'waktu', 'arsitektur', 'layout', 'vegetasi', 'pohonUtama', 'pagar',
  'papanNama', 'papanNamaPosisi', 'interior', 'pendapa', 'gang', 'makam'] as const;

type BgProps = {frame: number; camera?: CameraMode; progress?: number; options?: BgOptions;
  cameraOptions?: CameraOptions; children?: React.ReactNode};

/* --- helper layout --- */
const mx = (flip: boolean | undefined, x: number) => (flip ? 1080 - x : x);
const FlipX: React.FC<{x: number; flip?: boolean; children: React.ReactNode}> = ({x, flip, children}) =>
  flip ? <g transform={`translate(${2 * x} 0) scale(-1 1)`}>{children}</g> : <>{children}</>;
/* Posisi papan nama = posisi akhir di layar (tidak ikut flip layout,
   supaya tim episode membaca JSON apa adanya). */
const signX = (pos: BgSisi | undefined) =>
  pos === 'kanan' ? 872 : pos === 'tengah' ? 540 : 208;

/* Vegetasi pendamping terpilih di posisi x (tanah). */
const Vegetasi: React.FC<{kind: BgVegetasi; x: number; frame: number; s?: number; bloom?: number; flip?: boolean}> =
({kind, x, frame, s = 1, bloom, flip}) => {
  if (kind === 'tanpa') return null;
  if (kind === 'semak') return (<g fill="#0d1126">
    {[-90, 10, 110].map((dx, i) => (
      <path key={i} d={`M${x + dx - 80} 1580 C${x + dx - 50} ${1496 - i * 14} ${x + dx + 10} ${1478 - i * 10} ${x + dx + 44} 1518 C${x + dx + 76} 1492 ${x + dx + 104} 1526 ${x + dx + 106} 1580 Z`} />))}
  </g>);
  if (kind === 'campur') return (<>
    <Tree x={x - 70} frame={frame} s={0.92 * s} banana />
    <BambuRumpun x={x + 120} frame={frame} s={0.82 * s} />
  </>);
  return (
    <FlipX x={x} flip={flip}>
      {kind === 'pisang' && <Tree x={x} frame={frame} s={s} banana />}
      {kind === 'beringin' && <BigTree x={x} frame={frame} s={0.72 * s} />}
      {kind === 'kamboja' && <FrangipaniTree x={x} frame={frame} s={0.92 * s} bloom={bloom ?? 0.85} />}
      {kind === 'bambu' && <BambuRumpun x={x} frame={frame} s={s} />}
      {kind === 'aren' && <ArenTree x={x} frame={frame} s={0.78 * s} />}
    </FlipX>
  );
};

/* Pohon utama terpilih; undefined = pohon bawaan lama background itu. */
const PohonUtama: React.FC<{kind?: BgPohonUtama; x: number; frame: number; s: number;
  bloom?: number; flip?: boolean; bawaan: React.ReactNode}> =
({kind, x, frame, s, bloom, flip, bawaan}) => {
  if (kind === undefined) return <>{bawaan}</>;
  if (kind === 'tanpa') return null;
  return (
    <FlipX x={x} flip={flip}>
      {kind === 'beringin' && <BigTree x={x} frame={frame} s={0.88 * s} />}
      {kind === 'kamboja' && <FrangipaniTree x={x} frame={frame} s={1.08 * s} bloom={bloom ?? 0.9} />}
      {kind === 'pisang' && <Tree x={x} frame={frame} s={1.18 * s} banana />}
      {kind === 'aren' && <ArenTree x={x} frame={frame} s={0.85 * s} />}
      {kind === 'bambu' && <BambuRumpun x={x} frame={frame} s={1.12 * s} />}
    </FlipX>
  );
};

const Hills: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <path d="M-100 1180 C220 1020 420 1120 640 1040 C860 960 1020 1060 1180 1000 L1180 1580 L-100 1580 Z" fill="#161a33" opacity="0.75" />
    <path d="M-100 1320 C260 1220 520 1300 780 1240 C960 1200 1080 1260 1180 1230 L1180 1580 L-100 1580 Z" fill="#10142c" opacity="0.9" />
    {[-40, 140, 330, 760, 940, 1100].map((x, i) => (
      <path key={i} d={`M${x} 1300 l34 -150 l34 150 Z M${x + 8} 1210 l26 -110 l26 110 Z`} fill="#0d1126" />
    ))}
    <Fog frame={frame} y={1240} n={4} />
  </g>
);

/* Overlay waktu/cahaya: magrib oranye, fajar pucat, siang-mendung abu-biru
   terang (siluet tetap, warna hanya cahaya — brief Mendongak). */
const WaktuOverlay: React.FC<{waktu?: BgWaktu; interior?: boolean}> = ({waktu, interior}) => {
  if (!waktu || waktu === 'malam') return null;
  const bg = waktu === 'magrib'
    ? 'linear-gradient(180deg, rgba(214,110,40,0.20), rgba(120,50,16,0.10) 55%, rgba(0,0,0,0) 85%)'
    : waktu === 'fajar'
      ? 'linear-gradient(180deg, rgba(232,196,150,0.22), rgba(160,150,180,0.12) 55%, rgba(0,0,0,0) 85%)'
      : 'linear-gradient(180deg, rgba(168,184,214,0.34), rgba(140,156,190,0.22) 60%, rgba(120,134,170,0.14))';
  return <div style={{position: 'absolute', inset: 0, pointerEvents: 'none',
    background: bg, opacity: interior ? 0.55 : 1}} />;
};

const Scene: React.FC<{
  frame: number; camera?: CameraMode; progress?: number; children?: React.ReactNode;
  world: React.ReactNode; road?: boolean; cameraOptions?: CameraOptions; waktu?: BgWaktu;
}> = ({frame, camera = 'push-in', progress = 0, children, world, road, cameraOptions, waktu}) => {
  const L = layerTransforms(camera, progress, cameraOptions);
  const fx = cameraOptions?.focusX ?? 50, fy = cameraOptions?.focusY ?? 62;
  const svg = {position: 'absolute', inset: 0, width: '100%', height: '100%'} as const;
  return (
  <div style={{position: 'absolute', inset: 0, background: '#02030a', overflow: 'hidden',
    filter: waktu === 'siang-mendung' ? 'brightness(1.28) saturate(0.72)' : undefined}}>
    {/* lapisan jauh: langit + horizon berlapis (parallax paling lambat) */}
    <CameraLayer t={L.far} focusX={fx} focusY={fy}>
      <svg viewBox="0 0 1080 1920" style={svg}>
        <Sky frame={frame} dawn={waktu === 'fajar' || waktu === 'siang-mendung' ? 1 : 0}
          magrib={waktu === 'magrib' ? 1 : 0} />
        <Hills frame={frame} />
      </svg>
    </CameraLayer>
    {/* lapisan tengah: dunia/set + tanah */}
    <CameraLayer t={L.mid} focusX={fx} focusY={fy}>
      <svg viewBox="0 0 1080 1920" style={svg}>{world}<Ground road={road} scroll={frame * 2} /></svg>
    </CameraLayer>
    {/* lapisan subjek: tokoh/prop (gerakan kamera penuh) */}
    <CameraLayer t={L.subject} focusX={fx} focusY={fy}>
      <svg viewBox="0 0 1080 1920" style={svg}>
        {children}
        <Fog frame={frame} y={1460} n={5} />
        <Fireflies frame={frame} n={waktu === 'siang-mendung' ? 0 : 12} />
      </svg>
    </CameraLayer>
    {/* foreground: daun buram parallax / bingkai frame-in-frame */}
    {cameraOptions?.foreground === 'daun' && (
      <CameraLayer t={L.fore} focusX={fx} focusY={fy}>
        <ForegroundLeaves frame={frame} amount={foregroundAmount(camera, progress)} />
      </CameraLayer>
    )}
    {(cameraOptions?.foreground === 'bingkai-jendela' || cameraOptions?.foreground === 'bingkai-pintu') && (
      <ForegroundFrame kind={cameraOptions.foreground} mode={camera} progress={progress} />
    )}
    <WaktuOverlay waktu={waktu} />
    <AmberRays frame={frame} opacity={waktu === 'siang-mendung' ? 0.06 : 0.22} />
    <KelirGlow frame={frame} strength={waktu === 'siang-mendung' ? 0.14 : 0.45} />
    <Vignette />
  </div>
  );
};

/* 1 — Rumah + jalan malam Mendongak. Parameter: arsitektur atap/dinding,
   layout flip/geser/skala rumah, pohonUtama, vegetasi, pagar, papanNama,
   waktu, lit (jendela), windowFigure, doorOpen. */
export const BgRumahJalanMalam: React.FC<BgProps> =
({frame, camera, progress, options: o, cameraOptions, children}) => {
  const flip = o?.layout?.flip, geser = o?.layout?.geserX ?? 0, skala = o?.layout?.skala ?? 1;
  const houseX = mx(flip, 660) + (flip ? -geser : geser);
  const pagar = o?.pagar ?? 'kayu';
  return (
  <Scene frame={frame} camera={camera} progress={progress} cameraOptions={cameraOptions}
    waktu={o?.waktu} road world={<>
    <PohonUtama kind={o?.pohonUtama} x={mx(flip, 120)} frame={frame} s={1.15} bloom={o?.bloom} flip={flip}
      bawaan={<FlipX x={mx(flip, 120)} flip={flip}><Tree x={mx(flip, 120)} frame={frame} s={1.15} /></FlipX>} />
    <House x={houseX} w={520} lit={o?.lit === undefined ? true : o.lit > 0.05}
      roof={(o?.arsitektur?.atap ?? 'joglo') as RoofKind} dinding={o?.arsitektur?.dinding}
      flip={flip} s={skala} doorOpen={o?.doorOpen ?? 0} />
    {(o?.windowFigure ?? 0) > 0 && (
      <g transform={`translate(${houseX + (flip ? 170 : -170) * skala} ${GROUND}) scale(${skala})`} opacity={o!.windowFigure}>
        <circle cx="0" cy={-1.78 * 269} r="34" fill="rgba(10,6,2,0.88)" />
        <path d={`M-44 ${-0.92 * 269} C-48 ${-1.42 * 269} -24 ${-1.56 * 269} 0 ${-1.56 * 269} C26 ${-1.56 * 269} 48 ${-1.42 * 269} 44 ${-0.92 * 269} Z`}
          fill="rgba(10,6,2,0.88)" />
      </g>)}
    {pagar !== 'tanpa' && (<>
      <Fence x={flip ? 1080 - (-20) - 430 : -20} w={430} variant={pagar} />
      <Gate x={mx(flip, 300) + (flip ? -geser : geser)} open={o?.doorOpen ?? 0} s={0.92} />
    </>)}
    <Vegetasi kind={o?.vegetasi ?? 'pisang'} x={mx(flip, 1010)} frame={frame} s={0.8} bloom={o?.bloom} flip={flip} />
    {o?.papanNama && <PapanNama x={signX(o.papanNamaPosisi)} frame={frame} text={o.papanNama} s={0.92} />}
  </>}>{children}</Scene>
  );
};

/* 2 — Kampung/warung/jalan. Parameter: papanNama = teks papan warung,
   arsitektur atap/dinding (warung+rumah gelap), layout flip/geser/skala
   warung, vegetasi, pagar, waktu, lit. */
export const BgKampungWarung: React.FC<BgProps> =
({frame, camera, progress, options: o, cameraOptions, children}) => {
  const flip = o?.layout?.flip, geser = o?.layout?.geserX ?? 0, skala = o?.layout?.skala ?? 1;
  const pagar = o?.pagar ?? 'kayu';
  return (
  <Scene frame={frame} camera={camera} progress={progress} cameraOptions={cameraOptions}
    waktu={o?.waktu} road world={<>
    <House x={mx(flip, 150)} w={380} dark s={0.9} flip={flip}
      roof={(o?.arsitektur?.atap ?? 'genteng') as RoofKind} dinding={o?.arsitektur?.dinding} />
    <Warung x={mx(flip, 640) + (flip ? -geser : geser)} frame={frame} s={0.98 * skala}
      lit={o?.lit ?? 1} signText={o?.papanNama} roof={o?.arsitektur?.atap as RoofKind | undefined}
      dinding={o?.arsitektur?.dinding} flip={flip} />
    <StreetLamp x={mx(flip, 90)} frame={frame} />
    <Vegetasi kind={o?.vegetasi ?? 'pisang'} x={mx(flip, 1120)} frame={frame} s={0.9} bloom={o?.bloom} flip={flip} />
    {pagar !== 'tanpa' && <Fence x={flip ? 1080 - 760 - 340 : 760} w={340} s={0.9} variant={pagar} />}
  </>}>{children}</Scene>
  );
};

/* 3 — Sumur/pohon/kebun tepi hutan. Parameter: pohonUtama, vegetasi
   (cluster kanan), pagar, layout flip/geser/skala sumur, papanNama,
   waktu, lit = lentera gantung di pohon utama. */
export const BgSumurKebun: React.FC<BgProps & {timbaY?: number; faceInWater?: number}> =
({frame, camera, progress, options: o, cameraOptions, children, timbaY = -260, faceInWater = 0}) => {
  const flip = o?.layout?.flip, geser = o?.layout?.geserX ?? 0, skala = o?.layout?.skala ?? 1;
  const pagar = o?.pagar ?? 'kayu';
  return (
  <Scene frame={frame} camera={camera} progress={progress} cameraOptions={cameraOptions}
    waktu={o?.waktu} world={<>
    <PohonUtama kind={o?.pohonUtama} x={mx(flip, 90)} frame={frame} s={1.25} bloom={o?.bloom} flip={flip}
      bawaan={<FlipX x={mx(flip, 90)} flip={flip}><Tree x={mx(flip, 90)} frame={frame} s={1.25} /></FlipX>} />
    <Vegetasi kind={o?.vegetasi ?? 'pisang'} x={mx(flip, 980)} frame={frame} s={1.0} bloom={o?.bloom} flip={flip} />
    {(o?.vegetasi ?? 'pisang') === 'pisang' && <Tree x={mx(flip, 860)} frame={frame} s={0.75} banana />}
    {pagar !== 'tanpa' && <Fence x={flip ? 1080 - (-30) - 360 : -30} w={360} s={0.95} variant={pagar} />}
    <FlipX x={mx(flip, 560) + (flip ? -geser : geser)} flip={flip}>
      <Well x={mx(flip, 560) + (flip ? -geser : geser)} frame={frame} timbaY={timbaY}
        faceInWater={faceInWater} s={skala} />
    </FlipX>
    <Basket x={mx(flip, 250)} y={GROUND} s={1.05} />
    <Bucket x={mx(flip, 870)} y={GROUND} s={1.05} full={0.8} />
    {(o?.lit ?? 0) > 0.05 && <Lantern x={mx(flip, 210)} y={GROUND - 620} frame={frame} s={0.95} />}
    {o?.papanNama && <PapanNama x={signX(o.papanNamaPosisi)} frame={frame} text={o.papanNama} s={0.92} />}
  </>}>{children}</Scene>
  );
};

/* 4 — Pendapa kelir. Parameter: pendapa.eksterior (tampak luar pendapa
   malam: atap joglo besar, kelir menyala di antara tiang, tangga, papan
   nama), pendapa.kelir kiri/tengah/kanan, pendapa.gamelan, pendapa.tiang
   2/4, arsitektur.atap, layout flip/geser/skala kelir, vegetasi+papanNama
   (eksterior), waktu, lit, shadow, doorOpen = kotak wayang. */
export const BgPendapaKelir: React.FC<BgProps> = ({frame, camera, progress, options: o, cameraOptions, children}) => {
  const flip = o?.layout?.flip, geser = o?.layout?.geserX ?? 0, skala = o?.layout?.skala ?? 1;
  const atap = o?.arsitektur?.atap ?? 'joglo';
  const roofPath = atap === 'limasan'
    ? 'M-60 430 L240 268 L840 268 L1140 430 L1040 500 L40 500 Z'
    : atap === 'ijuk'
      ? 'M-80 452 L540 196 L1160 452 L1050 512 L30 512 Z'
      : atap === 'datar'
        ? 'M-60 392 L1140 392 L1140 500 L-60 500 Z'
        : atap === 'genteng'
          ? 'M-60 430 L540 258 L1140 430 L1040 500 L40 500 Z'
          : 'M-60 430 L540 250 L1140 430 L1040 500 L40 500 Z';
  if (o?.pendapa?.eksterior) {
    const kelirX = mx(flip, o.pendapa.kelir === 'kiri' ? 360 : o.pendapa.kelir === 'kanan' ? 720 : 540)
      + (flip ? -geser : geser);
    return (
    <Scene frame={frame} camera={camera} progress={progress} cameraOptions={cameraOptions}
      waktu={o?.waktu} world={<>
      {/* dinding belakang pendapa gelap + kelir menyala terbaca dari luar */}
      <rect x="60" y="500" width="960" height="1080" fill="#0a0d1e" />
      {o.arsitektur?.dinding && <WallPattern x={60} y={500} w={960} h={1080} kind={o.arsitektur.dinding} />}
      <path d={roofPath} fill="#080b18" />
      <path d="M-60 430 L540 250 L1140 430" stroke="rgba(255,214,130,0.4)" strokeWidth="4" fill="none" />
      <rect x="-60" y="500" width="1200" height="26" fill="#0c0f24" />
      {atap === 'ijuk' && Array.from({length: 17}, (_, i) => (
        <path key={i} d={`M${-30 + i * 68} 500 l${(i % 3 - 1) * 7} ${40 + (i % 3) * 14}`}
          stroke="#080b18" strokeWidth="11" strokeLinecap="round" />))}
      <KelirScreen x={kelirX} frame={frame} s={0.8 * skala} lit={o?.lit ?? 1} shadow={o?.shadow ?? 'dua'} />
      <BlencongLamp x={kelirX + (flip ? -268 : 268)} frame={frame} level={o?.lit ?? 1} />
      {o.pendapa.gamelan && <GamelanSet x={mx(flip, 252)} frame={frame} s={0.82} />}
      <PendapaPillar x={96} s={1.14} /><PendapaPillar x={984} s={1.14} />
      {(o.pendapa.tiang ?? 4) === 4 && (<><PendapaPillar x={330} s={0.92} /><PendapaPillar x={750} s={0.92} /></>)}
      {/* tangga + lantai pendapa terangkat */}
      <rect x="40" y="1520" width="1000" height="60" fill="#0c0f24" />
      <path d="M430 1580 L650 1580 L690 1646 L390 1646 Z" fill="#0d1126" />
      <path d="M412 1612 H668" stroke="rgba(255,214,130,0.25)" strokeWidth="5" />
      <Vegetasi kind={o?.vegetasi ?? 'semak'} x={mx(flip, 1006)} frame={frame} s={0.8} bloom={o?.bloom} flip={flip} />
      {o?.papanNama && <PapanNama x={signX(o.papanNamaPosisi ?? 'tengah')} y={592} frame={frame}
        text={o.papanNama} variant="dinding" s={0.95} />}
    </>}>{children}</Scene>
    );
  }
  const kelirBase = o?.pendapa?.kelir === 'kiri' ? 300 : o?.pendapa?.kelir === 'kanan' ? 780
    : o?.pendapa?.kelir === 'tengah' ? 540 : 440;
  const kelirX = mx(flip, kelirBase) + (flip ? -geser : geser);
  const side = flip ? -1 : 1;
  return (
  <Scene frame={frame} camera={camera} progress={progress} cameraOptions={cameraOptions}
    waktu={o?.waktu} world={<>
    <path d={roofPath} fill="#0a0d1e" />
    <path d="M-60 430 L540 250 L1140 430" stroke="rgba(255,214,130,0.4)" strokeWidth="4" fill="none" />
    {atap === 'ijuk' && Array.from({length: 17}, (_, i) => (
      <path key={i} d={`M${-30 + i * 68} 500 l${(i % 3 - 1) * 7} ${40 + (i % 3) * 14}`}
        stroke="#0a0d1e" strokeWidth="11" strokeLinecap="round" />))}
    <rect x="-60" y="500" width="1200" height="26" fill="#0c0f24" />
    <PendapaPillar x={96} s={1.02} />
    <PendapaPillar x={984} s={1.02} />
    {(o?.pendapa?.tiang ?? 4) === 4 && (<><PendapaPillar x={250} s={0.8} /><PendapaPillar x={830} s={0.8} /></>)}
    {o?.pendapa?.gamelan && <GamelanSet x={kelirBase <= 440 ? mx(flip, 838) : mx(flip, 242)} frame={frame} s={0.8} />}
    <KelirScreen x={kelirX} frame={frame} s={0.94 * skala} lit={o?.lit ?? 1} shadow={o?.shadow ?? 'dua'} />
    <BlencongLamp x={kelirX + side * 312} frame={frame} level={o?.lit ?? 1} />
    <WayangBox x={mx(flip, 940)} frame={frame} s={0.78} open={o?.doorOpen ?? 0} />
    <FloorMat x={560} w={760} />
    <Sesaji x={mx(flip, 196)} frame={frame} s={0.9} />
    {o?.papanNama && <PapanNama x={signX(o.papanNamaPosisi)} y={1006} frame={frame}
      text={o.papanNama} variant="dinding" s={0.85} />}
  </>}>{children}</Scene>
  );
};

/* Shell interior: dinding + plafon 2,7 m (y=854) + lantai, semua
   berparameter bahan (arsitektur.dinding/lantai) dan waktu.
   Kamera: lapisan subjek layerTransforms — cameraOptions fromScale/
   toScale/trackX/rackFocus berlaku juga di interior (jauh->dekat->jauh). */
const InteriorScene: React.FC<BgProps & {world: React.ReactNode}> =
({frame, camera = 'push-in', progress = 0, children, world, cameraOptions, options: o}) => {
  const dinding = o?.arsitektur?.dinding ?? 'anyaman';
  const lantai = o?.arsitektur?.lantai ?? 'papan';
  const L = layerTransforms(camera, progress, cameraOptions);
  return (
  <div style={{position: 'absolute', inset: 0, background: '#05060f', overflow: 'hidden',
    filter: o?.waktu === 'siang-mendung' ? 'brightness(1.22) saturate(0.75)' : undefined}}>
    <CameraLayer t={L.subject} focusX={cameraOptions?.focusX ?? 50} focusY={cameraOptions?.focusY ?? 62}>
      <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}}>
        <defs>
          <radialGradient id="glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(255,190,90,0.55)" />
            <stop offset="100%" stopColor="rgba(255,190,90,0)" />
          </radialGradient>
          <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#171b36" /><stop offset="55%" stopColor="#10142c" />
            <stop offset="100%" stopColor="#0a0d1e" />
          </linearGradient>
        </defs>
        <rect x="-400" y="-400" width="1880" height="2320" fill="url(#wall)" />
        {/* plafon 2,7 m di atas lantai 1580 -> y 854; kasau + balok */}
        <rect x="-400" y="-400" width="1880" height="1254" fill="#0c0f24" />
        {[-420, -160, 100, 360, 620, 880].map((px, i) => (
          <path key={i} d={`M${px} 854 L${px + 300} 260`} stroke="#090c1c" strokeWidth="30" opacity="0.75" />
        ))}
        {[0, 1, 2].map((i) => (
          <rect key={i} x={-100 + i * 440} y="800" width="54" height="60" fill="#090c1c" />
        ))}
        <rect x="-400" y="848" width="1880" height="12" fill="rgba(255,214,130,0.28)" />
        {/* pola bahan dinding terpilih */}
        {dinding === 'anyaman' && Array.from({length: 9}, (_, i) => (
          <path key={i} d={`M${-60 + i * 140} 860 L${-60 + i * 140} 1580`}
            stroke="rgba(160,175,220,0.07)" strokeWidth="6" />
        ))}
        {dinding === 'papan' && Array.from({length: 8}, (_, i) => (
          <path key={i} d={`M-400 ${940 + i * 92} H1480`} stroke="rgba(160,175,220,0.10)" strokeWidth="7" />
        ))}
        {dinding === 'bata' && (<g stroke="rgba(160,175,220,0.10)" strokeWidth="6">
          {Array.from({length: 12}, (_, r) => (
            <path key={r} d={`M-400 ${920 + r * 60} H1480`} />))}
          {Array.from({length: 36}, (_, i) => (
            <path key={`v${i}`} d={`M${-320 + (i % 12) * 150 + (Math.floor(i / 12) % 2) * 72} ${860 + Math.floor(i / 12) * 240} v60`} />))}
        </g>)}
        {dinding === 'batu' && (<g stroke="rgba(160,175,220,0.11)" strokeWidth="7" fill="none">
          {[0, 1, 2, 3, 4, 5].map((r) => (
            <path key={r} d={`M-400 ${960 + r * 118} q300 ${r % 2 ? 20 : -16} 620 0 q320 ${r % 2 ? -16 : 20} 660 0`} />))}
          {[-180, 140, 470, 800, 1120].map((px, i) => (
            <path key={`s${i}`} d={`M${px} ${880 + (i % 3) * 118} v118`} />))}
        </g>)}
        <rect x="-400" y="1546" width="1880" height="34" fill="#090c1c" />
        {/* lantai terpilih */}
        <rect x="-400" y="1580" width="1880" height="740"
          fill={lantai === 'tanah' ? '#0b0a10' : lantai === 'semen' ? '#0d1020' : '#0a0c16'} />
        <rect x="-400" y="1580" width="1880" height="10" fill="rgba(255,214,130,0.16)" />
        {lantai === 'papan' && Array.from({length: 7}, (_, i) => (
          <path key={i} d={`M${-80 + i * 190} 1590 L${-160 + i * 230} 1920`}
            stroke="rgba(160,175,220,0.10)" strokeWidth="7" />
        ))}
        {lantai === 'tanah' && (<g fill="rgba(160,140,110,0.10)">
          {[120, 380, 640, 900].map((px, i) => (
            <ellipse key={i} cx={px} cy={1660 + (i % 2) * 90} rx={150 + i * 22} ry="26" />))}
        </g>)}
        {lantai === 'semen' && (<g stroke="rgba(160,175,220,0.13)" strokeWidth="5" fill="none">
          <path d="M120 1620 l90 60 l-40 70 M760 1606 l-70 84 l52 62 M420 1760 l110 44" />
        </g>)}
        {lantai === 'tikar' && (<>
          {Array.from({length: 7}, (_, i) => (
            <path key={i} d={`M${-80 + i * 190} 1590 L${-160 + i * 230} 1920`}
              stroke="rgba(160,175,220,0.08)" strokeWidth="7" />
          ))}
          <FloorMat x={540} y={1596} w={880} s={1.5} />
        </>)}
        {world}
        {children}
        <Fog frame={frame} y={1500} n={3} />
      </svg>
    </CameraLayer>
    {cameraOptions?.foreground === 'daun' && (
      <ForegroundLeaves frame={frame} amount={foregroundAmount(camera, progress)} />)}
    {(cameraOptions?.foreground === 'bingkai-jendela' || cameraOptions?.foreground === 'bingkai-pintu') && (
      <ForegroundFrame kind={cameraOptions.foreground} mode={camera} progress={progress} />)}
    <WaktuOverlay waktu={o?.waktu} interior />
    <KelirGlow frame={frame} strength={0.32} />
    <Vignette />
  </div>
  );
};

/* 5 — Interior kamar TERPARAMETER (anti kamar generik): perabot/dekor
   dipilih per episode lewat bgOptions.interior + arsitektur dinding/
   lantai + papanNama plakat + waktu. Default tanpa interior = kamar lama
   persis. darkroom = safelight + tali foto + meja nampan (default lama),
   tetap bisa dioverride per field interior. */
export const BgInteriorKamar: React.FC<BgProps> = ({frame, camera, progress, options: o, cameraOptions, children}) => {
  const dark = !!o?.darkroom;
  const it = o?.interior ?? {};
  const flip = o?.layout?.flip;
  const pintu = it.pintu ?? 'kiri';
  const jendela = it.jendela ?? (dark ? 'tanpa' : 'kanan');
  const doorX = pintu === 'kanan' ? 912 : 168;
  const winX = jendela === 'kiri' ? 204 : 876;
  const bedKind = it.ranjang === undefined ? (dark ? null : 'kayu')
    : it.ranjang === false ? null : it.ranjang === true ? 'kayu' : it.ranjang;
  const mejaKind = it.meja === undefined ? (dark ? 'nampan' : 'meja-kursi')
    : it.meja === false ? null : it.meja === true ? 'meja-kursi' : it.meja;
  const fotoKind = it.foto ?? (dark ? 'tanpa' : 'perempuan');
  const jam = it.jam ?? !dark;
  const sesaji = it.sesaji ?? true;
  const lampu = it.lampu ?? (dark ? 'tanpa' : 'gantung');
  const taliFoto = it.taliFoto ?? dark;
  const bedX = mx(flip, pintu === 'kanan' ? 750 : 330);
  const mejaX = dark ? 560 : mx(flip, pintu === 'kanan' ? 260 : 820);
  const fotoX = it.fotoX ?? (it.fotoBesar ? 540 : 452);
  const winLit = o?.lit ?? (o?.waktu === 'siang-mendung' ? 0.22 : o?.waktu === 'fajar' ? 0.45 : 0.85);
  return (
    <InteriorScene frame={frame} camera={camera} progress={progress} cameraOptions={cameraOptions}
      options={o} world={<>
      {dark && <Safelight x={540} y={960} frame={frame} level={o?.lit ?? 1} />}
      {lampu === 'gantung' && !dark && <InteriorLamp x={540} y={854} frame={frame} level={o?.lit ?? 1} />}
      {taliFoto && <PhotoLine x={540} y={dark ? 1060 : 1006} frame={frame} w={700} />}
      {pintu !== 'tanpa' && <DoorFrame x={doorX} frame={frame}
        open={o?.doorOpen ?? 0} light={o?.doorOpen ?? 0} />}
      {jendela !== 'tanpa' && <WindowFrame x={winX} frame={frame} lit={winLit}
        figure={o?.windowFigure ?? 0} curtain={it.tirai ?? true} />}
      {fotoKind !== 'tanpa' && <FramedPhoto x={fotoX} y={it.fotoBesar ? 1052 : 1080}
        s={it.fotoBesar ? 1.9 : 1} variant={fotoKind} />}
      {jam && <WallClock x={it.fotoBesar ? 856 : 640} y={1030} frame={frame} hour={0} minute={7} />}
      {o?.papanNama && <PapanNama x={signX(o.papanNamaPosisi ?? 'tengah')} y={952}
        frame={frame} text={o.papanNama} variant="dinding" s={0.9} />}
      {bedKind && <Bed x={bedX} s={0.94} variant={bedKind} flip={flip || pintu === 'kanan'} />}
      {mejaKind && <TableChair x={mejaX} frame={frame} variant={mejaKind}
        s={dark ? 1.15 : 0.92} flip={flip || pintu === 'kanan'} />}
      {lampu === 'duduk' && <InteriorLamp x={mejaX - 60} y={GROUND - 186} frame={frame}
        variant="duduk" level={o?.lit ?? 1} s={0.9} />}
      {sesaji && <Sesaji x={dark ? 880 : 600} frame={frame} s={dark ? 0.85 : 0.8} />}
    </>}>{children}</InteriorScene>
  );
};

/* 6 — Gang kampung. Parameter: gang.lebar sempit/lebar, gang.etalaseFoto
   (identitas studio foto), gang.jemuran, arsitektur atap/dinding rumah
   ujung + dinding gang, layout flip/geser/skala rumah ujung, vegetasi
   (tanaman sisi gang, default tanpa), papanNama, waktu, lit/windowFigure/
   doorOpen. */
export const BgGangKampung: React.FC<BgProps> = ({frame, camera, progress, options: o, cameraOptions, children}) => {
  const flip = o?.layout?.flip, geser = o?.layout?.geserX ?? 0, skala = o?.layout?.skala ?? 1;
  const lebar = o?.gang?.lebar === 'lebar';
  const wallW = lebar ? 216 : 300;
  const wallLX = lebar ? 34 : 86, wallRX = lebar ? 1046 : 1000;
  return (
  <Scene frame={frame} camera={camera} progress={progress} cameraOptions={cameraOptions}
    waktu={o?.waktu} road world={<>
    <AlleyHouse x={mx(flip, 560) + (flip ? -geser : geser)} frame={frame}
      s={(lebar ? 0.78 : 0.66) * skala} lit={o?.lit ?? 1}
      windowFigure={o?.windowFigure ?? 0} doorOpen={o?.doorOpen ?? 0}
      roof={o?.arsitektur?.atap as RoofKind | undefined} dinding={o?.arsitektur?.dinding} flip={flip} />
    <AlleyWall x={wallLX} frame={frame} w={wallW} hM={3.9}
      laundry={o?.gang?.jemuran ?? true} dinding={o?.arsitektur?.dinding} />
    <AlleyWall x={wallRX} frame={frame} w={wallW} hM={3.6}
      laundry={o?.gang?.jemuran ?? true} dinding={o?.arsitektur?.dinding} />
    {o?.gang?.etalaseFoto && <EtalaseFoto x={mx(flip, lebar ? 906 : 872)} frame={frame}
      s={lebar ? 0.92 : 0.8} lit={o?.lit ?? 1} />}
    <StreetLamp x={mx(flip, 238)} frame={frame} s={0.82} />
    <Basket x={mx(flip, 880)} y={GROUND} s={0.95} />
    {o?.vegetasi && o.vegetasi !== 'tanpa' &&
      <Vegetasi kind={o.vegetasi} x={mx(flip, 150)} frame={frame} s={0.62} bloom={o?.bloom} flip={flip} />}
    {o?.papanNama && <PapanNama x={signX(o.papanNamaPosisi ?? 'kanan')} frame={frame}
      text={o.papanNama} s={0.9} />}
  </>}>{children}</Scene>
  );
};

/* Set makam terparameter dipakai kuburan-kamboja + kebun-pohon:
   nisan variant/campur, gundukan 0..6, gerbang, pagar makam. */
const MakamSet: React.FC<{o?: BgOptions; frame: number; flip?: boolean; bawaan?: boolean}> =
({o, frame, flip, bawaan}) => {
  const m = o?.makam;
  const nisan = m?.nisan ?? 'campur';
  const variantAt = (i: number): 'bulat' | 'lancip' | 'patah' =>
    nisan !== 'campur' ? nisan : (['lancip', 'patah', 'bulat', 'bulat', 'lancip', 'patah'] as const)[i % 6];
  const spots: [number, number][] = bawaan
    ? [[196, 0.82], [330, 0.68], [560, 1]]
    : [[220, 0.9], [430, 0.78], [640, 0.95], [840, 0.8], [320, 0.66], [750, 0.68]];
  const nGundukan = m?.gundukan ?? (bawaan ? 2 : 3);
  return (<>
    {(m?.pagar ?? true) && bawaan && <CemeteryFence x={-30} w={1140} s={0.9} />}
    {(m?.pagar ?? false) && !bawaan && <CemeteryFence x={-30} w={1140} s={0.9} />}
    {spots.slice(0, Math.max(nGundukan, bawaan ? 3 : nGundukan)).map(([x, s], i) => (
      <Tombstone key={`n${i}`} x={mx(flip, x)} s={s} variant={variantAt(i)} tilt={i % 2 ? 4 : -3} />))}
    {Array.from({length: nGundukan}, (_, i) => {
      const gx = bawaan ? [300, 760][i] ?? 480 + i * 120 : [300, 620, 880, 430, 720, 200][i];
      return <GraveMound key={`g${i}`} x={mx(flip, gx)} s={i === 1 && bawaan ? 1 : 0.8}
        flowers={0.5 + (i % 3) * 0.18} ribbon={bawaan && i === 1} />;
    })}
    {m?.gerbang && <Gate x={540} open={o?.doorOpen ?? 0} s={0.86} />}
    <GroundFog frame={frame} density={bawaan ? 1.1 : 0.5} />
  </>);
};

/* 7 — Kuburan kamboja TERPARAMETER: makam.pohon kamboja (default lama) /
   beringin dominan tanpa kamboja / tanpa; makam.nisan/gerbang/pagar/
   gundukan; pohonUtama/vegetasi sisi; layout flip/geser/skala pohon;
   papanNama (mis. MAKAM KELUARGA); waktu; bloom; lit = lentera. */
export const BgKuburanKamboja: React.FC<BgProps> = ({frame, camera, progress, options: o, cameraOptions, children}) => {
  const flip = o?.layout?.flip, geser = o?.layout?.geserX ?? 0, skala = o?.layout?.skala ?? 1;
  const pohon = o?.makam?.pohon ?? 'kamboja';
  const treeX = mx(flip, 760) + (flip ? -geser : geser);
  return (
  <Scene frame={frame} camera={camera} progress={progress} cameraOptions={cameraOptions}
    waktu={o?.waktu} world={<>
    <PohonUtama kind={o?.pohonUtama} x={mx(flip, 92)} frame={frame} s={0.82} bloom={o?.bloom} flip={flip}
      bawaan={<BigTree x={mx(flip, 92)} frame={frame} s={0.82} />} />
    <MakamSet o={o} frame={frame} flip={flip} bawaan />
    {pohon === 'kamboja' && <FlipX x={treeX} flip={flip}>
      <FrangipaniTree x={treeX} frame={frame} s={1.06 * skala} bloom={o?.bloom ?? 0.85} /></FlipX>}
    {pohon === 'beringin' && <FlipX x={treeX} flip={flip}>
      <BigTree x={treeX} frame={frame} s={0.98 * skala} /></FlipX>}
    {o?.vegetasi && <Vegetasi kind={o.vegetasi} x={mx(flip, 1004)} frame={frame} s={0.78} bloom={o?.bloom} flip={flip} />}
    <FlowerBasket x={mx(flip, 470)} full={0.9} />
    {(o?.lit ?? 0) > 0.05 && <Lantern x={mx(flip, 640)} y={GROUND - 540} frame={frame} s={0.95} />}
    {o?.papanNama && <PapanNama x={signX(o.papanNamaPosisi ?? 'kiri')} frame={frame} text={o.papanNama} s={0.92} />}
  </>}>{children}</Scene>
  );
};

/* 8 — Kebun pohon TERPARAMETER: pohonUtama beringin (default lama)/
   kamboja dominan/pisang/aren/bambu/tanpa, vegetasi cluster kanan,
   pagar kayu/bambu/bata/besi/tanpa, makam opsional (nisan/gundukan/
   gerbang/pagar makam — kuburan tanpa pohon kamboja atau makam kamboja
   dari kebun), layout flip/geser/skala pohon utama, papanNama, waktu,
   bloom, lit = lentera pohon. */
export const BgKebunPohon: React.FC<BgProps> = ({frame, camera, progress, options: o, cameraOptions, children}) => {
  const flip = o?.layout?.flip, geser = o?.layout?.geserX ?? 0, skala = o?.layout?.skala ?? 1;
  const pagar = o?.pagar ?? 'kayu';
  const mainX = mx(flip, o?.pohonUtama === 'kamboja' ? 620 : 150) + (flip ? -geser : geser);
  return (
  <Scene frame={frame} camera={camera} progress={progress} cameraOptions={cameraOptions}
    waktu={o?.waktu} world={<>
    <PohonUtama kind={o?.pohonUtama} x={mainX} frame={frame} s={0.95 * skala} bloom={o?.bloom} flip={flip}
      bawaan={<FlipX x={mainX} flip={flip}><BigTree x={mainX} frame={frame} s={0.95 * skala} /></FlipX>} />
    <Vegetasi kind={o?.vegetasi ?? 'pisang'} x={mx(flip, 960)} frame={frame} s={1.05} bloom={o?.bloom} flip={flip} />
    {(o?.vegetasi ?? 'pisang') === 'pisang' && <Tree x={mx(flip, 800)} frame={frame} s={0.78} banana />}
    {pagar !== 'tanpa' && (<>
      <Fence x={flip ? 1080 - (-30) - 520 : -30} w={520} s={0.95} variant={pagar} />
      <Fence x={flip ? 1080 - 700 - 420 : 700} w={420} s={0.9} variant={pagar} />
    </>)}
    {[-40, 300, 620, 1020].map((px, i) => (
      <path key={i} d={`M${px} 1580 C${px + 30} 1480 ${px + 90} 1460 ${px + 130} 1500 C${px + 170} 1466 ${px + 220} 1500 ${px + 226} 1580 Z`}
        fill="#0d1126" />
    ))}
    {o?.makam && <MakamSet o={o} frame={frame} flip={flip} />}
    {!o?.makam && <GroundFog frame={frame} y={GROUND - 56} density={0.7} />}
    {(o?.lit ?? 0) > 0.05 && <Lantern x={mainX + (flip ? -150 : 150)} y={GROUND - 600} frame={frame} s={0.95} />}
    {o?.papanNama && <PapanNama x={signX(o.papanNamaPosisi)} frame={frame} text={o.papanNama} s={0.92} />}
  </>}>{children}</Scene>
  );
};

export const Background: React.FC<{id: BackgroundId; frame: number; camera?: CameraMode; progress?: number; options?: BgOptions; cameraOptions?: CameraOptions; children?: React.ReactNode}> =
({id, ...rest}) => {
  switch (id) {
    case 'kampung-warung': return <BgKampungWarung {...rest} />;
    case 'sumur-kebun': return <BgSumurKebun {...rest} />;
    case 'pendapa-kelir': return <BgPendapaKelir {...rest} />;
    case 'interior-kamar': return <BgInteriorKamar {...rest} />;
    case 'gang-kampung': return <BgGangKampung {...rest} />;
    case 'kuburan-kamboja': return <BgKuburanKamboja {...rest} />;
    case 'kebun-pohon': return <BgKebunPohon {...rest} />;
    default: return <BgRumahJalanMalam {...rest} />;
  }
};
