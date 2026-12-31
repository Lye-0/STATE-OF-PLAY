import {mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "caption-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "字幕の位置",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "上端",
      "description": "上揃え",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "中央",
      "description": "中央揃え",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "下端",
      "description": "下揃え",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountRadio(element, config, options); }
