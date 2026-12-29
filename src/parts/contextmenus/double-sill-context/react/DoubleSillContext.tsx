'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as DoubleSillContextProps };
/** 左右の扉を二段の取っ手で開く。下の切り替えは横長の独立した行で状態を読む。 */
export default function DoubleSillContext(props:ContextProps) {
 return <ContextView {...props} skin="double-sill-context" />;
}
