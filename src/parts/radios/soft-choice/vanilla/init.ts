import {mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "soft-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "読み上げ速度",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "0.75×",
      "description": "ゆっくり",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "1.0×",
      "description": "標準",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "1.5×",
      "description": "速い",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountRadio(element, config, options); }
