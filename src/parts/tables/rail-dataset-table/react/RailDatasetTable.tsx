'use client';
import React from 'react';
import {TableView,type TableProps} from '../../../../shared/workbench/table-view';
import '../styles.css';
export type { TableProps as RailDatasetTableProps };
/** 実列の表示位置を見出しに接する短い軌道で送り、値と同じ列軸で読む。 */
export default function RailDatasetTable(props:TableProps) {
 return <TableView {...props} skin="rail-dataset-table" scrollControl={props.scrollControl ?? true} />;
}
