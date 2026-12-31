import {mountRadio} from '../../../../shared/foundation/resonance/controls';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "prism-choice",
  "kind": "radios",
  "variant": "prism",
  "label": "光学フィルター",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "Crystal",
      "description": "無色透明",
      "badge": "01"
    },
    {
      "value": "cloud",
      "label": "Rose",
      "description": "暖色",
      "badge": "02"
    },
    {
      "value": "hybrid",
      "label": "Indigo",
      "description": "寒色",
      "badge": "03"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountRadio(element, config, options); }
