'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBadges, mountBadges} from '../../../../shared/foundation/sequence/badges';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "blueprint-tags",
  "kind": "badges",
  "variant": "blueprint",
  "label": "設計レイヤー",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "平面"
    },
    {
      "value": "motion",
      "label": "立面"
    },
    {
      "value": "ready",
      "label": "寸法"
    },
    {
      "value": "review",
      "label": "補助"
    }
  ]
};
export type BlueprintTagsProps = FoundationProps;
/** Blueprint Tags: Aタイプ。元の外観と、ネイティブ操作を保つ独立したDOM領域。 */
export default forwardRef<HTMLDivElement, BlueprintTagsProps>(function BlueprintTags(props, ref) {
  return <FoundationWidget {...props} className={`sop-sequence ${props.className??''}`} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
