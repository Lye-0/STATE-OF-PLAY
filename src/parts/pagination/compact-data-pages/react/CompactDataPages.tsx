'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderPagination, mountPagination} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "compact-data-pages",
  "kind": "pagination",
  "variant": "essential",
  "label": "検索結果",
  "description": "",
  "defaultValue": 4,
  "totalPages": 12,
  "paginationLayout": "anchored"
};
export type CompactDataPagesProps = FoundationProps;
/** 総数を右寄せにして一覧の下端に添える。 */
export default forwardRef<HTMLDivElement, CompactDataPagesProps>(function CompactDataPages(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderPagination} mountContent={mountPagination}/>;
});
