'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBreadcrumbs, mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "perforated-path-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "配送記録",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "発送",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "国内",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "中継",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "青森",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "八戸"
    }
  ]
};
export type PerforatedPathTrailProps = FoundationProps;
/** ミシン目で区切る経路と別刷りの宛先。 */
export default forwardRef<HTMLDivElement, PerforatedPathTrailProps>(function PerforatedPathTrail(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBreadcrumbs} mountContent={mountBreadcrumbs}/>;
});
