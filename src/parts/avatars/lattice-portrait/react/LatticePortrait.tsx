'use client';
import React from 'react';
import {AvatarView,type AvatarProps} from '../../../../shared/signature/avatar-view';
import '../styles.css';
export type { AvatarProps as LatticePortraitProps };
/** 白いフレームを斜めに重ね、選んだ写真だけ水平に揃える。 */
export default function LatticePortrait(props: AvatarProps) {
  return <AvatarView {...props} skin="lattice-portrait" />;
}
