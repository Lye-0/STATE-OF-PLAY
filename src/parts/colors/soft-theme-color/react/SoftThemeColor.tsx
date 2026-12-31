'use client';
import React from 'react';
import {ColorView,type ColorProps} from '../../../../shared/signature/color-view';
import '../styles.css';
export type { ColorProps as SoftThemeColorProps };
/** テーマカラーをボタンの背景に適用し、白黒で高い方のコントラスト比を示す。 */
export default function SoftThemeColor(props: ColorProps) {
  return <ColorView {...props} skin="soft-theme-color" />;
}
