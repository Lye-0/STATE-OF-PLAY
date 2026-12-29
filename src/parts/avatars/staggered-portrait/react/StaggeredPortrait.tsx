'use client';
import React from 'react';
import {AvatarView,type AvatarProps} from '../../../../shared/signature/avatar-view';
import '../styles.css';
export type { AvatarProps as StaggeredPortraitProps };
/** 上下交互の名札。文字の位置を保ったまま両端に印を出す。 */
export default function StaggeredPortrait(props: AvatarProps) {
  return <AvatarView {...props} skin="staggered-portrait" />;
}
