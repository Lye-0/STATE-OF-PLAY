import {mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "tabbed-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "表示するノート",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "日誌",
      "description": "今日の記録",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "着想",
      "description": "アイデア",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "資料",
      "description": "参照先",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountRadio(element, config, options); }
