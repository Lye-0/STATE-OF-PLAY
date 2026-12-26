import {mountHint} from '../../../../shared/foundation/resonance/feedback';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "aperture-popover",
  "kind": "hints",
  "variant": "aperture",
  "label": "絞り優先",
  "description": "",
  "defaultValue": null,
  "interactive": false,
  "content": "絞り値を小さくすると、背景がぼけて被写体が際立ちます。"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountHint(element, config, options); }
