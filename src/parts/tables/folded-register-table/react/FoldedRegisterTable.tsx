'use client';
import React from 'react';
import {TableView,type TableProps} from '../../../../shared/workbench/table-view';
import '../styles.css';
export type { TableProps as FoldedRegisterTableProps };
/** 実際に並べ替える列が見出しと全値を伴い、先頭の比較窓へ受け渡される。 */
export default function FoldedRegisterTable(props:TableProps) {
 return <TableView {...props} comparisonFirst={props.comparisonFirst ?? true} rowNumbers={props.rowNumbers ?? true} skin="folded-register-table" />;
}
