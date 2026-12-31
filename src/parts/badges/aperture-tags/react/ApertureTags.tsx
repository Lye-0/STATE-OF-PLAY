'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBadges, mountBadges} from '../../../../shared/foundation/sequence/badges';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "aperture-tags",
  "kind": "badges",
  "variant": "aperture",
  "label": "撮影設定",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": false,
  "removable": true,
  "items": [
    {
      "value": "design",
      "label": "RAW"
    },
    {
      "value": "motion",
      "label": "HDR"
    },
    {
      "value": "ready",
      "label": "Auto"
    },
    {
      "value": "review",
      "label": "ISO"
    }
  ]
};
export type ApertureTagsProps = FoundationProps;
/** 小さな開口窓を札の端に集め、ラベルと件数を優先するタグ。 */
export default forwardRef<HTMLDivElement, ApertureTagsProps>(function ApertureTags(props, ref) {
  return <FoundationWidget {...props} className={`sop-sequence ${props.className??''}`} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
