'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBadges, mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "paper-tags",
  "kind": "badges",
  "variant": "paper",
  "label": "選んだ資料",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": false,
  "removable": true,
  "items": [
    {
      "value": "design",
      "label": "仕様",
      "icon": "spark",
      "badge": "8p"
    },
    {
      "value": "motion",
      "label": "記録",
      "icon": "clock",
      "badge": "3p"
    },
    {
      "value": "ready",
      "label": "日報",
      "icon": "check",
      "badge": "1p"
    },
    {
      "value": "review",
      "label": "月報",
      "icon": "info",
      "badge": "6p"
    }
  ]
};
export type PaperTagsProps = FoundationProps;
/** 資料を外す前に添付ページ数を確認できる紙片。 */
export default forwardRef<HTMLDivElement, PaperTagsProps>(function PaperTags(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
