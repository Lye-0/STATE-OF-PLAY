'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderPagination, mountPagination} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "shuttle-key-pages",
  "kind": "pagination",
  "variant": "essential",
  "label": "移動先",
  "description": "",
  "defaultValue": 4,
  "totalPages": 12,
  "paginationLayout": "anchored",
  "pageScrubber": true
};
export type ShuttleKeyPagesProps = FoundationProps;
/** 往復するシャトルキーと横長のつまみを組み合わせた。 */
export default forwardRef<HTMLDivElement, ShuttleKeyPagesProps>(function ShuttleKeyPages(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderPagination} mountContent={mountPagination}/>;
});
