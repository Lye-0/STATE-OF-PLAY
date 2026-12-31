'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBadges, mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "compact-metadata-tags",
  "kind": "badges",
  "variant": "essential",
  "label": "形式",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "PDF",
      "badge": "27",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "ZIP",
      "badge": "5",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "JPG",
      "icon": "check",
      "badge": "9"
    },
    {
      "value": "review",
      "label": "PNG",
      "icon": "info",
      "badge": "2"
    }
  ]
};
export type CompactMetadataTagsProps = FoundationProps;
/** 拡張子をタイル上段に、ファイル数を下段に大きく表示。 */
export default forwardRef<HTMLDivElement, CompactMetadataTagsProps>(function CompactMetadataTags(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
