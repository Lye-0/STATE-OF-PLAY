'use client';
import React from 'react';
import {ColorView,type ColorProps} from '../../../../shared/signature/color-view';
import '../styles.css';
export type { ColorProps as InkwellMixerProps };
/** 中央のインク溜まりと細い縁で、濃色と明色の差を確かめる。 */
export default function InkwellMixer(props: ColorProps) {
  return <ColorView {...props} skin="inkwell-mixer" />;
}
