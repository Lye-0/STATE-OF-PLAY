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
      "icon": "spark",
      "badge": "8"
    },
    {
      "value": "motion",
      "label": "Pop",
      "icon": "clock",
      "badge": "23"
    },
    {
      "value": "ready",
      "label": "Dub",
      "icon": "check",
      "badge": "6"
    },
    {
      "value": "review",
      "label": "Soul",
      "icon": "info",
      "badge": "18"
    }
  ]
};
export type DiscTabTagProps = FoundationProps;
/** レコードの右端に収録数を刻んだジャンル別の選曲リスト。 */
export default forwardRef<HTMLDivElement, DiscTabTagProps>(function DiscTabTag(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
