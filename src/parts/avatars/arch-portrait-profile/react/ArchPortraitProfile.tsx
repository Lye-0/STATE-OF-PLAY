'use client';
import React from 'react';
import {AvatarView,type AvatarProps} from '../../../../shared/signature/avatar-view';
import '../styles.css';
export type { AvatarProps as ArchPortraitProfileProps };
/** アーチの中に収まる肖像。選択すると足元から門が開く。 */
export default function ArchPortraitProfile(props: AvatarProps) {
  return <AvatarView {...props} skin="arch-portrait-profile" />;
}
