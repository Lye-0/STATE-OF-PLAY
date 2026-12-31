import {mountRadio} from '../../../../shared/foundation/resonance/controls';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "aurora-choice",
  "kind": "radios",
  "variant": "aurora",
  "label": "夜空の撮影地",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "Tromsø",
      "description": "海辺の灯り",
      "badge": "01"
    },
    {
      "value": "cloud",
      "label": "Abisko",
      "description": "湖の反射",
      "badge": "02"
    },
    {
      "value": "hybrid",
      "label": "Kiruna",
      "description": "雪原",
      "badge": "03"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountRadio(element, config, options); }
