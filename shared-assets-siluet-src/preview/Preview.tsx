import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Background, BackgroundId, Character, CharacterVariant, TitleBar, Subtitle, OilLamp,
  Lantern, Basket, Hand, Figure, THEME, EpisodeFromJson, KelirScreen, WayangPuppet,
  BlencongLamp, WayangBox, DoorFrame, WindowFrame, FramedPhoto, Sesaji, WallClock, Bed,
  TableChair, AnalogCamera, FilmRoll, PhotoPrint, WaterBasin, RitualCandle, PigSilhouette,
  Torch, Tombstone, GraveMound, FrangipaniTree, ShadowFigure, CharacterShadow,
  FlowerBasket, ClothBundle, Letter, Bag, Curtain, InteriorLamp, AlleyHouse, Safelight,
  PhotoLine, MudTracks, CemeteryFence} from '../index';
import contoh from '../episode/contoh-episode.json';
import contohSpec from '../episode/contoh-spec.json';
import contohVarian from '../episode/contoh-varian.json';
import {EpisodeJson} from '../episode/schema';
import {BgOptions, BackgroundId as BgId} from '../backgrounds/index';

/* Komposisi bukti library untuk Paduka — bukan episode. */
const Label: React.FC<{x: number; y: number; text: string}> = ({x, y, text}) => (
  <text x={x} y={y} textAnchor="middle" fontFamily="Arial" fontWeight="800"
    fontSize="30" fill="#ffd98a">{text}</text>
);

export const SheetKarakter: React.FC = () => {
  const frame = 45;
  const variants: [CharacterVariant, string][] = [
    ['laki', 'LAKI'], ['perempuan', 'PEREMPUAN'], ['pakde', 'PAKDE'],
    ['pemuda', 'PEMUDA'], ['mbah', 'MBAH'], ['anak', 'ANAK'],
  ];
  return (
    <AbsoluteFill style={{background: '#0a0c1a'}}>
      <svg viewBox="0 0 1920 1440" style={{width: '100%', height: '100%'}}>
        <defs>
          <radialGradient id="sheetbg" cx="50%" cy="38%" r="80%">
            <stop offset="0%" stopColor="#2e2010" /><stop offset="55%" stopColor="#121022" />
            <stop offset="100%" stopColor="#02030a" />
          </radialGradient>
          <radialGradient id="glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(255,190,90,0.55)" />
            <stop offset="100%" stopColor="rgba(255,190,90,0)" />
          </radialGradient>
          <clipPath id="cropKaki"><rect x="1180" y="820" width="330" height="330" rx="18" /></clipPath>
          <clipPath id="cropTangan"><rect x="1560" y="820" width="330" height="330" rx="18" /></clipPath>
        </defs>
        <rect width="1920" height="1440" fill="url(#sheetbg)" />
        <text x="960" y="86" textAnchor="middle" fontFamily="Arial" fontWeight="900"
          fontSize="54" letterSpacing="5" fill="#ffffff">SHEET KARAKTER — SHARED ASSETS</text>
        <text x="960" y="132" textAnchor="middle" fontFamily="Arial" fontWeight="700"
          fontSize="28" fill="rgba(255,255,255,0.65)">siluet hitam legam Mendongak · rig Ojek/Sumur · satu library untuk semua episode</text>
        <rect x="40" y="640" width="1840" height="8" fill="rgba(255,214,130,0.25)" />
        {variants.map(([v, label], i) => (
          <g key={v}>
            <Character variant={v} x={190 + i * 310} groundY={640} frame={frame}
              armNear={i === 0 ? 'grip' : i === 1 ? 'carry' : 'free'} />
            {i === 0 && <OilLamp x={292} y={438} frame={frame} s={0.9} />}
            {i === 1 && <Basket x={585} y={640} s={0.95} />}
            <Label x={190 + i * 310} y={700} text={label} />
          </g>
        ))}
        {/* baris pose */}
        <Character variant="laki" x={220} groundY={1150} frame={frame} walkAmt={1} walkPhase={2.2} armNear="grip" />
        <OilLamp x={322} y={948} frame={frame} s={0.9} />
        <Label x={220} y={1210} text="JALAN + GRIP LAMPU" />
        <Character variant="perempuan" x={560} groundY={1150} frame={frame} armNear="open" look={1} headTilt={-6} />
        <Label x={560} y={1210} text="MEMANGGIL" />
        <Character variant="mbah" x={880} groundY={1150} frame={frame} flip armNear="point" />
        <Label x={880} y={1210} text="MENUNJUK" />
        {/* crop kaki diperbesar: tokoh jalan diskala besar, dipotong area kaki */}
        <rect x="1180" y="820" width="330" height="330" rx="18" fill="#141830" stroke="rgba(255,214,130,0.5)" strokeWidth="3" />
        <g clipPath="url(#cropKaki)">
          <Figure kind="raka" x={1330} groundY={1165} h={820} frame={frame} walkAmt={1} walkPhase={2.2} />
        </g>
        <Label x={1345} y={1210} text="CROP KAKI" />
        {/* crop tangan grip diperbesar */}
        <rect x="1560" y="820" width="330" height="330" rx="18" fill="#141830" stroke="rgba(255,214,130,0.5)" strokeWidth="3" />
        <g clipPath="url(#cropTangan)">
          <OilLamp x={1740} y={920} frame={frame} s={1.6} />
          <Hand p={{x: 1740, y: 1008}} angle={62} mode="grip" s={2.1} />
          <Hand p={{x: 1640, y: 1085}} angle={-12} mode="open" s={2.2} />
        </g>
        <Label x={1725} y={1210} text="CROP TANGAN" />
        <text x="960" y="1345" textAnchor="middle" fontFamily="Arial" fontWeight="700"
          fontSize="27" fill="rgba(255,255,255,0.6)">lutut ke depan · telapak datar · jari melingkari gagang + ibu jari mengunci</text>
      </svg>
    </AbsoluteFill>
  );
};

