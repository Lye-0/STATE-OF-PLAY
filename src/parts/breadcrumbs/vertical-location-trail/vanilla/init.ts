import {mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "vertical-location-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "階層",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "共有",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "部署",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "営業",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "支店",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "資料"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBreadcrumbs(element, config, options); }
