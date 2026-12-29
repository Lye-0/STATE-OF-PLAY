import {mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "line-location-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "文書の場所",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "文書",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "規約",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "規定",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "細則",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "別紙"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBreadcrumbs(element, config, options); }
