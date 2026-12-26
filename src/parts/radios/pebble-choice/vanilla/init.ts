import {mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "pebble-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "粒の大きさ",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "Fine",
      "description": "細粒",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "Medium",
      "description": "中粒",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "Coarse",
      "description": "粗粒",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountRadio(element, config, options); }
