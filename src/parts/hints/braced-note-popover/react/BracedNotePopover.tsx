'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderHint, mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "braced-note-popover",
  "kind": "hints",
  "variant": "essential",
  "label": "範囲の指定",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "開始点と終了点の両方を選択範囲に含みます。"
};
export type BracedNotePopoverProps = FoundationProps;
/** Braced Note Popover: Aタイプ。元の外観と、ネイティブ操作を保つ独立したDOM領域。 */
export default forwardRef<HTMLDivElement, BracedNotePopoverProps>(function BracedNotePopover(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderHint} mountContent={mountHint}/>;
});
