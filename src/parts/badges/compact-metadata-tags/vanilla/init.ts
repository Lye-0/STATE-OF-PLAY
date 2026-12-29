import {mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "compact-metadata-tags",
  "kind": "badges",
  "variant": "essential",
  "label": "形式",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "PDF",
      "badge": "27",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "ZIP",
      "badge": "5",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "JPG",
      "icon": "check",
      "badge": "9"
    },
    {
      "value": "review",
      "label": "PNG",
      "icon": "info",
      "badge": "2"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
