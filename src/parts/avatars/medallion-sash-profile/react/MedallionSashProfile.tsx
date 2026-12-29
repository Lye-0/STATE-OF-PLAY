'use client';
import React from 'react';
import {AvatarView,type AvatarProps} from '../../../../shared/signature/avatar-view';
import '../styles.css';
export type { AvatarProps as MedallionSashProfileProps };
/** メダルの下に二本の帯を添え、受賞者の帯だけ長く伸びる。 */
export default function MedallionSashProfile(props: AvatarProps) {
  return <AvatarView {...props} skin="medallion-sash-profile" />;
}
