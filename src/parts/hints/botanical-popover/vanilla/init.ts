import {mountHint} from '../../../../shared/foundation/resonance/feedback';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "botanical-popover",
  "kind": "hints",
  "variant": "botanical",
  "label": "水やりの目安",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "表面が乾いてから、鉢底から水が流れるまで与えます。"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountHint(element, config, options); }
