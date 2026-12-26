import {mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "outline-choice",
  "kind": "radios",
  "variant": "outline",
  "label": "共有範囲",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "非公開",
      "description": "自分だけ",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "限定",
      "description": "チーム",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "公開",
      "description": "すべての人",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountRadio(element, config, options); }
