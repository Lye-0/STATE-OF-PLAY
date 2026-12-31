'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBreadcrumbs, mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "current-location-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "現在の場所",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "ホーム",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "制作",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "素材",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "音楽",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "原曲"
    }
  ]
};
export type CurrentLocationTrailProps = FoundationProps;
/** ホームから現在地へ、最後の行だけ淡い面で支える。 */
export default forwardRef<HTMLDivElement, CurrentLocationTrailProps>(function CurrentLocationTrail(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBreadcrumbs} mountContent={mountBreadcrumbs}/>;
});
