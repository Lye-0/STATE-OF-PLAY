'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as RibbonFileContextProps };
/** 実行・状態・補助操作の実分類を三つの縦の読取面へ並べるメニュー。飾り帯を廃し、実際の操作群が幅と高さを決める。 */
export default function RibbonFileContext(props:ContextProps) {
 return <ContextView {...props} skin="ribbon-file-context" />;
}
