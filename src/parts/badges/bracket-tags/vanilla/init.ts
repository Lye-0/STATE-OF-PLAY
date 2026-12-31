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
      "icon": "spark",
      "badge": "12"
    },
    {
      "value": "motion",
      "label": "JS",
      "icon": "clock",
      "badge": "8"
    },
    {
      "value": "ready",
      "label": "CSS",
      "icon": "check",
      "badge": "16"
    },
    {
      "value": "review",
      "label": "SQL",
      "icon": "info",
      "badge": "3"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
