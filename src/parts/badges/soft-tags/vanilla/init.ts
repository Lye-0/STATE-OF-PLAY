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
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "EN",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "FR",
      "icon": "check"
    },
    {
      "value": "review",
      "label": "DE",
      "icon": "info"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
