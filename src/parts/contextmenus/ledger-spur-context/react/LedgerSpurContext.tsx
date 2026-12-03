'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as LedgerSpurContextProps };
/** 実操作をその場で絞り込める小さな台帳メニュー。番号や大きな色面を外し、実検索と端正な読取列を一つの静かな道具へまとめる。 */
export default function LedgerSpurContext(props:ContextProps) {
 return <ContextView searchable {...props} skin="ledger-spur-context" />;
}
