import {mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "inset-choice",
  "kind": "radios",
  "variant": "inset",
  "label": "画像の表示",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "Fit",
      "description": "全体を表示",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "Fill",
      "description": "枠を埋める",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "Actual",
      "description": "原寸大",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountRadio(element, config, options); }
