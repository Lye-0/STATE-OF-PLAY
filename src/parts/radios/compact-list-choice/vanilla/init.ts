import {mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "compact-list-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "並び順",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "新着順",
      "description": "追加日",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "名前順",
      "description": "五十音",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "使用順",
      "description": "最終利用",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountRadio(element, config, options); }
