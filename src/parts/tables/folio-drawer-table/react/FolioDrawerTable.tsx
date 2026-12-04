'use client';
import React from 'react';
import {TableView,type TableProps} from '../../../../shared/workbench/table-view';
import '../styles.css';
export type { TableProps as FolioDrawerTableProps };
/** 固定する名前と横に送る値列が、薄い連続した引出し面を作る。 */
export default function FolioDrawerTable(props:TableProps) {
 return <TableView {...props} skin="folio-drawer-table" />;
}
