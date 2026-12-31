'use client';
import React from 'react';
import {AvatarView,type AvatarProps} from '../../../../shared/signature/avatar-view';
import '../styles.css';
export type { AvatarProps as LoopHandleProfileProps };
/** 小さな持ち手の付いたケース。選択すると持ち手が上がる。 */
export default function LoopHandleProfile(props: AvatarProps) {
  return <AvatarView {...props} skin="loop-handle-profile" />;
}
