import React from 'react';
import {THEME} from '../theme';

/* UI teks terkunci Mendongak: Arial, judul atas-tengah, handle kiri-atas,
   subtitle putih bawah di atas scene + label pembicara emas. */
export const TitleBar: React.FC<{title: string; handle?: string}> = ({title, handle = '@siluetmalamstories'}) => (
  <>
    <div style={{position: 'absolute', top: THEME.handle.top, left: THEME.handle.left,
      fontFamily: THEME.font, fontWeight: THEME.handle.weight, fontSize: THEME.handle.size,
      color: THEME.handle.color, textShadow: '0 2px 10px rgba(0,0,0,0.9)'}}>{handle}</div>
    <div style={{position: 'absolute', top: THEME.title.top, left: 280, right: 40, textAlign: 'center',
      fontFamily: THEME.font, fontWeight: THEME.title.weight,
      fontSize: title.length > 22 ? 28 : THEME.title.size,
      letterSpacing: title.length > 22 ? 2 : THEME.title.letterSpacing, color: THEME.title.color,
      textShadow: '0 3px 14px rgba(0,0,0,0.95)'}}>{title}</div>
  </>
);

export const TitleCard: React.FC<{title: string; subtitle?: string; opacity?: number}> =
({title, subtitle, opacity = 1}) => (
  <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
    alignItems: 'center', justifyContent: 'center', opacity, pointerEvents: 'none'}}>
    <div style={{fontFamily: THEME.font, fontWeight: 900, fontSize: 92, letterSpacing: 6,
      color: '#f5c04e', textAlign: 'center', padding: '0 70px', lineHeight: 1.15,
      textShadow: '0 6px 30px rgba(0,0,0,0.95)'}}>{title}</div>
    {subtitle && <div style={{marginTop: 26, fontFamily: THEME.font, fontWeight: 700,
      fontSize: 38, letterSpacing: 10, color: '#ffffff',
      textShadow: '0 3px 16px rgba(0,0,0,0.95)'}}>{subtitle}</div>}
  </div>
);

export const Subtitle: React.FC<{speaker?: string; text: string}> = ({speaker = 'NARATOR', text}) => (
  <div style={{position: 'absolute', left: 60, right: 60, bottom: THEME.subtitle.bottom,
    textAlign: 'center', pointerEvents: 'none'}}>
    <div style={{fontFamily: THEME.font, fontWeight: THEME.speaker.weight,
      fontSize: THEME.speaker.size, letterSpacing: THEME.speaker.letterSpacing,
      color: speaker === 'NARATOR' ? THEME.speaker.color : THEME.speaker.dialogColor,
      textShadow: '0 3px 12px rgba(0,0,0,0.95)', marginBottom: 10}}>{speaker}</div>
    <div style={{fontFamily: THEME.font, fontWeight: THEME.subtitle.weight,
      fontSize: THEME.subtitle.size, lineHeight: 1.28, color: THEME.subtitle.color,
      textShadow: '0 4px 18px rgba(0,0,0,0.98), 0 0 6px rgba(0,0,0,0.9)'}}>{text}</div>
  </div>
);
