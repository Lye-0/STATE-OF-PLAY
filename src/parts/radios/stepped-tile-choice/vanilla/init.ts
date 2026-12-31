import {mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "stepped-tile-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "展示フロア",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "1F",
      "description": "写真",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "2F",
      "description": "彫刻",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "3F",
      "description": "映像",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountRadio(element, config, options); }
