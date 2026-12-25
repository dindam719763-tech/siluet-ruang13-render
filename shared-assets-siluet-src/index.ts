/* Ekspor publik shared-assets-siluet — satu-satunya sumber visual episode.
   Episode wajib import dari sini; dilarang rig/komponen baru di episode. */
export {THEME} from './theme';
export {Figure, Seated, Head, Limb, Hand, Foot, ik, handAngle, lerp, clamp01, easeIO, INK, RIM} from './rig/rig';
export type {Pt, Kind, ArmMode, HeadStyle, Outfit} from './rig/rig';
export {PoseFigure, DudukBersila, Berbaring, CharacterShadow, POSES, POSE_HAND_LOCAL, poseHandWorld} from './rig/poses';
export type {Pose, PoseProps} from './rig/poses';
export {Character, VARIANT_KIND, VARIANT_HEIGHT} from './characters/index';
export {PX_PER_M, LARAS_SPEC, PAK_DARMA_SPEC, DAMAR_SPEC, PAK_WIRYO_SPEC, SUSTER_SPEC,
  CHARACTER_SPECS, CHARACTER_SPEC_IDS, specHeightPx} from './characters/spec';
export type {CharacterSpec} from './characters/spec';
export {SpecFigure, SpecWalk, SPEC_POSES, SPEC_ACTIONS, computeSkeleton,
  blendSkeleton, walkPhaseFromDistance, specHandWorld} from './rig/rig2';
export type {SpecPose, SpecAction, ActionState, Skeleton} from './rig/rig2';
export type {CharacterVariant} from './characters/index';
export {Sky, Fog, Fireflies, Ground, GROUND, PPM, KelirGlow, AmberRays, Vignette, ForegroundLeaves} from './fx/index';
export {House, Tree, Fence, Gate, Warung, Well, Bucket, Basket, Lantern, OilLamp,
  Motor, MOTOR_PTS, Helmet, Phone, Money, StreetLamp, WallPattern} from './props/index';
export type {RoofKind, WallKind, FenceKind} from './props/index';
export {WayangPuppet, KelirScreen, BlencongLamp, WayangBox, PendapaPillar, FloorMat,
  DoorFrame, WindowFrame, FramedPhoto, Sesaji, WallClock, Bed, TableChair, Letter, Bag,
  Curtain, InteriorLamp, AlleyHouse, AlleyWall, AnalogCamera, CameraFlash, FilmRoll,
  PhotoPrint, Safelight, PhotoLine, WaterBasin, RitualCandle, PigSilhouette, MudTracks,
  Torch, ClothBundle, Tombstone, GraveMound, FrangipaniTree, BigTree, FlowerBasket,
  CemeteryFence, GroundFog, ShadowFigure, PapanNama, BambuRumpun, ArenTree,
  GamelanSet, EtalaseFoto} from './props/remake';
export {KeretaGerbong, PintuGerbong, RelKereta, SinyalKereta, KanopiStasiun, PapanStasiun,
  JamStasiun, LoketStasiun, BangkuPeron, Peron, TiangLampuPeron,
  Mobil, Becak, Perahu, Sepeda,
  RumahKampung, Sekolah, Masjid, PosRonda, GerbangKampung, Jembatan,
  Beringin, Sawah, Sungai, KebunTeh, Pantai,
  Dapur, Loteng, Tangga, JendelaTerali, CerminBesar, Lemari,
  Payung, Karcis, Keris, Topeng, Boneka, TeleponKabel, Kendi, SapuLidi, Cangkul,
  PilarForeground, DaunPisangForeground, TiangListrik, SemakForeground,
  Sandal, Jemuran, BayanganPanjang,
  GedungRS, PintuRuang, BelPerawat, BukuRegister, PapanNamaPasien, Senter,
  KunciGantung, KursiRoda, DenahGedung, PapanCatat, Tongkat} from './props/komponen';
export {Background, BgRumahJalanMalam, BgKampungWarung, BgSumurKebun,
  BgPendapaKelir, BgInteriorKamar, BgGangKampung, BgKuburanKamboja, BgKebunPohon,
  BACKGROUND_IDS, BG_OPTION_KEYS, BG_WAKTU, BG_ATAP, BG_DINDING, BG_LANTAI,
  BG_VEGETASI, BG_POHON_UTAMA, BG_PAGAR, BG_SISI} from './backgrounds/index';
export type {BackgroundId, BgOptions, BgWaktu, BgAtap, BgDinding, BgLantai,
  BgVegetasi, BgPohonUtama, BgPagar, BgSisi} from './backgrounds/index';
export {CameraRig, CameraLayer, ForegroundFrame, cameraTransform, layerTransforms, foregroundAmount} from './camera/index';
export type {CameraMode, CameraOptions, LayerTransform} from './camera/index';
export {TitleBar, TitleCard, Subtitle} from './ui/index';
export {validateEpisode, episodeDurationSec, PROP_IDS} from './episode/schema';
export type {EpisodeJson, EpisodeScene, EpisodeCharacter, EpisodeProp, EpisodeSubtitle,
  EpisodeThreat, CharacterAction, PropId} from './episode/schema';
export {EpisodeFromJson, poseOf, specPoseOf, charHeight, charTravel} from './episode/EpisodeFromJson';
