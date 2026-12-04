'use client';
import React from 'react';
import {TableView,type TableProps} from '../../../../shared/workbench/table-view';
import '../styles.css';
export type { TableProps as RowMarkerTableProps };
/** 実行の表示番号と読む交点を拡げ、実セルを同じ列軸の読取りレンズにする。 */
export default function RowMarkerTable(props:TableProps) {
 return <TableView {...props} rowNumbers={props.rowNumbers ?? true} skin="row-marker-table" />;
}
