import {mountBadges} from '../../../../shared/foundation/sequence/badges';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "blueprint-tags",
  "kind": "badges",
  "variant": "blueprint",
  "label": "設計レイヤー",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "平面"
    },
    {
      "value": "motion",
      "label": "立面"
    },
    {
      "value": "ready",
      "label": "寸法"
    },
    {
      "value": "review",
      "label": "補助"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
