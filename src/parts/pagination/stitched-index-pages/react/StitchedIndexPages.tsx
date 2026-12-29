'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderPagination, mountPagination} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "stitched-index-pages",
  "kind": "pagination",
  "variant": "essential",
  "label": "縫製見本",
  "description": "",
  "defaultValue": 4,
  "totalPages": 12,
  "paginationLayout": "anchored"
};
export type StitchedIndexPagesProps = FoundationProps;
/** 一針ずつ結ぶ破線に沿って布の見本を送る。 */
export default forwardRef<HTMLDivElement, StitchedIndexPagesProps>(function StitchedIndexPages(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderPagination} mountContent={mountPagination}/>;
});
