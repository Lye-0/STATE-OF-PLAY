'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBadges, mountBadges} from '../../../../shared/foundation/sequence/badges';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "contour-tags",
  "kind": "badges",
  "variant": "contour",
  "label": "等高線",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": false,
  "removable": true,
  "items": [
    {
      "value": "design",
      "label": "峰"
    },
    {
      "value": "motion",
      "label": "尾根"
    },
    {
      "value": "ready",
      "label": "沢"
    },
    {
      "value": "review",
      "label": "谷"
    }
  ]
};
export type ContourTagsProps = FoundationProps;
/** Contour Tags: Aタイプ。元の外観と、ネイティブ操作を保つ独立したDOM領域。 */
export default forwardRef<HTMLDivElement, ContourTagsProps>(function ContourTags(props, ref) {
  return <FoundationWidget {...props} className={`sop-sequence ${props.className??''}`} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
