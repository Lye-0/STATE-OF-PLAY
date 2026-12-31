import {mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "chamfered-tag",
  "kind": "badges",
  "variant": "essential",
  "label": "加工条件",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "Cut",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "Bend",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "Mill",
      "icon": "check"
    },
    {
      "value": "review",
      "label": "Laser",
      "icon": "info"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
