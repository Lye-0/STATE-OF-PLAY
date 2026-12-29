'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBreadcrumbs, mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "soft-trail",
  "kind": "breadcrumbs",
  "variant": "soft",
  "label": "場所",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "Home",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "個人",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "保存",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "写真",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "旅行"
    }
  ]
};
export type SoftTrailProps = FoundationProps;
/** 角を丸めた小さな経路バー。 */
export default forwardRef<HTMLDivElement, SoftTrailProps>(function SoftTrail(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBreadcrumbs} mountContent={mountBreadcrumbs}/>;
});
