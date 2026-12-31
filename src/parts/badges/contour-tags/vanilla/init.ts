import {mountBadges} from '../../../../shared/foundation/sequence/badges';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "contour-tags",
  "kind": "badges",
  "variant": "contour",
  "label": "等高線",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": false,
  "removable": true,
  "items": [
    {
      "value": "design",
      "label": "峰"
    },
    {
      "value": "motion",
      "label": "尾根"
    },
    {
      "value": "ready",
      "label": "沢"
    },
    {
      "value": "review",
      "label": "谷"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
