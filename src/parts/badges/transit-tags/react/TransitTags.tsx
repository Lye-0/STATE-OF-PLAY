'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBadges, mountBadges} from '../../../../shared/foundation/sequence/badges';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "transit-tags",
  "kind": "badges",
  "variant": "transit",
  "label": "乗車券",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "北口",
      "badge": "9:20"
    },
    {
      "value": "motion",
      "label": "南口",
      "badge": "9:38"
    },
    {
      "value": "ready",
      "label": "東口",
      "badge": "9:50"
    },
    {
      "value": "review",
      "label": "西口",
      "badge": "10:12"
    }
  ]
};
export type TransitTagsProps = FoundationProps;
/** Transit Tags: Aタイプ。元の外観と、ネイティブ操作を保つ独立したDOM領域。 */
export default forwardRef<HTMLDivElement, TransitTagsProps>(function TransitTags(props, ref) {
  return <FoundationWidget {...props} className={`sop-sequence ${props.className??''}`} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