export const BgStill: React.FC<{id: 'rumah-jalan-malam' | 'kampung-warung' | 'sumur-kebun'}> = ({id}) => {
  const frame = 60;
  return (
    <AbsoluteFill>
      <Background id={id} frame={frame} camera="push-in" progress={0.35}>
        {id === 'rumah-jalan-malam' && (<>
          <Character variant="laki" x={430} frame={frame} walkAmt={1} walkPhase={2.2} armNear="grip" />
          <OilLamp x={532} y={1377} frame={frame} />
        </>)}
        {id === 'kampung-warung' && (<>
          <Character variant="pakde" x={430} frame={frame} armNear="carry" />
          <Lantern x={518} y={1431} frame={frame} />
          <Character variant="anak" x={720} frame={frame} walkAmt={1} walkPhase={1.1} />
        </>)}
        {id === 'sumur-kebun' && (<>
          <Character variant="perempuan" x={320} frame={frame} armNear="open" look={1} />
          <Character variant="mbah" x={830} frame={frame} flip armNear="point" />
        </>)}
      </Background>
      <TitleBar title={id === 'rumah-jalan-malam' ? 'JANGAN MENDONGAK' : id === 'kampung-warung' ? 'WARUNG TERAKHIR' : 'JANGAN MEMANGGIL DI SUMUR'} />
      <Subtitle text={id === 'rumah-jalan-malam' ? 'Jangan mendongak saat lampu minyak padam.'
        : id === 'kampung-warung' ? 'Warung itu hanya buka setelah tengah malam.'
        : 'Jangan memanggil nama orang di sumur tua.'} />
    </AbsoluteFill>
  );
};

export const TesGerak: React.FC = () => {
  const frame = useCurrentFrame();
  const progress = frame / 150;
  const x = 300 + progress * 260;
  const phase = (progress * 260) / 62; // fase dari jarak tempuh
  return (
    <AbsoluteFill>
      <Background id="rumah-jalan-malam" frame={frame} camera="kamera-masuk" progress={progress}>
        <Character variant="laki" x={x} frame={frame} walkAmt={1} walkPhase={phase} armNear="grip" />
        <OilLamp x={x + 102} y={1377} frame={frame} />
      </Background>
      <TitleBar title="TES GERAK LIBRARY" />
      <Subtitle text="Jalan, grip lampu, kamera masuk — semua dari shared-assets." />
    </AbsoluteFill>
  );
};

