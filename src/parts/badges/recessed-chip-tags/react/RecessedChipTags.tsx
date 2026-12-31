'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBadges, mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "recessed-chip-tags",
  "kind": "badges",
  "variant": "essential",
  "label": "ミキサー",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "In",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "Out",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "Fx",
      "icon": "check"
    },
    {
      "value": "review",
      "label": "Mix",
      "icon": "info"
    }
  ]
};
export type RecessedChipTagsProps = FoundationProps;
/** 奥に沈む目盛り付きの小さな角形キー。 */
export default forwardRef<HTMLDivElement, RecessedChipTagsProps>(function RecessedChipTags(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
