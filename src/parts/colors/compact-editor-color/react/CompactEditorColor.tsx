'use client';
import React from 'react';
import {ColorView,type ColorProps} from '../../../../shared/signature/color-view';
import '../styles.css';
export type { ColorProps as CompactEditorColorProps };
/** 狭い編集パネルに収まる短い色面と数値入力。候補色を上から選ぶ。 */
export default function CompactEditorColor(props: ColorProps) {
  return <ColorView {...props} skin="compact-editor-color" />;
}
