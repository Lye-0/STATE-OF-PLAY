import {mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "suspended-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "照明の高さ",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "Low",
      "description": "手元",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "Mid",
      "description": "食卓",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "High",
      "description": "天井",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountRadio(element, config, options); }
