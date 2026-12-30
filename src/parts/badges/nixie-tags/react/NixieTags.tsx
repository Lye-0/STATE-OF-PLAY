'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBadges, mountBadges} from '../../../../shared/foundation/sequence/badges';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "nixie-tags",
  "kind": "badges",
  "variant": "nixie",
  "label": "稼働状態",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": false,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "CPU",
      "badge": "42%"
    },
    {
      "value": "motion",
      "label": "GPU",
      "badge": "67%"
    },
    {
      "value": "ready",
      "label": "RAM",
      "badge": "38%"
    },
    {
      "value": "review",
      "label": "IO",
      "badge": "9%"
    }
  ]
};
export type NixieTagsProps = FoundationProps;
/** Nixie Tags: Aタイプ。元の外観と、ネイティブ操作を保つ独立したDOM領域。 */
export default forwardRef<HTMLDivElement, NixieTagsProps>(function NixieTags(props, ref) {
  return <FoundationWidget {...props} className={`sop-sequence ${props.className??''}`} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
