import {mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "essential-popover",
  "kind": "hints",
  "variant": "essential",
  "label": "自動保存",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "入力が止まると変更を保存します。履歴から前の版に戻せます。"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountHint(element, config, options); }
