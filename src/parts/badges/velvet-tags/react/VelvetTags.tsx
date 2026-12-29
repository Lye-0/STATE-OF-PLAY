'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBadges, mountBadges} from '../../../../shared/foundation/sequence/badges';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "velvet-tags",
  "kind": "badges",
  "variant": "velvet",
  "label": "生地見本",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": false,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "深紅"
    },
    {
      "value": "motion",
      "label": "藍"
    },
    {
      "value": "ready",
      "label": "藤"
    },
    {
      "value": "review",
      "label": "墨"
    }
  ]
};
export type VelvetTagsProps = FoundationProps;
/** Velvet Tags: Aタイプ。元の外観と、ネイティブ操作を保つ独立したDOM領域。 */
export default forwardRef<HTMLDivElement, VelvetTagsProps>(function VelvetTags(props, ref) {
  return <FoundationWidget {...props} className={`sop-sequence ${props.className??''}`} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
