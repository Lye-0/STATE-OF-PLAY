'use client';
import React from 'react';
import {ColorView,type ColorProps} from '../../../../shared/signature/color-view';
import '../styles.css';
export type { ColorProps as ChromaScaffoldProps };
/** 製図用の細かな格子を照準から読み、値を下の目盛りで合わせる。 */
export default function ChromaScaffold(props: ColorProps) {
  return <ColorView {...props} skin="chroma-scaffold" />;
}
