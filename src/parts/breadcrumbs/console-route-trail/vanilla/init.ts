import {mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig, FoundationOptions} from '../../../../shared/foundation/core';
const config: FoundationConfig = {
  "id": "console-route-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "作業ディレクトリ",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "root",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "etc",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "lib",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "bin",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "tools"
    }
  ]
};
export function init(element: HTMLElement, options: FoundationOptions = {}) { return mountBreadcrumbs(element, config, options); }
