'use client';
import React from 'react';
import {ColorView,type ColorProps} from '../../../../shared/signature/color-view';
import '../styles.css';
export type { ColorProps as ArchiveInkColorProps };
/** インクの濃度を、紙に並べた色票と大きな活字で比較。黒または白の文字とのコントラスト比を示す。 */
export default function ArchiveInkColor(props: ColorProps) {
  return <ColorView {...props} skin="archive-ink-color" />;
}
