import {mountBreadcrumbs} from '../../../../shared/foundation/wayfinding/breadcrumbs';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "aurora-trail",
  "kind": "breadcrumbs",
  "variant": "aurora",
  "label": "水面のルート",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "Tide",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "海域",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "日本",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "海岸",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "凪"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBreadcrumbs(element, config, options); }
