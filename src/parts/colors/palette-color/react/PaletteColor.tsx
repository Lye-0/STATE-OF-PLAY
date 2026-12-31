'use client';
import React from 'react';
import {ColorView,type ColorProps} from '../../../../shared/signature/color-view';
import '../styles.css';
export type { ColorProps as PaletteColorProps };
/** 余計な操作を省き、六つの大きな色面から直接選ぶ。 */
export default function PaletteColor(props: ColorProps) {
  return <ColorView {...props} skin="palette-color" />;
}
