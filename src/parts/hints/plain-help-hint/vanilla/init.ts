import {mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "plain-help-hint",
  "kind": "hints",
  "variant": "essential",
  "label": "キーボード操作",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "Tab で次の項目へ移動し、Esc で閉じます。"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountHint(element, config, options); }