export const ContohEpisode: React.FC = () => (
  <EpisodeFromJson episode={contoh as EpisodeJson} />
);
export const CONTOH_DURASI_FRAME = 18 * THEME.fps;

/* Smoke integrasi rig berspek (verdict 0 Paduka 2026-12-19): Laras jalan
   x->xEnd + Pak Darma menunjuk, murni JSON spec/cameraScale. */
export const ContohSpec: React.FC = () => (
  <EpisodeFromJson episode={contohSpec as EpisodeJson} />
);
export const CONTOH_SPEC_DURASI_FRAME = 6 * THEME.fps;

/* Sheet komponen remake Fase A: pose baru + prop baru + crop tangan/kaki. */
export const SheetRemake: React.FC = () => {
  const frame = 45;
  const L: React.FC<{x: number; y: number; text: string}> = ({x, y, text}) => (
    <text x={x} y={y} textAnchor="middle" fontFamily="Arial" fontWeight="800"
      fontSize="27" fill="#ffd98a">{text}</text>
  );
  return (
    <AbsoluteFill style={{background: '#0a0c1a'}}>
      <svg viewBox="0 0 2400 1800" style={{width: '100%', height: '100%'}}>
        <defs>
          <radialGradient id="sheetbg2" cx="50%" cy="36%" r="80%">
            <stop offset="0%" stopColor="#2e2010" /><stop offset="55%" stopColor="#121022" />
            <stop offset="100%" stopColor="#02030a" />
          </radialGradient>
          <radialGradient id="glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(255,190,90,0.55)" />
            <stop offset="100%" stopColor="rgba(255,190,90,0)" />
          </radialGradient>
          <clipPath id="cropPoint"><rect x="90" y="1330" width="520" height="360" rx="18" /></clipPath>
          <clipPath id="cropKamera"><rect x="650" y="1330" width="520" height="360" rx="18" /></clipPath>
          <clipPath id="cropDuduk"><rect x="1210" y="1330" width="520" height="360" rx="18" /></clipPath>
          <clipPath id="cropSinjang"><rect x="1770" y="1330" width="520" height="360" rx="18" /></clipPath>
        </defs>
        <rect width="2400" height="1800" fill="url(#sheetbg2)" />
        <text x="1200" y="80" textAnchor="middle" fontFamily="Arial" fontWeight="900"
          fontSize="56" letterSpacing="5" fill="#ffffff">SHEET KOMPONEN REMAKE — FASE A</text>
        <text x="1200" y="126" textAnchor="middle" fontFamily="Arial" fontWeight="700"
          fontSize="28" fill="rgba(255,255,255,0.65)">pose + prop library umum berparameter · skala 269 px/m · siluet Mendongak</text>
        {/* baris pose */}
        <rect x="40" y="600" width="2320" height="7" fill="rgba(255,214,130,0.25)" />
        <Character variant="perempuan" x={200} groundY={600} frame={frame} pose="duduk-bersila"
          headStyle="sanggul" outfit="sinjang" handMode="protect" look={1} />
        <WaterBasin x={348} y={600} frame={frame} s={0.85} ripple={0.8} />
        <RitualCandle x={348} y={556} frame={frame} s={0.8} level={0.6} />
        <L x={220} y={652} text="DUDUK BERSILA + LILIN" />
        <Character variant="mbah" x={560} groundY={600} frame={frame} pose="duduk-bersila"
          headStyle="blangkon" outfit="sarung" handMode="grip" />
        <WayangPuppet x={648} y={512} frame={frame} s={0.85} variant="arjuna" />
        <L x={560} y={652} text="DALANG BLANGKON" />
        <Character variant="perempuan" x={920} groundY={600} frame={frame} pose="berbaring"
          headStyle="rambut-panjang" />
        <L x={920} y={652} text="BERBARING" />
        <Character variant="laki" x={1240} groundY={600} frame={frame} pose="menunjuk" headStyle="kopiah" />
        <L x={1240} y={652} text="MENUNJUK" />
        <Character variant="pemuda" x={1520} groundY={600} frame={frame} pose="pegang-dua" headStyle="spiky" />
        <AnalogCamera x={1615} y={354} frame={frame} s={0.8} strap />
        <L x={1520} y={652} text="PEGANG DUA + KAMERA" />
        <Character variant="perempuan" x={1840} groundY={600} frame={frame} pose="bawa"
          headStyle="kerudung" outfit="sinjang" />
        <FlowerBasket x={1932} y={600} s={0.92} />
        <L x={1840} y={652} text="BAWA KERANJANG" />
        <Character variant="pakde" x={2140} groundY={600} frame={frame} pose="tarik" headStyle="topi" />
        <ClothBundle x={2266} y={600} frame={frame} s={0.8} spread={0.25} />
        <L x={2140} y={652} text="TARIK" />
        {/* baris prop */}
        <rect x="40" y="1180" width="2320" height="7" fill="rgba(255,214,130,0.25)" />
        <KelirScreen x={240} y={1180} frame={frame} s={0.52} shadow="dua" />
        <BlencongLamp x={520} y={1180} frame={frame} s={0.95} />
        <WayangBox x={660} y={1180} frame={frame} s={0.8} open={0.55} puppet />
        <L x={380} y={1232} text="KELIR · BLENCONG · KOTAK" />
        <DoorFrame x={880} y={1180} frame={frame} s={0.72} open={0.35} light={0.8} />
        <WindowFrame x={1080} y={1180} frame={frame} s={0.78} lit={1} figure={0.9} curtain />
        <FramedPhoto x={1240} y={940} s={0.85} variant="perempuan" />
        <WallClock x={1240} y={1120} frame={frame} s={0.8} hour={0} minute={7} />
        <L x={1060} y={1232} text="PINTU · JENDELA SOSOK · FOTO · JAM" />
        <AnalogCamera x={1460} y={940} frame={frame} s={1.05} flash={0.25} />
        <FilmRoll x={1600} y={950} s={0.9} />
        <PhotoPrint x={1460} y={1108} s={0.95} variant="sosok-di-jendela" />
        <PhotoPrint x={1630} y={1108} s={0.95} variant="jendela-kosong" rot={5} />
        <L x={1540} y={1232} text="KAMERA · ROL · FOTO CETAK" />
        <PigSilhouette x={1920} y={1180} frame={frame} s={0.82} walk={1} flip />
        <Torch x={2130} y={1060} frame={frame} s={0.85} />
        <MudTracks x={1780} y={1206} s={0.8} n={4} />
        <L x={1980} y={1258} text="BABI · OBOR · JEJAK" />
        <Tombstone x={2240} y={1180} s={0.9} variant="bulat" />
        <GraveMound x={2240} y={1180} s={0.62} flowers={0.8} ribbon />
        <ShadowFigure x={2330} y={1180} frame={frame} s={0.62} opacity={0.6} eyes />
        {/* crop diperbesar */}
        <rect x="90" y="1330" width="520" height="360" rx="18" fill="#141830" stroke="rgba(255,214,130,0.5)" strokeWidth="3" />
        <g clipPath="url(#cropPoint)">
          <Character variant="laki" x={170} groundY={1880} h={760} frame={frame} pose="menunjuk" headStyle="kopiah" />
        </g>
        <L x={350} y={1748} text="CROP MENUNJUK" />
        <rect x="650" y="1330" width="520" height="360" rx="18" fill="#141830" stroke="rgba(255,214,130,0.5)" strokeWidth="3" />
        <g clipPath="url(#cropKamera)">
          <Character variant="pemuda" x={800} groundY={1860} h={760} frame={frame} pose="pegang-dua" headStyle="spiky" />
          <AnalogCamera x={963} y={1439} frame={frame} s={1.3} />
        </g>
        <L x={910} y={1748} text="CROP GRIP KAMERA" />
        <rect x="1210" y="1330" width="520" height="360" rx="18" fill="#141830" stroke="rgba(255,214,130,0.5)" strokeWidth="3" />
        <g clipPath="url(#cropDuduk)">
          <Character variant="perempuan" x={1440} groundY={1692} h={460} frame={frame}
            pose="duduk-bersila" headStyle="sanggul" outfit="sinjang" handMode="protect" />
          <RitualCandle x={1608} y={1692} frame={frame} s={0.95} level={0.7} />
        </g>
        <L x={1470} y={1748} text="CROP DUDUK BERSILA" />
        <rect x="1770" y="1330" width="520" height="360" rx="18" fill="#141830" stroke="rgba(255,214,130,0.5)" strokeWidth="3" />
        <g clipPath="url(#cropSinjang)">
          <Figure kind="ratna" x={2020} groundY={1740} h={880} frame={frame} walkAmt={1} walkPhase={2.2} outfit="sinjang" />
        </g>
        <L x={2030} y={1748} text="CROP KAKI SINJANG" />
      </svg>
    </AbsoluteFill>
  );
};

