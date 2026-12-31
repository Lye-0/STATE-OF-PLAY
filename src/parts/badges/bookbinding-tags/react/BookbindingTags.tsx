'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBadges, mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "bookbinding-tags",
  "kind": "badges",
  "variant": "essential",
  "label": "索引紙",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "目次",
      "badge": "1",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "本文",
      "badge": "24",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "写真",
      "icon": "check",
      "badge": "10"
    },
    {
      "value": "review",
      "label": "注釈",
      "icon": "info",
      "badge": "3"
    }
  ]
};
export type BookbindingTagsProps = FoundationProps;
/** 各章の開始ページを見出しの上に組み、索引紙をめくるように選ぶ。 */
export default forwardRef<HTMLDivElement, BookbindingTagsProps>(function BookbindingTags(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
