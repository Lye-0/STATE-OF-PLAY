'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBreadcrumbs, mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "recessed-route-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "作業台",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "机",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "箱",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "道具",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "ペン",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "03"
    }
  ]
};
export type RecessedRouteTrailProps = FoundationProps;
/** 深くくぼんだトレーに印を並べ、選択した面を明るくする。 */
export default forwardRef<HTMLDivElement, RecessedRouteTrailProps>(function RecessedRouteTrail(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBreadcrumbs} mountContent={mountBreadcrumbs}/>;
});
