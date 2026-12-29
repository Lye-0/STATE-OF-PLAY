import {mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "recessed-route-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "作業台",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "机",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "箱",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "道具",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "ペン",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "03"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBreadcrumbs(element, config, options); }
