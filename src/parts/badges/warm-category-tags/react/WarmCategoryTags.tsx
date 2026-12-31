'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBadges, mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "warm-category-tags",
  "kind": "badges",
  "variant": "essential",
  "label": "記事分類",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "文化",
      "icon": "spark",
      "badge": "36"
    },
    {
      "value": "motion",
      "label": "生活",
      "icon": "clock",
      "badge": "17"
    },
    {
      "value": "ready",
      "label": "科学",
      "icon": "check",
      "badge": "6"
    },
    {
      "value": "review",
      "label": "旅",
      "icon": "info",
      "badge": "24"
    }
  ]
};
export type WarmCategoryTagsProps = FoundationProps;
/** 分類別の掲載記事数を見出しの肩に置いた雑誌の目次。 */
export default forwardRef<HTMLDivElement, WarmCategoryTagsProps>(function WarmCategoryTags(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
