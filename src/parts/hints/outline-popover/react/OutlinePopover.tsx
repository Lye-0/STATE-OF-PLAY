'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderHint, mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "outline-popover",
  "kind": "hints",
  "variant": "outline",
  "label": "閲覧権限",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "閲覧者は内容を読めます。編集には追加の権限が必要です。"
};
export type OutlinePopoverProps = FoundationProps;
/** Outline Popover: Bタイプ。元の外観と、ネイティブ操作を保つ独立したDOM領域。 */
export default forwardRef<HTMLDivElement, OutlinePopoverProps>(function OutlinePopover(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderHint} mountContent={mountHint}/>;
});
