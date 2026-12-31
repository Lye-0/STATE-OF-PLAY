'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderPagination, mountPagination} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "spine-index-pages",
  "kind": "pagination",
  "variant": "essential",
  "label": "書架番号",
  "description": "",
  "defaultValue": 4,
  "totalPages": 12,
  "paginationLayout": "anchored"
};
export type SpineIndexPagesProps = FoundationProps;
/** 厚みの違う本の背を下揃えにし、選択した冊子を引き出す。 */
export default forwardRef<HTMLDivElement, SpineIndexPagesProps>(function SpineIndexPages(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderPagination} mountContent={mountPagination}/>;
});
