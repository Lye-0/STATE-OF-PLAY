'use client';
import React from 'react';
import {TableView,type TableProps} from '../../../../shared/workbench/table-view';
import '../styles.css';
export type { TableProps as ArchiveLedgerTableProps };
/** 左の実ページ索引から同じ列軸へ、薄い記録面を連続して送る。 */
export default function ArchiveLedgerTable(props:TableProps) {
 return <TableView {...props} skin="archive-ledger-table" pageIndex={props.pageIndex ?? true} />;
}
