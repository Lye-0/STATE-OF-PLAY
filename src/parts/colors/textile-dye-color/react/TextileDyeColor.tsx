'use client';
import React from 'react';
import {ColorView,type ColorProps} from '../../../../shared/signature/color-view';
import '../styles.css';
export type { ColorProps as TextileDyeColorProps };
/** 布端の縫いと実色票を小さな染色見本へ結び、編集面を分断せず調整するカラーピッカー。 */
export default function TextileDyeColor(props: ColorProps) {
  return <ColorView {...props} skin="textile-dye-color" />;
}
