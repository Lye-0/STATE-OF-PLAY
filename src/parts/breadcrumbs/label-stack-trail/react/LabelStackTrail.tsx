'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBreadcrumbs, mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "label-stack-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "ラベル台帳",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "Stock",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "A1",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "棚",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "04",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "Parts"
    }
  ]
};
export type LabelStackTrailProps = FoundationProps;
/** 黒いラベルの束に案内を印字。横から重なる値札の輪郭を保つ。 */
export default forwardRef<HTMLDivElement, LabelStackTrailProps>(function LabelStackTrail(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBreadcrumbs} mountContent={mountBreadcrumbs}/>;
});
