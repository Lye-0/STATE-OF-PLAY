import {mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "stone-path-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "石畳",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "街道",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "旧道",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "林道",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "坂",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "町"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBreadcrumbs(element, config, options); }
