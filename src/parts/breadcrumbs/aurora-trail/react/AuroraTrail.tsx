'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBreadcrumbs, mountBreadcrumbs} from '../../../../shared/foundation/wayfinding/breadcrumbs';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "aurora-trail",
  "kind": "breadcrumbs",
  "variant": "aurora",
  "label": "水面のルート",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "Tide",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "海域",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "日本",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "海岸",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "凪"
    }
  ]
};
export type AuroraTrailProps = FoundationProps;
/** Aurora Trail: Aタイプ。元の外観と、ネイティブ操作を保つ独立したDOM領域。 */
export default forwardRef<HTMLDivElement, AuroraTrailProps>(function AuroraTrail(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBreadcrumbs} mountContent={mountBreadcrumbs}/>;
});
