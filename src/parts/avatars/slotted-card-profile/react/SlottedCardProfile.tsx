'use client';
import React from 'react';
import {AvatarView,type AvatarProps} from '../../../../shared/signature/avatar-view';
import '../styles.css';
export type { AvatarProps as SlottedCardProfileProps };
/** 横長の差込口に名札を留め、選択時は小窓を開く。 */
export default function SlottedCardProfile(props: AvatarProps) {
  return <AvatarView {...props} skin="slotted-card-profile" />;
}
