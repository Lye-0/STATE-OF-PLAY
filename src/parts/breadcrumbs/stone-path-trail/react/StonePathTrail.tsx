'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBreadcrumbs, mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "stone-path-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "石畳",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "街道",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "旧道",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "林道",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "坂",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "町"
    }
  ]
};
export type StonePathTrailProps = FoundationProps;
/** 不揃いの石をつなぎ、小道の先を示す。 */
export default forwardRef<HTMLDivElement, StonePathTrailProps>(function StonePathTrail(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBreadcrumbs} mountContent={mountBreadcrumbs}/>;
});
