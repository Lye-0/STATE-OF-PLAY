'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderPagination, mountPagination} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "perforated-pages",
  "kind": "pagination",
  "variant": "essential",
  "label": "入場記録",
  "description": "",
  "defaultValue": 4,
  "totalPages": 12,
  "paginationLayout": "anchored",
  "pageScrubber": true
};
export type PerforatedPagesProps = FoundationProps;
/** ミシン目に沿って、切り離す位置をつまみで移す。 */
export default forwardRef<HTMLDivElement, PerforatedPagesProps>(function PerforatedPages(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderPagination} mountContent={mountPagination}/>;
});
