'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBreadcrumbs, mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "console-route-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "作業ディレクトリ",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "root",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "etc",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "lib",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "bin",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "tools"
    }
  ]
};
export type ConsoleRouteTrailProps = FoundationProps;
/** プロンプトに続く等幅の経路。現在位置の末尾にカーソルが立つ。 */
export default forwardRef<HTMLDivElement, ConsoleRouteTrailProps>(function ConsoleRouteTrail(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBreadcrumbs} mountContent={mountBreadcrumbs}/>;
});
