'use client';
import React from 'react';
import {AvatarView,type AvatarProps} from '../../../../shared/signature/avatar-view';
import '../styles.css';
export type { AvatarProps as PlainTeamProfileProps };
/** 役割と氏名を一緒に読める簡素な横並び。 */
export default function PlainTeamProfile(props: AvatarProps) {
  return <AvatarView {...props} skin="plain-team-profile" />;
}
