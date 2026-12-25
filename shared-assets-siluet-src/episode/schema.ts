import {BackgroundId, BACKGROUND_IDS, BgOptions, BG_OPTION_KEYS, BG_WAKTU, BG_ATAP,
  BG_DINDING, BG_LANTAI, BG_VEGETASI, BG_POHON_UTAMA, BG_PAGAR, BG_SISI} from '../backgrounds/index';
import {CharacterVariant} from '../characters/index';
import {CameraMode, CameraOptions} from '../camera/index';
import {ArmMode, HeadStyle, Outfit} from '../rig/rig';
import {Pose, POSES} from '../rig/poses';
import {CHARACTER_SPEC_IDS} from '../characters/spec';
import {SpecPose, SPEC_POSES} from '../rig/rig2';

/* Skema naskah episode JSON. Episode HANYA mengganti JSON ini, audio, dan
   pilihan aset library (Paduka, 2026-12-18). Fase A remake: pose/headStyle/
   outfit/aksi/skala/bayangan karakter, state+attach prop, sosok ancaman,
   bgOptions — semua dinyatakan di JSON, visual tetap dari library. */
export type PropId = 'oil-lamp' | 'lantern' | 'basket' | 'bucket' | 'motor' | 'helmet'
  | 'phone' | 'money' | 'fence' | 'gate' | 'tree' | 'house' | 'well' | 'warung' | 'street-lamp'
  | 'kelir' | 'wayang' | 'blencong' | 'kotak-wayang' | 'tiang-pendapa' | 'tikar'
  | 'pintu' | 'jendela' | 'foto-bingkai' | 'sesaji' | 'jam-dinding' | 'ranjang'
  | 'meja-kursi' | 'surat' | 'tas' | 'tirai' | 'lampu-interior'
  | 'rumah-gang' | 'dinding-gang'
  | 'kamera-analog' | 'kilat' | 'rol-film' | 'foto-cetak' | 'safelight' | 'tali-foto'
  | 'baskom' | 'lilin' | 'babi' | 'jejak-lumpur' | 'obor' | 'bundel-kain'
  | 'nisan' | 'gundukan' | 'kamboja' | 'pohon-besar' | 'keranjang-bunga'
  | 'pagar-makam' | 'kabut-tanah' | 'sosok-ancaman'
  | 'kereta-gerbong' | 'pintu-gerbong' | 'rel-kereta' | 'sinyal-kereta' | 'kanopi-stasiun' | 'papan-stasiun' | 'jam-stasiun' | 'loket-stasiun' | 'bangku-peron' | 'peron' | 'tiang-lampu-peron' | 'mobil' | 'becak' | 'perahu' | 'sepeda' | 'rumah-kampung' | 'sekolah' | 'masjid' | 'pos-ronda' | 'gerbang-kampung' | 'jembatan' | 'beringin' | 'sawah' | 'sungai' | 'kebun-teh' | 'pantai' | 'dapur' | 'loteng' | 'tangga' | 'jendela-terali' | 'cermin-besar' | 'lemari' | 'payung' | 'karcis' | 'keris' | 'topeng' | 'boneka' | 'telepon-kabel' | 'kendi' | 'sapu-lidi' | 'cangkul' | 'pilar-foreground' | 'daun-pisang-foreground' | 'tiang-listrik' | 'semak-foreground' | 'sandal' | 'jemuran' | 'bayangan-panjang' | 'gedung-rs' | 'pintu-ruang' | 'bel-perawat' | 'buku-register' | 'papan-nama-pasien' | 'senter' | 'kunci-gantung' | 'kursi-roda' | 'denah-gedung' | 'papan-catat' | 'tongkat';
