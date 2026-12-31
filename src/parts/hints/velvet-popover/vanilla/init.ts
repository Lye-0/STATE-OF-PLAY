import {mountHint} from '../../../../shared/foundation/resonance/feedback';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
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
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountHint(element, config, options); }
