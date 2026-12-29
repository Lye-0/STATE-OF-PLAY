'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBreadcrumbs, mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "branch-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "ソース管理",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "main",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "public",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "app",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "src",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "index.ts"
    }
  ]
};
export type BranchTrailProps = FoundationProps;
/** フォルダの親子を罫線で示し、現在のファイルを固定幅の活字で読む。 */
export default forwardRef<HTMLDivElement, BranchTrailProps>(function BranchTrail(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBreadcrumbs} mountContent={mountBreadcrumbs}/>;
});
