import {mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "neutral-detail-hint",
  "kind": "hints",
  "variant": "essential",
  "label": "通知のまとめ",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "同じ会話の更新は一件にまとめて表示します。"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountHint(element, config, options); }
