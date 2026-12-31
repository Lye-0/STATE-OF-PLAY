'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBreadcrumbs, mountBreadcrumbs} from '../../../../shared/foundation/wayfinding/breadcrumbs';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "prism-trail",
  "kind": "breadcrumbs",
  "variant": "prism",
  "label": "光学系",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "光学",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "実験",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "レンズ",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "分光",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "紫"
    }
  ]
};
export type PrismTrailProps = FoundationProps;
/** Prism Trail: Aタイプ。元の外観と、ネイティブ操作を保つ独立したDOM領域。 */
export default forwardRef<HTMLDivElement, PrismTrailProps>(function PrismTrail(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBreadcrumbs} mountContent={mountBreadcrumbs}/>;
});
