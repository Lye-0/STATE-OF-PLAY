'use client';
import React from 'react';
import {AvatarView,type AvatarProps} from '../../../../shared/signature/avatar-view';
import '../styles.css';
export type { AvatarProps as InitialsProfileProps };
/** 頭文字を大きく読み、本人の名前をすぐ下で確認できる。 */
export default function InitialsProfile(props: AvatarProps) {
  return <AvatarView {...props} skin="initials-profile" />;
}
