'use client';
import React from 'react';
import {ColorView,type ColorProps} from '../../../../shared/signature/color-view';
import '../styles.css';
export type { ColorProps as StackedSwatchColorProps };
/** 紙見本を段状に重ね、手を近づけた一枚だけ端を持ち上げる。 */
export default function StackedSwatchColor(props: ColorProps) {
  return <ColorView {...props} skin="stacked-swatch-color" />;
}
