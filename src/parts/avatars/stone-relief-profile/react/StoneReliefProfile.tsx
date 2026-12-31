'use client';
import React from 'react';
import {AvatarView,type AvatarProps} from '../../../../shared/signature/avatar-view';
import '../styles.css';
export type { AvatarProps as StoneReliefProfileProps };
/** 石版に名前を彫り込む。押した位置の陰影が浅く変わる。 */
export default function StoneReliefProfile(props: AvatarProps) {
  return <AvatarView {...props} skin="stone-relief-profile" />;
}
