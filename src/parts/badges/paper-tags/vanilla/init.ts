import {mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "paper-tags",
  "kind": "badges",
  "variant": "paper",
  "label": "選んだ資料",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": false,
  "removable": true,
  "items": [
    {
      "value": "design",
      "label": "仕様",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "記録",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "日報",
      "icon": "check"
    },
    {
      "value": "review",
      "label": "月報",
      "icon": "info"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
