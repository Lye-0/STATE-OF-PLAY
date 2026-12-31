'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBadges, mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "binding-tag",
  "kind": "badges",
  "variant": "essential",
  "label": "製本工房",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "布",
      "badge": "6",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "革",
      "badge": "12",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "箔",
      "icon": "check",
      "badge": "4"
    },
    {
      "value": "review",
      "label": "和紙",
      "icon": "info",
      "badge": "8"
    }
  ]
};
export type BindingTagProps = FoundationProps;
/** 装丁材ごとの在庫を背の厚い見本札にまとめ、右端に冊数を刻む。 */
export default forwardRef<HTMLDivElement, BindingTagProps>(function BindingTag(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
