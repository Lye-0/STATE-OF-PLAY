import {mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "compact-tags",
  "kind": "badges",
  "variant": "compact",
  "label": "宛先",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": false,
  "removable": true,
  "items": [
    {
      "value": "design",
      "label": "開発",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "営業",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "人事",
      "icon": "check"
    },
    {
      "value": "review",
      "label": "企画",
      "icon": "info"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
