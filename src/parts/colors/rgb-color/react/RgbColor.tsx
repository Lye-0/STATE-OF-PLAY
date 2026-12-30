'use client';
import React from 'react';
import {ColorView,type ColorProps} from '../../../../shared/signature/color-view';
import '../styles.css';
export type { ColorProps as RgbColorProps };
/** RGBと合成色を短い一列ずつに整理。合成結果は横長の色帯で確認。 */
export default function RgbColor(props: ColorProps) {
  return <ColorView {...props} skin="rgb-color" />;
}
