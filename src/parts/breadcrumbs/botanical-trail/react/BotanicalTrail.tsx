'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBreadcrumbs, mountBreadcrumbs} from '../../../../shared/foundation/wayfinding/breadcrumbs';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "botanical-trail",
  "kind": "breadcrumbs",
  "variant": "botanical",
  "label": "採集記録",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "植物",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "園内",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "温室",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "羊歯",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "シダ"
    }
  ]
};
export type BotanicalTrailProps = FoundationProps;
/** 細い蔓の縦経路を、短い行と小さな葉で軽くたどるパンくず。 */
export default forwardRef<HTMLDivElement, BotanicalTrailProps>(function BotanicalTrail(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBreadcrumbs} mountContent={mountBreadcrumbs}/>;
});
