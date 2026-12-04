'use client';
import React from 'react';
import {TableView,type TableProps} from '../../../../shared/workbench/table-view';
import '../styles.css';
export type { TableProps as ReceiptRegisterTableProps };
/** 実ページを右の短い送り軸で切り替え、次の記録面を同じ列軸へ受ける。 */
export default function ReceiptRegisterTable(props:TableProps) {
 return <TableView {...props} skin="receipt-register-table" selectionColumnWidth={props.selectionColumnWidth ?? 42} />;
}
