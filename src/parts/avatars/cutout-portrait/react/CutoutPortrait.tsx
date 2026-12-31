'use client';
import React from 'react';
import {AvatarView,type AvatarProps} from '../../../../shared/signature/avatar-view';
import '../styles.css';
export type { AvatarProps as CutoutPortraitProps };
/** 大胆な切り抜きの中に太いイニシャルを組む。選ぶと切り口が反転する。 */
export default function CutoutPortrait(props: AvatarProps) {
  return <AvatarView {...props} skin="cutout-portrait" />;
}
