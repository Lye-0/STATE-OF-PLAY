'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBadges, mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "embossed-label-tags",
  "kind": "badges",
  "variant": "essential",
  "label": "革の刻印",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "革",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "紙",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "木",
      "icon": "check"
    },
    {
      "value": "review",
      "label": "金属",
      "icon": "info"
    }
  ]
};
export type EmbossedLabelTagsProps = FoundationProps;
/** 刻印の影が押したときに裏返る。 */
export default forwardRef<HTMLDivElement, EmbossedLabelTagsProps>(function EmbossedLabelTags(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
