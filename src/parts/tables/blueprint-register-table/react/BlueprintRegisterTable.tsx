'use client';
import React from 'react';
import {TableView,type TableProps} from '../../../../shared/workbench/table-view';
import '../styles.css';
export type { TableProps as BlueprintRegisterTableProps };
/** 実行と列の交点を焦点場として読み、比較する位置を同じ面で追える。 */
export default function BlueprintRegisterTable(props:TableProps) {
 return <TableView {...props} skin="blueprint-register-table" rowNumbers={props.rowNumbers ?? true} />;
}
