import {mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "blueprint-callout-hint",
  "kind": "hints",
  "variant": "essential",
  "label": "寸法の基準",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "内側の余白を除き、外枠の端から端までを測ります。"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountHint(element, config, options); }
