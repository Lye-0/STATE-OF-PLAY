import {mountRadio} from '../../../../shared/foundation/resonance/controls';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "blueprint-choice",
  "kind": "radios",
  "variant": "blueprint",
  "label": "設計図の縮尺",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "1:10",
      "description": "詳細図",
      "badge": "01"
    },
    {
      "value": "cloud",
      "label": "1:50",
      "description": "平面図",
      "badge": "02"
    },
    {
      "value": "hybrid",
      "label": "1:200",
      "description": "配置図",
      "badge": "03"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountRadio(element, config, options); }
