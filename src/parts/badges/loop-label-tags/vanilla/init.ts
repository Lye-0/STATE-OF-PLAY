import {mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "loop-label-tags",
  "kind": "badges",
  "variant": "essential",
  "label": "連結ラベル",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "水",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "風",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "森",
      "icon": "check"
    },
    {
      "value": "review",
      "label": "海",
      "icon": "info"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
