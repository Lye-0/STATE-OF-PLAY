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
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "営業",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "人事",
      "icon": "check"
    },
    {
      "value": "review",
      "label": "企画",
      "icon": "info"
    }
  ]
};
export type CompactTagsProps = FoundationProps;
/** 取り消す宛先に直接触れる、小さい削除キー付きの札。 */
export default forwardRef<HTMLDivElement, CompactTagsProps>(function CompactTags(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
