import {mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "instrument-tags",
  "kind": "badges",
  "variant": "essential",
  "label": "出力チャンネル",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "AUX",
      "icon": "spark",
      "badge": "−6dB"
    },
    {
      "value": "motion",
      "label": "Mic",
      "icon": "clock",
      "badge": "−3dB"
    },
    {
      "value": "ready",
      "label": "L",
      "icon": "check",
      "badge": "0dB"
    },
    {
      "value": "review",
      "label": "R",
      "icon": "info",
      "badge": "0dB"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
