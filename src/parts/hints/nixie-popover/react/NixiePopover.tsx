'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderHint, mountHint} from '../../../../shared/foundation/resonance/feedback';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "nixie-popover",
  "kind": "hints",
  "variant": "nixie",
  "label": "時刻の表示",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "現地の時刻に換算して表示します。日付をまたぐ場合は翌日と記します。"
};
export type NixiePopoverProps = FoundationProps;
/** RESONANCE: presentation stays below real, editable input and live content. */
export default forwardRef<HTMLDivElement, NixiePopoverProps>(function NixiePopover(props, ref) {
  return <FoundationWidget {...props} className={`sop-resonance ${props.className ?? ''}`} ref={ref} config={config} renderContent={renderHint} mountContent={mountHint}/>;
});
