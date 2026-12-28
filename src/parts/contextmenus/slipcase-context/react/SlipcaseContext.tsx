'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as SlipcaseContextProps };
/** ケースからのぞく一枚を主操作とし、次の札を下にまとめる。 */
export default function SlipcaseContext(props:ContextProps) {
 return <ContextView hierarchyPreview {...props} skin="slipcase-context" />;
}
