'use client';
import React from 'react';
import {AvatarView,type AvatarProps} from '../../../../shared/signature/avatar-view';
import '../styles.css';
export type { AvatarProps as LetterheadProfileProps };
/** 氏名を主役に大きな斜体を組み、行末に小さな署名を押す。 */
export default function LetterheadProfile(props: AvatarProps) {
  return <AvatarView {...props} skin="letterhead-profile" />;
}
