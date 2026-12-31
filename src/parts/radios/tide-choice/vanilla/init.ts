import {mountRadio} from '../../../../shared/foundation/resonance/controls';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "tide-choice",
  "kind": "radios",
  "variant": "tide",
  "label": "波の周期",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "4秒",
      "description": "さざ波",
      "badge": "01"
    },
    {
      "value": "cloud",
      "label": "8秒",
      "description": "うねり",
      "badge": "02"
    },
    {
      "value": "hybrid",
      "label": "12秒",
      "description": "大波",
      "badge": "03"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountRadio(element, config, options); }
