import {mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "looped-note-hint",
  "kind": "hints",
  "variant": "essential",
  "label": "繰り返し",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "終点まで再生すると、指定した開始位置に戻ります。"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountHint(element, config, options); }
