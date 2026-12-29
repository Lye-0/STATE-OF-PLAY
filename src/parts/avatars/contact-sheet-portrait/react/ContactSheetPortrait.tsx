'use client';
import React from 'react';
import {AvatarView,type AvatarProps} from '../../../../shared/signature/avatar-view';
import '../styles.css';
export type { AvatarProps as ContactSheetPortraitProps };
/** コンタクトシートの縁にコマ番号を焼き込み、採用カットの縁を白くする。 */
export default function ContactSheetPortrait(props: AvatarProps) {
  return <AvatarView {...props} skin="contact-sheet-portrait" />;
}
