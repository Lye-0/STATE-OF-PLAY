'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBreadcrumbs, mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "dropcap-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "文芸誌",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "Review",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "Art",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "Issue",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "Vol.3",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "Essay"
    }
  ]
};
export type DropcapTrailProps = FoundationProps;
/** 誌名の頭文字から始まる、扉のような経路。 */
export default forwardRef<HTMLDivElement, DropcapTrailProps>(function DropcapTrail(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBreadcrumbs} mountContent={mountBreadcrumbs}/>;
});
