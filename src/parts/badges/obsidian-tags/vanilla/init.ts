import {mountBadges} from '../../../../shared/foundation/sequence/badges';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "obsidian-tags",
  "kind": "badges",
  "variant": "obsidian",
  "label": "岩石標本",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": false,
  "removable": true,
  "items": [
    {
      "value": "design",
      "label": "玄武"
    },
    {
      "value": "motion",
      "label": "石英"
    },
    {
      "value": "ready",
      "label": "雲母"
    },
    {
      "value": "review",
      "label": "砂岩"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