export const PROP_IDS: PropId[] = ['oil-lamp', 'lantern', 'basket', 'bucket', 'motor',
  'helmet', 'phone', 'money', 'fence', 'gate', 'tree', 'house', 'well', 'warung', 'street-lamp',
  'kelir', 'wayang', 'blencong', 'kotak-wayang', 'tiang-pendapa', 'tikar',
  'pintu', 'jendela', 'foto-bingkai', 'sesaji', 'jam-dinding', 'ranjang',
  'meja-kursi', 'surat', 'tas', 'tirai', 'lampu-interior',
  'rumah-gang', 'dinding-gang',
  'kamera-analog', 'kilat', 'rol-film', 'foto-cetak', 'safelight', 'tali-foto',
  'baskom', 'lilin', 'babi', 'jejak-lumpur', 'obor', 'bundel-kain',
  'nisan', 'gundukan', 'kamboja', 'pohon-besar', 'keranjang-bunga',
  'pagar-makam', 'kabut-tanah', 'sosok-ancaman',
  'kereta-gerbong', 'pintu-gerbong', 'rel-kereta', 'sinyal-kereta', 'kanopi-stasiun', 'papan-stasiun', 'jam-stasiun', 'loket-stasiun', 'bangku-peron', 'peron', 'tiang-lampu-peron', 'mobil', 'becak', 'perahu', 'sepeda', 'rumah-kampung', 'sekolah', 'masjid', 'pos-ronda', 'gerbang-kampung', 'jembatan', 'beringin', 'sawah', 'sungai', 'kebun-teh', 'pantai', 'dapur', 'loteng', 'tangga', 'jendela-terali', 'cermin-besar', 'lemari', 'payung', 'karcis', 'keris', 'topeng', 'boneka', 'telepon-kabel', 'kendi', 'sapu-lidi', 'cangkul', 'pilar-foreground', 'daun-pisang-foreground', 'tiang-listrik', 'semak-foreground', 'sandal', 'jemuran', 'bayangan-panjang', 'gedung-rs', 'pintu-ruang', 'bel-perawat', 'buku-register', 'papan-nama-pasien', 'senter', 'kunci-gantung', 'kursi-roda', 'denah-gedung', 'papan-catat', 'tongkat'];

export type CharacterAction = 'diam' | 'jalan' | 'menunjuk' | 'memanggil'
  | 'melindungi-api' | 'memegang' | 'membawa' | 'menggendong' | 'menarik';

