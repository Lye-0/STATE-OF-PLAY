import {mountBreadcrumbs} from '../../../../shared/foundation/wayfinding/breadcrumbs';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "copper-trail",
  "kind": "breadcrumbs",
  "variant": "copper",
  "label": "銅版画",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "版画",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "銅版",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "風景",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "秋",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "夕景"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBreadcrumbs(element, config, options); }
