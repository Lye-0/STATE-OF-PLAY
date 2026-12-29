'use client';
import React from 'react';
import {AvatarView,type AvatarProps} from '../../../../shared/signature/avatar-view';
import '../styles.css';
export type { AvatarProps as RailPassProfileProps };
/** 乗務証の左に通る一本の路線。今の担当にだけ駅の印を付ける。 */
export default function RailPassProfile(props: AvatarProps) {
  return <AvatarView {...props} skin="rail-pass-profile" />;
}
