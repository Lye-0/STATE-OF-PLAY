'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBreadcrumbs, mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "bypass-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "迂回路",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "起点",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "中央",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "東門",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "南口",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "港"
    }
  ]
};
export type BypassTrailProps = FoundationProps;
/** 折り畳んだ区間を線路の上へ持ち上げ、展開中は色が反転する。 */
export default forwardRef<HTMLDivElement, BypassTrailProps>(function BypassTrail(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBreadcrumbs} mountContent={mountBreadcrumbs}/>;
});
