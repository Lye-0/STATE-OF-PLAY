'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as SlipcaseContextProps };
/** 実対象名を下の静かな文脈欄へ、実操作を上の広い面へ置くメニュー。ケースの厚い模型を外し、読む順序と余白で関係を示す。 */
export default function SlipcaseContext(props:ContextProps) {
 return <ContextView hierarchyPreview {...props} skin="slipcase-context" />;
}
