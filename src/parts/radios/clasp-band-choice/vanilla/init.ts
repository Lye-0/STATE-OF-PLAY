import {mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "clasp-band-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "製本方法",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "中綴じ",
      "description": "薄い冊子",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "平綴じ",
      "description": "資料集",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "糸綴じ",
      "description": "保存用",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountRadio(element, config, options); }
