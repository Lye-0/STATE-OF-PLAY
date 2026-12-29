'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as OutlineContextProps };
/** 一つの枠で設定を囲む。操作名の左側にあるチェック欄をまとめて見渡せる。 */
export default function OutlineContext(props:ContextProps) {
 return <ContextView {...props} skin="outline-context" />;
}
