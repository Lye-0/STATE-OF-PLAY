'use client';
import React from 'react';
import {ColorView,type ColorProps} from '../../../../shared/signature/color-view';
import '../styles.css';
export type { ColorProps as ClassicColorProps };
/** 標準的な色面と色相バーを大きく取り、HEX入力のすぐ下に色候補を置く。 */
export default function ClassicColor(props: ColorProps) {
  return <ColorView {...props} skin="classic-color" />;
}
