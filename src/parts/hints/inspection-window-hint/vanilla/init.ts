import {mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "inspection-window-hint",
  "kind": "hints",
  "variant": "essential",
  "label": "原寸で検査",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "表示倍率を等倍にすると、圧縮による輪郭の乱れを確認できます。"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountHint(element, config, options); }
