import {mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "fold-line-tag",
  "kind": "badges",
  "variant": "essential",
  "label": "折り見本",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "山折",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "谷折",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "二折",
      "icon": "check"
    },
    {
      "value": "review",
      "label": "三折",
      "icon": "info"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
