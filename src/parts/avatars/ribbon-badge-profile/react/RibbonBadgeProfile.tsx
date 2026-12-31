'use client';
import React from 'react';
import {AvatarView,type AvatarProps} from '../../../../shared/signature/avatar-view';
import '../styles.css';
export type { AvatarProps as RibbonBadgeProfileProps };
/** 胸章の下端を山形にし、選択したリボンだけ長く垂らす。 */
export default function RibbonBadgeProfile(props: AvatarProps) {
  return <AvatarView {...props} skin="ribbon-badge-profile" />;
}