/* Still background remake dengan tokoh contoh dari library. */
export const BgRemakeStill: React.FC<{id: BackgroundId}> = ({id}) => {
  const frame = 60;
  const titles: Record<string, [string, string]> = {
    'pendapa-kelir': ['WAYANG YANG MEMAINKAN DALANGNYA', 'Jangan memainkan wayang setelah blencong padam.'],
    'interior-kamar': ['RUMAH TANPA BAYANGAN', 'Bayangannya tertinggal di dinding kamar itu.'],
    'gang-kampung': ['RUMAH YANG MEMOTRET PENGHUNINYA', 'Jangan memotret rumah kosong di ujung gang.'],
    'kuburan-kamboja': ['JANGAN MEMETIK KAMBOJA', 'Jangan memetik kamboja di kuburan itu.'],
    'kebun-pohon': ['LILIN YANG MENJAGA BABI', 'Jangan meniup lilin di baskom itu.'],
  };
  const [title, sub] = titles[id] ?? ['LIBRARY', ''];
  return (
    <AbsoluteFill>
      <Background id={id} frame={frame} camera="push-in" progress={0.35}
        options={{lit: 1, windowFigure: 0.85, bloom: 0.9, shadow: 'dua', doorOpen: 0.2}}>
        {id === 'pendapa-kelir' && (<>
          <CharacterShadow x={850} groundY={1580} h={440} mode="normal" frame={frame} />
          <Character variant="mbah" x={850} frame={frame} pose="duduk-bersila"
            headStyle="blangkon" outfit="sarung" handMode="grip" look={-1} />
          <WayangPuppet x={938} y={1492} frame={frame} s={0.9} variant="arjuna" />
        </>)}
        {id === 'interior-kamar' && (<>
          <Character variant="perempuan" x={470} frame={frame} pose="berbaring"
            groundY={1432} headStyle="rambut-panjang" />
          <Character variant="laki" x={740} frame={frame} pose="menunjuk" headStyle="kopiah" />
          <CharacterShadow x={740} groundY={1580} h={440} mode="berbeda" frame={frame} />
        </>)}
        {id === 'gang-kampung' && (<>
          <Character variant="pemuda" x={420} frame={frame} pose="pegang-dua" headStyle="spiky" />
          <AnalogCamera x={514} y={1338} frame={frame} s={0.85} strap />
          <Character variant="perempuan" x={770} frame={frame} pose="menunjuk" flip
            headStyle="kerudung" outfit="sinjang" />
        </>)}
        {id === 'kuburan-kamboja' && (<>
          <Character variant="perempuan" x={400} frame={frame} pose="bawa"
            headStyle="rambut-panjang" outfit="sinjang" />
          <FlowerBasket x={492} y={1580} />
          <ShadowFigure x={900} y={1580} frame={frame} s={0.95} opacity={0.55} />
        </>)}
        {id === 'kebun-pohon' && (<>
          <Character variant="perempuan" x={430} frame={frame} pose="duduk-bersila"
            headStyle="sanggul" outfit="sinjang" handMode="protect" look={1} />
          <WaterBasin x={590} y={1580} frame={frame} ripple={0.8} />
          <RitualCandle x={590} y={1528} frame={frame} s={0.9} level={0.55} />
          <PigSilhouette x={900} y={1580} frame={frame} s={0.85} walk={1} flip />
        </>)}
      </Background>
      <TitleBar title={title} />
      <Subtitle text={sub} />
    </AbsoluteFill>
  );
};

