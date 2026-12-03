'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as StitchedFileContextProps };
/** 実操作名を細い縦組の読取面へ組むメニュー。ファイル模型を作らず、実際の文字とshortcutを並べた小さな背表紙として扱う。長文や欧文は横組へ戻る。 */
export default function StitchedFileContext(props:ContextProps) {
 return <ContextView {...props} skin="stitched-file-context" />;
}
