'use client';
import React from 'react';
import {ColorView,type ColorProps} from '../../../../shared/signature/color-view';
import '../styles.css';
export type { ColorProps as CeramicMixingColorProps };
/** 小さな色相皿の内側にSV面を収め、釉薬の縁と実入力を近い距離で使うカラーピッカー。 */
export default function CeramicMixingColor(props: ColorProps) {
  return <ColorView {...props} skin="ceramic-mixing-color" />;
}
