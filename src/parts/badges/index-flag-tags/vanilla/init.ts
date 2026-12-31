import {mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "index-flag-tags",
  "kind": "badges",
  "variant": "essential",
  "label": "書誌分類",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "雑誌",
      "badge": "6",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "文庫",
      "badge": "14",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "新書",
      "icon": "check",
      "badge": "8"
    },
    {
      "value": "review",
      "label": "写真",
      "icon": "info",
      "badge": "5"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
