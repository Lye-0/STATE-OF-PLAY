'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBreadcrumbs, mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "looped-route-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "回遊路",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "庭園",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "桜園",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "小径",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "中庭",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "水辺"
    }
  ]
};
export type LoopedRouteTrailProps = FoundationProps;
/** つながる輪の内側にリンクを置く。 */
export default forwardRef<HTMLDivElement, LoopedRouteTrailProps>(function LoopedRouteTrail(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBreadcrumbs} mountContent={mountBreadcrumbs}/>;
});
