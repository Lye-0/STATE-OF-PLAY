'use client';
import React from 'react';
import {TableView,type TableProps} from '../../../../shared/workbench/table-view';
import '../styles.css';
export type { TableProps as IndexDrawerTableProps };
/** 名前の固定面から実値列を横に送り、読取り位置を小さい操作面で調整する。 */
export default function IndexDrawerTable(props:TableProps) {
 return <TableView {...props} skin="index-drawer-table" />;
}
