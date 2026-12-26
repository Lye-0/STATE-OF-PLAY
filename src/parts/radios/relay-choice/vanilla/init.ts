import {mountRadio} from '../../../../shared/foundation/resonance/controls';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "relay-choice",
  "kind": "radios",
  "variant": "relay",
  "label": "出力先",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "Monitor",
      "description": "手元の画面",
      "badge": "01"
    },
    {
      "value": "cloud",
      "label": "Projector",
      "description": "大画面",
      "badge": "02"
    },
    {
      "value": "hybrid",
      "label": "Both",
      "description": "同時出力",
      "badge": "03"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountRadio(element, config, options); }
