import {mountHint} from '../../../../shared/foundation/resonance/feedback';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "blueprint-popover",
  "kind": "hints",
  "variant": "blueprint",
  "label": "補助線",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "斜めの線も、端点を近づけると交点に吸着します。"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountHint(element, config, options); }
