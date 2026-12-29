'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderPagination, mountPagination} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "console-pages",
  "kind": "pagination",
  "variant": "essential",
  "label": "端末ログ",
  "description": "",
  "defaultValue": 4,
  "totalPages": 12,
  "paginationLayout": "anchored"
};
export type ConsolePagesProps = FoundationProps;
/** 固定幅のログ番号。光る縦のカーソルで移動先を探る。 */
export default forwardRef<HTMLDivElement, ConsolePagesProps>(function ConsolePages(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderPagination} mountContent={mountPagination}/>;
});
