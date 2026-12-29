'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as FoldedLabelContextProps };
/** 二枚の値札を中央の切り替え面でつなぐ。右端の折り返しが選択に応じてめくれる。 */
export default function FoldedLabelContext(props:ContextProps) {
 return <ContextView hierarchyPreview {...props} skin="folded-label-context" />;
}
