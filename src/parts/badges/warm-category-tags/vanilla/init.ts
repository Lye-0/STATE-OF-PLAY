import {mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "warm-category-tags",
  "kind": "badges",
  "variant": "essential",
  "label": "記事分類",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "文化",
      "icon": "spark",
      "badge": "36"
    },
    {
      "value": "motion",
      "label": "生活",
      "icon": "clock",
      "badge": "17"
    },
    {
      "value": "ready",
      "label": "科学",
      "icon": "check",
      "badge": "6"
    },
    {
      "value": "review",
      "label": "旅",
      "icon": "info",
      "badge": "24"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
