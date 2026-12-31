'use client';
import React from 'react';
import {AvatarView,type AvatarProps} from '../../../../shared/signature/avatar-view';
import '../styles.css';
export type { AvatarProps as CameoProfileProps };
/** 楕円のカメオを細い二重の輪で留める。選ぶと傾きが戻る。 */
export default function CameoProfile(props: AvatarProps) {
  return <AvatarView {...props} skin="cameo-profile" />;
}
