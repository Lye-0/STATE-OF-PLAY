'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as HingeContextProps };
/** 上下二枚の金属板を中央でつなぎ、左下の留め具でピンを切り替える。 */
export default function HingeContext(props:ContextProps) {
 return <ContextView {...props} skin="hinge-context" />;
}
