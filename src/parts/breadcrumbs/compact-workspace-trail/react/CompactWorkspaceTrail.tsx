'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBreadcrumbs, mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "compact-workspace-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "共有フォルダ",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "共有",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "企画",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "春期",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "制作",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "画像"
    }
  ]
};
export type CompactWorkspaceTrailProps = FoundationProps;
/** ワークスペース名と階層を分け、共有中の場所を強調。 */
export default forwardRef<HTMLDivElement, CompactWorkspaceTrailProps>(function CompactWorkspaceTrail(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBreadcrumbs} mountContent={mountBreadcrumbs}/>;
});
