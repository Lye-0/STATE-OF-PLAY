'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBadges, mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "caption-band-tag",
  "kind": "badges",
  "variant": "essential",
  "label": "誌面構成",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "Text",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "Image",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "Art",
      "icon": "check"
    },
    {
      "value": "review",
      "label": "Note",
      "icon": "info"
    }
  ]
};
export type CaptionBandTagProps = FoundationProps;
/** 写真の下に置くキャプションのように線と大きな文字だけで示す。 */
export default forwardRef<HTMLDivElement, CaptionBandTagProps>(function CaptionBandTag(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
