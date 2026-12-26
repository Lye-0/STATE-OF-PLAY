import {mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "compact-choice",
  "kind": "radios",
  "variant": "compact",
  "label": "行間",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "狭い",
      "description": "1.2倍",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "標準",
      "description": "1.5倍",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "広い",
      "description": "2倍",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountRadio(element, config, options); }
