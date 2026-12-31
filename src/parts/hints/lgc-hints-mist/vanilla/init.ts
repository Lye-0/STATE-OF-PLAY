import {mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "lgc-hints-mist",
  "kind": "hints",
  "variant": "soft",
  "label": "かすみの調整",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "遠景のコントラストを抑えると、奥行きが際立ちます。"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountHint(element, config, options); }
