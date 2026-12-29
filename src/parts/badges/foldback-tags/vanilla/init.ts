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
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "Plan",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "Idea",
      "icon": "check"
    },
    {
      "value": "review",
      "label": "Next",
      "icon": "info"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
