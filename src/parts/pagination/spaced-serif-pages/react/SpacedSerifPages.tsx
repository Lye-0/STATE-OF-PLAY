'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderPagination, mountPagination} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "spaced-serif-pages",
  "kind": "pagination",
  "variant": "essential",
  "label": "章を選ぶ",
  "description": "",
  "defaultValue": 4,
  "totalPages": 12,
  "paginationLayout": "anchored"
};
export type SpacedSerifPagesProps = FoundationProps;
/** 文字の大小で現在の頁を際立たせる。 */
export default forwardRef<HTMLDivElement, SpacedSerifPagesProps>(function SpacedSerifPages(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderPagination} mountContent={mountPagination}/>;
});
