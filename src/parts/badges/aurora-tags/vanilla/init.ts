import {mountBadges} from '../../../../shared/foundation/sequence/badges';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "aurora-tags",
  "kind": "badges",
  "variant": "aurora",
  "label": "波長",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": false,
  "removable": true,
  "items": [
    {
      "value": "design",
      "label": "Blue"
    },
    {
      "value": "motion",
      "label": "Aqua"
    },
    {
      "value": "ready",
      "label": "UV"
    },
    {
      "value": "review",
      "label": "IR"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
