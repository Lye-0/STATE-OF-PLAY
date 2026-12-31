import {mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "lgc-hints-lens",
  "kind": "hints",
  "variant": "essential",
  "label": "レンズの焦点",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "中央の被写体に合わせてから構図を調整します。"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountHint(element, config, options); }
