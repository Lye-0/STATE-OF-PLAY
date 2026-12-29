'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBadges, mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "drafting-note-tags",
  "kind": "badges",
  "variant": "essential",
  "label": "寸法注記",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "mm",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "cm",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "pt",
      "icon": "check"
    },
    {
      "value": "review",
      "label": "px",
      "icon": "info"
    }
  ]
};
export type DraftingNoteTagsProps = FoundationProps;
/** 製図の引き出し線のように、下罫の終端を小さな点で止める。 */
export default forwardRef<HTMLDivElement, DraftingNoteTagsProps>(function DraftingNoteTags(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
