import {mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "letterpress-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "活版印刷",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "Type",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "Latin",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "Family",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "Serif",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "Roman"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBreadcrumbs(element, config, options); }
