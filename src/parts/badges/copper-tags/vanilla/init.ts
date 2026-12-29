import {mountBadges} from '../../../../shared/foundation/sequence/badges';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "copper-tags",
  "kind": "badges",
  "variant": "copper",
  "label": "金属見本",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": false,
  "removable": true,
  "items": [
    {
      "value": "design",
      "label": "磨き"
    },
    {
      "value": "motion",
      "label": "鋳造"
    },
    {
      "value": "ready",
      "label": "箔"
    },
    {
      "value": "review",
      "label": "線"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
