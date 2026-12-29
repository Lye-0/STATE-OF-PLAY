'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as PetrolLabelContextProps };
/** 左側の主キーから右の補助キーに視線を送る。下の細い信号帯でオンとオフを見分ける。 */
export default function PetrolLabelContext(props:ContextProps) {
 return <ContextView {...props} skin="petrol-label-context" />;
}
