'use client';
import React from 'react';
import {ColorView,type ColorProps} from '../../../../shared/signature/color-view';
import '../styles.css';
export type { ColorProps as OpenPaletteColorProps };
/** 開いた画家のパレットの輪郭を編集面の外縁へ留め、SV・三軸・色票を一続きで使うカラーピッカー。 */
export default function OpenPaletteColor(props: ColorProps) {
  return <ColorView {...props} skin="open-palette-color" />;
}
