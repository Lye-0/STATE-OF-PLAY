import {mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "paper-popover",
  "kind": "hints",
  "variant": "paper",
  "label": "両面印刷",
  "description": "",
  "defaultValue": null,
  "interactive": false,
  "content": "縦長の資料を本のように開く場合は長辺綴じを選びます。"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountHint(element, config, options); }
