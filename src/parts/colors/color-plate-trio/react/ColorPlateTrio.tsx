'use client';
import React from 'react';
import {ColorView,type ColorProps} from '../../../../shared/signature/color-view';
import '../styles.css';
export type { ColorProps as ColorPlateTrioProps };
/** 選んだ色と色相を映す三枚の色板を重ね、調整軸は読みやすい横一列に戻す。 */
export default function ColorPlateTrio(props: ColorProps) {
  return <ColorView {...props} skin="color-plate-trio" />;
}
