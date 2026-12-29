import {mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "rail-stop-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "停留所",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "起点",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "一区",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "二区",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "西口",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "中央"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBreadcrumbs(element, config, options); }
