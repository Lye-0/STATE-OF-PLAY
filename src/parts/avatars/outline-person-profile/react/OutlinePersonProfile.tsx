'use client';
import React from 'react';
import {AvatarView,type AvatarProps} from '../../../../shared/signature/avatar-view';
import '../styles.css';
export type { AvatarProps as OutlinePersonProfileProps };
/** 担当者の写真と名前を行頭に揃え、選択中の行を線で囲む。 */
export default function OutlinePersonProfile(props: AvatarProps) {
  return <AvatarView {...props} skin="outline-person-profile" />;
}
