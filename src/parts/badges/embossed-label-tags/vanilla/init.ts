import {mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "embossed-label-tags",
  "kind": "badges",
  "variant": "essential",
  "label": "革の刻印",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "革",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "紙",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "木",
      "icon": "check"
    },
    {
      "value": "review",
      "label": "金属",
      "icon": "info"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
