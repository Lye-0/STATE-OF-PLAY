'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as FoldedLabelContextProps };
/** 作品の値札を斜めに切り抜いた入稿用紙。選ぶ行の角がめくれて下地が現れる。 */
export default function FoldedLabelContext(props:ContextProps) {
 return <ContextView hierarchyPreview {...props} className={`wb-edition ${props.className??''}`} skin="folded-label-context" />;
}
