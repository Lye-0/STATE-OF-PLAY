import {mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "dropcap-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "文芸誌",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "Review",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "Art",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "Issue",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "Vol.3",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "Essay"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBreadcrumbs(element, config, options); }
