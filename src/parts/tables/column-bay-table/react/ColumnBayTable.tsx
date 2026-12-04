'use client';
import React from 'react';
import {TableView,type TableProps} from '../../../../shared/workbench/table-view';
import '../styles.css';
export type { TableProps as ColumnBayTableProps };
/** 実列の幅がそれぞれの薄い縦の読取り窓を決め、測定値と本文を一体に保つ。 */
export default function ColumnBayTable(props:TableProps) {
 return <TableView {...props} skin="column-bay-table" />;
}
