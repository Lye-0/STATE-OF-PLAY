import {mountBreadcrumbs} from '../../../../shared/foundation/wayfinding/breadcrumbs';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "mercury-trail",
  "kind": "breadcrumbs",
  "variant": "mercury",
  "label": "液体標本",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "Lab",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "反応",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "試料",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "滴下",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "水銀"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBreadcrumbs(element, config, options); }
