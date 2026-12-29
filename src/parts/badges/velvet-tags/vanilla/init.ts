import {mountBadges} from '../../../../shared/foundation/sequence/badges';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "velvet-tags",
  "kind": "badges",
  "variant": "velvet",
  "label": "生地見本",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": false,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "深紅"
    },
    {
      "value": "motion",
      "label": "藍"
    },
    {
      "value": "ready",
      "label": "藤"
    },
    {
      "value": "review",
      "label": "墨"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
