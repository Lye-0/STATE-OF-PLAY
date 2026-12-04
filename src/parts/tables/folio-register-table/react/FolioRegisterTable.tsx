'use client';
import React from 'react';
import {TableView,type TableProps} from '../../../../shared/workbench/table-view';
import '../styles.css';
export type { TableProps as FolioRegisterTableProps };
/** 実際の並替列が見出しと全値に連続した薄い陰影を作る。 */
export default function FolioRegisterTable(props:TableProps) {
 return <TableView {...props} skin="folio-register-table" />;
}
