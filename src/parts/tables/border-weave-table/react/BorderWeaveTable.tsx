'use client';
import React from 'react';
import {TableView,type TableProps} from '../../../../shared/workbench/table-view';
import '../styles.css';
export type { TableProps as BorderWeaveTableProps };
/** 隣り合う選択行が一本の比較面へつながり、列と実行順を保つ。 */
export default function BorderWeaveTable(props:TableProps) {
 return <TableView {...props} skin="border-weave-table" />;
}
