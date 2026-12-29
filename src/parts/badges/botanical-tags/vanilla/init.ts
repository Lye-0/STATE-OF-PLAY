import {mountBadges} from '../../../../shared/foundation/sequence/badges';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "botanical-tags",
  "kind": "badges",
  "variant": "botanical",
  "label": "ハーブ",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "Mint"
    },
    {
      "value": "motion",
      "label": "Sage"
    },
    {
      "value": "ready",
      "label": "Dill"
    },
    {
      "value": "review",
      "label": "Bay"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
