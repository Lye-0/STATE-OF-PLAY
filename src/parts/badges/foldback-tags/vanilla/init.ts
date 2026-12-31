import {mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "foldback-tags",
  "kind": "badges",
  "variant": "essential",
  "label": "付箋",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "Today",
      "icon": "spark",
      "badge": "3"
    },
    {
      "value": "motion",
      "label": "Plan",
      "icon": "clock",
      "badge": "9"
    },
    {
      "value": "ready",
      "label": "Idea",
      "icon": "check",
      "badge": "2"
    },
    {
      "value": "review",
      "label": "Next",
      "icon": "info",
      "badge": "1"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
