'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderHint, mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "pillbox-popover",
  "kind": "hints",
  "variant": "essential",
  "label": "服用の記録",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "記録時刻を変更しても、次のリマインダー時刻は変わりません。"
};
export type PillboxPopoverProps = FoundationProps;
/** Pillbox Popover: Aタイプ。元の外観と、ネイティブ操作を保つ独立したDOM領域。 */
export default forwardRef<HTMLDivElement, PillboxPopoverProps>(function PillboxPopover(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderHint} mountContent={mountHint}/>;
});
