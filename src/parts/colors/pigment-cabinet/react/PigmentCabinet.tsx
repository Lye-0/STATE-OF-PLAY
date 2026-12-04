'use client';
import React from 'react';
import {ColorView,type ColorProps} from '../../../../shared/signature/color-view';
import '../styles.css';
export type { ColorProps as PigmentCabinetProps };
/** 縦に収納する六つの実色票と編集トレーを近づけ、引き出しから選んだ色を三軸で調整する顔料台。 */
export default function PigmentCabinet(props: ColorProps) {
  return <ColorView {...props} skin="pigment-cabinet" />;
}
