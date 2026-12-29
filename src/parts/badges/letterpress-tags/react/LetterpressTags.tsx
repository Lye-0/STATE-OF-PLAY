'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBadges, mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "letterpress-tags",
  "kind": "badges",
  "variant": "essential",
  "label": "活字箱",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "Aa",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "Bb",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "Cc",
      "icon": "check"
    },
    {
      "value": "review",
      "label": "Dd",
      "icon": "info"
    }
  ]
};
export type LetterpressTagsProps = FoundationProps;
/** 太い欧文と細い数字を隣り合わせ、印刷のように反転。 */
export default forwardRef<HTMLDivElement, LetterpressTagsProps>(function LetterpressTags(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
