'use client';
import React from 'react';
import {TableView,type TableProps} from '../../../../shared/workbench/table-view';
import '../styles.css';
export type { TableProps as CaptionRegisterTableProps };
/** 名前列が各実行のキャプションとなり、左の編集欄と同じ基準で値を受ける。 */
export default function CaptionRegisterTable(props:TableProps) {
 return <TableView {...props} skin="caption-register-table" />;
}
