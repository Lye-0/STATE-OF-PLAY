'use client';
import React from 'react';
import {TableView,type TableProps} from '../../../../shared/workbench/table-view';
import '../styles.css';
export type { TableProps as SlottedRecordTableProps };
/** 実列を独立した薄いスロットに組み、横送りでも共通の行軸を保つ。 */
export default function SlottedRecordTable(props:TableProps) {
 return <TableView {...props} skin="slotted-record-table" />;
}
