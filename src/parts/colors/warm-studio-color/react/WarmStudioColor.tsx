'use client';
import React from 'react';
import {ColorView,type ColorProps} from '../../../../shared/signature/color-view';
import '../styles.css';
export type { ColorProps as WarmStudioColorProps };
/** 照明の色を変え、壁に落ちる光の広がりを試す。 */
export default function WarmStudioColor(props: ColorProps) {
  return <ColorView {...props} skin="warm-studio-color" />;
}
