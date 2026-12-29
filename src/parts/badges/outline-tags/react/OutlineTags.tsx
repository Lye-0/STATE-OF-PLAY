'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBadges, mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "outline-tags",
  "kind": "badges",
  "variant": "outline",
  "label": "公開範囲",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "自分",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "社内",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "社外",
      "icon": "check"
    },
    {
      "value": "review",
      "label": "全体",
      "icon": "info"
    }
  ]
};
export type OutlineTagsProps = FoundationProps;
/** 暗い画面でも境界と状態が分かる細い枠。 */
export default forwardRef<HTMLDivElement, OutlineTagsProps>(function OutlineTags(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
