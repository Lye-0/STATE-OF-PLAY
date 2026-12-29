'use client';
import React from 'react';
import {AvatarView,type AvatarProps} from '../../../../shared/signature/avatar-view';
import '../styles.css';
export type { AvatarProps as ViewfinderProfileProps };
/** 四隅のピント枠が顔に寄り、今撮影する人を示す。 */
export default function ViewfinderProfile(props: AvatarProps) {
  return <AvatarView {...props} skin="viewfinder-profile" />;
}
