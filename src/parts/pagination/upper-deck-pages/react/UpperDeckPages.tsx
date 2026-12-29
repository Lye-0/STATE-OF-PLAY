'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderPagination, mountPagination} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "upper-deck-pages",
  "kind": "pagination",
  "variant": "essential",
  "label": "屋上階",
  "description": "",
  "defaultValue": 4,
  "totalPages": 12,
  "paginationLayout": "anchored"
};
export type UpperDeckPagesProps = FoundationProps;
/** 角丸の窓の下に太いフロア表示を通した。 */
export default forwardRef<HTMLDivElement, UpperDeckPagesProps>(function UpperDeckPages(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderPagination} mountContent={mountPagination}/>;
});