export interface EpisodeCharacter {
  /** variant lama (rig poses). Wajib bila tanpa spec; dilarang bersama spec. */
  variant?: CharacterVariant; x: number; flip?: boolean;
  /** id tokoh BERSPEK terkunci (src/characters/spec.ts, mis. "laras",
      "pak-darma" — verdict Paduka 2026-12-19). Tinggi dari spek meter x
      PX_PER_M=269; TIDAK bisa dioverride (scale dilarang bersama spec).
      Tokoh baru wajib dibuatkan spek dulu, jangan pakai variant diam-diam. */
  spec?: string;
  /** skala kamera SERAGAM x=y untuk tokoh berspek (default 1). Ini bukan
      override tinggi: proporsi spek tetap, yang berubah jarak kamera. */
  cameraScale?: number;
  /** xEnd = posisi akhir jalan (px). Bila diisi & pose jalan/bawa+jalan,
      tokoh BENAR-BENAR berpindah x->xEnd selama scene; walkPhase dihitung
      dari jarak tempuh (telapak menapak diam). Tanpa xEnd = diam di x. */
  xEnd?: number;
  /** y = garis tanah karakter px (default 1580); scale = pengali tinggi varian */
  y?: number; scale?: number;
  /** pose rig lama, atau preset sudut rig berspek bila spec diisi
      (berdiri/jalan/menunjuk/bawa/memanggil/pegang-dua). */
  pose?: Pose | SpecPose; action?: CharacterAction;
  headStyle?: HeadStyle; outfit?: Outfit;
  /** bayangan tokoh: normal | hilang | berbeda */
  shadow?: 'normal' | 'hilang' | 'berbeda';
  handMode?: 'grip' | 'open' | 'free' | 'point' | 'protect';
  blanket?: boolean;
  walk?: boolean; armNear?: ArmMode; armFar?: ArmMode; headTilt?: number; look?: number;
  /** library action rig berspek (SPEC_ACTIONS): gerakan parameterized.
      actionProgress 0..1 dihitung renderer dari progres scene bila kosong;
      actionFrom+actionBlend = transisi halus antar-action. */
  specAction?: string; actionProgress?: number; amplitude?: number;
  actionFrom?: string; actionBlend?: number;
  /** GERAK TERINTERPOLASI 2026-12-20 (kritik Paduka: adegan tanpa action):
      yEnd/cameraScaleEnd = nilai akhir scene; actionBlendEnd = blend akhir
      (blend bergerak actionBlend->actionBlendEnd selama scene);
      actionProgressFrom/To = rentang progres action selama scene
      (mis. 0->1 action satu-kali, atau 0.3->0.8 mulai di tengah).
      xEnd berlaku juga untuk specAction lokomosi (jalan/lari/jinjit/
      menyeret-kaki/terkejut-mundur/merangkak/naik-tangga/melayang). */
  yEnd?: number; cameraScaleEnd?: number; actionBlendEnd?: number;
  actionProgressFrom?: number; actionProgressTo?: number;
  /** JENDELA WAKTU AKSI (kritik Paduka 2026-12-20: gerakan slow motion +
      tidak sinkron narasi): moveFrom/moveTo = jendela progres scene tempat
      travel x->xEnd terjadi; blendFrom/blendTo = jendela transisi
      actionFrom->specAction; progressFrom/progressTo = jendela progres
      action satu-kali 0->1. Aksi manusiawi selesai dalam durasi wajar
      (lari/jongkok/berdiri ~0,6-1,6 dtk) pada detik narasinya menyebut,
      sesudahnya tokoh hidup kecil (napas), BUKAN direntangkan sepanjang
      scene. Tanpa field ini perilaku lama persis (backward compatible). */
  moveFrom?: number; moveTo?: number;
  blendFrom?: number; blendTo?: number;
  progressFrom?: number; progressTo?: number;
  lean?: number;
}
export interface EpisodeProp {
  id: PropId; x: number; y?: number; s?: number; flip?: boolean; rot?: number;
  /** state berparameter per prop: level/open/lit/figure/variant/bloom/dll.
      Nilai number|string|boolean; kunci tak dikenal diabaikan renderer. */
  state?: Record<string, number | string | boolean>;
  /** tempel ke tangan karakter attachTo (index di scene.characters):
      posisi x/y diabaikan, anchor dihitung dari pose karakter. */
  attach?: 'tangan-dekat' | 'tangan-jauh' | 'dua-tangan';
  attachTo?: number;
  /** GERAK PROP TERINTERPOLASI 2026-12-20: prop benar-benar berpindah/
      membesar/berubah state selama scene (kereta mendekat & mengerem,
      pintu geser membuka, lampu menjauh). xEnd/yEnd/sEnd/rotEnd = nilai
      akhir; stateEnd = state numerik akhir (diinterpolasi per kunci);
      moveFrom/moveTo = jendela progres scene 0..1 tempat gerak terjadi
      (default 0..1); ease = profil kecepatan gerak. Tanpa field ini prop
      diam persis seperti sebelumnya (backward compatible). */
  xEnd?: number; yEnd?: number; sEnd?: number; rotEnd?: number;
  stateEnd?: Record<string, number>;
  moveFrom?: number; moveTo?: number;
  ease?: 'linear' | 'in' | 'out' | 'inout';
}
export interface EpisodeThreat {
  x: number; y?: number; scale?: number; flip?: boolean;
  opacity?: number; hover?: number; eyes?: boolean; longHair?: boolean;
  /** gerak terinterpolasi sosok (penumpang turun/naik, sosok mendekat) */
  xEnd?: number; yEnd?: number; scaleEnd?: number; opacityEnd?: number;
  moveFrom?: number; moveTo?: number;
  ease?: 'linear' | 'in' | 'out' | 'inout';
}
export interface EpisodeScene {
  background: BackgroundId; camera?: CameraMode; durationSec: number;
  /** bahasa kamera per shot: foreground daun/bingkai, rack focus, tracking */
  cameraOptions?: CameraOptions;
  bgOptions?: BgOptions;
  characters?: EpisodeCharacter[]; props?: EpisodeProp[]; threats?: EpisodeThreat[];
}
export interface EpisodeSubtitle {speaker?: string; text: string; fromSec: number; durationSec: number}
export interface EpisodeJson {
  title: string; region?: string; handle?: string; hook: string;
  audio?: string; scenes: EpisodeScene[]; subtitles: EpisodeSubtitle[];
}

const VARIANTS = ['laki', 'perempuan', 'pakde', 'pemuda', 'mbah', 'anak'];
const CAMERAS = ['diam', 'push-in', 'kamera-masuk', 'kamera-keluar', 'pan', 'tracking'];
const ARMS = ['swing', 'grip', 'open', 'free', 'phone', 'point', 'carry', 'rope', 'lap', 'offer'];
const HEAD_STYLES = ['standar', 'blangkon', 'sanggul', 'kerudung', 'kopiah', 'topi',
  'rambut-panjang', 'rambut-pendek', 'spiky'];
const OUTFITS = ['celana', 'sinjang', 'rok-panjang', 'sarung'];
const ACTIONS = ['diam', 'jalan', 'menunjuk', 'memanggil', 'melindungi-api',
  'memegang', 'membawa', 'menggendong', 'menarik'];
