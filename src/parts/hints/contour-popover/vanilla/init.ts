import {mountHint} from '../../../../shared/foundation/resonance/feedback';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "contour-popover",
  "kind": "hints",
  "variant": "contour",
  "label": "等高線の間隔",
  "description": "",
  "defaultValue": null,
  "interactive": false,
  "content": "線が密な場所ほど、標高が急に変化します。"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountHint(element, config, options); }
