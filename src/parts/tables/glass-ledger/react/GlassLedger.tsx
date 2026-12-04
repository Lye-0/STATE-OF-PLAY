'use client';
import React from 'react';
import {TableView,type TableProps} from '../../../../shared/workbench/table-view';
import '../styles.css';
export type { TableProps as GlassLedgerProps };
/** 実列が薄い縦の媒体を作り、固定名列と横へ送る値列を比較する。 */
export default function GlassLedger(props:TableProps) {
 return <TableView {...props} skin="glass-ledger" />;
}
