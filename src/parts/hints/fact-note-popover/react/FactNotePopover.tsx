'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderHint, mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "fact-note-popover",
  "kind": "hints",
  "variant": "essential",
  "label": "計測の対象",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "同じ人が複数回訪問しても、期間内は一人として数えます。"
};
export type FactNotePopoverProps = FoundationProps;
/** Fact Note Popover: Bタイプ。元の外観と、ネイティブ操作を保つ独立したDOM領域。 */
export default forwardRef<HTMLDivElement, FactNotePopoverProps>(function FactNotePopover(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderHint} mountContent={mountHint}/>;
});
