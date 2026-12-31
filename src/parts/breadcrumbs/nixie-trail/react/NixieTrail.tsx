'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBreadcrumbs, mountBreadcrumbs} from '../../../../shared/foundation/wayfinding/breadcrumbs';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "nixie-trail",
  "kind": "breadcrumbs",
  "variant": "nixie",
  "label": "信号ログ",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "NET",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "local",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "host",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "RX",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "041"
    }
  ]
};
export type NixieTrailProps = FoundationProps;
/** Nixie Trail: Aタイプ。元の外観と、ネイティブ操作を保つ独立したDOM領域。 */
export default forwardRef<HTMLDivElement, NixieTrailProps>(function NixieTrail(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBreadcrumbs} mountContent={mountBreadcrumbs}/>;
});
