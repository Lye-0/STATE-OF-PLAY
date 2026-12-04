'use client';
import React from 'react';
import {TableView,type TableProps} from '../../../../shared/workbench/table-view';
import '../styles.css';
export type { TableProps as DatedCardTableProps };
/** 実際の並替列が行ごとの比較の起点になり、値と行の対応を保つ。 */
export default function DatedCardTable(props:TableProps) {
 return <TableView {...props} skin="dated-card-table" />;
}
