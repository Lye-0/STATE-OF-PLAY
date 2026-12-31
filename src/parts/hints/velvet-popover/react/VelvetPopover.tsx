'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderHint, mountHint} from '../../../../shared/foundation/resonance/feedback';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "velvet-popover",
  "kind": "hints",
  "variant": "velvet",
  "label": "毛並みの方向",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "光を受ける向きによって、同じ生地でも色が異なって見えます。"
};
export type VelvetPopoverProps = FoundationProps;
/** RESONANCE: presentation stays below real, editable input and live content. */
export default forwardRef<HTMLDivElement, VelvetPopoverProps>(function VelvetPopover(props, ref) {
  return <FoundationWidget {...props} className={`sop-resonance ${props.className ?? ''}`} ref={ref} config={config} renderContent={renderHint} mountContent={mountHint}/>;
});
