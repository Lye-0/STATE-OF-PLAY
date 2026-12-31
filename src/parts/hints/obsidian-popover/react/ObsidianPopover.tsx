'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderHint, mountHint} from '../../../../shared/foundation/resonance/feedback';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "obsidian-popover",
  "kind": "hints",
  "variant": "obsidian",
  "label": "暗部の確認",
  "description": "",
  "defaultValue": null,
  "interactive": false,
  "content": "黒に近い部分の階調を確認しながら明るさを調整します。"
};
export type ObsidianPopoverProps = FoundationProps;
/** RESONANCE: presentation stays below real, editable input and live content. */
export default forwardRef<HTMLDivElement, ObsidianPopoverProps>(function ObsidianPopover(props, ref) {
  return <FoundationWidget {...props} className={`sop-resonance ${props.className ?? ''}`} ref={ref} config={config} renderContent={renderHint} mountContent={mountHint}/>;
});
