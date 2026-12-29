'use client';
import React from 'react';
import {AvatarView,type AvatarProps} from '../../../../shared/signature/avatar-view';
import '../styles.css';
export type { AvatarProps as PostmarkPortraitProps };
/** 丸い消印の周囲の破線が、選択に合わせて回る。 */
export default function PostmarkPortrait(props: AvatarProps) {
  return <AvatarView {...props} skin="postmark-portrait" />;
}
