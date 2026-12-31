import {mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "plain-filter-tags",
  "kind": "badges",
  "variant": "essential",
  "label": "商品区分",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "新着",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "限定",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "予約",
      "icon": "check"
    },
    {
      "value": "review",
      "label": "定番",
      "icon": "info"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
