import {mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "recessed-spec-hint",
  "kind": "hints",
  "variant": "essential",
  "label": "加工の深さ",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "表面から最も深い地点までの垂直距離を測ります。"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountHint(element, config, options); }
