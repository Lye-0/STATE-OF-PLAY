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
      "icon": "spark",
      "badge": "8p"
    },
    {
      "value": "motion",
      "label": "記録",
      "icon": "clock",
      "badge": "3p"
    },
    {
      "value": "ready",
      "label": "日報",
      "icon": "check",
      "badge": "1p"
    },
    {
      "value": "review",
      "label": "月報",
      "icon": "info",
      "badge": "6p"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
