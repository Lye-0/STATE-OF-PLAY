'use client';
import React from 'react';
import {ColorView,type ColorProps} from '../../../../shared/signature/color-view';
import '../styles.css';
export type { ColorProps as StonePigmentColorProps };
/** 小さな石の受け皿にSVと六つの実顔料片を置き、隣の三本の縦軸で調整するカラーピッカー。 */
export default function StonePigmentColor(props: ColorProps) {
  return <ColorView {...props} skin="stone-pigment-color" />;
}
