'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBreadcrumbs, mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "rail-junction-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "乗換案内",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "東京",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "関東",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "神奈川",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "鎌倉",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "長谷"
    }
  ]
};
export type RailJunctionTrailProps = FoundationProps;
/** 各駅に丸い印を置き、ホームの線で結ぶ。 */
export default forwardRef<HTMLDivElement, RailJunctionTrailProps>(function RailJunctionTrail(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBreadcrumbs} mountContent={mountBreadcrumbs}/>;
});
