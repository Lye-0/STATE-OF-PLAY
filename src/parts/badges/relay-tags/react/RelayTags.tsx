'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBadges, mountBadges} from '../../../../shared/foundation/sequence/badges';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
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
export type RelayTagsProps = FoundationProps;
/** Relay Tags: Aタイプ。元の外観と、ネイティブ操作を保つ独立したDOM領域。 */
export default forwardRef<HTMLDivElement, RelayTagsProps>(function RelayTags(props, ref) {
  return <FoundationWidget {...props} className={`sop-sequence ${props.className??''}`} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
