import {mountBadges} from '../../../../shared/foundation/sequence/badges';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "mercury-tags",
  "kind": "badges",
  "variant": "mercury",
  "label": "金属元素",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "Hg"
    },
    {
      "value": "motion",
      "label": "Fe"
    },
    {
      "value": "ready",
      "label": "Cu"
    },
    {
      "value": "review",
      "label": "Al"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
