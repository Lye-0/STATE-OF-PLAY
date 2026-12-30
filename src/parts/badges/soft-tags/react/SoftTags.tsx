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
      "icon": "spark",
      "badge": "公開中"
    },
    {
      "value": "motion",
      "label": "EN",
      "icon": "clock",
      "badge": "公開中"
    },
    {
      "value": "ready",
      "label": "FR",
      "icon": "check",
      "badge": "確認中"
    },
    {
      "value": "review",
      "label": "DE",
      "icon": "info",
      "badge": "下書き"
    }
  ]
};
export type SoftTagsProps = FoundationProps;
/** 言語コードと翻訳状況を一組にし、公開中・レビュー中・下書きを文字でも区別。 */
export default forwardRef<HTMLDivElement, SoftTagsProps>(function SoftTags(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
