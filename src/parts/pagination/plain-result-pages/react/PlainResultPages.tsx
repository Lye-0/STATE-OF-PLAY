'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderPagination, mountPagination} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "plain-result-pages",
  "kind": "pagination",
  "variant": "essential",
  "label": "一覧のページ",
  "description": "",
  "defaultValue": 4,
  "totalPages": 12,
  "paginationLayout": "anchored"
};
export type PlainResultPagesProps = FoundationProps;
/** 上部の行で総数を先に確認し、その下で移動する。 */
export default forwardRef<HTMLDivElement, PlainResultPagesProps>(function PlainResultPages(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderPagination} mountContent={mountPagination}/>;
});
