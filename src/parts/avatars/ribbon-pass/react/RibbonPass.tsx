'use client';
import React from 'react';
import {AvatarView,type AvatarProps} from '../../../../shared/signature/avatar-view';
import '../styles.css';
export type { AvatarProps as RibbonPassProps };
/** 一枚ずつ横に延びる通行証。選択した帯だけ右の切り口が開く。 */
export default function RibbonPass(props: AvatarProps) {
  return <AvatarView {...props} skin="ribbon-pass" />;
}
