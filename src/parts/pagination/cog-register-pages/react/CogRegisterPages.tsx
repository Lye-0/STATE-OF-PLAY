'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderPagination, mountPagination} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "cog-register-pages",
  "kind": "pagination",
  "variant": "essential",
  "label": "機構図",
  "description": "",
  "defaultValue": 4,
  "totalPages": 12,
  "paginationLayout": "anchored"
};
export type CogRegisterPagesProps = FoundationProps;
/** 個別の歯の短い目盛りが、選んだ場所で長く噛み合う。 */
export default forwardRef<HTMLDivElement, CogRegisterPagesProps>(function CogRegisterPages(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderPagination} mountContent={mountPagination}/>;
});
