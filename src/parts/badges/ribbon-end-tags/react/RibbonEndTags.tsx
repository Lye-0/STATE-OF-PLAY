'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBadges, mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "ribbon-end-tags",
  "kind": "badges",
  "variant": "essential",
  "label": "表彰",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "金賞",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "銀賞",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "銅賞",
      "icon": "check"
    },
    {
      "value": "review",
      "label": "特別",
      "icon": "info"
    }
  ]
};
export type RibbonEndTagsProps = FoundationProps;
/** 先端を切り込んだリボンが受賞作の印になる。 */
export default forwardRef<HTMLDivElement, RibbonEndTagsProps>(function RibbonEndTags(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
