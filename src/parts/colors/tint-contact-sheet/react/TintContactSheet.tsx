'use client';
import React from 'react';
import {ColorView,type ColorProps} from '../../../../shared/signature/color-view';
import '../styles.css';
export type { ColorProps as TintContactSheetProps };
/** 選んだ色に白と黒を混ぜ、五段階の明暗を同時に比較。 */
export default function TintContactSheet(props: ColorProps) {
  return <ColorView {...props} skin="tint-contact-sheet" />;
}
