import {mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "soft-tags",
  "kind": "badges",
  "variant": "soft",
  "label": "言語",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": false,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "JA",
      "icon": "spark",
      "badge": "公開中"
    },
    {
      "value": "motion",
      "label": "EN",
      "icon": "clock",
      "badge": "公開中"
    },
    {
      "value": "ready",
      "label": "FR",
      "icon": "check",
      "badge": "確認中"
    },
    {
      "value": "review",
      "label": "DE",
      "icon": "info",
      "badge": "下書き"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
