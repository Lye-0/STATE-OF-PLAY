'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBadges, mountBadges} from '../../../../shared/foundation/sequence/badges';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "prism-tags",
  "kind": "badges",
  "variant": "prism",
  "label": "屈折光",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": false,
  "removable": true,
  "items": [
    {
      "value": "design",
      "label": "青"
    },
    {
      "value": "motion",
      "label": "緑"
    },
    {
      "value": "ready",
      "label": "紫"
    },
    {
      "value": "review",
      "label": "赤"
    }
  ]
};
export type PrismTagsProps = FoundationProps;
/** 結晶の切り角と色の動きを残し、文字面を横切る硬い稜線を弱めたタグ。 */
export default forwardRef<HTMLDivElement, PrismTagsProps>(function PrismTags(props, ref) {
  return <FoundationWidget {...props} className={`sop-sequence ${props.className??''}`} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
