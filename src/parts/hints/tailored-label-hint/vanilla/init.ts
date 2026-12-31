import {mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "tailored-label-hint",
  "kind": "hints",
  "variant": "essential",
  "label": "採寸の位置",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "肩先から袖口まで、腕の外側に沿って測ります。"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountHint(element, config, options); }
