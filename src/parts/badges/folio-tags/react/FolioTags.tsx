'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBadges, mountBadges} from '../../../../shared/foundation/sequence/badges';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "folio-tags",
  "kind": "badges",
  "variant": "folio",
  "label": "章の抜粋",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": false,
  "removable": true,
  "items": [
    {
      "value": "design",
      "label": "序章"
    },
    {
      "value": "motion",
      "label": "一章"
    },
    {
      "value": "ready",
      "label": "追記"
    },
    {
      "value": "review",
      "label": "巻末"
    }
  ]
};
export type FolioTagsProps = FoundationProps;
/** Folio Tags: Aタイプ。元の外観と、ネイティブ操作を保つ独立したDOM領域。 */
export default forwardRef<HTMLDivElement, FolioTagsProps>(function FolioTags(props, ref) {
  return <FoundationWidget {...props} className={`sop-sequence ${props.className??''}`} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
