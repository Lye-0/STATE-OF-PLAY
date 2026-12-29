'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBreadcrumbs, mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "corner-ribbon-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "工房",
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
      "label": "木工",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "成形",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "塗装",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "仕上げ"
    }
  ]
};
export type CornerRibbonTrailProps = FoundationProps;
/** 右端を折った伝票に加工の工程を刻む。 */
export default forwardRef<HTMLDivElement, CornerRibbonTrailProps>(function CornerRibbonTrail(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBreadcrumbs} mountContent={mountBreadcrumbs}/>;
});
