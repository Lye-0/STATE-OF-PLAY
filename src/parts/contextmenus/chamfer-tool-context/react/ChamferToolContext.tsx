'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as ChamferToolContextProps };
/** 一体の操作台で、主要操作を大きい実アイコンと小さい活字で選ぶ。 */
export default function ChamferToolContext(props:ContextProps) {
 return <ContextView {...props} skin="chamfer-tool-context" />;
}
