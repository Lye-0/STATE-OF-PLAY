import {mountRadio} from '../../../../shared/foundation/resonance/controls';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "transit-choice",
  "kind": "radios",
  "variant": "transit",
  "label": "乗車区間",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "京都",
      "description": "東海道",
      "badge": "01"
    },
    {
      "value": "cloud",
      "label": "金沢",
      "description": "北陸",
      "badge": "02"
    },
    {
      "value": "hybrid",
      "label": "松本",
      "description": "信州",
      "badge": "03"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountRadio(element, config, options); }
