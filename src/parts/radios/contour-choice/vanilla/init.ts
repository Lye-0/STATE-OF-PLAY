import {mountRadio} from '../../../../shared/foundation/resonance/controls';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "contour-choice",
  "kind": "radios",
  "variant": "contour",
  "label": "等高線の間隔",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "5m",
      "description": "市街地",
      "badge": "01"
    },
    {
      "value": "cloud",
      "label": "20m",
      "description": "丘陵",
      "badge": "02"
    },
    {
      "value": "hybrid",
      "label": "100m",
      "description": "山地",
      "badge": "03"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountRadio(element, config, options); }
