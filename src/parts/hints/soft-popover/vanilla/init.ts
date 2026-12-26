import {mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "soft-popover",
  "kind": "hints",
  "variant": "soft",
  "label": "おやすみ時間",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "指定した時間帯の通知は、翌朝まとめて届きます。"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountHint(element, config, options); }
