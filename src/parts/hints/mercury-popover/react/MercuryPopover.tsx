'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderHint, mountHint} from '../../../../shared/foundation/resonance/feedback';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "mercury-popover",
  "kind": "hints",
  "variant": "mercury",
  "label": "粘度の目安",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "粘度が高いほど、容器を傾けてもゆっくり流れます。"
};
export type MercuryPopoverProps = FoundationProps;
/** RESONANCE: presentation stays below real, editable input and live content. */
export default forwardRef<HTMLDivElement, MercuryPopoverProps>(function MercuryPopover(props, ref) {
  return <FoundationWidget {...props} className={`sop-resonance ${props.className ?? ''}`} ref={ref} config={config} renderContent={renderHint} mountContent={mountHint}/>;
});
