import {mountHint} from '../../../../shared/foundation/resonance/feedback';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "tide-popover",
  "kind": "hints",
  "variant": "tide",
  "label": "潮位の読み方",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "基準面を境に、高い位置を正、低い位置を負の値で表示します。"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountHint(element, config, options); }
