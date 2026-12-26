import {mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "signpost-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "歩くルート",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "海岸",
      "description": "2km",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "森林",
      "description": "4km",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "尾根",
      "description": "6km",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountRadio(element, config, options); }
