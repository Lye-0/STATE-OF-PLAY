'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBreadcrumbs, mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "etched-level-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "加工手順",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "Metal",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "管理",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "棚番",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "Plate",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "03"
    }
  ]
};
export type EtchedLevelTrailProps = FoundationProps;
/** 彫り込んだ細長い面に階層の番号を打つ。 */
export default forwardRef<HTMLDivElement, EtchedLevelTrailProps>(function EtchedLevelTrail(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBreadcrumbs} mountContent={mountBreadcrumbs}/>;
});
