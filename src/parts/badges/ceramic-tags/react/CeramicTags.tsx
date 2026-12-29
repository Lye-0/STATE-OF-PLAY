'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBadges, mountBadges} from '../../../../shared/foundation/sequence/badges';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "ceramic-tags",
  "kind": "badges",
  "variant": "ceramic",
  "label": "釉薬",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "青磁"
    },
    {
      "value": "motion",
      "label": "白釉"
    },
    {
      "value": "ready",
      "label": "織部"
    },
    {
      "value": "review",
      "label": "透明"
    }
  ]
};
export type CeramicTagsProps = FoundationProps;
/** Ceramic Tags: Aタイプ。元の外観と、ネイティブ操作を保つ独立したDOM領域。 */
export default forwardRef<HTMLDivElement, CeramicTagsProps>(function CeramicTags(props, ref) {
  return <FoundationWidget {...props} className={`sop-sequence ${props.className??''}`} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
