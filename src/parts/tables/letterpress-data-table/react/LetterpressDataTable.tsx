'use client';
import React from 'react';
import {TableView,type TableProps} from '../../../../shared/workbench/table-view';
import '../styles.css';
export type { TableProps as LetterpressDataTableProps };
/** 実際に読む列へ柔らかい光の面が移り、並替対象と値を同時に読む。 */
export default function LetterpressDataTable(props:TableProps) {
 return <TableView {...props} skin="letterpress-data-table" />;
}
