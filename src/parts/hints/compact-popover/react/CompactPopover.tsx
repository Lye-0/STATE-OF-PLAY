'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderHint, mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "compact-popover",
  "kind": "hints",
  "variant": "compact",
  "label": "共有範囲",
  "description": "",
  "defaultValue": null,
  "interactive": false,
  "content": "招待を受けたメンバーだけが閲覧できます。"
};
export type CompactPopoverProps = FoundationProps;
/** Compact Popover: Bタイプ。元の外観と、ネイティブ操作を保つ独立したDOM領域。 */
export default forwardRef<HTMLDivElement, CompactPopoverProps>(function CompactPopover(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderHint} mountContent={mountHint}/>;
});
