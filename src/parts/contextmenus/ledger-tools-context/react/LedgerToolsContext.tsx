'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as LedgerToolsContextProps };
/** 実操作番号とチェックの照合軸を保つ静かな台帳メニュー。大きな紙面や強い枠を使わず、活字と記入欄のリズムで読む。 */
export default function LedgerToolsContext(props:ContextProps) {
 return <ContextView {...props} skin="ledger-tools-context" />;
}
