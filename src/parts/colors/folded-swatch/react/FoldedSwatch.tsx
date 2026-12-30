'use client';
import React from 'react';
import {ColorView,type ColorProps} from '../../../../shared/signature/color-view';
import '../styles.css';
export type { ColorProps as FoldedSwatchProps };
/** 紙の裏面を三角に折り返し、選択した色に白を混ぜたときの変化を見る。 */
export default function FoldedSwatch(props: ColorProps) {
  return <ColorView {...props} skin="folded-swatch" />;
}
