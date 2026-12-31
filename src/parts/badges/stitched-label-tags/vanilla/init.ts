import {mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "stitched-label-tags",
  "kind": "badges",
  "variant": "essential",
  "label": "刺繍見本",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "綿",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "麻",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "絹",
      "icon": "check"
    },
    {
      "value": "review",
      "label": "毛",
      "icon": "info"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
