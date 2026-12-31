import {mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "binding-tag",
  "kind": "badges",
  "variant": "essential",
  "label": "製本工房",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "布",
      "badge": "6",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "革",
      "badge": "12",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "箔",
      "icon": "check",
      "badge": "4"
    },
    {
      "value": "review",
      "label": "和紙",
      "icon": "info",
      "badge": "8"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
