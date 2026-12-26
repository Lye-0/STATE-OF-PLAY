import {mountHint} from '../../../../shared/foundation/resonance/feedback';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "transit-popover",
  "kind": "hints",
  "variant": "transit",
  "label": "途中下車",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "改札を出ると、残りの区間には別の乗車券が必要です。"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountHint(element, config, options); }
