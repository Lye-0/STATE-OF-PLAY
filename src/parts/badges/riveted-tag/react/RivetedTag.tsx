'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBadges, mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "riveted-tag",
  "kind": "badges",
  "variant": "essential",
  "label": "工具箱",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "M2",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "M3",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "M4",
      "icon": "check"
    },
    {
      "value": "review",
      "label": "M5",
      "icon": "info"
    }
  ]
};
export type RivetedTagProps = FoundationProps;
/** 金具を打ったプレートの左端に留め具を置く。 */
export default forwardRef<HTMLDivElement, RivetedTagProps>(function RivetedTag(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
