'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderHint, mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "corner-note-popover",
  "kind": "hints",
  "variant": "essential",
  "label": "ページの角",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "角を折ったページは、しおり一覧からすぐに開けます。"
};
export type CornerNotePopoverProps = FoundationProps;
/** Corner Note Popover: Aタイプ。元の外観と、ネイティブ操作を保つ独立したDOM領域。 */
export default forwardRef<HTMLDivElement, CornerNotePopoverProps>(function CornerNotePopover(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderHint} mountContent={mountHint}/>;
});
