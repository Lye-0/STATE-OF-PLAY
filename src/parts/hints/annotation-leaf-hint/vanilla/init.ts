import {mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "annotation-leaf-hint",
  "kind": "hints",
  "variant": "essential",
  "label": "校正メモ",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "選択した文章にコメントを添えると、変更後も元の箇所をたどれます。"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountHint(element, config, options); }
