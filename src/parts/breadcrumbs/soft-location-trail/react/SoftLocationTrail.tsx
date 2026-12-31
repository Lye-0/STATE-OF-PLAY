'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBreadcrumbs, mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "soft-location-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "プロジェクト",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "Team",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "企画",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "進行",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "制作",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "夏号"
    }
  ]
};
export type SoftLocationTrailProps = FoundationProps;
/** 担当チームと開いている案件を明確に区別する。 */
export default forwardRef<HTMLDivElement, SoftLocationTrailProps>(function SoftLocationTrail(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBreadcrumbs} mountContent={mountBreadcrumbs}/>;
});
