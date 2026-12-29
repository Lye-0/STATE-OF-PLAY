import {mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "bracket-tags",
  "kind": "badges",
  "variant": "essential",
  "label": "検索条件",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "TS",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "JS",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "CSS",
      "icon": "check"
    },
    {
      "value": "review",
      "label": "SQL",
      "icon": "info"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
