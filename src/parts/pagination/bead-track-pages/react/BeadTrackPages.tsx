'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderPagination, mountPagination} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "bead-track-pages",
  "kind": "pagination",
  "variant": "essential",
  "label": "波の標本",
  "description": "",
  "defaultValue": 4,
  "totalPages": 12,
  "paginationLayout": "anchored",
  "pageScrubber": true
};
export type BeadTrackPagesProps = FoundationProps;
/** 一本のワイヤ上を玉が進む。下のつまみでも遠くの番号へ移れる。 */
export default forwardRef<HTMLDivElement, BeadTrackPagesProps>(function BeadTrackPages(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderPagination} mountContent={mountPagination}/>;
});
