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
      "icon": "spark",
      "badge": "1"
    },
    {
      "value": "motion",
      "label": "銀賞",
      "icon": "clock",
      "badge": "2"
    },
    {
      "value": "ready",
      "label": "銅賞",
      "icon": "check",
      "badge": "3"
    },
    {
      "value": "review",
      "label": "特別",
      "icon": "info",
      "badge": "5"
    }
  ]
};
export type RibbonEndTagsProps = FoundationProps;
/** 表彰リボンに受賞数を小さく添え、賞ごとの件数を見渡す。 */
export default forwardRef<HTMLDivElement, RibbonEndTagsProps>(function RibbonEndTags(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
