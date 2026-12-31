'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBadges, mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "fold-line-tag",
  "kind": "badges",
  "variant": "essential",
  "label": "折り見本",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "山折",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "谷折",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "二折",
      "icon": "check"
    },
    {
      "value": "review",
      "label": "三折",
      "icon": "info"
    }
  ]
};
export type FoldLineTagProps = FoundationProps;
/** ひだを折った用紙を隙間なくつなぎ、選択面だけを開く。 */
export default forwardRef<HTMLDivElement, FoldLineTagProps>(function FoldLineTag(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
