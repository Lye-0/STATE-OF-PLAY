import {mountBadges} from '../../../../shared/foundation/sequence/badges';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "transit-tags",
  "kind": "badges",
  "variant": "transit",
  "label": "乗車券",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "北口",
      "badge": "9:20"
    },
    {
      "value": "motion",
      "label": "南口",
      "badge": "9:38"
    },
    {
      "value": "ready",
      "label": "東口",
      "badge": "9:50"
    },
    {
      "value": "review",
      "label": "西口",
      "badge": "10:12"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
