'use client';
import React from 'react';
import {TableView,type TableProps} from '../../../../shared/workbench/table-view';
import '../styles.css';
export type { TableProps as CeramicRegisterTableProps };
/** 実数値と割合を薄い液面で比較し、正確な値の読取りを同じ列へ保つ。 */
export default function CeramicRegisterTable(props:TableProps) {
 return <TableView {...props} skin="ceramic-register-table" actionColumnWidth={props.actionColumnWidth ?? 192} />;
}
