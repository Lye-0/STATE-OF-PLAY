'use client';
import React from 'react';
import {ColorView,type ColorProps} from '../../../../shared/signature/color-view';
import '../styles.css';
export type { ColorProps as PrinterProofColorProps };
/** 校正用の十字と色票番号を同じ刷り面に配置。選んだ色とそのコードを照合できる。 */
export default function PrinterProofColor(props: ColorProps) {
  return <ColorView {...props} skin="printer-proof-color" />;
}
