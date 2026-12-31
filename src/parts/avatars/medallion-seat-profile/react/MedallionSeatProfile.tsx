'use client';
import React from 'react';
import {AvatarView,type AvatarProps} from '../../../../shared/signature/avatar-view';
import '../styles.css';
export type { AvatarProps as MedallionSeatProfileProps };
/** 薄い台座の上に名前の印を載せ、選択した台座に影が差す。 */
export default function MedallionSeatProfile(props: AvatarProps) {
  return <AvatarView {...props} skin="medallion-seat-profile" />;
}
