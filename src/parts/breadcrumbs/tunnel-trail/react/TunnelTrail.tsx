'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBreadcrumbs, mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "tunnel-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "アーチ",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "街区",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "通路",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "西門",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "回廊",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "広場"
    }
  ]
};
export type TunnelTrailProps = FoundationProps;
/** アーチ状の門を連ね、最後だけ扉に色を入れる。 */
export default forwardRef<HTMLDivElement, TunnelTrailProps>(function TunnelTrail(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBreadcrumbs} mountContent={mountBreadcrumbs}/>;
});
