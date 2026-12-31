import {mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "index-ribbon-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "読み始める章",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "序章",
      "description": "旅立ち",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "本編",
      "description": "街の記憶",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "終章",
      "description": "帰路",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountRadio(element, config, options); }
