/* Tema terkunci Mendongak — satu-satunya palet/font/framing/skala channel.
   Sumber: brief-mendongak.md. Jangan ubah tanpa perintah Paduka. */
export const THEME = {
  width: 1080,
  height: 1920,
  fps: 30,
  groundY: 1580, // tanah/kaki ±82% tinggi frame
  ppm: 269, // piksel per meter dunia
  sky: ['#45300e', '#121022', '#04060e', '#02030a'],
  moon: '#f3e2b8',
  ink: '#000000', // karakter hitam legam
  silhouetteNear: '#0d1126',
  silhouetteFar: '#1a1e38',
  amber: '#ffca7a', // aksen cahaya saja
  rim: 'rgba(255,214,130,0.55)',
  font: 'Arial',
  subtitle: {size: 52, weight: 800, color: '#ffffff', bottom: 150, maxLines: 2},
  speaker: {size: 32, weight: 800, color: '#f5c04e', dialogColor: '#FFC966', letterSpacing: 4},
  title: {size: 34, weight: 800, color: '#ffffff', letterSpacing: 4, top: 64},
  handle: {size: 26, weight: 700, color: 'rgba(255,255,255,0.55)', top: 64, left: 44},
  scaleM: {adult: 1.6, child: 1.2, door: [2.05, 0.9], window: [1.2, 0.95], sill: 0.9,
    ceiling: 2.7, kendi: 0.35, oilLamp: 0.25, fence: 1.1},
} as const;
