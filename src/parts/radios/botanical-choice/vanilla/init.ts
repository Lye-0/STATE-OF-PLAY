import {mountRadio} from '../../../../shared/foundation/resonance/controls';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "botanical-choice",
  "kind": "radios",
  "variant": "botanical",
  "label": "種をまく時期",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "春",
      "description": "三月から",
      "badge": "01"
    },
    {
      "value": "cloud",
      "label": "夏",
      "description": "六月から",
      "badge": "02"
    },
    {
      "value": "hybrid",
      "label": "秋",
      "description": "九月から",
      "badge": "03"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountRadio(element, config, options); }
