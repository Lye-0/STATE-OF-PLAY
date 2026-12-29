import {mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "riveted-tag",
  "kind": "badges",
  "variant": "essential",
  "label": "工具箱",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "M2",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "M3",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "M4",
      "icon": "check"
    },
    {
      "value": "review",
      "label": "M5",
      "icon": "info"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
