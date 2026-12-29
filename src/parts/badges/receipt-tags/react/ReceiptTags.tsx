'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBadges, mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "receipt-tags",
  "kind": "badges",
  "variant": "essential",
  "label": "購入明細",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "書籍",
      "badge": "2",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "画材",
      "badge": "3",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "用紙",
      "icon": "check",
      "badge": "10"
    },
    {
      "value": "review",
      "label": "包装",
      "icon": "info",
      "badge": "1"
    }
  ]
};
export type ReceiptTagsProps = FoundationProps;
/** 明細を縦に読み、選択した行の右端に数量を残す。 */
export default forwardRef<HTMLDivElement, ReceiptTagsProps>(function ReceiptTags(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
