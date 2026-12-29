'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBreadcrumbs, mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "station-label-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "駅名標",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "西口",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "乗換",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "橋",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "南線",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "終点"
    }
  ]
};
export type StationLabelTrailProps = FoundationProps;
/** ターミナル駅の名前を経路の下に掲げる。 */
export default forwardRef<HTMLDivElement, StationLabelTrailProps>(function StationLabelTrail(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBreadcrumbs} mountContent={mountBreadcrumbs}/>;
});
