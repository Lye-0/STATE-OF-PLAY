'use client';
import React from 'react';
import {AvatarView,type AvatarProps} from '../../../../shared/signature/avatar-view';
import '../styles.css';
export type { AvatarProps as FrontispieceProfileProps };
/** 扉絵のように名前を上に掲げ、下から肖像が現れる。 */
export default function FrontispieceProfile(props: AvatarProps) {
  return <AvatarView {...props} skin="frontispiece-profile" />;
}
