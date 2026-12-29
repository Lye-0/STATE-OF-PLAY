'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderPagination, mountPagination} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "imprint-pages",
  "kind": "pagination",
  "variant": "essential",
  "label": "印影集",
  "description": "",
  "defaultValue": 4,
  "totalPages": 12,
  "paginationLayout": "anchored"
};
export type ImprintPagesProps = FoundationProps;
/** 現在番号を二重丸で刻印。候補は細い囲みで示す。 */
export default forwardRef<HTMLDivElement, ImprintPagesProps>(function ImprintPages(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderPagination} mountContent={mountPagination}/>;
});
