'use client';
import React from 'react';
import {AvatarView,type AvatarProps} from '../../../../shared/signature/avatar-view';
import '../styles.css';
export type { AvatarProps as CircleProfileProps };
/** 在席と選択を別の円で示す、小さなチーム表示。 */
export default function CircleProfile(props: AvatarProps) {
  return <AvatarView {...props} skin="circle-profile" />;
}
