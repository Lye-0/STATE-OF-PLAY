import {mountHint} from '../../../../shared/foundation/resonance/feedback';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "prism-popover",
  "kind": "hints",
  "variant": "prism",
  "label": "光の分散",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "波長によって屈折の角度が異なるため、白い光が複数の色に分かれます。"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountHint(element, config, options); }
