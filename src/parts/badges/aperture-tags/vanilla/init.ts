import {mountBadges} from '../../../../shared/foundation/sequence/badges';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "aperture-tags",
  "kind": "badges",
  "variant": "aperture",
  "label": "撮影設定",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": false,
  "removable": true,
  "items": [
    {
      "value": "design",
      "label": "RAW"
    },
    {
      "value": "motion",
      "label": "HDR"
    },
    {
      "value": "ready",
      "label": "Auto"
    },
    {
      "value": "review",
      "label": "ISO"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
