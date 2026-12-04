'use client';
import React from 'react';
import {TableView,type TableProps} from '../../../../shared/workbench/table-view';
import '../styles.css';
export type { TableProps as TransitBoardProps };
/** 実ページが同じ列軸へ到着し、並替対象の列を運行盤の活字で読む。 */
export default function TransitBoard(props:TableProps) {
 return <TableView {...props} skin="transit-board" />;
}
