import {mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "index-leaf-popover",
  "kind": "hints",
  "variant": "essential",
  "label": "章の移動",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "見出しを動かすと、その章に含まれる図版も一緒に移動します。"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountHint(element, config, options); }
