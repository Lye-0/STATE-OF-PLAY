'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBreadcrumbs, mountBreadcrumbs} from '../../../../shared/foundation/wayfinding/breadcrumbs';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "blueprint-trail",
  "kind": "breadcrumbs",
  "variant": "blueprint",
  "label": "図面",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "CAD",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "図面",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "本館",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "2F",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "西棟"
    }
  ]
};
export type BlueprintTrailProps = FoundationProps;
/** Blueprint Trail: Aタイプ。元の外観と、ネイティブ操作を保つ独立したDOM領域。 */
export default forwardRef<HTMLDivElement, BlueprintTrailProps>(function BlueprintTrail(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBreadcrumbs} mountContent={mountBreadcrumbs}/>;
});
