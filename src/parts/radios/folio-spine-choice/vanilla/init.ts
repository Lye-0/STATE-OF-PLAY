import {mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "folio-spine-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "版の選択",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "初版",
      "description": "原文",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "新版",
      "description": "新訳",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "文庫",
      "description": "解説付",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountRadio(element, config, options); }
