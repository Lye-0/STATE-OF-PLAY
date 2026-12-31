'use client';
import React from 'react';
import {AvatarView,type AvatarProps} from '../../../../shared/signature/avatar-view';
import '../styles.css';
export type { AvatarProps as BookendPortraitProps };
/** 両端のブックエンドが外へ開き、間の著者を一人選ぶ。 */
export default function BookendPortrait(props: AvatarProps) {
  return <AvatarView {...props} skin="bookend-portrait" />;
}
