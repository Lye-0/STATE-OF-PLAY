import {mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "tunnel-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "アーチ",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "街区",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "通路",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "西門",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "回廊",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "広場"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBreadcrumbs(element, config, options); }
