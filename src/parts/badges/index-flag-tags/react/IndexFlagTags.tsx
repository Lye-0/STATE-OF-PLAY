'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBadges, mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "index-flag-tags",
  "kind": "badges",
  "variant": "essential",
  "label": "書誌分類",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "雑誌",
      "badge": "6",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "文庫",
      "badge": "14",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "新書",
      "icon": "check",
      "badge": "8"
    },
    {
      "value": "review",
      "label": "写真",
      "icon": "info",
      "badge": "5"
    }
  ]
};
export type IndexFlagTagsProps = FoundationProps;
/** しおりの横に分類名と蔵書数を揃え、数値を右の背にまとめる。 */
export default forwardRef<HTMLDivElement, IndexFlagTagsProps>(function IndexFlagTags(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
