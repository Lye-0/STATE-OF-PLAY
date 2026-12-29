import {mountBreadcrumbs} from '../../../../shared/foundation/wayfinding/breadcrumbs';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "botanical-trail",
  "kind": "breadcrumbs",
  "variant": "botanical",
  "label": "採集記録",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "植物",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "園内",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "温室",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "羊歯",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "シダ"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBreadcrumbs(element, config, options); }
