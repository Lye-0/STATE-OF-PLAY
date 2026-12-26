import {mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "loop-label-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "荷物のサイズ",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "S",
      "description": "小物",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "M",
      "description": "衣類",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "L",
      "description": "家電",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountRadio(element, config, options); }
