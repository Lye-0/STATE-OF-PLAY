import {mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "instrument-tags",
  "kind": "badges",
  "variant": "essential",
  "label": "出力チャンネル",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "AUX",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "Mic",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "L",
      "icon": "check"
    },
    {
      "value": "review",
      "label": "R",
      "icon": "info"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
