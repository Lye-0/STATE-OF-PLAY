import {mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "recessed-chip-tags",
  "kind": "badges",
  "variant": "essential",
  "label": "ミキサー",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "In",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "Out",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "Fx",
      "icon": "check"
    },
    {
      "value": "review",
      "label": "Mix",
      "icon": "info"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
