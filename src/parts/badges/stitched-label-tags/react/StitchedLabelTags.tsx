'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBadges, mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "stitched-label-tags",
  "kind": "badges",
  "variant": "essential",
  "label": "刺繍見本",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "綿",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "麻",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "絹",
      "icon": "check"
    },
    {
      "value": "review",
      "label": "毛",
      "icon": "info"
    }
  ]
};
export type StitchedLabelTagsProps = FoundationProps;
/** 針目で囲んだ布札に印を縫い付ける。 */
export default forwardRef<HTMLDivElement, StitchedLabelTagsProps>(function StitchedLabelTags(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
