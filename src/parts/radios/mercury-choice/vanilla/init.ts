import {mountRadio} from '../../../../shared/foundation/resonance/controls';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "mercury-choice",
  "kind": "radios",
  "variant": "mercury",
  "label": "温度の単位",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "Celsius",
      "description": "摂氏",
      "badge": "01"
    },
    {
      "value": "cloud",
      "label": "Kelvin",
      "description": "絶対温度",
      "badge": "02"
    },
    {
      "value": "hybrid",
      "label": "Fahrenheit",
      "description": "華氏",
      "badge": "03"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountRadio(element, config, options); }
