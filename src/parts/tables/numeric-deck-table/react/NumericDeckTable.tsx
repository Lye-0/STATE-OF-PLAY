'use client';
import React from 'react';
import {TableView,type TableProps} from '../../../../shared/workbench/table-view';
import '../styles.css';
export type { TableProps as NumericDeckTableProps };
/** 実数値の大小を同じ列内の比率面へ映し、正確な値を活字で比較する。 */
export default function NumericDeckTable(props:TableProps) {
 return <TableView {...props} skin="numeric-deck-table" />;
}
