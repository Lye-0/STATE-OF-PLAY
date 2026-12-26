'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderHint, mountHint} from '../../../../shared/foundation/resonance/feedback';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "aperture-popover",
  "kind": "hints",
  "variant": "aperture",
  "label": "絞り優先",
  "description": "",
  "defaultValue": null,
  "interactive": false,
  "content": "絞り値を小さくすると、背景がぼけて被写体が際立ちます。"
};
export type AperturePopoverProps = FoundationProps;
/** RESONANCE: presentation stays below real, editable input and live content. */
export default forwardRef<HTMLDivElement, AperturePopoverProps>(function AperturePopover(props, ref) {
  return <FoundationWidget {...props} className={`sop-resonance ${props.className ?? ''}`} ref={ref} config={config} renderContent={renderHint} mountContent={mountHint}/>;
});
