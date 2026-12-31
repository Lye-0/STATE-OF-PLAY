'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBadges, mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "loop-label-tags",
  "kind": "badges",
  "variant": "essential",
  "label": "連結ラベル",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "水",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "風",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "森",
      "icon": "check"
    },
    {
      "value": "review",
      "label": "海",
      "icon": "info"
    }
  ]
};
export type LoopLabelTagsProps = FoundationProps;
/** 横長の輪をつなぎ、選んだ輪を塗る。 */
export default forwardRef<HTMLDivElement, LoopLabelTagsProps>(function LoopLabelTags(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
