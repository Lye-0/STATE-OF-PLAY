'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBreadcrumbs, mountBreadcrumbs} from '../../../../shared/foundation/wayfinding/breadcrumbs';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "copper-trail",
  "kind": "breadcrumbs",
  "variant": "copper",
  "label": "銅版画",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "版画",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "銅版",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "風景",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "秋",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "夕景"
    }
  ]
};
export type CopperTrailProps = FoundationProps;
/** 銅の細い導線を短い階層に接続し、反復模様より現在地を優先するパンくず。 */
export default forwardRef<HTMLDivElement, CopperTrailProps>(function CopperTrail(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBreadcrumbs} mountContent={mountBreadcrumbs}/>;
});
