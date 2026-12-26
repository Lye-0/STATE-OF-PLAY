import {mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "numbered-pocket-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "ロッカー番号",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "12",
      "description": "上段",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "24",
      "description": "中段",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "36",
      "description": "下段",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountRadio(element, config, options); }
