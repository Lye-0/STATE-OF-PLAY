'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBadges, mountBadges} from '../../../../shared/foundation/sequence/badges';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "mercury-tags",
  "kind": "badges",
  "variant": "mercury",
  "label": "金属元素",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "Hg"
    },
    {
      "value": "motion",
      "label": "Fe"
    },
    {
      "value": "ready",
      "label": "Cu"
    },
    {
      "value": "review",
      "label": "Al"
    }
  ]
};
export type MercuryTagsProps = FoundationProps;
/** Mercury Tags: Aタイプ。元の外観と、ネイティブ操作を保つ独立したDOM領域。 */
export default forwardRef<HTMLDivElement, MercuryTagsProps>(function MercuryTags(props, ref) {
  return <FoundationWidget {...props} className={`sop-sequence ${props.className??''}`} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
