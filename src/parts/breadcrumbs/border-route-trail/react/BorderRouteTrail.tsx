'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBreadcrumbs, mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "border-route-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "サイトマップ",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "Index",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "Studio",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "日本",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "Tokyo",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "Team"
    }
  ]
};
export type BorderRouteTrailProps = FoundationProps;
/** 横線が触れた階層の下だけに伸びる。 */
export default forwardRef<HTMLDivElement, BorderRouteTrailProps>(function BorderRouteTrail(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBreadcrumbs} mountContent={mountBreadcrumbs}/>;
});
