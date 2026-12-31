'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBreadcrumbs, mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "rail-stop-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "停留所",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "起点",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "一区",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "二区",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "西口",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "中央"
    }
  ]
};
export type RailStopTrailProps = FoundationProps;
/** 路線番号と駅名を縦に追える停留所の表示。 */
export default forwardRef<HTMLDivElement, RailStopTrailProps>(function RailStopTrail(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBreadcrumbs} mountContent={mountBreadcrumbs}/>;
});
