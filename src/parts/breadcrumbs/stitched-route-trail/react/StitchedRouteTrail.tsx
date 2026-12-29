'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBreadcrumbs, mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "stitched-route-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "仕立て",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "工房",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "服飾",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "布地",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "綿",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "白"
    }
  ]
};
export type StitchedRouteTrailProps = FoundationProps;
/** 糸で縫った輪郭を共有する柔らかな経路。 */
export default forwardRef<HTMLDivElement, StitchedRouteTrailProps>(function StitchedRouteTrail(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBreadcrumbs} mountContent={mountBreadcrumbs}/>;
});
