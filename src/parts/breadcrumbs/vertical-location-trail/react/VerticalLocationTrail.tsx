'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBreadcrumbs, mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "vertical-location-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "階層",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "共有",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "部署",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "営業",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "支店",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "資料"
    }
  ]
};
export type VerticalLocationTrailProps = FoundationProps;
/** 各段を広い行で押せる縦型の階層表示。 */
export default forwardRef<HTMLDivElement, VerticalLocationTrailProps>(function VerticalLocationTrail(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBreadcrumbs} mountContent={mountBreadcrumbs}/>;
});
