import {mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "channelled-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "入力端子",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "Mic",
      "description": "マイク",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "Line",
      "description": "ライン",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "USB",
      "description": "デジタル",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountRadio(element, config, options); }
