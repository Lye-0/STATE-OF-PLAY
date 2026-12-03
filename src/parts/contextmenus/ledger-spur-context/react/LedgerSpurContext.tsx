'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as LedgerSpurContextProps };
/** 検索した実候補を小さな照合紙面へ組み直す。選択の焦点が紙片の本文を起こし、同じ欄外でショートカットを照合できる。 */
export default function LedgerSpurContext(props:ContextProps) {
 return <ContextView searchable {...props} skin="ledger-spur-context" />;
}
