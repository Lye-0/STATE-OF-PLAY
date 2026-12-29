import {mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "label-stack-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "ラベル台帳",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "Stock",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "A1",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "棚",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "04",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "Parts"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBreadcrumbs(element, config, options); }