/* Sheet varian parameterisasi tempat (2026-12-19): background yang SAMA
   dirakit beda nyata dari JSON — interior-kamar 4 rupa, kebun-pohon 2 rupa
   berlawanan (Kuburan beringin vs Kamboja dominan), pendapa eksterior,
   gang studio foto. Bukti anti-template untuk Paduka/tim episode. */
const VarianCell: React.FC<{id: BgId; label: string; sub: string; options?: BgOptions;
  children?: React.ReactNode}> = ({id, label, sub, options, children}) => (
  <div style={{position: 'relative', width: 540, height: 1046, overflow: 'hidden', background: '#05060f'}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920,
      transform: 'scale(0.5)', transformOrigin: '0 0'}}>
      <Background id={id} frame={60} camera="push-in" progress={0.3} options={options}>
        {children}
      </Background>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 86,
      background: '#0a0c1a', padding: '8px 14px', boxSizing: 'border-box'}}>
      <div style={{fontFamily: 'Arial', fontWeight: 900, fontSize: 25, color: '#ffd98a'}}>{label}</div>
      <div style={{fontFamily: 'Arial', fontWeight: 700, fontSize: 19, color: 'rgba(255,255,255,0.65)'}}>{sub}</div>
    </div>
  </div>
);

export const SheetVarianBg: React.FC = () => {
  const frame = 60;
  const sc = (contohVarian as EpisodeJson).scenes;
  return (
    <AbsoluteFill style={{background: '#0a0c1a'}}>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 540px)',
        gridTemplateRows: 'repeat(2, 1046px)'}}>
        <VarianCell id="interior-kamar" label="INTERIOR — DEFAULT LAMA"
          sub="tanpa bgOptions baru = kamar generik lama" options={{lit: 0.9, windowFigure: 0.6}}>
          <Character variant="laki" x={640} frame={frame} pose="menunjuk" headStyle="kopiah" />
        </VarianCell>
        <VarianCell id="interior-kamar" label="INTERIOR — BAYANGAN (EDO)"
          sub="foto keluarga besar, tanpa ranjang, pintu kanan"
          options={sc[2].bgOptions}>
          <CharacterShadow x={620} groundY={1580} h={440} mode="berbeda" frame={frame} />
          <Character variant="laki" x={620} frame={frame} pose="menunjuk" headStyle="kopiah" />
        </VarianCell>
        <VarianCell id="interior-kamar" label="INTERIOR — LILIN (DAPUR)"
          sub="lantai tanah, tungku dapur, tikar lantai"
          options={sc[5].bgOptions}>
          <Character variant="perempuan" x={500} frame={frame} pose="duduk-bersila"
            headStyle="sanggul" outfit="sinjang" handMode="protect" />
          <WaterBasin x={660} y={1580} frame={frame} s={0.9} ripple={0.8} />
          <RitualCandle x={660} y={1532} frame={frame} s={0.9} level={0.6} />
        </VarianCell>
        <VarianCell id="interior-kamar" label="INTERIOR — MEMOTRET (DARKROOM)"
          sub="safelight, tali foto, denah beda, plakat"
          options={sc[4].bgOptions}>
          <Character variant="pemuda" x={470} frame={frame} pose="pegang-dua" headStyle="spiky" />
          <AnalogCamera x={565} y={1338} frame={frame} s={0.85} strap />
        </VarianCell>
        <VarianCell id="kebun-pohon" label="KEBUN — KUBURAN (BERINGIN)"
          sub="beringin + bambu, gerbang makam, nisan patah, flip"
          options={sc[6].bgOptions}>
          <Character variant="laki" x={470} frame={frame} pose="jalan" walkPhase={2.2} headStyle="kopiah" />
          <Lantern x={572} y={1431} frame={frame} s={0.9} />
        </VarianCell>
        <VarianCell id="kebun-pohon" label="KEBUN — KAMBOJA DOMINAN"
          sub="pohonUtama kamboja berbunga, makam keluarga kecil, fajar"
          options={{bloom: 1, waktu: 'fajar', pohonUtama: 'kamboja', vegetasi: 'semak',
            pagar: 'besi', layout: {skala: 1.15},
            makam: {nisan: 'bulat', gerbang: false, pagar: true, gundukan: 2},
            papanNama: 'MAKAM KELUARGA', papanNamaPosisi: 'kanan'}}>
          <Character variant="perempuan" x={420} frame={frame} pose="bawa"
            headStyle="rambut-panjang" outfit="sinjang" />
          <FlowerBasket x={512} y={1580} s={0.92} />
        </VarianCell>
        <VarianCell id="pendapa-kelir" label="PENDAPA — EKSTERIOR WAYANG"
          sub="tampak luar malam, gamelan, papan nama"
          options={sc[0].bgOptions}>
          <Character variant="mbah" x={850} frame={frame} pose="duduk-bersila"
            headStyle="blangkon" outfit="sarung" handMode="grip" look={-1} />
          <WayangPuppet x={938} y={1492} frame={frame} s={0.9} variant="arjuna" />
        </VarianCell>
        <VarianCell id="gang-kampung" label="GANG — STUDIO FOTO MEMOTRET"
          sub="gang lebar, etalase foto, papan nama, magrib"
          options={sc[3].bgOptions}>
          <Character variant="pemuda" x={430} frame={frame} pose="pegang-dua" headStyle="spiky" />
          <AnalogCamera x={524} y={1338} frame={frame} s={0.85} strap />
        </VarianCell>
      </div>
    </AbsoluteFill>
  );
};

