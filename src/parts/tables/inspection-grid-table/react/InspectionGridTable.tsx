'use client';
import React from 'react';
import {TableView,type TableProps} from '../../../../shared/workbench/table-view';
import '../styles.css';
export type { TableProps as InspectionGridTableProps };
/** 実列の境界が全高の可動キャリパーになり、列幅と測定面が一緒に伸縮する。 */
export default function InspectionGridTable(props:TableProps) {
 return <TableView {...props} skin="inspection-grid-table" />;
}
