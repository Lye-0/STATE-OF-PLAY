'use client';
import React from 'react';
import {TableView,type TableProps} from '../../../../shared/workbench/table-view';
import '../styles.css';
export type { TableProps as SteppedHeaderTableProps };
/** 並べ替える実見出しと対応する値列が、一つの低い段を共有する。 */
export default function SteppedHeaderTable(props:TableProps) {
 return <TableView {...props} skin="stepped-header-table" />;
}
