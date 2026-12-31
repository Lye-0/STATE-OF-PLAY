'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderPagination, mountPagination} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "line-navigation-pages",
  "kind": "pagination",
  "variant": "essential",
  "label": "記事一覧",
  "description": "",
  "defaultValue": 4,
  "totalPages": 12,
  "paginationLayout": "anchored"
};
export type LineNavigationPagesProps = FoundationProps;
/** 余白の中に短い現在線を置く。 */
export default forwardRef<HTMLDivElement, LineNavigationPagesProps>(function LineNavigationPages(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderPagination} mountContent={mountPagination}/>;
});
