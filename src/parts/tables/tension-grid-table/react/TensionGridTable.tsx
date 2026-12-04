'use client';
import React from 'react';
import {TableView,type TableProps} from '../../../../shared/workbench/table-view';
import '../styles.css';
export type { TableProps as TensionGridTableProps };
/** 実境界を動かすと隣列へ幅を受け渡し、二列の合計幅を保って比較する。 */
export default function TensionGridTable(props:TableProps) {
 return <TableView {...props} resizeMode={props.resizeMode ?? 'redistribute'} skin="tension-grid-table" />;
}
