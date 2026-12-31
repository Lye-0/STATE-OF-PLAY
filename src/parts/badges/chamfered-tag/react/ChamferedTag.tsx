'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBadges, mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "chamfered-tag",
  "kind": "badges",
  "variant": "essential",
  "label": "加工条件",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "Cut",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "Bend",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "Mill",
      "icon": "check"
    },
    {
      "value": "review",
      "label": "Laser",
      "icon": "info"
    }
  ]
};
export type ChamferedTagProps = FoundationProps;
/** 角を切り落とした操作面に加工方法を刻み、下端の線で選択数を示す。 */
export default forwardRef<HTMLDivElement, ChamferedTagProps>(function ChamferedTag(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
