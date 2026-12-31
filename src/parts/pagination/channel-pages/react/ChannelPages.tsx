'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderPagination, mountPagination} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "channel-pages",
  "kind": "pagination",
  "variant": "essential",
  "label": "音声トラック",
  "description": "",
  "defaultValue": 4,
  "totalPages": 12,
  "paginationLayout": "anchored",
  "pageScrubber": true
};
export type ChannelPagesProps = FoundationProps;
/** 溝の中にキーを収め、下の再生位置をドラッグして試聴先を決める。 */
export default forwardRef<HTMLDivElement, ChannelPagesProps>(function ChannelPages(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderPagination} mountContent={mountPagination}/>;
});
