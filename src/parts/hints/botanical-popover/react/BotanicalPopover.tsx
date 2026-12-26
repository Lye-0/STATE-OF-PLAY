'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderHint, mountHint} from '../../../../shared/foundation/resonance/feedback';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "botanical-popover",
  "kind": "hints",
  "variant": "botanical",
  "label": "水やりの目安",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "表面が乾いてから、鉢底から水が流れるまで与えます。"
};
export type BotanicalPopoverProps = FoundationProps;
/** RESONANCE: presentation stays below real, editable input and live content. */
export default forwardRef<HTMLDivElement, BotanicalPopoverProps>(function BotanicalPopover(props, ref) {
  return <FoundationWidget {...props} className={`sop-resonance ${props.className ?? ''}`} ref={ref} config={config} renderContent={renderHint} mountContent={mountHint}/>;
});
