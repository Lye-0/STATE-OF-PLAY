'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBadges, mountBadges} from '../../../../shared/foundation/sequence/badges';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "copper-tags",
  "kind": "badges",
  "variant": "copper",
  "label": "金属見本",
  "description": "",
  "defaultValue": [
    "ready"
  ],
  "selectable": false,
  "removable": true,
  "items": [
    {
      "value": "design",
      "label": "磨き"
    },
    {
      "value": "motion",
      "label": "鋳造"
    },
    {
      "value": "ready",
      "label": "箔"
    },
    {
      "value": "review",
      "label": "線"
    }
  ]
};
export type CopperTagsProps = FoundationProps;
/** 銅の押し面と小さな縁を残し、ラベルより強い反射を抑えたタグ。 */
export default forwardRef<HTMLDivElement, CopperTagsProps>(function CopperTags(props, ref) {
  return <FoundationWidget {...props} className={`sop-sequence ${props.className??''}`} ref={ref} config={config} renderContent={renderBadges} mountContent={mountBadges}/>;
});
