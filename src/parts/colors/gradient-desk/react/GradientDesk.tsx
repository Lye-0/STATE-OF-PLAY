'use client';
import React from 'react';
import {ColorView,type ColorProps} from '../../../../shared/signature/color-view';
import '../styles.css';
export type { ColorProps as GradientDeskProps };
/** 夕景を模した階調のなかで、光源の中心色を選ぶ。 */
export default function GradientDesk(props: ColorProps) {
  return <ColorView {...props} skin="gradient-desk" />;
}
