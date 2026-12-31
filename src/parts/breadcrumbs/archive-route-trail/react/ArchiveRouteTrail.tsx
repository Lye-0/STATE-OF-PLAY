'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBreadcrumbs, mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "archive-route-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "資料室",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "Archive",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "室内",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "建築",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "住宅",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "Casa"
    }
  ]
};
export type ArchiveRouteTrailProps = FoundationProps;
/** 箱の見出しから一段下の資料名へ視線を送る。 */
export default forwardRef<HTMLDivElement, ArchiveRouteTrailProps>(function ArchiveRouteTrail(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBreadcrumbs} mountContent={mountBreadcrumbs}/>;
});
