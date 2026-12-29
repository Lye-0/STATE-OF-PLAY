'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderPagination, mountPagination} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "bookplate-pages",
  "kind": "pagination",
  "variant": "essential",
  "label": "蔵書目録",
  "description": "",
  "defaultValue": 4,
  "totalPages": 12,
  "paginationLayout": "anchored"
};
export type BookplatePagesProps = FoundationProps;
/** 目録の背に朱のしおりを挟む。下端の切り込みが現在の頁を示す。 */
export default forwardRef<HTMLDivElement, BookplatePagesProps>(function BookplatePages(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderPagination} mountContent={mountPagination}/>;
});
