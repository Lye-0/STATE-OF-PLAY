import {mountRadio} from '../../../../shared/foundation/resonance/controls';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "nixie-choice",
  "kind": "radios",
  "variant": "nixie",
  "label": "点灯時間",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "15分",
      "description": "短時間",
      "badge": "01"
    },
    {
      "value": "cloud",
      "label": "30分",
      "description": "標準",
      "badge": "02"
    },
    {
      "value": "hybrid",
      "label": "60分",
      "description": "長時間",
      "badge": "03"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountRadio(element, config, options); }
