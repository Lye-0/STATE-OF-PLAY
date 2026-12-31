'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderPagination, mountPagination} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "soft-reading-pages",
  "kind": "pagination",
  "variant": "essential",
  "label": "読書位置",
  "description": "",
  "defaultValue": 4,
  "totalPages": 12,
  "paginationLayout": "anchored"
};
export type SoftReadingPagesProps = FoundationProps;
/** 上段の左右ボタンを広く取り、下段の番号に直接移れる。 */
export default forwardRef<HTMLDivElement, SoftReadingPagesProps>(function SoftReadingPages(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderPagination} mountContent={mountPagination}/>;
});
