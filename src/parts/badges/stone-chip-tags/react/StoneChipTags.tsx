'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBadges, mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "stone-chip-tags",
  "kind": "badges",
  "variant": "essential",
  "label": "河原の石",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "砂",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "礫",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "岩",
      "icon": "check"
    },
    {
      "value": "review",
      "label": "泥",
      "icon": "info"
    }
  ]
};
export type StoneChipTagsProps = FoundationProps;
/** 丸みの違う小石を並べ、触れると影が縮む。 */
export default forwardRef<HTMLDivElement, StoneChipTagsProps>(function StoneChipTags(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
