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
      "icon": "spark",
      "badge": "−6dB"
    },
    {
      "value": "motion",
      "label": "Mic",
      "icon": "clock",
      "badge": "−3dB"
    },
    {
      "value": "ready",
      "label": "L",
      "icon": "check",
      "badge": "0dB"
    },
    {
      "value": "review",
      "label": "R",
      "icon": "info",
      "badge": "0dB"
    }
  ]
};
export type InstrumentTagsProps = FoundationProps;
/** 音声の各系統をレベル表示と一緒に監視できるミキサー。 */
export default forwardRef<HTMLDivElement, InstrumentTagsProps>(function InstrumentTags(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
