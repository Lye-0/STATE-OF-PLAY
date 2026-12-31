import {mountBadges} from '../../../../shared/foundation/sequence/badges';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "ceramic-tags",
  "kind": "badges",
  "variant": "ceramic",
  "label": "釉薬",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "青磁"
    },
    {
      "value": "motion",
      "label": "白釉"
    },
    {
      "value": "ready",
      "label": "織部"
    },
    {
      "value": "review",
      "label": "透明"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
