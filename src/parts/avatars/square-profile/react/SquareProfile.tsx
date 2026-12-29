'use client';
import React from 'react';
import {AvatarView,type AvatarProps} from '../../../../shared/signature/avatar-view';
import '../styles.css';
export type { AvatarProps as SquareProfileProps };
/** 正方形の頭文字と氏名を直線的に並べる。 */
export default function SquareProfile(props: AvatarProps) {
  return <AvatarView {...props} skin="square-profile" />;
}
