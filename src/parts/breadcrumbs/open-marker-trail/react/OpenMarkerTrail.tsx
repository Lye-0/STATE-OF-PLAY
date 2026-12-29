'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBreadcrumbs, mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "open-marker-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "マーカー",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "Path",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "地域",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "市内",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "東",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "X12"
    }
  ]
};
export type OpenMarkerTrailProps = FoundationProps;
/** 最終地点を左右から照準で挟み、ホバーで別の地点を試す。 */
export default forwardRef<HTMLDivElement, OpenMarkerTrailProps>(function OpenMarkerTrail(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBreadcrumbs} mountContent={mountBreadcrumbs}/>;
});
