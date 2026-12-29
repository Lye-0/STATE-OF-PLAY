import {mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "disc-tab-tag",
  "kind": "badges",
  "variant": "essential",
  "label": "プレイリスト",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "Jazz",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "Pop",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "Dub",
      "icon": "check"
    },
    {
      "value": "review",
      "label": "Soul",
      "icon": "info"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
