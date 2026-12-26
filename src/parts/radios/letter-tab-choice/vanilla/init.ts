import {mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "letter-tab-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "手紙の形式",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "私信",
      "description": "親しい人",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "招待状",
      "description": "お祝い",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "礼状",
      "description": "お礼",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountRadio(element, config, options); }
