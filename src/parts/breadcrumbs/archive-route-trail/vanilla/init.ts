import {mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "archive-route-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "資料室",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "Archive",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "室内",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "建築",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "住宅",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "Casa"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBreadcrumbs(element, config, options); }
