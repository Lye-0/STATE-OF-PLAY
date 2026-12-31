import {mountRadio} from '../../../../shared/foundation/resonance/controls';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "aperture-choice",
  "kind": "radios",
  "variant": "aperture",
  "label": "絞り値",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "F1.8",
      "description": "ポートレート",
      "badge": "01"
    },
    {
      "value": "cloud",
      "label": "F4",
      "description": "日常の撮影",
      "badge": "02"
    },
    {
      "value": "hybrid",
      "label": "F11",
      "description": "遠景",
      "badge": "03"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountRadio(element, config, options); }
