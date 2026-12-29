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
      "label": "CPU"
    },
    {
      "value": "motion",
      "label": "GPU"
    },
    {
      "value": "ready",
      "label": "RAM"
    },
    {
      "value": "review",
      "label": "IO"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
