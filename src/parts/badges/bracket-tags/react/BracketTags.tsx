'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBadges, mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "bracket-tags",
  "kind": "badges",
  "variant": "essential",
  "label": "検索条件",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "TS",
      "icon": "spark",
      "badge": "12"
    },
    {
      "value": "motion",
      "label": "JS",
      "icon": "clock",
      "badge": "8"
    },
    {
      "value": "ready",
      "label": "CSS",
      "icon": "check",
      "badge": "16"
    },
    {
      "value": "review",
      "label": "SQL",
      "icon": "info",
      "badge": "3"
    }
  ]
};
export type BracketTagsProps = FoundationProps;
/** 検索語と一致した件数を括弧内に添える。 */
export default forwardRef<HTMLDivElement, BracketTagsProps>(function BracketTags(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
