import {mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "pillbox-popover",
  "kind": "hints",
  "variant": "essential",
  "label": "服用の記録",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "記録時刻を変更しても、次のリマインダー時刻は変わりません。"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountHint(element, config, options); }
