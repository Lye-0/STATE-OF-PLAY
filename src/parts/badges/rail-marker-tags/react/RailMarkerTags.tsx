'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBadges, mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "rail-marker-tags",
  "kind": "badges",
  "variant": "essential",
  "label": "路線図",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "A1",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "B2",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "C3",
      "icon": "check"
    },
    {
      "value": "review",
      "label": "D4",
      "icon": "info"
    }
  ]
};
export type RailMarkerTagsProps = FoundationProps;
/** 路線の上に並ぶ駅を複数選び、停車位置を示す。 */
export default forwardRef<HTMLDivElement, RailMarkerTagsProps>(function RailMarkerTags(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
