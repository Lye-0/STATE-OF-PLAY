import {mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "caption-route-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "写真集",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "Atlas",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "Europe",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "Italy",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "Liguria",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "Genova"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBreadcrumbs(element, config, options); }
