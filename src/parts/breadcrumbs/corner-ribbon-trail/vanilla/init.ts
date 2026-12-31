import {mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "corner-ribbon-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "工房",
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
      "label": "木工",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "成形",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "塗装",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "仕上げ"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBreadcrumbs(element, config, options); }
