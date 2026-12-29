'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderPagination, mountPagination} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "track-stop-pages",
  "kind": "pagination",
  "variant": "essential",
  "label": "停車駅",
  "description": "",
  "defaultValue": 4,
  "totalPages": 12,
  "paginationLayout": "anchored",
  "pageScrubber": true
};
export type TrackStopPagesProps = FoundationProps;
/** 停車駅の印をたどるように、線をドラッグして駅を選ぶ。 */
export default forwardRef<HTMLDivElement, TrackStopPagesProps>(function TrackStopPages(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderPagination} mountContent={mountPagination}/>;
});
