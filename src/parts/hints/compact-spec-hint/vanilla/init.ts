import {mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "compact-spec-hint",
  "kind": "hints",
  "variant": "essential",
  "label": "画像形式",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "透明な背景を残す場合は PNG を選びます。"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountHint(element, config, options); }
