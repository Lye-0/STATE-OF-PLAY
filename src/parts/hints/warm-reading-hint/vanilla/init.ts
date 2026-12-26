import {mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "warm-reading-hint",
  "kind": "hints",
  "variant": "essential",
  "label": "読書モード",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "背景を暖色にすると、暗い場所で白い紙のまぶしさを抑えられます。"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountHint(element, config, options); }
