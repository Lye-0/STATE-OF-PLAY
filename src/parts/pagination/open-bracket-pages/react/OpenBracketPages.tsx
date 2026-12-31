'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderPagination, mountPagination} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "open-bracket-pages",
  "kind": "pagination",
  "variant": "essential",
  "label": "作品番号",
  "description": "",
  "defaultValue": 4,
  "totalPages": 12,
  "paginationLayout": "anchored"
};
export type OpenBracketPagesProps = FoundationProps;
/** 見開きの端を開くと内側の照準が番号を囲う。 */
export default forwardRef<HTMLDivElement, OpenBracketPagesProps>(function OpenBracketPages(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderPagination} mountContent={mountPagination}/>;
});
