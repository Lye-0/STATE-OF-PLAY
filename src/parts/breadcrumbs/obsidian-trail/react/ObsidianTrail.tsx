'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBreadcrumbs, mountBreadcrumbs} from '../../../../shared/foundation/wayfinding/breadcrumbs';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "obsidian-trail",
  "kind": "breadcrumbs",
  "variant": "obsidian",
  "label": "断層",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "地層",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "火山",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "岩石",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "石材",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "黒曜石"
    }
  ]
};
export type ObsidianTrailProps = FoundationProps;
/** 細い黒曜石の切断面を経路順につなぎ、終端の明るい切り口で現在地を示すパンくず。 */
export default forwardRef<HTMLDivElement, ObsidianTrailProps>(function ObsidianTrail(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBreadcrumbs} mountContent={mountBreadcrumbs}/>;
});
