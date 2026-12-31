'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as ArcLabelContextProps };
/** 九本の弧が重なる曲線集。行を上下すると表題のアーチが傾き、操作名は内側へ滑る。 */
export default function ArcLabelContext(props:ContextProps) {
 return <ContextView {...props} className={`wb-edition ${props.className??''}`} skin="arc-label-context" />;
}
