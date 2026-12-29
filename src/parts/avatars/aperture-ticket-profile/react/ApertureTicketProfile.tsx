'use client';
import React from 'react';
import {AvatarView,type AvatarProps} from '../../../../shared/signature/avatar-view';
import '../styles.css';
export type { AvatarProps as ApertureTicketProfileProps };
/** チケットの切り離し線の左に顔を置き、選んだ券にだけ光の帯が通る。 */
export default function ApertureTicketProfile(props: AvatarProps) {
  return <AvatarView {...props} skin="aperture-ticket-profile" />;
}
