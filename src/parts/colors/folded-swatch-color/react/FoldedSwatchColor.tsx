'use client';
import React from 'react';
import {ColorView,type ColorProps} from '../../../../shared/signature/color-view';
import '../styles.css';
export type { ColorProps as FoldedSwatchColorProps };
/** 折り紙の端が編集面と実色票を留め、SVと調整軸を同じ紙面へ収めるカラーピッカー。 */
export default function FoldedSwatchColor(props: ColorProps) {
  return <ColorView {...props} skin="folded-swatch-color" />;
}
