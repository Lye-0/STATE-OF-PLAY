'use client';
import React from 'react';
import {AvatarView,type AvatarProps} from '../../../../shared/signature/avatar-view';
import '../styles.css';
export type { AvatarProps as PassportChipProps };
/** 搭乗券型の名札。切り取り線の右に座席順を印字する。 */
export default function PassportChip(props: AvatarProps) {
  return <AvatarView {...props} skin="passport-chip" />;
}
