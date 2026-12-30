'use client';
import React from 'react';
import {ColorView,type ColorProps} from '../../../../shared/signature/color-view';
import '../styles.css';
export type { ColorProps as ChromaticWindowpaneProps };
/** 窓枠で光を分け、選んだ色の透過と影を一度に見る。 */
export default function ChromaticWindowpane(props: ColorProps) {
  return <ColorView {...props} skin="chromatic-windowpane" />;
}
