import {mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "lgc-radios-lens",
  "kind": "radios",
  "variant": "essential",
  "label": "ガラスの仕上げ",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "Clear",
      "description": "透明",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "Frost",
      "description": "すりガラス",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "Smoke",
      "description": "着色",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountRadio(element, config, options); }
