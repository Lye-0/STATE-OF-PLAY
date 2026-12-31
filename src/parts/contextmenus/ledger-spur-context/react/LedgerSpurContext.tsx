'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as LedgerSpurContextProps };
/** 検索欄の直下で操作と状態を左右に読み分ける。絞り込み後は一列の索引へ戻る。 */
export default function LedgerSpurContext(props:ContextProps) {
 return <ContextView searchable {...props} skin="ledger-spur-context" />;
}
