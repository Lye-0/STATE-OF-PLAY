'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as SlipcaseContextProps };
/** 作品の表紙から見出しを取り出す。選択された動詞を上端に組み、ページを開く操作を一番大きく扱う。 */
export default function SlipcaseContext(props:ContextProps) {
 return <ContextView hierarchyPreview {...props} className={`wb-edition ${props.className??''}`} skin="slipcase-context" />;
}
