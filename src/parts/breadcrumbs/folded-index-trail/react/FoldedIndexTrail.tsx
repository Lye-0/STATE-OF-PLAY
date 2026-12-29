'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBreadcrumbs, mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "folded-index-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "カタログ",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "店舗",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "夏物",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "新作",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "バッグ",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "Mini"
    }
  ]
};
export type FoldedIndexTrailProps = FoundationProps;
/** 手前に重なる見出しで現在地だけを浮かせる。 */
export default forwardRef<HTMLDivElement, FoldedIndexTrailProps>(function FoldedIndexTrail(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBreadcrumbs} mountContent={mountBreadcrumbs}/>;
});
