import {mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "ribbon-end-tags",
  "kind": "badges",
  "variant": "essential",
  "label": "表彰",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "金賞",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "銀賞",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "銅賞",
      "icon": "check"
    },
    {
      "value": "review",
      "label": "特別",
      "icon": "info"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
