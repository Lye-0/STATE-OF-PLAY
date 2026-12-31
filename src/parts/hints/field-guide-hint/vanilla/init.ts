import {mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "field-guide-hint",
  "kind": "hints",
  "variant": "essential",
  "label": "観察記録",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "朝と夕方に同じ場所から撮影すると、葉の動きを比較できます。"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountHint(element, config, options); }
