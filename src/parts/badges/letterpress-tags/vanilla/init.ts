import {mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "letterpress-tags",
  "kind": "badges",
  "variant": "essential",
  "label": "活字箱",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "Aa",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "Bb",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "Cc",
      "icon": "check"
    },
    {
      "value": "review",
      "label": "Dd",
      "icon": "info"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