const SHADOWS = ['normal', 'hilang', 'berbeda'];
const HAND_MODES = ['grip', 'open', 'free', 'point', 'protect'];
const ATTACHES = ['tangan-dekat', 'tangan-jauh', 'dua-tangan'];

/* --- Validasi bgOptions terparameter (2026-12-19) ---
   Nilai tak dikenal, kunci tak dikenal, tipe/range salah, dan field yang
   tidak berlaku di background itu = error jelas (bukan diam-diam diabaikan,
   supaya set template tidak lolos karena typo). */
const BG_FIELD_BERLAKU: Record<string, BackgroundId[]> = {
  lit: BACKGROUND_IDS,
  windowFigure: ['rumah-jalan-malam', 'gang-kampung', 'interior-kamar'],
  doorOpen: ['rumah-jalan-malam', 'pendapa-kelir', 'interior-kamar', 'gang-kampung',
    'kuburan-kamboja', 'kebun-pohon'],
  darkroom: ['interior-kamar'],
  bloom: ['rumah-jalan-malam', 'kampung-warung', 'sumur-kebun', 'gang-kampung',
    'kuburan-kamboja', 'kebun-pohon'],
  shadow: ['pendapa-kelir'],
  waktu: BACKGROUND_IDS,
  arsitektur: BACKGROUND_IDS,
  layout: BACKGROUND_IDS,
  vegetasi: ['rumah-jalan-malam', 'kampung-warung', 'sumur-kebun', 'pendapa-kelir',
    'gang-kampung', 'kuburan-kamboja', 'kebun-pohon'],
  pohonUtama: ['rumah-jalan-malam', 'sumur-kebun', 'kuburan-kamboja', 'kebun-pohon'],
  pagar: ['rumah-jalan-malam', 'kampung-warung', 'sumur-kebun', 'kebun-pohon'],
  papanNama: BACKGROUND_IDS,
  papanNamaPosisi: BACKGROUND_IDS,
  interior: ['interior-kamar'],
  pendapa: ['pendapa-kelir'],
  gang: ['gang-kampung'],
  makam: ['kuburan-kamboja', 'kebun-pohon'],
};
const isObj = (v: unknown): v is Record<string, unknown> =>
  !!v && typeof v === 'object' && !Array.isArray(v);

