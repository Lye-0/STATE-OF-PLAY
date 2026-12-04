'use client';
import React from 'react';
import {TableView,type TableProps} from '../../../../shared/workbench/table-view';
import '../styles.css';
export type { TableProps as GalleryTableProps };
/** 選択した実行が連続した比較面を作り、右の操作欄へ選択数を渡す。 */
export default function GalleryTable(props:TableProps) {
 return <TableView {...props} skin="gallery-table" />;
}
