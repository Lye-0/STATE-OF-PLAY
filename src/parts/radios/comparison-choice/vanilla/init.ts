import {mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "comparison-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "保存容量",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "5GB",
      "description": "個人",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "50GB",
      "description": "チーム",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "1TB",
      "description": "法人",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountRadio(element, config, options); }
