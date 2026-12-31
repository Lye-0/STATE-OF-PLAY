'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderPagination, mountPagination} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "margin-line-pages",
  "kind": "pagination",
  "variant": "essential",
  "label": "図版",
  "description": "",
  "defaultValue": 4,
  "totalPages": 12,
  "paginationLayout": "anchored"
};
export type MarginLinePagesProps = FoundationProps;
/** 欄外の大きな番号と赤い縦罫を索引にする。 */
export default forwardRef<HTMLDivElement, MarginLinePagesProps>(function MarginLinePages(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderPagination} mountContent={mountPagination}/>;
});
