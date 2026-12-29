'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as ArcLabelContextProps };
/** 指先に沿う弓形の索引。中央に向かって字下げが深くなり、選ぶと小さな印が手前に戻る。 */
export default function ArcLabelContext(props:ContextProps) {
 return <ContextView {...props} skin="arc-label-context" />;
}
