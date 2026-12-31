'use client';
import React from 'react';
import {ColorView,type ColorProps} from '../../../../shared/signature/color-view';
import '../styles.css';
export type { ColorProps as PigmentReservoirProps };
/** 円形の容器に満ちる色を見ながら調整。明度で液面の位置が上下する。 */
export default function PigmentReservoir(props: ColorProps) {
  return <ColorView {...props} skin="pigment-reservoir" />;
}
