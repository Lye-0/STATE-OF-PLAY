'use client';
import React from 'react';
import {AvatarView,type AvatarProps} from '../../../../shared/signature/avatar-view';
import '../styles.css';
export type { AvatarProps as DossierIdentityProps };
/** 人物ファイルの左端にラベルを差し、選んだ行だけ背の色が変わる。 */
export default function DossierIdentity(props: AvatarProps) {
  return <AvatarView {...props} skin="dossier-identity" />;
}
