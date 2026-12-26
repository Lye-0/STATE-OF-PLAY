import {mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "folded-tag-hint",
  "kind": "hints",
  "variant": "essential",
  "label": "タグの整理",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "同じタグを付けた資料は、保存場所をまたいで探せます。"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountHint(element, config, options); }
