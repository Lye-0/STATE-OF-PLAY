'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBadges, mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "foldback-tags",
  "kind": "badges",
  "variant": "essential",
  "label": "付箋",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "Today",
      "icon": "spark",
      "badge": "3"
    },
    {
      "value": "motion",
      "label": "Plan",
      "icon": "clock",
      "badge": "9"
    },
    {
      "value": "ready",
      "label": "Idea",
      "icon": "check",
      "badge": "2"
    },
    {
      "value": "review",
      "label": "Next",
      "icon": "info",
      "badge": "1"
    }
  ]
};
export type FoldbackTagsProps = FoundationProps;
/** 今日の件数を付箋の角で知らせる。折り返しの手前に数字を残す。 */
export default forwardRef<HTMLDivElement, FoldbackTagsProps>(function FoldbackTags(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
