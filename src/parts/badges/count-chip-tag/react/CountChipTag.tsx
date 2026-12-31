'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBadges, mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "count-chip-tag",
  "kind": "badges",
  "variant": "essential",
  "label": "対応状況",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "受付",
      "badge": "12",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "対応",
      "badge": "7",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "完了",
      "icon": "check",
      "badge": "36"
    },
    {
      "value": "review",
      "label": "保留",
      "icon": "info",
      "badge": "3"
    }
  ]
};
export type CountChipTagProps = FoundationProps;
/** 受付から完了まで、件数の差を右の数値と下辺の長さで把握する。 */
export default forwardRef<HTMLDivElement, CountChipTagProps>(function CountChipTag(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
