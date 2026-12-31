'use client';
import React from 'react';
import {ColorView,type ColorProps} from '../../../../shared/signature/color-view';
import '../styles.css';
export type { ColorProps as ColorPlateTrioProps };
/** 三つの版を重ねた印刷見本。版を動かす感覚でRGBを合わせる。 */
export default function ColorPlateTrio(props: ColorProps) {
  return <ColorView {...props} skin="color-plate-trio" />;
}
