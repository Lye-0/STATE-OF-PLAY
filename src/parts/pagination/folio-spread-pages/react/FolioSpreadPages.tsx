'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderPagination, mountPagination} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "folio-spread-pages",
  "kind": "pagination",
  "variant": "essential",
  "label": "見開き",
  "description": "",
  "defaultValue": 4,
  "totalPages": 12,
  "paginationLayout": "anchored"
};
export type FolioSpreadPagesProps = FoundationProps;
/** 左右の紙面をまたぐ中央の綴じと大きなノンブル。 */
export default forwardRef<HTMLDivElement, FolioSpreadPagesProps>(function FolioSpreadPages(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderPagination} mountContent={mountPagination}/>;
});
