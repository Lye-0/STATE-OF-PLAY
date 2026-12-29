'use client';
import React from 'react';
import {AvatarView,type AvatarProps} from '../../../../shared/signature/avatar-view';
import '../styles.css';
export type { AvatarProps as EdgeLightPortraitProps };
/** 長方形の縁を細い光が走り、選んだ一枚に光が集まる。 */
export default function EdgeLightPortrait(props: AvatarProps) {
  return <AvatarView {...props} skin="edge-light-portrait" />;
}
