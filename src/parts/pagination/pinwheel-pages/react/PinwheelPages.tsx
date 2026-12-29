'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderPagination, mountPagination} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "pinwheel-pages",
  "kind": "pagination",
  "variant": "essential",
  "label": "色見本",
  "description": "",
  "defaultValue": 4,
  "totalPages": 12,
  "paginationLayout": "anchored"
};
export type PinwheelPagesProps = FoundationProps;
/** 回転見本帳のように左右に傾く縁。選択した札の枠が正立する。 */
export default forwardRef<HTMLDivElement, PinwheelPagesProps>(function PinwheelPages(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderPagination} mountContent={mountPagination}/>;
});
