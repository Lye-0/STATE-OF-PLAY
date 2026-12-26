'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderHint, mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "soft-popover",
  "kind": "hints",
  "variant": "soft",
  "label": "おやすみ時間",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "指定した時間帯の通知は、翌朝まとめて届きます。"
};
export type SoftPopoverProps = FoundationProps;
/** Soft Popover: Bタイプ。元の外観と、ネイティブ操作を保つ独立したDOM領域。 */
export default forwardRef<HTMLDivElement, SoftPopoverProps>(function SoftPopover(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderHint} mountContent={mountHint}/>;
});
