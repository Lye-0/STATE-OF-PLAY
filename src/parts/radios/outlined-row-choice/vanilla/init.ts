import {mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "outlined-row-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "印刷面",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "片面",
      "description": "表のみ",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "両面",
      "description": "長辺とじ",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "両面",
      "description": "短辺とじ",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountRadio(element, config, options); }
