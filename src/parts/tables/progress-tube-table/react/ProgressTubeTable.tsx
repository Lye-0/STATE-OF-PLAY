'use client';
import React from 'react';
import {TableView,type TableProps} from '../../../../shared/workbench/table-view';
import '../styles.css';
export type { TableProps as ProgressTubeTableProps };
/** 実割合が細い管の液面を決め、正確な数値と同じ列で比較できる。 */
export default function ProgressTubeTable(props:TableProps) {
 return <TableView {...props} skin="progress-tube-table" />;
}
