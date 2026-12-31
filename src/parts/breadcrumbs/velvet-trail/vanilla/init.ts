import {mountBreadcrumbs} from '../../../../shared/foundation/wayfinding/breadcrumbs';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "velvet-trail",
  "kind": "breadcrumbs",
  "variant": "velvet",
  "label": "舞台",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "劇場",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "客席",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "二階",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "南側",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "A席"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBreadcrumbs(element, config, options); }
