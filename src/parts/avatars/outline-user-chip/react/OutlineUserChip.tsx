'use client';
import React from 'react';
import {AvatarView,type AvatarProps} from '../../../../shared/signature/avatar-view';
import '../styles.css';
export type { AvatarProps as OutlineUserChipProps };
/** 通話参加者を横長の小さなチップで選ぶ。 */
export default function OutlineUserChip(props: AvatarProps) {
  return <AvatarView {...props} skin="outline-user-chip" />;
}
