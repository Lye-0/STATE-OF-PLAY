import {mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "drafting-note-tags",
  "kind": "badges",
  "variant": "essential",
  "label": "寸法注記",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "mm",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "cm",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "pt",
      "icon": "check"
    },
    {
      "value": "review",
      "label": "px",
      "icon": "info"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
