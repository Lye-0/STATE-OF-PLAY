import {mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "caption-band-tag",
  "kind": "badges",
  "variant": "essential",
  "label": "誌面構成",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "Text",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "Image",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "Art",
      "icon": "check"
    },
    {
      "value": "review",
      "label": "Note",
      "icon": "info"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
