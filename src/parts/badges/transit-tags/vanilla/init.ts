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
      "label": "北口"
    },
    {
      "value": "motion",
      "label": "南口"
    },
    {
      "value": "ready",
      "label": "東口"
    },
    {
      "value": "review",
      "label": "西口"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
