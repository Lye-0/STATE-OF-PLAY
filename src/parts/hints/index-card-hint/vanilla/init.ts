import {mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "index-card-hint",
  "kind": "hints",
  "variant": "essential",
  "label": "索引の使い方",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "見出しの読みで探せます。漢字とひらがなの両方に対応しています。"
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountHint(element, config, options); }
