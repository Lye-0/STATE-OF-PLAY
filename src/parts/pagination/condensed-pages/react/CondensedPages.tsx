'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderPagination, mountPagination} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "condensed-pages",
  "kind": "pagination",
  "variant": "essential",
  "label": "詳細",
  "description": "",
  "defaultValue": 4,
  "totalPages": 12,
  "paginationLayout": "anchored"
};
export type CondensedPagesProps = FoundationProps;
/** 前後の大きなキーと現在番号に絞った一行のページ送り。 */
export default forwardRef<HTMLDivElement, CondensedPagesProps>(function CondensedPages(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderPagination} mountContent={mountPagination}/>;
});
