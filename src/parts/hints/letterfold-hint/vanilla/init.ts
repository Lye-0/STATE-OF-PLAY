import {mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "letterfold-hint",
  "kind": "hints",
  "variant": "essential",
  "label": "宛先の保護",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "一斉送信で互いのアドレスを隠すには BCC を使います。"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountHint(element, config, options); }
