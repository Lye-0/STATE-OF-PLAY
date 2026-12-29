'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBadges, mountBadges} from '../../../../shared/foundation/sequence/badges';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "botanical-tags",
  "kind": "badges",
  "variant": "botanical",
  "label": "ハーブ",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "Mint"
    },
    {
      "value": "motion",
      "label": "Sage"
    },
    {
      "value": "ready",
      "label": "Dill"
    },
    {
      "value": "review",
      "label": "Bay"
    }
  ]
};
export type BotanicalTagsProps = FoundationProps;
/** Botanical Tags: Aタイプ。元の外観と、ネイティブ操作を保つ独立したDOM領域。 */
export default forwardRef<HTMLDivElement, BotanicalTagsProps>(function BotanicalTags(props, ref) {
  return <FoundationWidget {...props} className={`sop-sequence ${props.className??''}`} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
