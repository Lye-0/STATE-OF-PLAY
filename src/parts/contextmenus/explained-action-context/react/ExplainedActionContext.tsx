'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as ExplainedActionContextProps };
/** 説明付きの項目に余白を譲り、上の欄で実行直前の操作を確認する。 */
export default function ExplainedActionContext(props:ContextProps) {
 return <ContextView {...props} skin="explained-action-context" />;
}
