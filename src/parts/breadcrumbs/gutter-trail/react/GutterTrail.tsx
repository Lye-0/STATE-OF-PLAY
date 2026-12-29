'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBreadcrumbs, mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "gutter-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "余白の研究",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "研究室",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "図案",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "設計",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "組版",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "余白"
    }
  ]
};
export type GutterTrailProps = FoundationProps;
/** 面の左端を背に見立て、階層に合わせて字下げする。 */
export default forwardRef<HTMLDivElement, GutterTrailProps>(function GutterTrail(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBreadcrumbs} mountContent={mountBreadcrumbs}/>;
});
