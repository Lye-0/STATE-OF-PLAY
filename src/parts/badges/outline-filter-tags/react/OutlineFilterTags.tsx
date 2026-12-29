'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBadges, mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "outline-filter-tags",
  "kind": "badges",
  "variant": "essential",
  "label": "絞り込み",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "未読",
      "badge": "9",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "既読",
      "badge": "28",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "保存",
      "icon": "check",
      "badge": "6"
    },
    {
      "value": "review",
      "label": "共有",
      "icon": "info",
      "badge": "3"
    }
  ]
};
export type OutlineFilterTagsProps = FoundationProps;
/** チェック枠と件数をひとつの条件にまとめる。 */
export default forwardRef<HTMLDivElement, OutlineFilterTagsProps>(function OutlineFilterTags(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
