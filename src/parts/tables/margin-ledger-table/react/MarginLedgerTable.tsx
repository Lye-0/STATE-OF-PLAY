'use client';
import React from 'react';
import {TableView,type TableProps} from '../../../../shared/workbench/table-view';
import '../styles.css';
export type { TableProps as MarginLedgerTableProps };
/** 選択した実行の名前を欄外の読取り軸へ引き出し、隣の値を比較する。 */
export default function MarginLedgerTable(props:TableProps) {
 return <TableView {...props} skin="margin-ledger-table" />;
}
