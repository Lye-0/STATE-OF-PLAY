import {mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "windowed-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "撮影比率",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "1:1",
      "description": "正方形",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "4:5",
      "description": "縦長",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "3:2",
      "description": "横長",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountRadio(element, config, options); }
