import {mountBreadcrumbs} from '../../../../shared/foundation/wayfinding/breadcrumbs';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "blueprint-trail",
  "kind": "breadcrumbs",
  "variant": "blueprint",
  "label": "図面",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "CAD",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "図面",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "本館",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "2F",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "西棟"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBreadcrumbs(element, config, options); }
