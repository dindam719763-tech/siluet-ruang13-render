import React from 'react';
import {Kind, ArmMode, Pt, HeadStyle, Outfit} from '../rig/rig';
import {PoseFigure, Pose} from '../rig/poses';

/* Varian karakter resmi library. Beda wajah/rambut/pakaian dari parameter ini,
   BUKAN komponen baru di episode. Butuh varian baru -> usulkan ke Paduka dulu.
   Fase A: headStyle (blangkon/sanggul/kerudung/kopiah/topi/rambut panjang/pendek/spiky),
   outfit (celana/sinjang sebetis/rok-panjang/sarung), pose library. */
export type CharacterVariant = 'laki' | 'perempuan' | 'pakde' | 'pemuda' | 'mbah' | 'anak';
export const VARIANT_KIND: Record<CharacterVariant, Kind> = {
  laki: 'raka', perempuan: 'ratna', pakde: 'pakde', pemuda: 'bagas', mbah: 'mbah', anak: 'bagas',
};
export const VARIANT_HEIGHT: Record<CharacterVariant, number> = {
  laki: 440, perempuan: 425, pakde: 435, pemuda: 445, mbah: 415, anak: 320,
};

export const Character: React.FC<{
  variant: CharacterVariant; x: number; groundY?: number; frame: number;
  h?: number; flip?: boolean; walkAmt?: number; walkPhase?: number;
  armNear?: ArmMode; armFar?: ArmMode; headTilt?: number; look?: number; lean?: number;
  handNearPt?: Pt; handFarPt?: Pt;
  pose?: Pose; headStyle?: HeadStyle; outfit?: Outfit;
  handMode?: 'grip' | 'open' | 'free' | 'point' | 'protect'; blanket?: boolean;
}> = ({variant, groundY = 1580, h, walkAmt, pose, ...rest}) => (
  <PoseFigure kind={VARIANT_KIND[variant]} groundY={groundY}
    h={h ?? VARIANT_HEIGHT[variant]}
    pose={pose ?? (walkAmt ? 'jalan' : 'berdiri')} {...rest} />
);

export {Figure, Seated} from '../rig/rig';
export type {Kind, ArmMode, HeadStyle, Outfit};
export type {Pose};
