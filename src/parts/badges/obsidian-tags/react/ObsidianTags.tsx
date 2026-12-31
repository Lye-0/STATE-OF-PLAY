'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBadges, mountBadges} from '../../../../shared/foundation/sequence/badges';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "obsidian-tags",
  "kind": "badges",
  "variant": "obsidian",
  "label": "岩石標本",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": false,
  "removable": true,
  "items": [
    {
      "value": "design",
      "label": "玄武"
    },
    {
      "value": "motion",
      "label": "石英"
    },
    {
      "value": "ready",
      "label": "雲母"
    },
    {
      "value": "review",
      "label": "砂岩"
    }
  ]
};
export type ObsidianTagsProps = FoundationProps;
/** Obsidian Tags: Aタイプ。元の外観と、ネイティブ操作を保つ独立したDOM領域。 */
export default forwardRef<HTMLDivElement, ObsidianTagsProps>(function ObsidianTags(props, ref) {
  return <FoundationWidget {...props} className={`sop-sequence ${props.className??''}`} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
