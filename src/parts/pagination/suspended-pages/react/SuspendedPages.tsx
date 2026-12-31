'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderPagination, mountPagination} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "suspended-pages",
  "kind": "pagination",
  "variant": "essential",
  "label": "懸架作品",
  "description": "",
  "defaultValue": 4,
  "totalPages": 12,
  "paginationLayout": "anchored"
};
export type SuspendedPagesProps = FoundationProps;
/** 吊り下げた札。触れた場所の吊り線が光る。 */
export default forwardRef<HTMLDivElement, SuspendedPagesProps>(function SuspendedPages(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderPagination} mountContent={mountPagination}/>;
});
