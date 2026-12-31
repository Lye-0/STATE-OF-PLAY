import {mountBadges} from '../../../../shared/foundation/sequence/badges';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "tide-tags",
  "kind": "badges",
  "variant": "tide",
  "label": "潮位",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": false,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "満潮"
    },
    {
      "value": "motion",
      "label": "干潮"
    },
    {
      "value": "ready",
      "label": "大潮"
    },
    {
      "value": "review",
      "label": "若潮"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
