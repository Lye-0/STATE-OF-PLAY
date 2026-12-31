'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBreadcrumbs, mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "compact-home-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "ファイル",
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
      "label": "user",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "work",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "仕事",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "契約"
    }
  ]
};
export type CompactHomeTrailProps = FoundationProps;
/** ホームを起点に短い階層を一行でたどる。 */
export default forwardRef<HTMLDivElement, CompactHomeTrailProps>(function CompactHomeTrail(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBreadcrumbs} mountContent={mountBreadcrumbs}/>;
});
