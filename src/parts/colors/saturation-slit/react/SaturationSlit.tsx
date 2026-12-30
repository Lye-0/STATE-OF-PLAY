'use client';
import React from 'react';
import {ColorView,type ColorProps} from '../../../../shared/signature/color-view';
import '../styles.css';
export type { ColorProps as SaturationSlitProps };
/** 横に長いスリットで彩度を比較。色面とスライダーで微調整する。 */
export default function SaturationSlit(props: ColorProps) {
  return <ColorView {...props} skin="saturation-slit" />;
}
