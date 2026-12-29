'use client';
import React from 'react';
import {AvatarView,type AvatarProps} from '../../../../shared/signature/avatar-view';
import '../styles.css';
export type { AvatarProps as FoldedIdProfileProps };
/** 折り紙の角に肖像を置き、選ぶと端の折り返しが深くなる。 */
export default function FoldedIdProfile(props: AvatarProps) {
  return <AvatarView {...props} skin="folded-id-profile" />;
}
