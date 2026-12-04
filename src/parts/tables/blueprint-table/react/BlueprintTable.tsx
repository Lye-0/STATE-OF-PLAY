'use client';
import React from 'react';
import {TableView,type TableProps} from '../../../../shared/workbench/table-view';
import '../styles.css';
export type { TableProps as BlueprintTableProps };
/** 実列幅の測定値と列の境界を、右の小さい読取り欄に接続した計測表。 */
export default function BlueprintTable(props:TableProps) {
 return <TableView {...props} columnControls={props.columnControls ?? true} skin="blueprint-table" />;
}
