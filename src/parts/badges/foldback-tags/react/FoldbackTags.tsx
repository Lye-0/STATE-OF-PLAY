'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBadges, mountBadges} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "foldback-tags",
  "kind": "badges",
  "variant": "essential",
  "label": "付箋",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": true,
  "removable": false,
  "items": [
    {
      "value": "design",
      "label": "Today",
      "icon": "spark"
    },
    {
      "value": "motion",
      "label": "Plan",
      "icon": "clock"
    },
    {
      "value": "ready",
      "label": "Idea",
      "icon": "check"
    },
    {
      "value": "review",
      "label": "Next",
      "icon": "info"
    }
  ]
};
export type FoldbackTagsProps = FoundationProps;
/** めくれた紙の端が選択すると小さく畳まれる。 */
export default forwardRef<HTMLDivElement, FoldbackTagsProps>(function FoldbackTags(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
