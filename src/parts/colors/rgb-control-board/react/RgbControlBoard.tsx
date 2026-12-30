'use client';
import React from 'react';
import {ColorView,type ColorProps} from '../../../../shared/signature/color-view';
import '../styles.css';
export type { ColorProps as RgbControlBoardProps };
/** 三原色を調整しながら、操作盤の上端全体で混色結果を見る。 */
export default function RgbControlBoard(props: ColorProps) {
  return <ColorView {...props} skin="rgb-control-board" />;
}
