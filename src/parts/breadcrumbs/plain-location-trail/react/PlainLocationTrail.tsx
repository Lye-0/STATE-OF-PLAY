'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBreadcrumbs, mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "plain-location-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "現在地",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "一覧",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "設計",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "図面",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "平面",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "北側"
    }
  ]
};
export type PlainLocationTrailProps = FoundationProps;
/** 余分な装飾を省き、矢印で読む方向を示す。 */
export default forwardRef<HTMLDivElement, PlainLocationTrailProps>(function PlainLocationTrail(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBreadcrumbs} mountContent={mountBreadcrumbs}/>;
});
