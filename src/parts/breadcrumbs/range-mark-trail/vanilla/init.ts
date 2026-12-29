import {mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "range-mark-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "座標",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "XY",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "12",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "区間",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "B",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "18"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBreadcrumbs(element, config, options); }
