import {mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "library-drawer-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "資料の分類",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "地図",
      "description": "地形図",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "図録",
      "description": "展覧会",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "記録",
      "description": "調査報告",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountRadio(element, config, options); }
