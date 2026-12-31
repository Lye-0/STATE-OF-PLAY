'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBadges, mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "compact-tags",
  "kind": "badges",
  "variant": "compact",
  "label": "宛先",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": false,
  "removable": true,
  "items": [
    {
      "value": "design",
      "label": "開発",
      "icon": "spark",
      "badge": "12"
    },
    {
      "value": "motion",
      "label": "営業",
      "icon": "clock",
      "badge": "6"
    },
    {
      "value": "ready",
      "label": "人事",
      "icon": "check",
      "badge": "3"
    },
    {
      "value": "review",
      "label": "企画",
      "icon": "info",
      "badge": "9"
    }
  ]
};
export type CompactTagsProps = FoundationProps;
/** 宛先名と人数を一体にした配信グループ。一人ずつの削除と混同しないよう、解除ボタンを離す。 */
export default forwardRef<HTMLDivElement, CompactTagsProps>(function CompactTags(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
