import {mountHint} from '../../../../shared/foundation/resonance/feedback';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "copper-popover",
  "kind": "hints",
  "variant": "copper",
  "label": "素材の手入れ",
  "description": "",
  "defaultValue": null,
  "interactive": false,
  "content": "柔らかい布で水滴を拭き、風通しのよい場所で乾かします。"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountHint(element, config, options); }
