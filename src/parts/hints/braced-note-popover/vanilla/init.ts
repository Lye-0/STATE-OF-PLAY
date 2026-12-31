import {mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "braced-note-popover",
  "kind": "hints",
  "variant": "essential",
  "label": "範囲の指定",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "開始点と終了点の両方を選択範囲に含みます。"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountHint(element, config, options); }
