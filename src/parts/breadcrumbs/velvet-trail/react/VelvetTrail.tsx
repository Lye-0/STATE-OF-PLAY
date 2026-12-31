'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBreadcrumbs, mountBreadcrumbs} from '../../../../shared/foundation/wayfinding/breadcrumbs';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "velvet-trail",
  "kind": "breadcrumbs",
  "variant": "velvet",
  "label": "舞台",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "劇場",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "客席",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "二階",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "南側",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "A席"
    }
  ]
};
export type VelvetTrailProps = FoundationProps;
/** Velvet Trail: Aタイプ。元の外観と、ネイティブ操作を保つ独立したDOM領域。 */
export default forwardRef<HTMLDivElement, VelvetTrailProps>(function VelvetTrail(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBreadcrumbs} mountContent={mountBreadcrumbs}/>;
});
