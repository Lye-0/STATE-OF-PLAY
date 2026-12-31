'use client';
import React from 'react';
import {AvatarView,type AvatarProps} from '../../../../shared/signature/avatar-view';
import '../styles.css';
export type { AvatarProps as EchoIdentityProps };
/** 同心円の残響が選択した人から広がる。 */
export default function EchoIdentity(props: AvatarProps) {
  return <AvatarView {...props} skin="echo-identity" />;
}
