'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBadges, mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "soft-tags",
  "kind": "badges",
  "variant": "soft",
  "label": "言語",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": false,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "JA",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "EN",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "FR",
      "icon": "check"
    },
    {
      "value": "review",
      "label": "DE",
      "icon": "info"
    }
  ]
};
export type SoftTagsProps = FoundationProps;
/** 小さな丸いラベルを本文に添える。 */
export default forwardRef<HTMLDivElement, SoftTagsProps>(function SoftTags(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
