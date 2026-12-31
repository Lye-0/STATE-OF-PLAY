import {mountBadges} from '../../../../shared/foundation/sequence/badges';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "prism-tags",
  "kind": "badges",
  "variant": "prism",
  "label": "屈折光",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": false,
  "removable": true,
  "items": [
    {
      "value": "design",
      "label": "青"
    },
    {
      "value": "motion",
      "label": "緑"
    },
    {
      "value": "ready",
      "label": "紫"
    },
    {
      "value": "review",
      "label": "赤"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
