import {mountRadio} from '../../../../shared/foundation/resonance/controls';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "obsidian-choice",
  "kind": "radios",
  "variant": "obsidian",
  "label": "画面の明るさ",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "Dim",
      "description": "読書用",
      "badge": "01"
    },
    {
      "value": "cloud",
      "label": "Night",
      "description": "暗室用",
      "badge": "02"
    },
    {
      "value": "hybrid",
      "label": "Black",
      "description": "有機EL",
      "badge": "03"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountRadio(element, config, options); }
