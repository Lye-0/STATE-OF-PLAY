import {mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "rail-marker-tags",
  "kind": "badges",
  "variant": "essential",
  "label": "路線図",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "A1",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "B2",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "C3",
      "icon": "check"
    },
    {
      "value": "review",
      "label": "D4",
      "icon": "info"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
