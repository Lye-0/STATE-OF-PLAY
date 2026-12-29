'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as SlipcaseContextProps };
/** 一枚の表紙から二つの操作がのぞく。上端の窓で選択中の操作を読み、下の管理操作と区別する。 */
export default function SlipcaseContext(props:ContextProps) {
 return <ContextView hierarchyPreview {...props} skin="slipcase-context" />;
}
