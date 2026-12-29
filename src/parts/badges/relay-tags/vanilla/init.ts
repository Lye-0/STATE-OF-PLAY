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
      "label": "LAN"
    },
    {
      "value": "motion",
      "label": "WiFi"
    },
    {
      "value": "ready",
      "label": "VPN"
    },
    {
      "value": "review",
      "label": "USB"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBadges(element, config, options); }
