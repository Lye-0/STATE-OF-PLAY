'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBreadcrumbs, mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "letterpress-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "活版印刷",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "Type",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "Latin",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "Family",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "Serif",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "Roman"
    }
  ]
};
export type LetterpressTrailProps = FoundationProps;
/** 活字の並びを一字ずつの木枠で支える。 */
export default forwardRef<HTMLDivElement, LetterpressTrailProps>(function LetterpressTrail(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBreadcrumbs} mountContent={mountBreadcrumbs}/>;
});
