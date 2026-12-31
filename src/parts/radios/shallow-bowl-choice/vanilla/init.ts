import {mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "shallow-bowl-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "器の深さ",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "浅皿",
      "description": "前菜",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "鉢",
      "description": "煮物",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "深鉢",
      "description": "汁物",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountRadio(element, config, options); }
