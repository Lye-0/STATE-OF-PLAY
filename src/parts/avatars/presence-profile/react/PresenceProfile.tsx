'use client';
import React from 'react';
import {AvatarView,type AvatarProps} from '../../../../shared/signature/avatar-view';
import '../styles.css';
export type { AvatarProps as PresenceProfileProps };
/** 在席表示を顔の右下に揃え、アイコンと文章を分ける。 */
export default function PresenceProfile(props: AvatarProps) {
  return <AvatarView {...props} skin="presence-profile" />;
}
