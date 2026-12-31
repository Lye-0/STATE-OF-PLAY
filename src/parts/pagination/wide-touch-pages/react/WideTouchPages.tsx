'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderPagination, mountPagination} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "wide-touch-pages",
  "kind": "pagination",
  "variant": "essential",
  "label": "ページ選択",
  "description": "",
  "defaultValue": 4,
  "totalPages": 12,
  "paginationLayout": "anchored"
};
export type WideTouchPagesProps = FoundationProps;
/** タッチ用の大きなキーを保ち、長い列は中央だけスクロールする。 */
export default forwardRef<HTMLDivElement, WideTouchPagesProps>(function WideTouchPages(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderPagination} mountContent={mountPagination}/>;
});
