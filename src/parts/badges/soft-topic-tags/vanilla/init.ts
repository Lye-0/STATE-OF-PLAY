import {mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "soft-topic-tags",
  "kind": "badges",
  "variant": "essential",
  "label": "話題",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "映画",
      "icon": "spark",
      "badge": "18"
    },
    {
      "value": "motion",
      "label": "音楽",
      "icon": "clock",
      "badge": "52"
    },
    {
      "value": "ready",
      "label": "美術",
      "icon": "check",
      "badge": "7"
    },
    {
      "value": "review",
      "label": "写真",
      "icon": "info",
      "badge": "33"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
