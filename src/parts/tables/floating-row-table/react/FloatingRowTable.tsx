'use client';
import React from 'react';
import {TableView,type TableProps} from '../../../../shared/workbench/table-view';
import '../styles.css';
export type { TableProps as FloatingRowTableProps };
/** 同じ列軸に沿う薄い実行面が、選択によって一体の比較面へ浮き上がる。 */
export default function FloatingRowTable(props:TableProps) {
 return <TableView {...props} skin="floating-row-table" />;
}
