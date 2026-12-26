import {mountRadio} from '../../../../shared/foundation/resonance/controls';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "ceramic-choice",
  "kind": "radios",
  "variant": "ceramic",
  "label": "器の釉薬",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "白磁",
      "description": "透き通る白",
      "badge": "01"
    },
    {
      "value": "cloud",
      "label": "青磁",
      "description": "淡い青緑",
      "badge": "02"
    },
    {
      "value": "hybrid",
      "label": "鉄釉",
      "description": "深い褐色",
      "badge": "03"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountRadio(element, config, options); }
