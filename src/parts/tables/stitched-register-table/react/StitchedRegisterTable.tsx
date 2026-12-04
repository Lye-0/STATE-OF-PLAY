'use client';
import React from 'react';
import {TableView,type TableProps} from '../../../../shared/workbench/table-view';
import '../styles.css';
export type { TableProps as StitchedRegisterTableProps };
/** 実列幅を隣列へ受け渡し、薄い曲面の連なりが張りを変える。 */
export default function StitchedRegisterTable(props:TableProps) {
 return <TableView {...props} resizeMode={props.resizeMode ?? 'redistribute'} skin="stitched-register-table" />;
}
