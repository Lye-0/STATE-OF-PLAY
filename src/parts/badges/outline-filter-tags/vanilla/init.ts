import {mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "outline-filter-tags",
  "kind": "badges",
  "variant": "essential",
  "label": "絞り込み",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "未読",
      "badge": "9",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "既読",
      "badge": "28",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "保存",
      "icon": "check",
      "badge": "6"
    },
    {
      "value": "review",
      "label": "共有",
      "icon": "info",
      "badge": "3"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