/* Tes kamera jauh->dekat->jauh kontinu (90 frame): masuk 0,72->1,25
   (foreground daun + rack focus), lalu keluar 1,25->0,72 tanpa reset.
   Bukti = frame render awal/puncak/akhir, bukan klaim kode. */
export const TesKameraJauhDekatJauh: React.FC = () => {
  const frame = useCurrentFrame();
  const masuk = frame < 45;
  return (
    <AbsoluteFill>
      <Background id="rumah-jalan-malam" frame={frame}
        camera={masuk ? 'kamera-masuk' : 'kamera-keluar'}
        progress={masuk ? frame / 45 : (frame - 45) / 45}
        cameraOptions={{foreground: 'daun', rackFocus: masuk,
          fromScale: masuk ? 0.72 : 1.25, toScale: masuk ? 1.25 : 0.72,
          focusX: 50, focusY: 66}}
        options={{lit: 1, windowFigure: 0.7, waktu: 'malam',
          arsitektur: {atap: 'limasan', dinding: 'anyaman'},
          layout: {flip: true}, vegetasi: 'bambu', pagar: 'bambu',
          pohonUtama: 'aren', papanNama: 'RUMAH PAK DARMA', papanNamaPosisi: 'kanan'}}>
        <Character variant="laki" x={540} frame={frame} pose="menunjuk" headStyle="kopiah" />
      </Background>
      <TitleBar title="TES KAMERA JAUH-DEKAT-JAUH" />
    </AbsoluteFill>
  );
};

/* Smoke integrasi contoh-varian.json lewat EpisodeFromJson (JSON murni). */
export const ContohVarian: React.FC = () => (
  <EpisodeFromJson episode={contohVarian as EpisodeJson} />
);
export const CONTOH_VARIAN_DURASI_FRAME = 32 * THEME.fps;
