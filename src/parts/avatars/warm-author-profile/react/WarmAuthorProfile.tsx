'use client';
import React from 'react';
import {AvatarView,type AvatarProps} from '../../../../shared/signature/avatar-view';
import '../styles.css';
export type { AvatarProps as WarmAuthorProfileProps };
/** 著者の署名を左に、写真を右に添える。 */
export default function WarmAuthorProfile(props: AvatarProps) {
  return <AvatarView {...props} skin="warm-author-profile" />;
}
