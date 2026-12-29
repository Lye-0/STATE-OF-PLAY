'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBreadcrumbs, mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "slope-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "山行記録",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "登山",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "入口",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "尾根",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "峠",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "山頂"
    }
  ]
};
export type SlopeTrailProps = FoundationProps;
/** 標高が上がるように最後の地点まで緩やかに登る。 */
export default forwardRef<HTMLDivElement, SlopeTrailProps>(function SlopeTrail(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBreadcrumbs} mountContent={mountBreadcrumbs}/>;
});
