import {mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "saddle-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "座席の位置",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "窓側",
      "description": "風景",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "中央",
      "description": "連席",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "通路側",
      "description": "移動",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountRadio(element, config, options); }
