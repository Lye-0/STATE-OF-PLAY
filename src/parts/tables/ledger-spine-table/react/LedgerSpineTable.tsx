'use client';
import React from 'react';
import {TableView,type TableProps} from '../../../../shared/workbench/table-view';
import '../styles.css';
export type { TableProps as LedgerSpineTableProps };
/** 左の章軸と選択する実行をつなぎ、選択した名前を読取りの保持点にする。 */
export default function LedgerSpineTable(props:TableProps) {
 return <TableView {...props} skin="ledger-spine-table" />;
}
