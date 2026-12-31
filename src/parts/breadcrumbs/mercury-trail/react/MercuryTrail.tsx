'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBreadcrumbs, mountBreadcrumbs} from '../../../../shared/foundation/wayfinding/breadcrumbs';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "mercury-trail",
  "kind": "breadcrumbs",
  "variant": "mercury",
  "label": "液体標本",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "Lab",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "反応",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "試料",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "滴下",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "水銀"
    }
  ]
};
export type MercuryTrailProps = FoundationProps;
/** Mercury Trail: Aタイプ。元の外観と、ネイティブ操作を保つ独立したDOM領域。 */
export default forwardRef<HTMLDivElement, MercuryTrailProps>(function MercuryTrail(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBreadcrumbs} mountContent={mountBreadcrumbs}/>;
});
