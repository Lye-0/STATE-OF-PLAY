'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBreadcrumbs, mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "warm-reading-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "読書履歴",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "蔵書",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "英語",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "小説",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "Vol.2",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "Part III"
    }
  ]
};
export type WarmReadingTrailProps = FoundationProps;
/** 章題を斜体にした静かな書誌。 */
export default forwardRef<HTMLDivElement, WarmReadingTrailProps>(function WarmReadingTrail(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBreadcrumbs} mountContent={mountBreadcrumbs}/>;
});
