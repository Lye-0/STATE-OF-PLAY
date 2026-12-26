import {mountHint} from '../../../../shared/foundation/resonance/feedback';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "mercury-popover",
  "kind": "hints",
  "variant": "mercury",
  "label": "粘度の目安",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "粘度が高いほど、容器を傾けてもゆっくり流れます。"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountHint(element, config, options); }
