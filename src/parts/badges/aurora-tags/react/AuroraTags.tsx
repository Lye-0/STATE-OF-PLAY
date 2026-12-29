'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBadges, mountBadges} from '../../../../shared/foundation/sequence/badges';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "aurora-tags",
  "kind": "badges",
  "variant": "aurora",
  "label": "波長",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": false,
  "removable": true,
  "items": [
    {
      "value": "design",
      "label": "Blue"
    },
    {
      "value": "motion",
      "label": "Aqua"
    },
    {
      "value": "ready",
      "label": "UV"
    },
    {
      "value": "review",
      "label": "IR"
    }
  ]
};
export type AuroraTagsProps = FoundationProps;
/** Aurora Tags: Aタイプ。元の外観と、ネイティブ操作を保つ独立したDOM領域。 */
export default forwardRef<HTMLDivElement, AuroraTagsProps>(function AuroraTags(props, ref) {
  return <FoundationWidget {...props} className={`sop-sequence ${props.className??''}`} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
