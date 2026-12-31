'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderHint, mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "pocket-note-popover",
  "kind": "hints",
  "variant": "essential",
  "label": "オフライン用",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "端末に保存した資料は、通信できない場所でも開けます。"
};
export type PocketNotePopoverProps = FoundationProps;
/** Pocket Note Popover: Aタイプ。元の外観と、ネイティブ操作を保つ独立したDOM領域。 */
export default forwardRef<HTMLDivElement, PocketNotePopoverProps>(function PocketNotePopover(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderHint} mountContent={mountHint}/>;
});
