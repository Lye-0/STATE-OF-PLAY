'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderPagination, mountPagination} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "ribbon-ticket-pages",
  "kind": "pagination",
  "variant": "essential",
  "label": "座席番号",
  "description": "",
  "defaultValue": 4,
  "totalPages": 12,
  "paginationLayout": "anchored"
};
export type RibbonTicketPagesProps = FoundationProps;
/** 端に切り込みのあるリボンが選択位置を示す。 */
export default forwardRef<HTMLDivElement, RibbonTicketPagesProps>(function RibbonTicketPages(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderPagination} mountContent={mountPagination}/>;
});
