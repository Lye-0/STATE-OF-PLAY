'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as CutCornerContextProps };
/** 切り落とした角から縁の光が伸びる。一行ごとの高さを保って階層をたどる。 */
export default function CutCornerContext(props:ContextProps) {
 return <ContextView {...props} skin="cut-corner-context" />;
}
