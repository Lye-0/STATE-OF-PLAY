import {mountRadio} from '../../../../shared/foundation/resonance/controls';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "velvet-choice",
  "kind": "radios",
  "variant": "velvet",
  "label": "カーテンの生地",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "Linen",
      "description": "薄手",
      "badge": "01"
    },
    {
      "value": "cloud",
      "label": "Cotton",
      "description": "中厚",
      "badge": "02"
    },
    {
      "value": "hybrid",
      "label": "Velvet",
      "description": "遮光",
      "badge": "03"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountRadio(element, config, options); }
