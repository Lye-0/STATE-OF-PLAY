'use client';
import React from 'react';
import {AvatarView,type AvatarProps} from '../../../../shared/signature/avatar-view';
import '../styles.css';
export type { AvatarProps as DeskplateIdentityProps };
/** 金属製の卓上名札。足元のプレートに役割を刻む。 */
export default function DeskplateIdentity(props: AvatarProps) {
  return <AvatarView {...props} skin="deskplate-identity" />;
}
