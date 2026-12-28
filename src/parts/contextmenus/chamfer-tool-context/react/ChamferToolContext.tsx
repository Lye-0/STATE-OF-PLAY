'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as ChamferToolContextProps };
/** 三つの工具を面取りしたキーとして並べる。押すと影が沈み、下の状態ランプはその場に残る。 */
export default function ChamferToolContext(props:ContextProps) {
 return <ContextView {...props} skin="chamfer-tool-context" />;
}
