'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderHint, mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "paper-popover",
  "kind": "hints",
  "variant": "paper",
  "label": "両面印刷",
  "description": "",
  "defaultValue": null,
  "interactive": false,
  "content": "縦長の資料を本のように開く場合は長辺綴じを選びます。"
};
export type PaperPopoverProps = FoundationProps;
/** Paper Popover: Bタイプ。元の外観と、ネイティブ操作を保つ独立したDOM領域。 */
export default forwardRef<HTMLDivElement, PaperPopoverProps>(function PaperPopover(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderHint} mountContent={mountHint}/>;
});
