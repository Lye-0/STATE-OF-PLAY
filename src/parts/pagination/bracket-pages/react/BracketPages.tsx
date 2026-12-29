'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderPagination, mountPagination} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "bracket-pages",
  "kind": "pagination",
  "variant": "essential",
  "label": "選集",
  "description": "",
  "defaultValue": 4,
  "totalPages": 12,
  "paginationLayout": "anchored"
};
export type BracketPagesProps = FoundationProps;
/** 二つの角括弧で番号列を囲う。選択番号だけに上下の線が寄る。 */
export default forwardRef<HTMLDivElement, BracketPagesProps>(function BracketPages(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderPagination} mountContent={mountPagination}/>;
});
