'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBreadcrumbs, mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "line-location-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "文書の場所",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "文書",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "規約",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "規定",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "細則",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "別紙"
    }
  ]
};
export type LineLocationTrailProps = FoundationProps;
/** 下線と太さで現在地を示す。 */
export default forwardRef<HTMLDivElement, LineLocationTrailProps>(function LineLocationTrail(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBreadcrumbs} mountContent={mountBreadcrumbs}/>;
});
