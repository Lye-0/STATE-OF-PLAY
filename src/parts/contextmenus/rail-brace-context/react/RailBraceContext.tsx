'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as RailBraceContextProps };
/** 短い括弧が左端で対象を捉える。子階層でも軸を固定する。 */
export default function RailBraceContext(props:ContextProps) {
 return <ContextView {...props} skin="rail-brace-context" />;
}