const validateBgOptions = (bg: BackgroundId, o: unknown, i: number, errs: string[]) => {
  if (o === undefined) return;
  const at = `scene ${i} bgOptions`;
  if (!isObj(o)) { errs.push(`${at}: wajib objek`); return; }
  for (const k of Object.keys(o)) {
    if (!(BG_OPTION_KEYS as readonly string[]).includes(k))
      errs.push(`${at}: kunci tidak dikenal "${k}" (pilihan: ${BG_OPTION_KEYS.join('/')})`);
    else if (!BG_FIELD_BERLAKU[k].includes(bg))
      errs.push(`${at}.${k}: tidak berlaku di background "${bg}" (berlaku: ${BG_FIELD_BERLAKU[k].join('/')})`);
  }
  const num01 = (k: string) => {
    if (o[k] !== undefined && !(typeof o[k] === 'number' && (o[k] as number) >= 0 && (o[k] as number) <= 1))
      errs.push(`${at}.${k}: wajib angka 0-1, dapat ${JSON.stringify(o[k])}`);
  };
  ['lit', 'windowFigure', 'doorOpen', 'bloom'].forEach(num01);
  if (o.darkroom !== undefined && typeof o.darkroom !== 'boolean')
    errs.push(`${at}.darkroom: wajib boolean`);
  if (o.shadow !== undefined && !['arjuna', 'semar', 'dalang', 'dua', 'kosong'].includes(o.shadow as string))
    errs.push(`${at}.shadow: tidak dikenal "${o.shadow}" (pilihan: arjuna/semar/dalang/dua/kosong)`);
  const enumField = (obj: Record<string, unknown>, path: string, k: string, pilihan: readonly string[]) => {
    if (obj[k] !== undefined && !pilihan.includes(obj[k] as string))
      errs.push(`${at}.${path}${k}: tidak dikenal "${obj[k]}" (pilihan: ${pilihan.join('/')})`);
  };
  const boolField = (obj: Record<string, unknown>, path: string, k: string) => {
    if (obj[k] !== undefined && typeof obj[k] !== 'boolean')
      errs.push(`${at}.${path}${k}: wajib boolean, dapat ${JSON.stringify(obj[k])}`);
  };
  const unknownKeys = (obj: Record<string, unknown>, path: string, allowed: string[]) => {
    for (const k of Object.keys(obj))
      if (!allowed.includes(k))
        errs.push(`${at}.${path}: kunci tidak dikenal "${k}" (pilihan: ${allowed.join('/')})`);
  };
  enumField(o, '', 'waktu', BG_WAKTU);
  enumField(o, '', 'vegetasi', BG_VEGETASI);
  enumField(o, '', 'pohonUtama', BG_POHON_UTAMA);
  enumField(o, '', 'pagar', BG_PAGAR);
  enumField(o, '', 'papanNamaPosisi', BG_SISI);
  if (o.papanNama !== undefined) {
    if (typeof o.papanNama !== 'string' || o.papanNama.trim().length === 0)
      errs.push(`${at}.papanNama: wajib teks tidak kosong`);
    else if (o.papanNama.length > 28)
      errs.push(`${at}.papanNama: ${o.papanNama.length} huruf > maks 28 (papan tidak terbaca)`);
    else if (/[\n\r]/.test(o.papanNama))
      errs.push(`${at}.papanNama: satu baris saja, tanpa newline`);
  }
  if (o.papanNamaPosisi !== undefined && o.papanNama === undefined)
    errs.push(`${at}.papanNamaPosisi: butuh papanNama (posisi tanpa teks tidak berarti)`);
  if (o.arsitektur !== undefined) {
    if (!isObj(o.arsitektur)) errs.push(`${at}.arsitektur: wajib objek {atap,dinding,lantai}`);
    else {
      unknownKeys(o.arsitektur, 'arsitektur', ['atap', 'dinding', 'lantai']);
      enumField(o.arsitektur, 'arsitektur.', 'atap', BG_ATAP);
      enumField(o.arsitektur, 'arsitektur.', 'dinding', BG_DINDING);
      enumField(o.arsitektur, 'arsitektur.', 'lantai', BG_LANTAI);
      if (o.arsitektur.atap !== undefined && bg === 'interior-kamar')
        errs.push(`${at}.arsitektur.atap: tidak berlaku di interior (pakai dinding/lantai)`);
      if (o.arsitektur.lantai !== undefined && !['interior-kamar', 'pendapa-kelir'].includes(bg))
        errs.push(`${at}.arsitektur.lantai: hanya interior-kamar/pendapa-kelir`);
      if (o.arsitektur.dinding !== undefined && ['sumur-kebun', 'kebun-pohon', 'kuburan-kamboja'].includes(bg))
        errs.push(`${at}.arsitektur.dinding: tidak ada bangunan di "${bg}" (pakai vegetasi/pohonUtama/pagar)`);
    }
  }
  if (o.layout !== undefined) {
    if (!isObj(o.layout)) errs.push(`${at}.layout: wajib objek {flip,geserX,skala}`);
    else {
      unknownKeys(o.layout, 'layout', ['flip', 'geserX', 'skala']);
      boolField(o.layout, 'layout.', 'flip');
      if (o.layout.geserX !== undefined &&
          !(typeof o.layout.geserX === 'number' && Math.abs(o.layout.geserX) <= 420))
        errs.push(`${at}.layout.geserX: wajib angka -420..420, dapat ${JSON.stringify(o.layout.geserX)}`);
      if (o.layout.skala !== undefined &&
          !(typeof o.layout.skala === 'number' && o.layout.skala >= 0.65 && o.layout.skala <= 1.35))
        errs.push(`${at}.layout.skala: wajib angka 0,65-1,35, dapat ${JSON.stringify(o.layout.skala)}`);
    }
  }
  if (o.interior !== undefined && isObj(o.interior)) {
    const it = o.interior;
    unknownKeys(it, 'interior', ['ranjang', 'meja', 'foto', 'fotoBesar', 'fotoX', 'jam',
      'sesaji', 'pintu', 'jendela', 'tirai', 'lampu', 'taliFoto']);
    if (it.ranjang !== undefined && !(typeof it.ranjang === 'boolean' ||
        ['kayu', 'besi', 'tikar-lantai'].includes(it.ranjang as string)))
      errs.push(`${at}.interior.ranjang: tidak dikenal "${it.ranjang}" (pilihan: true/false/kayu/besi/tikar-lantai)`);
    if (it.meja !== undefined && !(typeof it.meja === 'boolean' ||
        ['meja-kursi', 'meja', 'nampan', 'dapur'].includes(it.meja as string)))
      errs.push(`${at}.interior.meja: tidak dikenal "${it.meja}" (pilihan: true/false/meja-kursi/meja/nampan/dapur)`);
    enumField(it, 'interior.', 'foto', ['perempuan', 'keluarga', 'kosong', 'rumah', 'tanpa']);
    enumField(it, 'interior.', 'pintu', ['kiri', 'kanan', 'tanpa']);
    enumField(it, 'interior.', 'jendela', ['kiri', 'kanan', 'tanpa']);
    enumField(it, 'interior.', 'lampu', ['gantung', 'duduk', 'tanpa']);
    ['fotoBesar', 'jam', 'sesaji', 'tirai', 'taliFoto'].forEach((k) => boolField(it, 'interior.', k));
    if (it.fotoX !== undefined && !(typeof it.fotoX === 'number' && it.fotoX >= 80 && it.fotoX <= 1000))
      errs.push(`${at}.interior.fotoX: wajib angka 80-1000, dapat ${JSON.stringify(it.fotoX)}`);
    if (it.pintu && it.jendela && it.pintu !== 'tanpa' && it.pintu === it.jendela)
      errs.push(`${at}.interior: pintu dan jendela sama-sama di "${it.pintu}" bertumpuk (pilih sisi berbeda atau "tanpa")`);
  } else if (o.interior !== undefined) errs.push(`${at}.interior: wajib objek`);
  if (o.pendapa !== undefined && isObj(o.pendapa)) {
    unknownKeys(o.pendapa, 'pendapa', ['eksterior', 'kelir', 'gamelan', 'tiang']);
    boolField(o.pendapa, 'pendapa.', 'eksterior');
    boolField(o.pendapa, 'pendapa.', 'gamelan');
    enumField(o.pendapa, 'pendapa.', 'kelir', BG_SISI);
    if (o.pendapa.tiang !== undefined && ![2, 4].includes(o.pendapa.tiang as number))
      errs.push(`${at}.pendapa.tiang: wajib 2 atau 4, dapat ${JSON.stringify(o.pendapa.tiang)}`);
    if (o.vegetasi !== undefined && !o.pendapa.eksterior)
      errs.push(`${at}.vegetasi: di pendapa hanya berlaku dengan pendapa.eksterior=true`);
  } else if (o.pendapa !== undefined) errs.push(`${at}.pendapa: wajib objek`);
  if (bg === 'pendapa-kelir' && o.vegetasi !== undefined && o.pendapa === undefined)
    errs.push(`${at}.vegetasi: di pendapa hanya berlaku dengan pendapa.eksterior=true`);
  if (o.gang !== undefined && isObj(o.gang)) {
    unknownKeys(o.gang, 'gang', ['lebar', 'jemuran', 'etalaseFoto']);
    enumField(o.gang, 'gang.', 'lebar', ['sempit', 'lebar']);
    boolField(o.gang, 'gang.', 'jemuran');
    boolField(o.gang, 'gang.', 'etalaseFoto');
  } else if (o.gang !== undefined) errs.push(`${at}.gang: wajib objek`);
  if (o.makam !== undefined && isObj(o.makam)) {
    unknownKeys(o.makam, 'makam', ['nisan', 'gerbang', 'pagar', 'pohon', 'gundukan']);
    enumField(o.makam, 'makam.', 'nisan', ['bulat', 'lancip', 'patah', 'campur']);
    enumField(o.makam, 'makam.', 'pohon', ['kamboja', 'beringin', 'tanpa']);
    boolField(o.makam, 'makam.', 'gerbang');
    boolField(o.makam, 'makam.', 'pagar');
    if (o.makam.gundukan !== undefined &&
        !(Number.isInteger(o.makam.gundukan) && (o.makam.gundukan as number) >= 0 && (o.makam.gundukan as number) <= 6))
      errs.push(`${at}.makam.gundukan: wajib bilangan bulat 0-6, dapat ${JSON.stringify(o.makam.gundukan)}`);
    if (o.makam.pohon !== undefined && bg === 'kebun-pohon')
      errs.push(`${at}.makam.pohon: di kebun-pohon pakai pohonUtama (kamboja/beringin/...)`);
  } else if (o.makam !== undefined) errs.push(`${at}.makam: wajib objek`);
};

