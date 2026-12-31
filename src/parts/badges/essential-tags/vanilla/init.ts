import {mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "essential-tags",
  "kind": "badges",
  "variant": "essential",
  "label": "対象",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "個人",
      "badge": "4",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "法人",
      "badge": "8",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "学生",
      "icon": "check",
      "badge": "2"
    },
    {
      "value": "review",
      "label": "公共",
      "icon": "info",
      "badge": "1"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
