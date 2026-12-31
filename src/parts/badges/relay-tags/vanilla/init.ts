import {mountBadges} from '../../../../shared/foundation/sequence/badges';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "relay-tags",
  "kind": "badges",
  "variant": "relay",
  "label": "通信",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": false,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "LAN",
      "badge": "ON"
    },
    {
      "value": "motion",
      "label": "WiFi",
      "badge": "ON"
    },
    {
      "value": "ready",
      "label": "VPN",
      "badge": "OFF"
    },
    {
      "value": "review",
      "label": "USB",
      "badge": "ON"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
