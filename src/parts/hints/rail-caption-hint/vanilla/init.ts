import {mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "rail-caption-hint",
  "kind": "hints",
  "variant": "essential",
  "label": "乗り換え時間",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "ホーム間の移動と待ち時間を含めて計算します。"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountHint(element, config, options); }
