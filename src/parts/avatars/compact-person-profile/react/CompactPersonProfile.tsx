'use client';
import React from 'react';
import {AvatarView,type AvatarProps} from '../../../../shared/signature/avatar-view';
import '../styles.css';
export type { AvatarProps as CompactPersonProfileProps };
/** 顔と氏名を揃え、担当領域は右へ送る短い名簿。 */
export default function CompactPersonProfile(props: AvatarProps) {
  return <AvatarView {...props} skin="compact-person-profile" />;
}
