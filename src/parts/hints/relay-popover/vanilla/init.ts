import {mountHint} from '../../../../shared/foundation/resonance/feedback';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "relay-popover",
  "kind": "hints",
  "variant": "relay",
  "label": "中継地点",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "接続が切れた場合は、最後に受信した位置から再開します。"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountHint(element, config, options); }
