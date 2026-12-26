import {mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "perforated-ballot",
  "kind": "radios",
  "variant": "soft",
  "label": "投票する作品",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "朝凪",
      "description": "写真",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "雨音",
      "description": "音楽",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "夕映",
      "description": "映像",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountRadio(element, config, options); }
