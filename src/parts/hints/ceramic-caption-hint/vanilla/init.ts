import {mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "ceramic-caption-hint",
  "kind": "hints",
  "variant": "essential",
  "label": "釉薬の色",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "焼成温度の違いで、器ごとに色の濃淡が生まれます。"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountHint(element, config, options); }
