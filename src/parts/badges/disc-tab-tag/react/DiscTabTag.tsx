'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBadges, mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "disc-tab-tag",
  "kind": "badges",
  "variant": "essential",
  "label": "プレイリスト",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "Jazz",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "Pop",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "Dub",
      "icon": "check"
    },
    {
      "value": "review",
      "label": "Soul",
      "icon": "info"
    }
  ]
};
export type DiscTabTagProps = FoundationProps;
/** レコードの中心穴が選択時に回転し、短い曲種を添える。 */
export default forwardRef<HTMLDivElement, DiscTabTagProps>(function DiscTabTag(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
