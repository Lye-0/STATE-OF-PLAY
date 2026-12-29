'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderPagination, mountPagination} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "slatted-pages",
  "kind": "pagination",
  "variant": "essential",
  "label": "コマ送り",
  "description": "",
  "defaultValue": 4,
  "totalPages": 12,
  "paginationLayout": "anchored"
};
export type SlattedPagesProps = FoundationProps;
/** スリット越しにフレーム番号を選ぶ。押し出した白い面に黒で印字する。 */
export default forwardRef<HTMLDivElement, SlattedPagesProps>(function SlattedPages(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderPagination} mountContent={mountPagination}/>;
});
