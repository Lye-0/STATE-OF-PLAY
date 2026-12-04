'use client';
import React from 'react';
import {TableView,type TableProps} from '../../../../shared/workbench/table-view';
import '../styles.css';
export type { TableProps as OpticalMatrixProps };
/** 実際に読む列が緩い焦点面を作り、隣の値を歪ませずに比較できる。 */
export default function OpticalMatrix(props:TableProps) {
 return <TableView {...props} skin="optical-matrix" />;
}
