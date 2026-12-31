import {mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "open-marker-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "マーカー",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "Path",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "地域",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "市内",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "東",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "X12"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBreadcrumbs(element, config, options); }
