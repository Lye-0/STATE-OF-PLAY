import {mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "stone-chip-tags",
  "kind": "badges",
  "variant": "essential",
  "label": "河原の石",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "砂",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "礫",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "岩",
      "icon": "check"
    },
    {
      "value": "review",
      "label": "泥",
      "icon": "info"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
