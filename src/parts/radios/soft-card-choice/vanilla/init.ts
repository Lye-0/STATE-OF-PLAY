import {mountRadio} from '../../../../shared/foundation/radio';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "soft-card-choice",
  "kind": "radios",
  "variant": "soft",
  "label": "通知頻度",
  "description": "",
  "defaultValue": "cloud",
  "required": true,
  "items": [
    {
      "value": "local",
      "label": "毎回",
      "description": "即時",
      "badge": "01",
      "icon": "file"
    },
    {
      "value": "cloud",
      "label": "毎日",
      "description": "夜に集約",
      "badge": "02",
      "icon": "spark"
    },
    {
      "value": "hybrid",
      "label": "毎週",
      "description": "週末",
      "badge": "03",
      "icon": "home"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountRadio(element, config, options); }
