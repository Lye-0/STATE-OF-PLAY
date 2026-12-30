'use client';
import React from 'react';
import {ColorView,type ColorProps} from '../../../../shared/signature/color-view';
import '../styles.css';
export type { ColorProps as ClearChannelColorProps };
/** 各チャンネルの強さを色付きの帯と数字で読み、入力中の色を右上で確認。 */
export default function ClearChannelColor(props: ColorProps) {
  return <ColorView {...props} skin="clear-channel-color" />;
}
