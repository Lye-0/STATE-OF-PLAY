'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderHint, mountHint} from '../../../../shared/foundation/resonance/feedback';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "tide-popover",
  "kind": "hints",
  "variant": "tide",
  "label": "潮位の読み方",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "基準面を境に、高い位置を正、低い位置を負の値で表示します。"
};
export type TidePopoverProps = FoundationProps;
/** RESONANCE: presentation stays below real, editable input and live content. */
export default forwardRef<HTMLDivElement, TidePopoverProps>(function TidePopover(props, ref) {
  return <FoundationWidget {...props} className={`sop-resonance ${props.className ?? ''}`} ref={ref} config={config} renderContent={renderHint} mountContent={mountHint}/>;
});
