'use client';
import React from 'react';
import {AvatarView,type AvatarProps} from '../../../../shared/signature/avatar-view';
import '../styles.css';
export type { AvatarProps as PearlMedallionProps };
/** 貝殻のような細い同心の縁を重ね、選択時に一つの輪へ寄せる。 */
export default function PearlMedallion(props: AvatarProps) {
  return <AvatarView {...props} skin="pearl-medallion" />;
}
