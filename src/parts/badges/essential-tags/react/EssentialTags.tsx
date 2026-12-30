'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBadges, mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "essential-tags",
  "kind": "badges",
  "variant": "essential",
  "label": "対象",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "個人",
      "badge": "4",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "法人",
      "badge": "8",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "学生",
      "icon": "check",
      "badge": "2"
    },
    {
      "value": "review",
      "label": "公共",
      "icon": "info",
      "badge": "1"
    }
  ]
};
export type EssentialTagsProps = FoundationProps;
/** 項目名と人数の間に仕切りを置いた、複数選択の分類欄。 */
export default forwardRef<HTMLDivElement, EssentialTagsProps>(function EssentialTags(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
