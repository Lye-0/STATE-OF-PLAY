'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as StitchedFileContextProps };
/** 中綴じの製本ノート。操作を左、用紙と状態の設定を右に綴じる。 */
export default function StitchedFileContext(props:ContextProps) {
 return <ContextView {...props} className={`wb-edition ${props.className??''}`} skin="stitched-file-context" />;
}
