'use client';
import React from 'react';
import {ColorView,type ColorProps} from '../../../../shared/signature/color-view';
import '../styles.css';
export type { ColorProps as DarkroomColorProps };
/** 暗室の印画紙のように、暗い側と明るい側の発色を連続的に比較する。 */
export default function DarkroomColor(props: ColorProps) {
  return <ColorView {...props} skin="darkroom-color" />;
}
