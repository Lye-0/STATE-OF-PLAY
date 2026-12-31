import {mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "bypass-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "迂回路",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "起点",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "中央",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "東門",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "南口",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "港"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBreadcrumbs(element, config, options); }
