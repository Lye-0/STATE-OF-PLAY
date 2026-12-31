'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderPagination, mountPagination} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "stone-step-pages",
  "kind": "pagination",
  "variant": "essential",
  "label": "石の小径",
  "description": "",
  "defaultValue": 4,
  "totalPages": 12,
  "paginationLayout": "anchored"
};
export type StoneStepPagesProps = FoundationProps;
/** 選択した石が沈み込み、足元の影が短くなる。 */
export default forwardRef<HTMLDivElement, StoneStepPagesProps>(function StoneStepPages(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderPagination} mountContent={mountPagination}/>;
});
