import {mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "rail-seat-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "出発時刻",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "08:20",
      "description": "各駅",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "09:15",
      "description": "急行",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "10:00",
      "description": "特急",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountRadio(element, config, options); }
