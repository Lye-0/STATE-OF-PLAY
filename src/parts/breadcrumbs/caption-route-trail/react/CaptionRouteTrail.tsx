'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBreadcrumbs, mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "caption-route-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "写真集",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "Atlas",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "Europe",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "Italy",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "Liguria",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "Genova"
    }
  ]
};
export type CaptionRouteTrailProps = FoundationProps;
/** キャプションの下に大きな地名を組む。 */
export default forwardRef<HTMLDivElement, CaptionRouteTrailProps>(function CaptionRouteTrail(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBreadcrumbs} mountContent={mountBreadcrumbs}/>;
});
