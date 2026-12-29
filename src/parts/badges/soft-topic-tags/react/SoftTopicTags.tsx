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
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "音楽",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "美術",
      "icon": "check"
    },
    {
      "value": "review",
      "label": "写真",
      "icon": "info"
    }
  ]
};
export type SoftTopicTagsProps = FoundationProps;
/** 興味のあるテーマを穏やかな色の面で選択。 */
export default forwardRef<HTMLDivElement, SoftTopicTagsProps>(function SoftTopicTags(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
