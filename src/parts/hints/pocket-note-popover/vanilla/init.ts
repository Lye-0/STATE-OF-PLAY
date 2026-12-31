import {mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "pocket-note-popover",
  "kind": "hints",
  "variant": "essential",
  "label": "オフライン用",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "端末に保存した資料は、通信できない場所でも開けます。"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountHint(element, config, options); }
