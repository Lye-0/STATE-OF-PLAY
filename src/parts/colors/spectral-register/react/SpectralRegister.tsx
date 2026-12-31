'use client';
import React from 'react';
import {ColorView,type ColorProps} from '../../../../shared/signature/color-view';
import '../styles.css';
export type { ColorProps as SpectralRegisterProps };
/** 色票を縦に並べ、コードから直接選択できる台帳。 */
export default function SpectralRegister(props: ColorProps) {
  return <ColorView {...props} skin="spectral-register" />;
}
