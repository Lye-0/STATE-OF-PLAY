'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBadges, mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "instrument-tags",
  "kind": "badges",
  "variant": "essential",
  "label": "出力チャンネル",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "AUX",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "Mic",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "L",
      "icon": "check"
    },
    {
      "value": "review",
      "label": "R",
      "icon": "info"
    }
  ]
};
export type InstrumentTagsProps = FoundationProps;
/** 押し込むキーと小さな通電灯を組み合わせる。 */
export default forwardRef<HTMLDivElement, InstrumentTagsProps>(function InstrumentTags(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
