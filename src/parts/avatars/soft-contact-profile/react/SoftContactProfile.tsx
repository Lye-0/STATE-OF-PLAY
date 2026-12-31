'use client';
import React from 'react';
import {AvatarView,type AvatarProps} from '../../../../shared/signature/avatar-view';
import '../styles.css';
export type { AvatarProps as SoftContactProfileProps };
/** 連絡先を小さな角丸の写真で揃える。 */
export default function SoftContactProfile(props: AvatarProps) {
  return <AvatarView {...props} skin="soft-contact-profile" />;
}
