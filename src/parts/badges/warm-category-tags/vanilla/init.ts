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
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "生活",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "科学",
      "icon": "check"
    },
    {
      "value": "review",
      "label": "旅",
      "icon": "info"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
