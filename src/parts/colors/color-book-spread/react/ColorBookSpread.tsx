'use client';
import React from 'react';
import {ColorView,type ColorProps} from '../../../../shared/signature/color-view';
import '../styles.css';
export type { ColorProps as ColorBookSpreadProps };
/** 本の左右の紙面で、選択色と薄く刷った色の組み合わせを確かめる。 */
export default function ColorBookSpread(props: ColorProps) {
  return <ColorView {...props} skin="color-book-spread" />;
}
