'use client';
import React from 'react';
import {TableView,type TableProps} from '../../../../shared/workbench/table-view';
import '../styles.css';
export type { TableProps as FolioTableProps };
/** 名前と値の比較面に短い編集の背を添え、現在の並替列を同じ面で読む。 */
export default function FolioTable(props:TableProps) {
 return <TableView {...props} skin="folio-table" />;
}
