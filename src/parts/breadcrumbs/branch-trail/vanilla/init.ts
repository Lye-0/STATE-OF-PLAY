import {mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "branch-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "ソース管理",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "main",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "public",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "app",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "src",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "index.ts"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBreadcrumbs(element, config, options); }
