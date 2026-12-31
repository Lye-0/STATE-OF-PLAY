'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBadges, mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "plain-filter-tags",
  "kind": "badges",
  "variant": "essential",
  "label": "商品区分",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "新着",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "限定",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "予約",
      "icon": "check"
    },
    {
      "value": "review",
      "label": "定番",
      "icon": "info"
    }
  ]
};
export type PlainFilterTagsProps = FoundationProps;
/** 余分な枠を省き、選択を太い下線で示す。 */
export default forwardRef<HTMLDivElement, PlainFilterTagsProps>(function PlainFilterTags(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
