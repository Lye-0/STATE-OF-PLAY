'use client';
import React from 'react';
import {AvatarView,type AvatarProps} from '../../../../shared/signature/avatar-view';
import '../styles.css';
export type { AvatarProps as CrossmountProfileProps };
/** 十字に重なる二つの外枠。触れると正方形が一枚に重なる。 */
export default function CrossmountProfile(props: AvatarProps) {
  return <AvatarView {...props} skin="crossmount-profile" />;
}
