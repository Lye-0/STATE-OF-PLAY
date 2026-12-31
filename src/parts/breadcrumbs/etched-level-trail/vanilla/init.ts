import {mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "etched-level-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "加工手順",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "Metal",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "管理",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "棚番",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "Plate",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "03"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBreadcrumbs(element, config, options); }
