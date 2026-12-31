'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBreadcrumbs, mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "bookmark-route-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "栞",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "本棚",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "文学",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "小説",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "短編",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "夜間飛行"
    }
  ]
};
export type BookmarkRouteTrailProps = FoundationProps;
/** 頁の外に下がる栞が読みかけの章を指す。 */
export default forwardRef<HTMLDivElement, BookmarkRouteTrailProps>(function BookmarkRouteTrail(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBreadcrumbs} mountContent={mountBreadcrumbs}/>;
});
