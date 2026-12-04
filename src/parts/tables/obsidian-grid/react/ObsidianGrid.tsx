'use client';
import React from 'react';
import {TableView,type TableProps} from '../../../../shared/workbench/table-view';
import '../styles.css';
export type { TableProps as ObsidianGridProps };
/** 読む実行と列の交点にだけ薄い研磨面が現れる、落ち着いた比較表。 */
export default function ObsidianGrid(props:TableProps) {
 return <TableView {...props} skin="obsidian-grid" />;
}
