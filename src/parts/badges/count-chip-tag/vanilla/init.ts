import {mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "count-chip-tag",
  "kind": "badges",
  "variant": "essential",
  "label": "対応状況",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "受付",
      "badge": "12",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "対応",
      "badge": "7",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "完了",
      "icon": "check",
      "badge": "36"
    },
    {
      "value": "review",
      "label": "保留",
      "icon": "info",
      "badge": "3"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
