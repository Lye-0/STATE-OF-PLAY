import {mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "stitched-route-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "仕立て",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "工房",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "服飾",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "布地",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "綿",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "白"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBreadcrumbs(element, config, options); }
