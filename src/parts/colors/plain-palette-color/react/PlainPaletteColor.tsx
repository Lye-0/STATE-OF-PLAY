'use client';
import React from 'react';
import {ColorView,type ColorProps} from '../../../../shared/signature/color-view';
import '../styles.css';
export type { ColorProps as PlainPaletteColorProps };
/** 候補色の下にHEXを置き、同じ色をコードでも選べる。 */
export default function PlainPaletteColor(props: ColorProps) {
  return <ColorView {...props} skin="plain-palette-color" />;
}
