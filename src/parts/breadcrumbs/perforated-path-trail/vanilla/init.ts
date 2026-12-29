import {mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "perforated-path-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "配送記録",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "発送",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "国内",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "中継",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "青森",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "八戸"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBreadcrumbs(element, config, options); }
