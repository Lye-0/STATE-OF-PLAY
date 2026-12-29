'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBreadcrumbs, mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "separator-location-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "環境設定",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "設定",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "個人",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "認証",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "管理",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "鍵"
    }
  ]
};
export type SeparatorLocationTrailProps = FoundationProps;
/** 設定の区切りに細い縦線を使う。 */
export default forwardRef<HTMLDivElement, SeparatorLocationTrailProps>(function SeparatorLocationTrail(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBreadcrumbs} mountContent={mountBreadcrumbs}/>;
});
