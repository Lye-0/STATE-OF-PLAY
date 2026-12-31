'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as PaperContextProps };
/** 紙のページのように操作を二列に割り付け、管理者向けの説明だけは両列に通す。 */
export default function PaperContext(props:ContextProps) {
 return <ContextView {...props} skin="paper-context" />;
}
