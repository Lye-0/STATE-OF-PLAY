'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderPagination, mountPagination} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "ticket-roll-pages",
  "kind": "pagination",
  "variant": "essential",
  "label": "整理券",
  "description": "",
  "defaultValue": 4,
  "totalPages": 12,
  "paginationLayout": "anchored",
  "pageScrubber": true
};
export type TicketRollPagesProps = FoundationProps;
/** 連番の券をスライドし、太い数字で送り先を確認する。 */
export default forwardRef<HTMLDivElement, TicketRollPagesProps>(function TicketRollPages(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderPagination} mountContent={mountPagination}/>;
});
