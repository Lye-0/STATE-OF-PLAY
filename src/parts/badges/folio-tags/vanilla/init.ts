import {mountBadges} from '../../../../shared/foundation/sequence/badges';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "folio-tags",
  "kind": "badges",
  "variant": "folio",
  "label": "章の抜粋",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": false,
  "removable": true,
  "items": [
    {
      "value": "design",
      "label": "序章"
    },
    {
      "value": "motion",
      "label": "一章"
    },
    {
      "value": "ready",
      "label": "追記"
    },
    {
      "value": "review",
      "label": "巻末"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
