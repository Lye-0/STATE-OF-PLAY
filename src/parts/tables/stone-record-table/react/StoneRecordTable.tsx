'use client';
import React from 'react';
import {TableView,type TableProps} from '../../../../shared/workbench/table-view';
import '../styles.css';
export type { TableProps as StoneRecordTableProps };
/** 実数値の大小を軽い長さの比較へ写し、正確な値と共通の列軸を残す。 */
export default function StoneRecordTable(props:TableProps) {
 return <TableView {...props} skin="stone-record-table" />;
}
