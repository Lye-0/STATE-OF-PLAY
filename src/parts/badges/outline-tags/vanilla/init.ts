import {mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "outline-tags",
  "kind": "badges",
  "variant": "outline",
  "label": "公開範囲",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "自分",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "社内",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "社外",
      "icon": "check"
    },
    {
      "value": "review",
      "label": "全体",
      "icon": "info"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
