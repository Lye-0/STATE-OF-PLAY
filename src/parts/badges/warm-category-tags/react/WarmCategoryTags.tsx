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
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "生活",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "科学",
      "icon": "check"
    },
    {
      "value": "review",
      "label": "旅",
      "icon": "info"
    }
  ]
};
export type WarmCategoryTagsProps = FoundationProps;
/** 見出しの下に控えめな分類を置き、本文の読み順を守る。 */
export default forwardRef<HTMLDivElement, WarmCategoryTagsProps>(function WarmCategoryTags(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
