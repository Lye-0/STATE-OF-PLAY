'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderPagination, mountPagination} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "split-level-pages",
  "kind": "pagination",
  "variant": "essential",
  "label": "断面図",
  "description": "",
  "defaultValue": 4,
  "totalPages": 12,
  "paginationLayout": "anchored",
  "pageScrubber": true
};
export type SplitLevelPagesProps = FoundationProps;
/** 高低差のある番号列と下の水平スケールを往復できる。 */
export default forwardRef<HTMLDivElement, SplitLevelPagesProps>(function SplitLevelPages(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderPagination} mountContent={mountPagination}/>;
});
