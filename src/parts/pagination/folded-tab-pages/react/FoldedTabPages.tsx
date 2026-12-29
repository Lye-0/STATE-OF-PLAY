'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderPagination, mountPagination} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "folded-tab-pages",
  "kind": "pagination",
  "variant": "essential",
  "label": "製本見本",
  "description": "",
  "defaultValue": 4,
  "totalPages": 12,
  "paginationLayout": "anchored"
};
export type FoldedTabPagesProps = FoundationProps;
/** 折り返した付箋が下の罫に接続する。 */
export default forwardRef<HTMLDivElement, FoldedTabPagesProps>(function FoldedTabPages(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderPagination} mountContent={mountPagination}/>;
});
