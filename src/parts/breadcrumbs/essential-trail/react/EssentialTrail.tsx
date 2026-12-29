'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBreadcrumbs, mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "essential-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "パンくず",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "Home",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "開発",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "構成",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "API",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "認証"
    }
  ]
};
export type EssentialTrailProps = FoundationProps;
/** 文字と斜線を残し、頻繁な上位移動に絞る。 */
export default forwardRef<HTMLDivElement, EssentialTrailProps>(function EssentialTrail(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBreadcrumbs} mountContent={mountBreadcrumbs}/>;
});
