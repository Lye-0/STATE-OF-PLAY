import {mountBadges} from '../../../../shared/foundation/sequence/badges';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "nixie-tags",
  "kind": "badges",
  "variant": "nixie",
  "label": "稼働状態",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": false,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "CPU",
      "badge": "42%"
    },
    {
      "value": "motion",
      "label": "GPU",
      "badge": "67%"
    },
    {
      "value": "ready",
      "label": "RAM",
      "badge": "38%"
    },
    {
      "value": "review",
      "label": "IO",
      "badge": "9%"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
