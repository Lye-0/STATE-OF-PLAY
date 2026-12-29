'use client';
import React from 'react';
import {AvatarView,type AvatarProps} from '../../../../shared/signature/avatar-view';
import '../styles.css';
export type { AvatarProps as KeyholePortraitProps };
/** 鍵穴の形の窓に、選択中の人の頭文字を浮かべる。 */
export default function KeyholePortrait(props: AvatarProps) {
  return <AvatarView {...props} skin="keyhole-portrait" />;
}
