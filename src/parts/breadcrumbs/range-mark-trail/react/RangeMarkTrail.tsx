'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBreadcrumbs, mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "range-mark-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "座標",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "XY",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "12",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "区間",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "B",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "18"
    }
  ]
};
export type RangeMarkTrailProps = FoundationProps;
/** 経路全体の左右に計測器の目盛りを入れる。 */
export default forwardRef<HTMLDivElement, RangeMarkTrailProps>(function RangeMarkTrail(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBreadcrumbs} mountContent={mountBreadcrumbs}/>;
});
