'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBreadcrumbs, mountBreadcrumbs} from '../../../../shared/foundation/wayfinding/breadcrumbs';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "folio-trail",
  "kind": "breadcrumbs",
  "variant": "folio",
  "label": "書誌",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "書庫",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "人文",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "思想",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "批評",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "美学"
    }
  ]
};
export type FolioTrailProps = FoundationProps;
/** Folio Trail: Aタイプ。元の外観と、ネイティブ操作を保つ独立したDOM領域。 */
export default forwardRef<HTMLDivElement, FolioTrailProps>(function FolioTrail(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBreadcrumbs} mountContent={mountBreadcrumbs}/>;
});