/** Validasi JSON episode; mengembalikan daftar error (kosong = valid). */
export const validateEpisode = (ep: unknown): string[] => {
  const errs: string[] = [];
  const e = ep as Partial<EpisodeJson>;
  if (!e || typeof e !== 'object') return ['episode bukan objek'];
  if (!e.title) errs.push('title wajib');
  if (!e.hook) errs.push('hook wajib (larangan pamali <=12 kata)');
  else if (e.hook.split(/\s+/).length > 12) errs.push(`hook ${e.hook.split(/\s+/).length} kata > 12`);
  if (!Array.isArray(e.scenes) || e.scenes.length === 0) errs.push('scenes wajib >=1');
  let total = 0;
  (e.scenes ?? []).forEach((s, i) => {
    if (!BACKGROUND_IDS.includes(s.background)) errs.push(`scene ${i}: background tidak dikenal "${s.background}"`);
    if (s.camera && !CAMERAS.includes(s.camera)) errs.push(`scene ${i}: camera tidak dikenal "${s.camera}"`);
    const co = s.cameraOptions;
    if (co) {
      if (co.foreground && !['daun', 'bingkai-jendela', 'bingkai-pintu'].includes(co.foreground))
        errs.push(`scene ${i}: cameraOptions.foreground tidak dikenal "${co.foreground}"`);
      if (co.trackX !== undefined && typeof co.trackX !== 'number')
        errs.push(`scene ${i}: cameraOptions.trackX wajib angka`);
      for (const k of ['fromScale', 'toScale'] as const)
        if (co[k] !== undefined && !(co[k]! >= 0.4 && co[k]! <= 2.5))
          errs.push(`scene ${i}: cameraOptions.${k} di luar 0,4-2,5`);
      for (const k of ['focusX', 'focusY'] as const)
        if (co[k] !== undefined && !(co[k]! >= 0 && co[k]! <= 100))
          errs.push(`scene ${i}: cameraOptions.${k} di luar 0-100`);
    }
    validateBgOptions(s.background, s.bgOptions, i, errs);
    if (!(s.durationSec > 0)) errs.push(`scene ${i}: durationSec harus > 0`);
    total += s.durationSec || 0;
    (s.characters ?? []).forEach((c, j) => {
      if (c.spec !== undefined) {
        if (!CHARACTER_SPEC_IDS.includes(c.spec))
          errs.push(`scene ${i} karakter ${j}: spec tidak dikenal "${c.spec}" (tokoh baru wajib dibuatkan spek dulu)`);
        if (c.variant) errs.push(`scene ${i} karakter ${j}: variant dan spec tidak boleh bersamaan`);
        if (c.scale !== undefined)
          errs.push(`scene ${i} karakter ${j}: scale dilarang untuk tokoh berspek (tinggi terkunci spek, pakai cameraScale)`);
        if (c.headStyle || c.outfit)
          errs.push(`scene ${i} karakter ${j}: headStyle/outfit dilarang untuk tokoh berspek (ciri siluet dari spek)`);
        if (c.pose && !SPEC_POSES.includes(c.pose as SpecPose))
          errs.push(`scene ${i} karakter ${j}: pose "${c.pose}" belum ada di rig berspek (${SPEC_POSES.join('/')})`);
        if (c.action && !['diam', 'jalan', 'menunjuk', 'memanggil', 'membawa', 'memegang'].includes(c.action))
          errs.push(`scene ${i} karakter ${j}: action "${c.action}" belum ada di rig berspek`);
      } else {
        if (!c.variant || !VARIANTS.includes(c.variant)) errs.push(`scene ${i} karakter ${j}: variant tidak dikenal "${c.variant}"`);
        if (c.cameraScale !== undefined)
          errs.push(`scene ${i} karakter ${j}: cameraScale hanya untuk tokoh berspek (spec)`);
        if (c.pose && !POSES.includes(c.pose as Pose)) errs.push(`scene ${i} karakter ${j}: pose tidak dikenal "${c.pose}"`);
      }
      if (c.cameraScale !== undefined && !(c.cameraScale >= 0.5 && c.cameraScale <= 2.5))
        errs.push(`scene ${i} karakter ${j}: cameraScale di luar 0,5–2,5`);
      if (typeof c.x !== 'number') errs.push(`scene ${i} karakter ${j}: x wajib angka`);
      if (c.xEnd !== undefined && typeof c.xEnd !== 'number')
        errs.push(`scene ${i} karakter ${j}: xEnd wajib angka`);
      if (c.action && !ACTIONS.includes(c.action)) errs.push(`scene ${i} karakter ${j}: action tidak dikenal "${c.action}"`);
      if (c.headStyle && !HEAD_STYLES.includes(c.headStyle)) errs.push(`scene ${i} karakter ${j}: headStyle tidak dikenal "${c.headStyle}"`);
      if (c.outfit && !OUTFITS.includes(c.outfit)) errs.push(`scene ${i} karakter ${j}: outfit tidak dikenal "${c.outfit}"`);
      if (c.shadow && !SHADOWS.includes(c.shadow)) errs.push(`scene ${i} karakter ${j}: shadow tidak dikenal "${c.shadow}"`);
      if (c.handMode && !HAND_MODES.includes(c.handMode)) errs.push(`scene ${i} karakter ${j}: handMode tidak dikenal "${c.handMode}"`);
      if (c.scale !== undefined && !(c.scale >= 0.3 && c.scale <= 2.2)) errs.push(`scene ${i} karakter ${j}: scale di luar 0,3–2,2`);
      if (c.armNear && !ARMS.includes(c.armNear)) errs.push(`scene ${i} karakter ${j}: armNear tidak dikenal`);
      if (c.armFar && !ARMS.includes(c.armFar)) errs.push(`scene ${i} karakter ${j}: armFar tidak dikenal`);
    });
    (s.props ?? []).forEach((p, j) => {
      if (!PROP_IDS.includes(p.id)) errs.push(`scene ${i} prop ${j}: id tidak dikenal "${p.id}" (usulkan ke Paduka dulu)`);
      if (typeof p.x !== 'number' && !p.attach) errs.push(`scene ${i} prop ${j}: x wajib angka bila tanpa attach`);
      if (p.attach && !ATTACHES.includes(p.attach)) errs.push(`scene ${i} prop ${j}: attach tidak dikenal "${p.attach}"`);
      if (p.attach && (p.attachTo === undefined || !(s.characters ?? [])[p.attachTo]))
        errs.push(`scene ${i} prop ${j}: attachTo harus index karakter yang ada`);
      if (p.state && Object.values(p.state).some((v) => !['number', 'string', 'boolean'].includes(typeof v)))
        errs.push(`scene ${i} prop ${j}: state hanya number|string|boolean`);
      for (const k of ['xEnd', 'yEnd', 'sEnd', 'rotEnd'] as const)
        if (p[k] !== undefined && typeof p[k] !== 'number')
          errs.push(`scene ${i} prop ${j}: ${k} wajib angka`);
      if (p.stateEnd && Object.values(p.stateEnd).some((v) => typeof v !== 'number'))
        errs.push(`scene ${i} prop ${j}: stateEnd hanya angka (yang diinterpolasi)`);
      for (const k of ['moveFrom', 'moveTo'] as const)
        if (p[k] !== undefined && !(p[k]! >= 0 && p[k]! <= 1))
          errs.push(`scene ${i} prop ${j}: ${k} di luar 0-1`);
      if (p.moveFrom !== undefined && p.moveTo !== undefined && p.moveTo <= p.moveFrom)
        errs.push(`scene ${i} prop ${j}: moveTo harus > moveFrom`);
      if (p.ease && !['linear', 'in', 'out', 'inout'].includes(p.ease))
        errs.push(`scene ${i} prop ${j}: ease tidak dikenal "${p.ease}"`);
    });
    (s.threats ?? []).forEach((th, j) => {
      if (typeof th.x !== 'number') errs.push(`scene ${i} ancaman ${j}: x wajib angka`);
      if (th.opacity !== undefined && !(th.opacity >= 0 && th.opacity <= 1))
        errs.push(`scene ${i} ancaman ${j}: opacity di luar 0–1`);
    });
  });
  if (total > 175) errs.push(`durasi total ${total} dtk > cap 175`);
  if (!Array.isArray(e.subtitles)) errs.push('subtitles wajib array');
  (e.subtitles ?? []).forEach((s, i) => {
    if (!s.text) errs.push(`subtitle ${i}: text kosong`);
    if (s.fromSec < 0 || s.durationSec <= 0) errs.push(`subtitle ${i}: timing tidak valid`);
    if (s.fromSec + s.durationSec > total + 0.01) errs.push(`subtitle ${i}: melewati durasi episode`);
  });
  return errs;
};

export const episodeDurationSec = (ep: EpisodeJson) =>
  ep.scenes.reduce((a, s) => a + s.durationSec, 0);
