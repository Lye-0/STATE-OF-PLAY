'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as SlipContextProps };
/** 実actionと状態群を黒と橙の操作タブへ組み、文字・実shortcut・checkedの印が一つの強い小さな面で読めるメニュー。 */
export default function SlipContext(props:ContextProps) {
 return <ContextView {...props} skin="slip-context" />;
}
