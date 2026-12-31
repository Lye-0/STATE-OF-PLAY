import {mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "bookbinding-tags",
  "kind": "badges",
  "variant": "essential",
  "label": "索引紙",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "目次",
      "badge": "1",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "本文",
      "badge": "24",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "写真",
      "icon": "check",
      "badge": "10"
    },
    {
      "value": "review",
      "label": "注釈",
      "icon": "info",
      "badge": "3"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
