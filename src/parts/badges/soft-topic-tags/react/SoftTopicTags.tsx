'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBadges, mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "soft-topic-tags",
  "kind": "badges",
  "variant": "essential",
  "label": "話題",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "映画",
      "icon": "spark",
      "badge": "18"
    },
    {
      "value": "motion",
      "label": "音楽",
      "icon": "clock",
      "badge": "52"
    },
    {
      "value": "ready",
      "label": "美術",
      "icon": "check",
      "badge": "7"
    },
    {
      "value": "review",
      "label": "写真",
      "icon": "info",
      "badge": "33"
    }
  ]
};
export type SoftTopicTagsProps = FoundationProps;
/** 各話題の投稿数を右の円に収める。選択時は地と文字が入れ替わる。 */
export default forwardRef<HTMLDivElement, SoftTopicTagsProps>(function SoftTopicTags(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
